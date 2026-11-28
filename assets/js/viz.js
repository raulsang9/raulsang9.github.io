/* =============================================================================
   VIZ: interactive figures for the project dialog
   -----------------------------------------------------------------------------
   Pure functions that turn the `stages`, `viz` and `figures` fields of a
   project (data/content.js) into HTML, plus one delegated event handler that
   makes them interactive. The initial state is rendered in the markup, so
   everything is readable without any extra JavaScript.

   viz types
   - { type: 'chart', label, views: [{ label, caption, unit, max, ref, bars }] }
       Horizontal bar chart; several views switch with a segmented control.
       bars: [{ label, value, display?, accent? }], ref: { value, label }.
   - { type: 'diagram', svg, label, parts: [{ id, label, text }] }
       Block diagram drawn by DIAGRAMS[svg]; every element tagged with
       data-part="<id>" highlights when its part is selected (chips or click).
   Diagrams and the dialog artwork are always dark (scope palette), like the
   hero oscilloscope; charts and text follow the light/dark theme.
   ========================================================================== */
(function () {
  'use strict';

  const Site = window.Site || (window.Site = {});
  const esc = (v) => (Site.esc ? Site.esc(v) : String(v));
  const md = (v) => (Site.md ? Site.md(v) : esc(v));
  const V = {};
  let uid = 0;
  const nextId = (prefix) => `${prefix}-${++uid}`;

  const cssEsc = (v) => (window.CSS && CSS.escape ? CSS.escape(v) : String(v).replace(/["\\]/g, '\\$&'));
  const reEsc = (v) => String(v).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const safeSrc = (v) => esc(Site.safeUrl ? Site.safeUrl(v) : v);

  const list = (items) => (items && items.length ? `<ul class="bullets">${items.map((t) => `<li>${md(t)}</li>`).join('')}</ul>` : '');

  /* ---------------------------------------------------------------------------
     Segmented control (shared by charts)
     ------------------------------------------------------------------------ */
  const segmented = (labels, group) =>
    labels.length > 1
      ? `<div class="viz__seg" role="group" aria-label="${esc(group)}">${labels
          .map((l, i) => `<button type="button" class="viz__seg-btn" data-seg="${i}" aria-pressed="${i === 0}">${esc(l)}</button>`)
          .join('')}</div>`
      : '';

  /* ---------------------------------------------------------------------------
     Bar chart
     ------------------------------------------------------------------------ */
  // "%" and "°" attach to the number; other units take a space (5.49%, 93.8°, 2.77 kHz).
  const unit = (u) => (!u ? '' : u === '%' || u === '°' ? u : ` ${u}`);

  V.chart = (spec) => {
    const views = (spec.views || []).filter((v) => v && Array.isArray(v.bars) && v.bars.length);
    if (!views.length) return '';
    const accentLabel = spec.accentLabel === undefined ? 'proposed method' : spec.accentLabel;
    const panels = views
      .map((v, i) => {
        const max = v.max || Math.max(...v.bars.map((b) => Number(b.value) || 0), v.ref ? v.ref.value : 0) * 1.08 || 1;
        const pct = (x) => Math.max(0, Math.min(100, (x / max) * 100)).toFixed(1);
        const rows = v.bars
          .map(
            (b) => `
            <li class="vbar${b.accent ? ' vbar--accent' : ''}">
              <span class="vbar__label">${esc(b.label)}</span>
              <span class="vbar__track">
                <span class="vbar__fill" style="--w:${pct(b.value)}%"></span>
                ${v.ref ? `<span class="vbar__ref" style="--x:${pct(v.ref.value)}%" aria-hidden="true"></span>` : ''}
              </span>
              <span class="vbar__value">${esc(b.display || `${b.value}${unit(v.unit)}`)}</span>
            </li>`
          )
          .join('');
        return `
          <div class="vchart__view" data-view="${i}"${i ? ' hidden' : ''}>
            ${v.caption ? `<p class="vchart__caption">${md(v.caption)}</p>` : ''}
            <ul class="vchart__bars">${rows}</ul>
            ${
              accentLabel && v.bars.some((b) => b.accent)
                ? `<p class="vchart__legend"><span class="vchart__accent-key" aria-hidden="true"></span>Highlighted: ${esc(accentLabel)}</p>`
                : ''
            }
            ${v.ref ? `<p class="vchart__legend"><span class="vchart__ref-key" aria-hidden="true"></span>${esc(v.ref.label)}</p>` : ''}
            ${v.note ? `<p class="viz__note">${md(v.note)}</p>` : ''}
          </div>`;
      })
      .join('');
    return `
      <figure class="viz viz--chart" data-viz="chart">
        ${spec.label ? `<figcaption class="viz__title">${esc(spec.label)}</figcaption>` : ''}
        ${segmented(views.map((v) => v.label), spec.label || 'Chart view')}
        ${panels}
      </figure>`;
  };

  /* ---------------------------------------------------------------------------
     Block diagrams (viewBox 480 wide). Helpers keep every builder declarative.
     ------------------------------------------------------------------------ */
  const box = (part, x, y, w, h, title, sub, extra = '') => `
    <g class="d-node" data-part="${part}">
      <rect class="d-box" x="${x}" y="${y}" width="${w}" height="${h}" rx="7"/>
      <text class="d-title" x="${x + w / 2}" y="${y + h / 2 + (sub ? -3 : 5)}">${title}</text>
      ${sub ? `<text class="d-sub" x="${x + w / 2}" y="${y + h / 2 + 13}">${sub}</text>` : ''}
      ${extra}
    </g>`;
  const wire = (d, cls = '') => `<path class="d-wire ${cls}" d="${d}"/>`;
  const arrow = (x, y, dir = 'right') => {
    const r = { right: `M${x} ${y}l-7 -4v8z`, left: `M${x} ${y}l7 -4v8z`, down: `M${x} ${y}l-4 -7h8z`, up: `M${x} ${y}l-4 7h8z` };
    return `<path class="d-head" d="${r[dir]}"/>`;
  };
  const label = (x, y, text, cls = '') => `<text class="d-label ${cls}" x="${x}" y="${y}">${text}</text>`;
  const coil = (x0, x1, y, cls) => {
    const n = 4;
    const w = (x1 - x0) / n;
    let d = `M${x0} ${y}`;
    for (let i = 0; i < n; i++) d += `c0 -12 ${w} -12 ${w} 0`;
    return `<path class="d-coil ${cls}" d="${d}"/>`;
  };

  const DIAGRAMS = {
    // Race EV seen from above: four in-wheel nine-phase drives.
    ev() {
      const wheel = (x, y) => `<rect class="d-box d-tyre" x="${x}" y="${y}" width="56" height="26" rx="6"/>`;
      const motor = (cx, cy) => `<circle class="d-box" cx="${cx}" cy="${cy}" r="15"/><text class="d-sub" x="${cx}" y="${cy + 4}">9φ</text>`;
      const vsc = (x, y) => `<rect class="d-box" x="${x}" y="${y}" width="34" height="20" rx="4"/><text class="d-sub" x="${x + 17}" y="${y + 14}">VSC</text>`;
      return `
        <g class="d-node" data-part="data">
          <rect class="d-box" x="6" y="8" width="104" height="34" rx="7"/>
          <text class="d-sub" x="58" y="29">Track data</text>
        </g>
        ${wire('M110 25H200V64', 'd-wire--dash')}
        <g class="d-node" data-part="vehicle">
          <rect class="d-box d-body" x="84" y="64" width="312" height="132" rx="54"/>
          <path class="d-wire d-wire--dash" d="M408 130h50"/>${arrow(466, 130)}
          <text class="d-label" x="412" y="120">heading</text>
        </g>
        <g class="d-node" data-part="tyres">${wheel(114, 38)}${wheel(310, 38)}${wheel(114, 196)}${wheel(310, 196)}</g>
        <g class="d-node" data-part="motors">${motor(142, 86)}${motor(338, 86)}${motor(142, 174)}${motor(338, 174)}</g>
        <g class="d-node" data-part="converter">${vsc(170, 76)}${vsc(276, 76)}${vsc(170, 164)}${vsc(276, 164)}</g>
        ${box('battery', 196, 108, 78, 44, 'Battery', '132s5p')}
        ${box('vcu', 290, 112, 52, 36, 'VCU')}
        ${wire('M235 108V96H204M235 108V96H276M235 152V164H204M235 152V164H276', 'd-wire--thin')}`;
    },

    // Nine-phase bench (Lab 32, University of Málaga) with its Q2A load.
    bench9() {
      return `
        ${box('dsp', 8, 96, 84, 48, 'DSP', 'F28388D')}
        ${wire('M50 96V46H124')}${arrow(124, 46)}
        ${wire('M50 144V194H124')}${arrow(124, 194)}
        ${box('vsc', 124, 24, 108, 44, '3× SiC VSC', 'nine phases')}
        ${wire('M232 46H376')}${arrow(376, 46)}
        ${label(304, 40, '9 phases', 'd-label--c')}
        ${box('pmsm', 376, 24, 96, 44, 'PMSM', 'nine-phase')}
        ${box('dc', 252, 96, 96, 40, 'DC source')}
        ${wire('M300 96V80H180V68', 'd-wire--dash')}
        <g class="d-node" data-part="shaft">
          <path class="d-shaft" d="M424 68V172"/>
          <text class="d-label" x="432" y="124">shaft</text>
        </g>
        ${box('board', 124, 172, 108, 44, 'Opto board', 'isolated I/O')}
        ${wire('M232 194H252')}${arrow(252, 194)}
        ${box('q2a', 252, 172, 100, 44, 'Q2A drive', 'Omron')}
        ${wire('M352 194H376')}${arrow(376, 194)}
        ${box('im', 376, 172, 96, 44, 'Induction', '15 kW · 3φ')}
        ${box('brake', 244, 232, 116, 26, 'Braking unit')}
        ${wire('M302 216V232', 'd-wire--dash')}`;
    },

    // Five-phase open-end winding: two inverters, one DC source.
    oew() {
      let windings = '';
      for (let k = 0; k < 5; k++) {
        const y = 70 + k * 26;
        windings += `${wire(`M134 ${y}H196`)}${coil(196, 284, y, `ph${k + 1}`)}${wire(`M284 ${y}H346`)}`;
        windings += `<circle class="d-dot" cx="134" cy="${y}" r="3"/><circle class="d-dot" cx="346" cy="${y}" r="3"/>`;
        windings += `<text class="d-label d-label--c ph-text ph${k + 1}" x="240" y="${y - 10}">${'abcde'[k]}</text>`;
      }
      return `
        <g class="d-node" data-part="dc">
          <path class="d-rail" d="M20 24H460"/><path class="d-rail d-rail--neg" d="M20 222H460"/>
          <text class="d-label" x="24" y="18">+ Vdc</text><text class="d-label" x="24" y="240">−</text>
        </g>
        ${wire('M82 24V50M82 196V222M398 24V50M398 196V222')}
        ${box('vsc1', 30, 50, 104, 146, 'Inverter 1', 'five legs')}
        ${box('vsc2', 346, 50, 104, 146, 'Inverter 2', 'five legs')}
        <g class="d-node" data-part="windings">${windings}<text class="d-sub" x="240" y="204">open-end windings</text></g>`;
    },

    // Interface boards of the gearbox bench.
    pcb() {
      const row1 = [
        ['sensor', 'LEM', 'sensor'],
        ['diff', 'Diff. amp', 'OPA2197'],
        ['filter', 'Filter', '8th order'],
        ['gain', 'Gain', '×2 / ×4'],
        ['adc', 'ADC', '16-bit'],
      ];
      let out = `<text class="d-label" x="8" y="16">CURRENT SENSING</text><text class="d-label" x="8" y="136">PWM ISOLATION</text>`;
      row1.forEach(([id, t, s], i) => {
        const x = 6 + i * 95;
        out += box(id, x, 26, 82, 46, t, s);
        if (i) out += wire(`M${x - 13} 49H${x}`) + arrow(x, 49);
      });
      out += box('pwm', 6, 148, 120, 46, 'PWM + gate-kill', '14 channels');
      out += wire('M126 171H172') + arrow(172, 171);
      out += `<path class="d-barrier" d="M240 138V148M240 194V206"/>`;
      out += box('iso', 172, 148, 136, 46, 'Digital isolators', '±100 kV/µs');
      out += wire('M308 171H354') + arrow(354, 171);
      out += box('inv', 354, 148, 120, 46, '2 inverters', 'Infineon');
      return out;
    },

    // Gearbox vibration bench.
    gearbox() {
      const gears = `<circle class="d-gear" cx="212" cy="110" r="30"/><circle class="d-gear" cx="262" cy="110" r="20"/>`;
      return `
        ${box('control', 140, 6, 200, 34, 'dSPACE MicroLabBox II')}
        ${wire('M180 40V70H66V84M300 40V70H404V84', 'd-wire--dash')}
        ${box('motor1', 16, 84, 100, 56, 'Motor 1', 'speed control')}
        ${wire('M116 112H170', 'd-shaft d-shaft--h')}
        <g class="d-node" data-part="gearbox">
          <rect class="d-box" x="170" y="62" width="130" height="96" rx="8"/>
          ${gears}
          <text class="d-sub" x="235" y="152">gearbox</text>
        </g>
        ${wire('M300 112H354', 'd-shaft d-shaft--h')}
        ${box('motor2', 354, 84, 110, 56, 'Motor 2', 'PMSM transducer')}
        ${box('pcbs', 140, 182, 200, 32, 'Interface PCBs')}
        ${wire('M180 182V170H66V140M300 182V170H404V140', 'd-wire--dash')}`;
    },

    // Electric Drive Simulator architecture.
    simulator() {
      return `
        <g class="d-node" data-part="params">
          <rect class="d-box" x="6" y="20" width="104" height="180" rx="8"/>
          <text class="d-title" x="58" y="44">Parameters</text>
          ${['Motor', 'Control', 'Converter', 'Sensors', 'Vectors'].map((t, i) => `<text class="d-sub" x="58" y="${72 + i * 24}">${t}</text>`).join('')}
        </g>
        ${wire('M110 110H132')}${arrow(132, 110)}
        <rect class="d-frame" x="132" y="10" width="226" height="200" rx="10"/>
        <text class="d-label" x="142" y="26">SIMULINK MODEL</text>
        ${box('control', 146, 34, 198, 44, 'Control', 'MPC · VV-MPC · FOC-PI · V/f')}
        ${wire('M245 78V92')}${arrow(245, 92, 'down')}
        ${box('vsc', 146, 92, 198, 44, 'Converter', 'star · open-end · SEW')}
        ${wire('M245 136V150')}${arrow(245, 150, 'down')}
        ${box('machine', 146, 150, 198, 44, 'Machine', '5 · 6 · 7 · 9 phases')}
        ${wire('M358 110H378')}${arrow(378, 110)}
        <g class="d-node" data-part="results">
          <rect class="d-box" x="378" y="20" width="96" height="180" rx="8"/>
          <text class="d-title" x="426" y="44">Results</text>
          ${['Metrics', 'FFT / THD', 'Plots'].map((t, i) => `<text class="d-sub" x="426" y="${80 + i * 30}">${t}</text>`).join('')}
        </g>`;
    },
  };

  const HEIGHTS = { ev: 232, bench9: 262, oew: 248, pcb: 204, gearbox: 220, simulator: 214 };

  V.diagram = (spec) => {
    const draw = DIAGRAMS[spec.svg];
    if (!draw) return '';
    const parts = spec.parts || [];
    const ids = new Set(parts.map((p) => p.id));
    const first = parts[0] ? parts[0].id : '';
    // Elements of undescribed parts stay visible but are not interactive.
    const svg = draw()
      .replace(/data-part="([^"]+)"/g, (m, id) => (ids.has(id) ? m : `data-part-off="${id}"`))
      .replace(new RegExp(`data-part="${reEsc(first)}"`, 'g'), (m) => `${m} data-active`);
    return `
      <figure class="viz viz--diagram" data-viz="diagram">
        ${spec.label ? `<figcaption class="viz__title">${esc(spec.label)}</figcaption>` : ''}
        <div class="viz__screen">
          <svg class="diagram" viewBox="0 0 480 ${HEIGHTS[spec.svg] || 220}" role="img" aria-label="${esc(spec.alt || spec.label || 'Diagram')}" focusable="false">${svg}</svg>
        </div>
        <div class="viz__parts" role="group" aria-label="Select a component">
          ${parts
            .map(
              (p, i) =>
                `<button type="button" class="viz__part" data-part-btn="${esc(p.id)}" aria-pressed="${i === 0}">${esc(p.label)}</button>`
            )
            .join('')}
        </div>
        <div class="viz__info">
          ${parts
            .map(
              (p, i) =>
                `<div class="viz__info-item" data-part-info="${esc(p.id)}"${i ? ' hidden' : ''}><strong>${esc(p.label)}.</strong> ${md(p.text)}</div>`
            )
            .join('')}
        </div>
        <p class="viz__hint">Select a component to see what it does.</p>
      </figure>`;
  };

  /* ---------------------------------------------------------------------------
     Figures gallery
     ------------------------------------------------------------------------ */
  V.figures = (figures) =>
    figures && figures.length
      ? `<div class="vfigs">${figures
          .map(
            (f) => `
          <figure class="vfig${f.wide ? ' vfig--wide' : ''}">
            <a class="vfig__link" href="${safeSrc(f.src)}" target="_blank" rel="noopener" aria-label="Open full-size image: ${esc(f.alt)}">
              <img src="${safeSrc(f.src)}" width="${Number(f.w) || ''}" height="${Number(f.h) || ''}" alt="${esc(f.alt)}" loading="lazy" decoding="async">
            </a>
            ${f.caption ? `<figcaption>${md(f.caption)}</figcaption>` : ''}
          </figure>`
          )
          .join('')}</div>`
      : '';

  V.render = (spec) => (spec.type === 'chart' ? V.chart(spec) : spec.type === 'diagram' ? V.diagram(spec) : '');

  /** A block of text, bullets, interactive views and figures. */
  V.block = (b) => `
    ${(b.text ? [].concat(b.text) : []).map((t) => `<p class="viz-text">${md(t)}</p>`).join('')}
    ${list(b.bullets)}
    ${[].concat(b.viz || []).map(V.render).join('')}
    ${V.figures(b.figures)}`;

  /** Tabbed stages (e.g. model → control → experiment). */
  V.stages = (stages) => {
    const base = nextId('stage');
    const tabs = stages
      .map(
        (s, i) =>
          `<button type="button" role="tab" class="stage-tab" id="${base}-t${i}" aria-controls="${base}-p${i}" aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}"><span class="stage-tab__n">${i + 1}</span>${esc(s.label)}</button>`
      )
      .join('');
    const panels = stages
      .map(
        (s, i) =>
          `<div class="stage-panel" role="tabpanel" id="${base}-p${i}" aria-labelledby="${base}-t${i}" tabindex="0"${i ? ' hidden' : ''}>${V.block(s)}</div>`
      )
      .join('');
    return `<div class="stages" data-stages><div class="stage-tabs" role="tablist" aria-label="Project stages">${tabs}</div>${panels}</div>`;
  };

  /* ---------------------------------------------------------------------------
     Interaction (one delegated listener on the dialog content)
     ------------------------------------------------------------------------ */
  const selectTab = (tab, focus) => {
    const list = tab.closest('[role="tablist"]');
    const root = tab.closest('[data-stages]');
    if (!list || !root) return;
    list.querySelectorAll('[role="tab"]').forEach((t) => {
      const on = t === tab;
      t.setAttribute('aria-selected', String(on));
      t.tabIndex = on ? 0 : -1;
      const panel = root.querySelector(`#${cssEsc(t.getAttribute('aria-controls'))}`);
      if (panel) panel.hidden = !on;
      if (panel && on) V.mount(panel);
    });
    if (focus) tab.focus();
  };

  V.attach = (root) => {
    root.addEventListener('click', (event) => {
      const seg = event.target.closest('[data-seg]');
      if (seg) {
        const viz = seg.closest('[data-viz]');
        viz.querySelectorAll('[data-seg]').forEach((b) => b.setAttribute('aria-pressed', String(b === seg)));
        viz.querySelectorAll('[data-view]').forEach((v) => (v.hidden = v.dataset.view !== seg.dataset.seg));
        return;
      }
      const tab = event.target.closest('[role="tab"]');
      if (tab && tab.closest('[data-stages]')) {
        selectTab(tab, false);
        return;
      }
      const partEl = event.target.closest('[data-part-btn], .diagram [data-part]');
      if (partEl) {
        const viz = partEl.closest('[data-viz]');
        const id = partEl.dataset.partBtn || partEl.dataset.part;
        if (!viz.querySelector(`[data-part-info="${cssEsc(id)}"]`)) return;
        viz.querySelectorAll('[data-part-btn]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.partBtn === id)));
        viz.querySelectorAll('.diagram [data-part]').forEach((g) => g.toggleAttribute('data-active', g.dataset.part === id));
        viz.querySelectorAll('[data-part-info]').forEach((p) => (p.hidden = p.dataset.partInfo !== id));
      }
    });

    // Arrow keys move between stage tabs (WAI-ARIA tabs pattern).
    root.addEventListener('keydown', (event) => {
      const tab = event.target.closest('[data-stages] [role="tab"]');
      if (!tab || !['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
      const tabs = [...tab.closest('[role="tablist"]').querySelectorAll('[role="tab"]')];
      const i = tabs.indexOf(tab);
      const next =
        event.key === 'Home' ? 0 : event.key === 'End' ? tabs.length - 1 : (i + (event.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length;
      event.preventDefault();
      selectTab(tabs[next], true);
    });
  };

  /** Diagram screens are keyboard-focusable only while they scroll sideways (phones). */
  V.mount = (root) => {
    root.querySelectorAll('.viz__screen').forEach((el) => {
      if (el.scrollWidth > el.clientWidth + 1) {
        el.tabIndex = 0;
        el.setAttribute('role', 'region');
        el.setAttribute('aria-label', 'Diagram, scroll sideways to see all of it');
      } else {
        el.removeAttribute('tabindex');
        el.removeAttribute('role');
        el.removeAttribute('aria-label');
      }
    });
  };

  Site.viz = V;
})();
