/* =============================================================================
   MAIN: bootstrap
   Deferred scripts run after the document is parsed, so the DOM is ready here.
   1. Wire behaviour that does not depend on rendered content (theme, header,
      nav, anchors, print, hero visualisation).
   2. Render each section from SITE_CONTENT, yielding to the browser between
      sections so no single task blocks the main thread for long. When the URL
      has a #fragment everything renders at once so the jump lands exactly.
   3. Wire behaviour that needs the rendered content, then honour the fragment.
   Every step is isolated: a failing script or bad data never blanks the page.
   ========================================================================== */
(function () {
  'use strict';

  const Site = window.Site || {};
  const content = window.SITE_CONTENT;
  const R = Site.render || {};
  const UI = Site.ui || {};

  /** Runs one step in isolation. Returns true when it completed. */
  const run = (label, fn) => {
    if (typeof fn !== 'function') {
      console.error(`[site] "${label}" is unavailable (did a script fail to load?)`);
      return false;
    }
    try {
      fn();
      return true;
    } catch (error) {
      console.error(`[site] "${label}" failed`, error);
      return false;
    }
  };

  // 1. Content-independent behaviour
  run('theme', UI.initTheme);
  run('scroll', UI.initScroll);
  run('nav', UI.initNav);
  run('anchors', UI.initAnchors);
  run('print', UI.initPrint);
  run('scope', () => Site.initScope(document.querySelector('[data-scope]')));

  if (!content) {
    console.error('[site] SITE_CONTENT is missing: check data/content.js');
    return;
  }

  const profile = content.profile || {};
  let index = { byId: Object.create(null), evidence: Object.create(null) };
  run('skill index', () => {
    index = R.buildSkillIndex(content);
  });

  const hideSection = (id) => {
    const section = document.getElementById(id);
    if (section) section.hidden = true;
    const link = document.querySelector(`.site-nav__list a[href="#${id}"]`);
    if (link && link.parentElement) link.parentElement.hidden = true;
  };

  const mount = (name, build) => {
    const host = document.querySelector(`[data-render="${name}"]`);
    if (host) host.innerHTML = build();
  };

  // Each job renders one section, or hides it (and its nav link) when its data is empty.
  const has = (list) => Array.isArray(list) && list.length > 0;
  const jobs = [
    ['about', () => mount('about', () => R.about(profile))],
    ['experience', () => (has(content.experience) ? mount('experience', () => R.experience(content.experience, index)) : hideSection('experience'))],
    ['projects', () => (has(content.projects) ? mount('projects', () => R.projects(content.projects, content.projectCategories || [], index)) : hideSection('projects'))],
    ['skills', () => (has(content.skills && content.skills.groups) ? mount('skills', () => R.skills(content.skills, index)) : hideSection('skills'))],
    ['education', () => (has(content.education) || has(content.awards) ? mount('education', () => R.education(content)) : hideSection('education'))],
    ['contact', () => mount('contact', () => R.contact(profile))],
  ];

  const yieldToBrowser = () =>
    window.scheduler && typeof window.scheduler.yield === 'function'
      ? window.scheduler.yield()
      : new Promise((resolve) => window.setTimeout(resolve, 0));

  const finish = () => {
    // 3. Content-dependent behaviour
    run('cv', () => {
      const button = document.querySelector('[data-cv-button]');
      if (button && profile.cvPdf) button.outerHTML = R.cvLink(profile);
    });
    run('scrollspy', UI.initScrollSpy);
    // If the reveal cannot start, show everything rather than leave it invisible.
    if (!run('reveal', UI.initReveal)) {
      document.querySelectorAll('.reveal').forEach((el) => el.classList.add('is-visible'));
    }
    run('projects', UI.initProjects);
    run('dialog', () => UI.initDialog(content, index));
    run('skills', () => UI.initSkills(content, index));
    run('copy', UI.initCopy);
    run('footer', () => UI.initFooter(content));

    // Content was injected after the browser tried to honour the URL fragment,
    // so re-apply it now that the target exists.
    run('hash', () => {
      const id = decodeURIComponent(location.hash.slice(1));
      if (!id) return;
      const target = document.getElementById(id);
      if (target) {
        const block = id.indexOf('project-') === 0 ? 'center' : 'start';
        target.classList.add('is-visible');
        target.scrollIntoView({ block, behavior: 'instant' });
        // Late web fonts / images can reflow the content above the target:
        // re-align once they are in, unless the visitor has scrolled meanwhile.
        let userMoved = false;
        const moved = () => {
          userMoved = true;
        };
        ['wheel', 'touchstart', 'keydown', 'pointerdown'].forEach((type) => window.addEventListener(type, moved, { once: true, passive: true }));
        const realign = () => {
          if (!userMoved) target.scrollIntoView({ block, behavior: 'instant' });
        };
        if (document.fonts && document.fonts.ready) document.fonts.ready.then(realign);
        if (document.readyState === 'complete') realign();
        else window.addEventListener('load', realign, { once: true });
      }
      if (UI.openFromHash) UI.openFromHash();
    });
  };

  // 2. Render
  if (location.hash.length > 1) {
    if (UI.fullLayout) UI.fullLayout();
    jobs.forEach(([label, job]) => run(`render ${label}`, job));
    finish();
  } else {
    (async () => {
      for (const [label, job] of jobs) {
        run(`render ${label}`, job);
        await yieldToBrowser();
      }
      finish();
    })();
  }
})();
