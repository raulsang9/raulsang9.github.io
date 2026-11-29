/* =============================================================================
   RENDER
   Pure functions that turn SITE_CONTENT into HTML strings, plus the skill
   evidence index and the generated SVG artwork for projects.
   All dynamic text goes through Site.esc / Site.md (escaped by default).
   ========================================================================== */
(function () {
  'use strict';

  const Site = window.Site;
  const { esc, md, icon, join } = Site;
  const R = (Site.render = {});

  /* ---------------------------------------------------------------------------
     Skill index: id -> skill, and id -> where it was applied (evidence)
     ------------------------------------------------------------------------ */
  R.buildSkillIndex = (content) => {
    // Prototype-less maps: ids such as "constructor" can never collide with built-ins.
    const byId = Object.create(null);
    const evidence = Object.create(null);

    (content.skills?.groups || []).forEach((group) => {
      (group.items || []).forEach((item) => {
        if (!item || !item.id) return;
        byId[item.id] = { ...item, group: group.id };
        evidence[item.id] = [];
      });
    });

    const add = (ids, entry) => {
      (ids || []).forEach((id) => {
        if (!evidence[id]) {
          console.warn(`[content] Unknown skill id "${id}" in ${entry.anchor}`);
          return;
        }
        evidence[id].push(entry);
      });
    };

    (content.experience || []).forEach((x) =>
      add(x.skills, {
        kind: 'experience',
        anchor: `exp-${x.id}`,
        title: x.role,
        subtitle: x.org,
        period: Site.formatRange(x.start, x.end),
      })
    );
    (content.projects || []).forEach((p) =>
      add(p.skills, {
        kind: 'project',
        anchor: `project-${p.id}`,
        title: p.title,
        subtitle: p.context,
        period: p.period,
      })
    );
    (content.education || []).forEach((e) =>
      add(e.skills, {
        kind: 'education',
        anchor: `edu-${e.id}`,
        title: e.degree,
        subtitle: e.org,
        period: Site.formatRange(e.start, e.end),
      })
    );

    return { byId, evidence };
  };

  /* ---------------------------------------------------------------------------
     Shared fragments
     ------------------------------------------------------------------------ */
  const bullets = (items, modifier) =>
    items && items.length
      ? `<ul class="bullets${modifier ? ` bullets--${modifier}` : ''}">${items.map((t) => `<li>${md(t)}</li>`).join('')}</ul>`
      : '';

  const skillChips = (ids, index, limit) => {
    if (!ids || !ids.length) return '';
    const names = ids.map((id) => index.byId[id]?.name).filter(Boolean);
    const shown = limit ? names.slice(0, limit) : names;
    const rest = names.length - shown.length;
    return `<ul class="chips">${shown.map((n) => `<li class="chip">${esc(n)}</li>`).join('')}${
      rest > 0 ? `<li class="chip chip--more"><span aria-hidden="true">+${rest}</span><span class="sr-only">and ${rest} more</span></li>` : ''
    }</ul>`;
  };

  // Organisation names are always written next to the logo, so the image is decorative.
  const logoTile = (src, size = 48) =>
    src
      ? `<span class="logo-tile" style="--size:${size}px"><img src="${esc(src)}" alt="" width="${size}" height="${size}" decoding="async"></span>`
      : '';

  const externalAttrs = (url) => (/^https?:/i.test(url) ? ' target="_blank" rel="noopener noreferrer"' : '');

  const timeRange = (start, end) => {
    const a = `<time datetime="${esc(Site.isoYM(start))}">${esc(Site.formatYM(start))}</time>`;
    if (!end || end === start) return a;
    const b = end === 'present' ? 'Present' : `<time datetime="${esc(Site.isoYM(end))}">${esc(Site.formatYM(end))}</time>`;
    return `${a} – ${b}`;
  };

  /* ---------------------------------------------------------------------------
     Hero (static in index.html). Only the CV button can change: when a PDF is
     configured it becomes a download link of the same size (no layout shift).
     ------------------------------------------------------------------------ */
  R.cvLink = (profile) =>
    `<a class="btn btn--ghost" href="${esc(Site.safeUrl(profile.cvPdf))}" download>${icon('download', 16)}Download CV</a>`;

  /* ---------------------------------------------------------------------------
     About
     ------------------------------------------------------------------------ */
  R.about = (profile) => {
    const facts = (profile.facts || [])
      .map((f) => `<div class="facts__row"><dt>${esc(f.label)}</dt><dd>${esc(f.value)}</dd></div>`)
      .join('');
    const languages = (profile.languages || []).length
      ? `<div class="facts__row"><dt>Languages</dt><dd>${profile.languages
          .map((l) => `${esc(l.name)}${l.level ? ` <span class="facts__muted">(${esc(l.level)})</span>` : ''}`)
          .join(', ')}</dd></div>`
      : '';
    const focus = (profile.focusAreas || [])
      .map(
        (f) => `
        <li class="focus-card reveal">
          <span class="focus-card__icon">${icon(f.icon, 20)}</span>
          <h4 class="focus-card__title">${esc(f.title)}</h4>
          <p class="focus-card__text">${md(f.text)}</p>
        </li>`
      )
      .join('');

    return `
      <div class="about">
        <div class="about__text reveal">
          ${(profile.about || []).map((p) => `<p>${md(p)}</p>`).join('')}
        </div>
        <aside class="about__card reveal" aria-label="Quick facts">
          ${
            profile.photo
              ? `<img class="about__photo" src="${esc(profile.photo)}"${
                  profile.photoSrcset
                    ? ` srcset="${esc(profile.photoSrcset)}" sizes="(max-width: 480px) 140px, (max-width: 960px) 148px, 400px"`
                    : ''
                } alt="Portrait of ${esc(profile.name)}" width="320" height="320" decoding="async">`
              : ''
          }
          <dl class="facts">${facts}${languages}</dl>
        </aside>
      </div>
      ${focus ? `<h3 class="subhead">What I do</h3><ul class="focus-grid">${focus}</ul>` : ''}`;
  };

  /* ---------------------------------------------------------------------------
     Experience
     ------------------------------------------------------------------------ */
  R.experience = (items, index) => `
    <ol class="timeline">
      ${items
        .map((x) => {
          const duration = Site.duration(x.start, x.end);
          const org = x.orgUrl
            ? `<a href="${esc(Site.safeUrl(x.orgUrl))}"${externalAttrs(x.orgUrl)}>${esc(x.org)}</a>`
            : esc(x.org);
          return `
          <li class="timeline__item reveal" id="exp-${esc(x.id)}">
            <span class="timeline__marker" aria-hidden="true"></span>
            <article class="xp-card card" data-flash>
              <header class="xp-card__head">
                ${logoTile(x.logo)}
                <div class="xp-card__title">
                  <h3>${esc(x.role)}</h3>
                  <p class="xp-card__org">${org}${x.orgNote ? `<span class="xp-card__note"> · ${esc(x.orgNote)}</span>` : ''}</p>
                </div>
                ${x.type ? `<span class="badge xp-card__type">${esc(x.type)}</span>` : ''}
              </header>
              <p class="meta">
                <span>${timeRange(x.start, x.end)}</span>
                ${duration ? `<span>${esc(duration)}</span>` : ''}
                ${x.location ? `<span>${icon('pin', 13)}${esc(x.location)}</span>` : ''}
              </p>
              ${x.summary ? `<p class="xp-card__summary">${md(x.summary)}</p>` : ''}
              ${bullets(x.bullets)}
              ${skillChips(x.skills, index)}
            </article>
          </li>`;
        })
        .join('')}
    </ol>`;

  /* ---------------------------------------------------------------------------
     Projects
     ------------------------------------------------------------------------ */
  R.projects = (projects, categories, index) => {
    const counts = {};
    projects.forEach((p) => (p.categories || []).forEach((c) => (counts[c] = (counts[c] || 0) + 1)));
    const usedCategories = categories.filter((c) => counts[c.id]);

    const filters = `
      <div class="filters" role="group" aria-label="Filter projects by area">
        <button type="button" class="filter" data-filter="all" aria-pressed="true">All<span class="filter__count">${projects.length}</span></button>
        ${usedCategories
          .map(
            (c) =>
              `<button type="button" class="filter" data-filter="${esc(c.id)}" aria-pressed="false">${esc(c.label)}<span class="filter__count">${counts[c.id]}</span></button>`
          )
          .join('')}
      </div>`;

    const cards = projects
      .map((p) => {
        const repo = (p.links || []).find((l) => l.icon === 'github');
        return `
        <li class="project-card card reveal" id="project-${esc(p.id)}" data-categories="${esc((p.categories || []).join(' '))}" data-flash>
          <div class="project-card__art art" aria-hidden="true">${R.glyph(p.glyph)}</div>
          <div class="project-card__body">
            <p class="project-card__kicker">${esc(join([p.context, p.period], ' · '))}</p>
            <h3 class="project-card__title">
              <button type="button" class="project-card__open" data-project-open="${esc(p.id)}" aria-haspopup="dialog">${esc(p.title)}</button>
            </h3>
            <p class="project-card__summary">${md(p.summary)}</p>
            ${skillChips(p.skills, index, 4)}
          </div>
          <div class="project-card__foot">
            ${p.type ? `<span class="badge">${esc(p.type)}</span>` : '<span></span>'}
            <span class="project-card__actions">
              ${
                repo
                  ? `<a class="project-card__repo" href="${esc(Site.safeUrl(repo.url))}" target="_blank" rel="noopener noreferrer" aria-label="${esc(p.title)}: source code on GitHub">${icon('github', 16)}</a>`
                  : ''
              }
              <span class="project-card__cta" aria-hidden="true">Details ${icon('arrowRight', 14)}</span>
            </span>
          </div>
        </li>`;
      })
      .join('');

    return `
      <div class="projects">
        ${filters}
        <p class="sr-only" role="status" data-project-status></p>
        <ul class="project-grid" data-project-grid>${cards}</ul>
      </div>`;
  };

  // Interactive views and figures (assets/js/viz.js). Missing module = text only.
  const dialogVisuals = (p) => {
    const V = Site.viz;
    if (!V) return '';
    // A project with stages can still show shared content (e.g. its test bench) above the tabs.
    if (p.stages?.length) return `<div class="dialog__visuals">${p.viz ? V.block({ viz: [].concat(p.viz) }) : ''}${V.stages(p.stages)}</div>`;
    const viz = [].concat(p.viz || []);
    if (!viz.length && !p.figures?.length) return '';
    return `<div class="dialog__visuals">${V.block({ viz, figures: p.figures })}</div>`;
  };

  R.projectDialog = (p, categories, index) => {
    const categoryLabels = (p.categories || [])
      .map((id) => categories.find((c) => c.id === id)?.label)
      .filter(Boolean);
    const links = (p.links || [])
      .map(
        (l) =>
          `<a class="btn btn--primary btn--sm" href="${esc(Site.safeUrl(l.url))}"${externalAttrs(l.url)}>${icon(l.icon, 16) || icon('external', 16)}${esc(l.label)}</a>`
      )
      .join('');

    return `
      <header class="dialog__head">
        <div class="dialog__art art" aria-hidden="true">${R.glyph(p.glyph)}</div>
        <button type="button" class="icon-btn dialog__close" data-dialog-close aria-label="Close project details">${icon('close', 18)}</button>
      </header>
      <div class="dialog__body">
        <p class="dialog__kicker">${esc(join([p.context, p.period], ' · '))}</p>
        <h2 class="dialog__title" id="dialog-title">${esc(p.title)}</h2>
        <div class="dialog__tags">
          ${p.type ? `<span class="badge">${esc(p.type)}</span>` : ''}
          ${categoryLabels.map((l) => `<span class="chip">${esc(l)}</span>`).join('')}
        </div>
        ${p.paper ? `<aside class="dialog__paper" aria-label="Publication">
          <p class="dialog__paper-lead">${icon('book', 15)}${md(p.paper.lead || 'Publication')}</p>
          <p class="dialog__paper-cite">${p.paper.url ? `<a href="${esc(Site.safeUrl(p.paper.url))}"${externalAttrs(p.paper.url)}>${esc(p.paper.title)}</a>` : esc(p.paper.title)}</p>
          <p class="dialog__paper-meta">${esc(join([p.paper.authors, p.paper.venue, p.paper.year], ' · '))}</p>
        </aside>` : ''}
        ${p.overview ? `<p class="dialog__lead">${md(p.overview)}</p>` : `<p class="dialog__lead">${md(p.summary)}</p>`}
        ${dialogVisuals(p)}
        ${p.contributions?.length ? `<h3 class="dialog__h">What I did</h3>${bullets(p.contributions)}` : ''}
        ${p.outcomes?.length ? `<h3 class="dialog__h">Outcomes</h3>${bullets(p.outcomes, 'check')}` : ''}
        ${p.skills?.length ? `<h3 class="dialog__h">Skills &amp; tools</h3>${skillChips(p.skills, index)}` : ''}
        ${links ? `<div class="dialog__links">${links}</div>` : ''}
      </div>`;
  };

  /* ---------------------------------------------------------------------------
     Skills
     ------------------------------------------------------------------------ */
  R.skills = (skills, index) => {
    const groups = (skills.groups || [])
      .map(
        (g) => `
        <section class="skill-group card reveal" aria-labelledby="skill-group-${esc(g.id)}">
          <h3 class="skill-group__title" id="skill-group-${esc(g.id)}">${icon(g.icon, 18)}${esc(g.title)}</h3>
          <ul class="skill-list">
            ${(g.items || [])
              .map((s) => {
                const count = index.evidence[s.id]?.length || 0;
                const logo = s.logo
                  ? `<img${s.logoMono ? ' class="logo--mono"' : ''} src="${esc(s.logo)}" alt="" width="18" height="18" decoding="async">`
                  : s.brand
                    ? Site.brand(s.brand, 18)
                    : s.icon
                      ? `<span class="skill__icon">${icon(s.icon, 16)}</span>`
                      : '';
                return count
                  ? `<li><button type="button" class="skill" data-skill="${esc(s.id)}" aria-pressed="false" aria-controls="skill-panel">${logo}<span>${esc(s.name)}</span><span class="skill__count" aria-hidden="true">${count}</span><span class="sr-only">, ${count} ${count === 1 ? 'entry' : 'entries'}</span></button></li>`
                  : `<li><span class="skill skill--static">${logo}<span>${esc(s.name)}</span></span></li>`;
              })
              .join('')}
          </ul>
        </section>`
      )
      .join('');

    return `
      <div class="skills">
        <div class="skills__groups">${groups}</div>
        <aside class="skills__panel card reveal" id="skill-panel" aria-label="Where this skill was applied" data-skill-panel></aside>
        <p class="sr-only" role="status" data-skill-status></p>
      </div>`;
  };

  const KIND = {
    experience: { label: 'Experience', icon: 'briefcase' },
    project: { label: 'Project', icon: 'folder' },
    education: { label: 'Education', icon: 'graduation' },
  };

  R.skillPanel = (skill, entries) => {
    if (!skill) {
      return `<p class="panel__empty">${icon('target', 18)}Select a skill to see where I have applied it.</p>`;
    }
    return `
      <p class="panel__kicker">Applied in ${entries.length} ${entries.length === 1 ? 'place' : 'places'}</p>
      <h3 class="panel__title">${esc(skill.name)}</h3>
      <ol class="evidence">
        ${entries
          .map(
            (e) => `
          <li>
            <a class="evidence__item" href="#${esc(e.anchor)}" data-evidence-link>
              <span class="evidence__icon">${icon(KIND[e.kind].icon, 16)}</span>
              <span class="evidence__text">
                <span class="evidence__title">${esc(e.title)}</span>
                <span class="evidence__sub">${esc(join([e.subtitle, e.period], ' · '))}</span>
              </span>
              <span class="evidence__kind">${KIND[e.kind].label}</span>
            </a>
          </li>`
          )
          .join('')}
      </ol>`;
  };

  /* ---------------------------------------------------------------------------
     Education, honours, certifications, publications
     ------------------------------------------------------------------------ */
  R.education = (content) => {
    const edu = (content.education || [])
      .map((e) => {
        const org = e.orgUrl ? `<a href="${esc(Site.safeUrl(e.orgUrl))}"${externalAttrs(e.orgUrl)}>${esc(e.org)}</a>` : esc(e.org);
        return `
        <li class="edu-card card reveal" id="edu-${esc(e.id)}" data-flash>
          <header class="edu-card__head">
            ${logoTile(e.logo)}
            <div>
              <h3>${esc(e.degree)}</h3>
              <p class="edu-card__org">${org}</p>
            </div>
          </header>
          <p class="meta">
            <span>${timeRange(e.start, e.end)}</span>
            ${e.location ? `<span>${icon('pin', 13)}${esc(e.location)}</span>` : ''}
          </p>
          ${e.grade ? `<p class="edu-card__grade">${icon('award', 15)}${esc(e.grade)}</p>` : ''}
          ${bullets(e.bullets)}
        </li>`;
      })
      .join('');

    const awards = (content.awards || [])
      .map(
        (a) => `
        <li class="honour card reveal">
          <span class="honour__icon">${icon(a.icon || 'award', 20)}</span>
          <div>
            <h4 class="honour__title">${esc(a.title)}</h4>
            <p class="honour__meta">${esc(join([a.issuer, a.date], ' · '))}</p>
          </div>
        </li>`
      )
      .join('');

    const certs = (content.certifications || [])
      .map(
        (c) => `
        <li class="list-row reveal">
          <span class="list-row__main">${
            c.logo
              ? `<img class="list-row__logo" src="${esc(c.logo)}" alt="" width="18" height="18" decoding="async">`
              : c.brand && Site.brand(c.brand, 18)
                ? `<span class="list-row__logo">${Site.brand(c.brand, 18)}</span>`
                : c.icon
                  ? `<span class="list-row__logo list-row__logo--icon">${icon(c.icon, 16)}</span>`
                  : ''
          }${c.url ? `<a href="${esc(Site.safeUrl(c.url))}"${externalAttrs(c.url)}>${esc(c.name)}</a>` : esc(c.name)}</span>
          <span class="list-row__meta">${esc(join([c.issuer, Site.formatYM(c.date)], ' · '))}</span>
        </li>`
      )
      .join('');

    const pubs = (content.publications || [])
      .map(
        (p) => `
        <li class="list-row reveal">
          <span class="list-row__main">${p.url ? `<a href="${esc(Site.safeUrl(p.url))}"${externalAttrs(p.url)}>${esc(p.title)}</a>` : esc(p.title)}</span>
          <span class="list-row__meta">${esc(join([p.authors, p.venue, p.year], ' · '))}</span>
        </li>`
      )
      .join('');

    return `
      <ol class="edu-list">${edu}</ol>
      ${awards ? `<h3 class="subhead">Honours &amp; awards</h3><ul class="honour-grid">${awards}</ul>` : ''}
      ${pubs ? `<h3 class="subhead">Publications</h3><ul class="list">${pubs}</ul>` : ''}
      ${certs ? `<h3 class="subhead">Certifications</h3><ul class="list">${certs}</ul>` : ''}`;
  };

  /* ---------------------------------------------------------------------------
     Contact
     ------------------------------------------------------------------------ */
  const prettyUrl = (url) => String(url).replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');

  R.contact = (profile) => {
    const rows = [
      profile.email && {
        icon: 'mail',
        label: 'Email',
        value: profile.email,
        href: `mailto:${profile.email}`,
        copy: profile.email,
      },
      profile.links?.linkedin && { icon: 'linkedin', label: 'LinkedIn', value: prettyUrl(profile.links.linkedin), href: profile.links.linkedin },
      profile.links?.github && { icon: 'github', label: 'GitHub', value: prettyUrl(profile.links.github), href: profile.links.github },
      // Non-breaking spaces keep the number on one line.
      profile.phone && { icon: 'phone', label: 'Phone', value: profile.phone.replace(/ /g, '\u00a0'), href: `tel:${profile.phone.replace(/[^\d+]/g, '')}` },
      profile.location && { icon: 'pin', label: 'Location', value: profile.location },
    ].filter(Boolean);

    return `
      <div class="contact card reveal">
        <div class="contact__intro">
          <p class="contact__text">Interested in working together, or want to talk about electric drives and motor control? I’ll be glad to hear from you.</p>
          <div class="contact__actions">
            ${profile.email ? `<a class="btn btn--primary" href="mailto:${esc(profile.email)}">${icon('mail', 16)}Email me</a>` : ''}
            ${
              profile.links?.linkedin
                ? `<a class="btn btn--ghost" href="${esc(Site.safeUrl(profile.links.linkedin))}" target="_blank" rel="noopener noreferrer">${icon('linkedin', 16)}Connect on LinkedIn</a>`
                : ''
            }
          </div>
        </div>
        <ul class="contact__list">
          ${rows
            .map(
              (r) => `
            <li class="contact-row">
              <span class="contact-row__icon">${icon(r.icon, 18)}</span>
              <span class="contact-row__body">
                <span class="contact-row__label">${esc(r.label)}</span>
                ${
                  r.href
                    ? `<a class="contact-row__value" href="${esc(Site.safeUrl(r.href))}"${externalAttrs(r.href)}>${esc(r.value)}</a>`
                    : `<span class="contact-row__value">${esc(r.value)}</span>`
                }
              </span>
              ${
                r.copy
                  ? `<button type="button" class="icon-btn contact-row__copy" data-copy="${esc(r.copy)}" aria-label="Copy ${esc(r.label.toLowerCase())} address">${icon('copy', 16)}</button>`
                  : ''
              }
            </li>`
            )
            .join('')}
        </ul>
      </div>`;
  };

  /* ---------------------------------------------------------------------------
     Generated SVG artwork (decorative, 320 x 160). Colours come from CSS.
     ------------------------------------------------------------------------ */
  const W = 320;
  const H = 160;
  const f = (n) => Math.round(n * 10) / 10;

  const grid = () => {
    let d = '';
    for (let x = 20; x < W; x += 20) d += `M${x} 0V${H}`;
    for (let y = 20; y < H; y += 20) d += `M0 ${y}H${W}`;
    return `<path class="g-grid" d="${d}"/>`;
  };

  const sinePath = (x0, x1, cy, amp, cycles, phase) => {
    const steps = 64;
    let d = '';
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const x = x0 + (x1 - x0) * t;
      const y = cy - amp * Math.sin(phase - 2 * Math.PI * cycles * t);
      d += `${i ? 'L' : 'M'}${f(x)} ${f(y)}`;
    }
    return d;
  };

  const GLYPHS = {
    phasors({ phases = 5 } = {}) {
      const cx = 84;
      const cy = 80;
      const r = 50;
      const base = 0.55;
      let out = `<circle class="g-axis" cx="${cx}" cy="${cy}" r="${r}"/><path class="g-axis g-dash" d="M${cx - r - 8} ${cy}H${cx + r + 8}M${cx} ${cy - r - 8}V${cy + r + 8}"/>`;
      for (let k = 0; k < phases; k++) {
        const a = base - (2 * Math.PI * k) / phases;
        const x = cx + r * Math.cos(a);
        const y = cy - r * Math.sin(a);
        const cls = `ph${(k % 9) + 1}`;
        out += `<path class="g-trace ${cls}" d="${sinePath(160, 304, cy, r, 1.25, a)}"/>`;
        out += `<path class="g-proj ${cls}" d="M${f(x)} ${f(y)}H160"/>`;
        out += `<path class="g-vec ${cls}" d="M${cx} ${cy}L${f(x)} ${f(y)}"/><circle class="g-dot ${cls}" cx="${f(x)}" cy="${f(y)}" r="2.6"/>`;
      }
      return out + `<path class="g-axis" d="M160 ${cy - r - 6}V${cy + r + 6}"/>`;
    },

    mpc() {
      const now = 176;
      const ref = 52;
      let past = '';
      for (let i = 0; i <= 40; i++) {
        const x = 20 + ((now - 20) * i) / 40;
        const y = ref + (118 - ref) * Math.exp(-i / 9) + 3 * Math.sin(i * 1.4) * Math.exp(-i / 18);
        past += `${i ? 'L' : 'M'}${f(x)} ${f(y)}`;
      }
      const y0 = ref + 2;
      let fan = '';
      [-34, -20, -9, 9, 20, 32, 44].forEach((dy) => {
        fan += `<path class="g-soft" d="M${now} ${y0}C${now + 40} ${y0} ${now + 70} ${y0 + dy * 0.6} 300 ${y0 + dy}"/>`;
      });
      let steps = 'M20 140';
      let level = 140;
      for (let x = 20; x < 300; x += 20) {
        level = x < now ? 140 - 14 * Math.exp(-(x - 20) / 50) - (x % 40 ? 4 : 0) : 132 + (x % 40 ? 3 : -3);
        steps += `V${f(level)}H${x + 20}`;
      }
      return `
        <path class="g-alt g-dash" d="M20 ${ref}H300"/>
        <path class="g-axis g-dash" d="M${now} 16V150"/>
        ${fan}
        <path class="g-main g-thick" d="M${now} ${y0}C${now + 40} ${y0} ${now + 70} ${ref} 300 ${ref}"/>
        <path class="g-main" d="${past}"/>
        <path class="g-alt" d="${steps}"/>
        <circle class="g-dot g-dot--main" cx="${now}" cy="${y0}" r="3.4"/>
        <text class="g-text" x="24" y="${ref - 6}">ref</text>
        <text class="g-text" x="${now + 5}" y="26">k</text>
        <text class="g-text" x="278" y="26">k+N</text>`;
    },

    chip() {
      const x = 46;
      const y = 34;
      const s = 92;
      let pins = '';
      for (let i = 0; i < 6; i++) {
        const p = 12 + i * 13.6;
        pins += `M${x + p} ${y - 10}V${y}M${x + p} ${y + s}V${y + s + 10}M${x - 10} ${y + p}H${x}`;
      }
      let traces = '';
      [0.3, 0.55, 0.75].forEach((duty, row) => {
        const base = y + 18 + row * 28;
        const pinY = y + 12 + (row * 2 + 1) * 13.6;
        let d = `M${x + s} ${f(pinY)}H182`;
        traces += `<path class="g-soft" d="${d}"/>`;
        d = `M190 ${base + 8}`;
        for (let c = 0; c < 4; c++) {
          const x0 = 190 + c * 28;
          const on = 28 * duty;
          d += `H${f(x0 + (28 - on) / 2)}V${base - 8}H${f(x0 + (28 + on) / 2)}V${base + 8}`;
        }
        d += 'H302';
        traces += `<path class="g-trace ph${row * 2 + 1}" d="${d}"/>`;
      });
      for (let i = 0; i < 6; i++) {
        const p = 12 + i * 13.6;
        pins += `M${x + s} ${y + p}H${x + s + 10}`;
      }
      return `
        <path class="g-axis" d="${pins}"/>
        <rect class="g-chip" x="${x}" y="${y}" width="${s}" height="${s}" rx="6"/>
        <rect class="g-axis" x="${x + 18}" y="${y + 18}" width="${s - 36}" height="${s - 36}" rx="3"/>
        <text class="g-text g-text--center" x="${x + s / 2}" y="${y + s / 2 + 4}">C2000</text>
        ${traces}`;
    },

    blocks() {
      const box = (x, label, cls = 'g-box') =>
        `<rect class="${cls}" x="${x}" y="58" width="56" height="40" rx="5"/><text class="g-text g-text--center" x="${x + 28}" y="82">${label}</text>`;
      const arrow = (x1, x2, y = 78) => `<path class="g-main" d="M${x1} ${y}H${x2 - 6}"/><path class="g-fill" d="M${x2} ${y}l-7 -4v8z"/>`;
      return `
        <circle class="g-box" cx="40" cy="78" r="12"/><path class="g-axis" d="M34 78h12M40 72v12"/>
        <text class="g-text" x="6" y="64">ref</text>
        ${arrow(52, 66)}
        <rect class="g-box g-box--main" x="66" y="52" width="72" height="52" rx="5"/>
        <text class="g-text g-text--center" x="102" y="74">FOC-PI</text>
        <text class="g-text g-text--center" x="102" y="90">MPC</text>
        ${arrow(138, 150)}
        ${box(150, 'VSC')}
        ${arrow(206, 226)}
        <circle class="g-box" cx="254" cy="78" r="22"/><text class="g-text g-text--center" x="254" y="82">M</text>
        <path class="g-trace ph2" d="${sinePath(280, 314, 78, 7, 1.5, 0)}"/>
        <path class="g-alt" d="M254 100V132H40V96"/><path class="g-fill g-fill--alt" d="M40 90l-4 7h8z"/>
        <text class="g-text" x="120" y="146">i, ω feedback</text>`;
    },

    inverter({ legs = 5 } = {}) {
      const top = 30;
      const bottom = 130;
      let out = `<path class="g-main g-thick" d="M40 ${top}H260"/><path class="g-alt g-thick" d="M40 ${bottom}H260"/>`;
      out += `<text class="g-text" x="14" y="${top + 4}">+</text><text class="g-text" x="14" y="${bottom + 4}">−</text>`;
      const pitch = legs > 3 ? 44 : 64;
      const x0 = legs > 3 ? 70 : 86;
      for (let k = 0; k < legs; k++) {
        const x = x0 + k * pitch;
        const mid = (top + bottom) / 2;
        out += `<path class="g-axis" d="M${x} ${top}V${top + 14}M${x} ${mid - 14}V${mid + 14}M${x} ${bottom - 14}V${bottom}"/>`;
        out += `<rect class="g-switch" x="${x - 7}" y="${top + 14}" width="14" height="22" rx="3"/>`;
        out += `<rect class="g-switch" x="${x - 7}" y="${bottom - 36}" width="14" height="22" rx="3"/>`;
        out += `<path class="g-trace ph${k + 1}" d="M${x} ${mid}H${x + 18}"/><circle class="g-dot ph${k + 1}" cx="${x}" cy="${mid}" r="2.8"/>`;
      }
      return out + `<path class="g-soft" d="${sinePath(276, 312, 80, 16, 1, 0)}"/>`;
    },

    battery() {
      let out = '';
      const cols = 9;
      const rows = 4;
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const x = 28 + c * 30;
          const y = 26 + r * 28;
          const dx = (c - (cols - 1) / 2) / (cols / 2);
          const dy = (r - (rows - 1) / 2) / (rows / 2);
          const heat = Math.max(1, Math.min(5, Math.round(5 - 3.2 * Math.sqrt(dx * dx + dy * dy))));
          out += `<rect class="g-cell heat-${heat}" x="${x}" y="${y}" width="24" height="20" rx="4"/>`;
        }
      }
      return out + `<path class="g-axis" d="M28 140H292"/><text class="g-text" x="28" y="154">cool</text><text class="g-text" x="268" y="154">hot</text>`;
    },

    spring() {
      let zig = 'M110 36';
      const n = 9;
      for (let i = 1; i <= n; i++) {
        const y = 36 + (88 * i) / (n + 1);
        zig += `L${i % 2 ? 128 : 92} ${f(y)}`;
      }
      zig += 'L110 124';
      return `
        <rect class="g-box g-box--main" x="56" y="20" width="148" height="14" rx="3"/>
        <rect class="g-box" x="56" y="126" width="148" height="14" rx="3"/>
        <path class="g-main g-thick" d="${zig}"/>
        <rect class="g-box" x="158" y="62" width="22" height="50" rx="3"/>
        <path class="g-alt g-thick" d="M169 34V62M169 112V126"/>
        <path class="g-axis" d="M226 30V130"/>
        <path class="g-trace ph2" d="${sinePath(226, 306, 80, 30, 1.5, 0)}"/>
        <text class="g-text" x="232" y="26">x(t)</text>`;
    },

    // Two meshing gears and the torsional vibration they excite: fixed tuning
    // (dashed) against the damped response (solid).
    gear() {
      const gearPath = (cx, cy, rRoot, rTip, teeth, rot = 0) => {
        const step = (2 * Math.PI) / teeth;
        let d = '';
        for (let i = 0; i < teeth; i++) {
          const a = rot + i * step;
          const pts = [
            [rRoot, a],
            [rTip, a + step * 0.18],
            [rTip, a + step * 0.48],
            [rRoot, a + step * 0.66],
          ];
          pts.forEach(([r, t], j) => {
            d += `${i === 0 && j === 0 ? 'M' : 'L'}${f(cx + r * Math.cos(t))} ${f(cy + r * Math.sin(t))}`;
          });
        }
        return `${d}Z`;
      };
      const decay = (amp, rate) => {
        let d = '';
        for (let i = 0; i <= 80; i++) {
          const t = i / 80;
          const y = 80 - amp * Math.exp(-rate * t) * Math.sin(2 * Math.PI * 4.5 * t);
          d += `${i ? 'L' : 'M'}${f(200 + 104 * t)} ${f(y)}`;
        }
        return d;
      };
      return `
        <path class="g-box g-box--main" d="${gearPath(74, 80, 38, 47, 16)}"/>
        <circle class="g-axis" cx="74" cy="80" r="9"/>
        <path class="g-box" d="${gearPath(144, 80, 20, 29, 9, 0.21)}"/>
        <circle class="g-axis" cx="144" cy="80" r="6"/>
        <path class="g-axis" d="M200 30V130M200 80H306"/>
        <path class="g-soft g-dash" d="${decay(34, 0.25)}"/>
        <path class="g-trace ph2" d="${decay(34, 4)}"/>
        <text class="g-text" x="206" y="26">TE(t)</text>`;
    },

    // Five-phase open-end winding: the same topology as the dialog diagram, in miniature.
    oew() {
      const legs = [140, 200, 260, 320, 380];
      const swc = (x, y) => `<rect class="g-switch" x="${x - 7}" y="${y}" width="14" height="24" rx="3"/>`;
      let out = '<path class="g-main g-thick" d="M40 20H410M40 270H410M40 20V270"/><path class="g-alt g-thick" d="M70 112H410M70 178H410M70 112V178"/>';
      out += '<path class="g-axis" d="M40 145H50M58 145H70M51 131V159M58 138V152"/>';
      legs.forEach((x, k) => {
        out += `<path class="g-axis" d="M${x} 20V26M${x} 50V84M${x} 108V112M${x} 178V182M${x} 206V240M${x} 264V270"/>`;
        out += swc(x, 26) + swc(x, 84) + swc(x, 182) + swc(x, 240);
        const xw = x + 18;
        let c = `M${x} 67H${xw}V132`;
        for (let i = 0; i < 4; i++) c += 'c10 0 10 8 0 8';
        c += `V223H${x}`;
        out += `<path class="g-trace g-thick ph${k + 1}" d="${c}"/><circle class="g-dot ph${k + 1}" cx="${x}" cy="67" r="4"/><circle class="g-dot ph${k + 1}" cx="${x}" cy="223" r="4"/>`;
      });
      return `<g transform="translate(36 0) scale(0.55)">${out}</g>`;
    },

    // Race car seen from above: four in-wheel motors, converters and the battery (as in the EV model).
    car() {
      const corners = [[100, 26, 82], [330, 26, 103], [100, 196, 168], [330, 196, 147]];
      let out = '<path class="g-axis" d="' + corners.map(([x, y, yb]) => { const ye = y < 100 ? y + 28 : y; return `M${x + 14} ${ye}L${x + 22} ${yb}M${x + 42} ${ye}L${x + 34} ${yb}`; }).join('') + '"/>';
      out += '<path class="g-box g-box--main" d="M66 104L118 96L148 80L300 80L322 98L420 116Q434 125 420 134L322 152L300 170L148 170L118 154L66 146Z"/>';
      out += '<rect class="g-box" x="34" y="58" width="22" height="134" rx="4"/><rect class="g-box" x="424" y="64" width="20" height="122" rx="4"/>';
      out += '<ellipse class="g-box" cx="284" cy="125" rx="16" ry="10"/>';
      corners.forEach(([x, y], i) => {
        out += `<rect class="g-box" x="${x}" y="${y}" width="56" height="28" rx="7"/>`;
        out += `<circle class="g-dot ph${[1, 3, 5, 7][i]}" cx="${x + 18}" cy="${y + 14}" r="8"/><rect class="g-switch" x="${x + 36}" y="${y + 8}" width="12" height="12" rx="2"/>`;
      });
      [[158, 86], [158, 146], [270, 86], [270, 146]].forEach(([x, y]) => (out += `<rect class="g-chip" x="${x}" y="${y}" width="34" height="18" rx="4"/>`));
      for (let r = 0; r < 3; r++) for (let c = 0; c < 5; c++) out += `<rect class="g-cell heat-${2 + ((r + c) % 3)}" x="${200 + c * 11}" y="${106 + r * 13}" width="9" height="11" rx="2"/>`;
      out += '<path class="g-main g-dash" d="M450 125h18"/><path class="g-fill" d="M478 125l-9 -5v10z"/>';
      return `<g transform="translate(7 0) scale(0.64)">${out}</g>`;
    },

    // Interface board: sensing on one side, PWM crossing an isolation barrier.
    pcb() {
      let pads = '';
      for (let i = 0; i < 7; i++) pads += `<circle class="g-axis" cx="${40 + i * 12}" cy="128" r="3"/>`;
      let pwm = '';
      [0.35, 0.6].forEach((duty, row) => {
        const base = 58 + row * 40;
        let d = `M176 ${base + 8}`;
        for (let c = 0; c < 4; c++) {
          const x0 = 176 + c * 30;
          const on = 30 * duty;
          d += `H${f(x0 + (30 - on) / 2)}V${base - 8}H${f(x0 + (30 + on) / 2)}V${base + 8}`;
        }
        pwm += `<path class="g-trace ph${row * 2 + 1}" d="${d}H300"/>`;
      });
      return `
        <rect class="g-box" x="20" y="22" width="284" height="120" rx="8"/>
        <rect class="g-chip" x="40" y="44" width="54" height="42" rx="4"/>
        <text class="g-text g-text--center" x="67" y="69">ADC</text>
        <path class="g-trace ph2" d="${sinePath(36, 150, 104, 9, 1.5, 0)}"/>
        <path class="g-soft" d="M94 56H150M94 74H150"/>
        <path class="g-alt g-dash g-thick" d="M162 30V134"/>
        <text class="g-text" x="168" y="134">isolated</text>
        ${pwm}
        ${pads}`;
    },
  };

  R.glyph = (spec) => {
    const name = spec?.name;
    const draw = GLYPHS[name];
    if (!draw) return '';
    return `<svg class="glyph" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid meet" focusable="false">${grid()}${draw(spec)}</svg>`;
  };
})();
