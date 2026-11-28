/* =============================================================================
   CORE
   Namespace, DOM helpers, safe templating, date formatting, icon set and a tiny
   event bus. Every other script attaches its API to `window.Site`.
   Plain (non-module) scripts are used on purpose so the site also works when
   index.html is opened directly from disk (file://).
   ========================================================================== */
(function () {
  'use strict';

  const Site = (window.Site = window.Site || {});

  /* ---------- DOM helpers ---------- */
  Site.$ = (selector, root) => (root || document).querySelector(selector);
  Site.$$ = (selector, root) => Array.from((root || document).querySelectorAll(selector));

  /* ---------- Safe templating ---------- */
  const ESCAPES = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };

  /** Escapes any value for safe insertion into HTML text or attributes. */
  Site.esc = (value) => String(value == null ? '' : value).replace(/[&<>"']/g, (c) => ESCAPES[c]);

  /** Escapes text, then turns **bold** into <strong>. No other markup is allowed.
      Hyphenated acronyms such as "FOC-PI" get a non-breaking hyphen so they never
      split across lines. */
  Site.md = (value) =>
    Site.esc(value)
      .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
      .replace(/\b(FOC|MPC|FCS)-(PI|ta|MPC)\b/g, '$1‑$2');

  /** Joins template fragments, dropping empty / false values. */
  Site.join = (parts, separator) => parts.filter(Boolean).join(separator || '');

  /** Only allows http(s), mailto, tel and relative URLs in generated links. */
  Site.safeUrl = (url) => {
    // Normalise like browsers do (they drop tabs/newlines anywhere and control
    // characters at both ends), so "java\tscript:" cannot slip past the check.
    const value = String(url || '')
      .replace(/[\t\n\r]/g, '')
      .replace(/^[\u0000- ]+|[\u0000- ]+$/g, '');
    const allowedScheme = /^(https?:|mailto:|tel:)/i.test(value);
    const relative = /^[./#a-z0-9_-]/i.test(value) && !/^[a-z][a-z0-9+.-]*:/i.test(value);
    return allowedScheme || relative ? value : '#';
  };

  /* ---------- Environment ---------- */
  const reducedMotionQuery = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
  Site.prefersReducedMotion = () => !!(reducedMotionQuery && reducedMotionQuery.matches);

  /* ---------- Dates ---------- */
  const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const MONTHS_LONG = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

  const parseYM = (value) => {
    if (!value || value === 'present') return null;
    const [yearPart, monthPart] = String(value).split('-');
    const year = parseInt(yearPart, 10);
    const month = monthPart ? parseInt(monthPart, 10) : null;
    if (Number.isNaN(year)) return null;
    return { y: year, m: month && month >= 1 && month <= 12 ? month : null };
  };

  Site.formatYM = (value, long) => {
    if (value === 'present') return 'Present';
    const d = parseYM(value);
    if (!d) return '';
    if (!d.m) return String(d.y);
    return (long ? MONTHS_LONG : MONTHS)[d.m - 1] + ' ' + d.y;
  };

  Site.formatRange = (start, end) => {
    const a = Site.formatYM(start);
    const b = Site.formatYM(end);
    if (!b || a === b) return a;
    return a + ' – ' + b;
  };

  /** Inclusive duration between two 'YYYY-MM' values, e.g. "1 yr 5 mos". */
  Site.duration = (start, end) => {
    const now = new Date();
    const a = parseYM(start);
    const b = end === 'present' ? { y: now.getFullYear(), m: now.getMonth() + 1 } : parseYM(end);
    if (!a || !b || !a.m || !b.m) return '';
    const months = (b.y - a.y) * 12 + (b.m - a.m) + 1;
    if (months <= 0) return '';
    const years = Math.floor(months / 12);
    const rest = months % 12;
    return Site.join([
      years ? years + (years === 1 ? ' yr' : ' yrs') : '',
      rest ? rest + (rest === 1 ? ' mo' : ' mos') : '',
    ], ' ');
  };

  /** ISO-like value for <time datetime="">. */
  Site.isoYM = (value) => {
    const d = parseYM(value);
    if (!d) return '';
    return d.m ? d.y + '-' + (d.m < 10 ? '0' : '') + d.m : String(d.y);
  };

  /* ---------- Icons (Feather-style, 24px grid, stroke = currentColor) ---------- */
  const ICONS = {
    mail: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/>',
    phone: '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>',
    linkedin: '<path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/>',
    github: '<path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/>',
    pin: '<path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>',
    download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>',
    printer: '<polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/>',
    arrowRight: '<line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>',
    external: '<path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/>',
    close: '<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>',
    copy: '<rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',
    check: '<polyline points="20 6 9 17 4 12"/>',
    briefcase: '<rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>',
    folder: '<path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/>',
    graduation: '<path d="M22 10 12 5 2 10l10 5 10-5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/>',
    award: '<circle cx="12" cy="8" r="6"/><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"/>',
    star: '<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>',
    book: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>',
    file: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/>',
    cpu: '<rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3"/>',
    activity: '<polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>',
    layers: '<polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/>',
    tool: '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>',
    globe: '<circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>',
    target: '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
    // Skill icons (line style, same grid as above)
    forecast: '<polyline points="3 17 8 12 12 15 16 9"/><path d="M16 9l5-4M16 9h5M16 9l5 4" opacity=".55"/>',
    axes: '<circle cx="12" cy="12" r="9"/><path d="M12 12 17.5 6.5M12 12l-5.5-5.5"/><path d="M14.5 6.5h3v3M9.5 6.5h-3v3"/>',
    phases: '<circle cx="12" cy="12" r="1.8"/><path d="M12 3v7M20.6 9.2l-6.7 2.2M17.3 19.3l-4.1-5.7M6.7 19.3l4.1-5.7M3.4 9.2l6.7 2.2"/>',
    coil: '<circle cx="2.5" cy="12" r="1.2"/><circle cx="21.5" cy="12" r="1.2"/><path d="M3.7 12H5c0-4 3.5-4 3.5 0 0-4 3.5-4 3.5 0 0-4 3.5-4 3.5 0 0-4 3.5-4 3.5 0h1.3"/>',
    motor: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4"/><path d="M12 8v8"/>',
    pwm: '<path d="M2 17h3V7h3v10h3V7h5v10h2V7h4"/>',
    spectrum: '<path d="M2 20h20M5 20V5M10 20v-9M15 20v-5M20 20v-3"/>',
    car: '<path d="M4 16.5h16l-1.6-6.1A2 2 0 0 0 16.5 9h-9a2 2 0 0 0-1.9 1.4L4 16.5z"/><circle cx="7.5" cy="17" r="1.8"/><circle cx="16.5" cy="17" r="1.8"/>',
    vibration: '<path d="M2 12h3l2-6 3 12 3-12 3 12 2-6h4"/>',
    sliders: '<path d="M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12M20 18h0"/><circle cx="16" cy="6" r="2"/><circle cx="10" cy="12" r="2"/><circle cx="18" cy="18" r="2"/>',
    zap: '<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>',
    board: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M7 7h4v4M17 17h-4v-4M7 17h2M15 7h2"/><circle cx="7" cy="7" r="1"/><circle cx="17" cy="17" r="1"/>',
    gauge: '<path d="M12 14l4-4"/><path d="M3.3 18a10 10 0 1 1 17.4 0"/><circle cx="12" cy="14" r="1"/>',
    loop: '<path d="M17 2l4 4-4 4"/><path d="M3 11V9a4 4 0 0 1 4-4h14"/><path d="M7 22l-4-4 4-4"/><path d="M21 13v2a4 4 0 0 1-4 4H3"/>',
    battery: '<rect x="2" y="7" width="18" height="10" rx="2"/><path d="M22 11v2M6 10v4M10 10v4M14 10v4"/>',
    mesh: '<path d="M12 3 21 20H3z"/><path d="M7.5 11.5h9M12 3v17M7.5 11.5 12 20l4.5-8.5"/>',
    cog: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>',
    cube: '<path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><path d="M3.3 7 12 12l8.7-5M12 22V12"/>',
    wind: '<path d="M9.59 4.59A2 2 0 1 1 11 8H2m10.59 11.41A2 2 0 1 0 14 16H2m15.73-8.27A2.5 2.5 0 1 1 19.5 12H2"/>',
  };

  /* Brand marks from Simple Icons (CC0). Shown in their brand colour unless a
     colour is overridden for contrast. */
  const BRANDS = {
    "autocad": { color: '#E51050', path: 'M3.8672 1.0527v.0157L0 3.3848v17.914l3.8965-2.332h18.3398V2.3301c0-.702-.5773-1.2774-1.2793-1.2774H3.8672zm7.5058 4.0098h3.3008l2.9844 9.9512h-2.5879l-.5683-2.1895h-2.9844l-.5703 2.1621h-2.416l2.8417-9.9238zm11.8633.0273v14.877H4.172l-2.0684 1.2383v.4648c0 .702.5793 1.2774 1.2813 1.2774H24V5.0898h-.7637zM12.9668 6.6816l-.9941 4.3243h2.0468l-1.0527-4.3243z' },
    "c": { color: '#3f51b5', path: 'M16.5921 9.1962s-.354-3.298-3.627-3.39c-3.2741-.09-4.9552 2.474-4.9552 6.14 0 3.6651 1.858 6.5972 5.0451 6.5972 3.184 0 3.5381-3.665 3.5381-3.665l6.1041.365s.36 3.31-2.196 5.836c-2.552 2.5241-5.6901 2.9371-7.8762 2.9201-2.19-.017-5.2261.034-8.1602-2.97-2.938-3.0101-3.436-5.9302-3.436-8.8002 0-2.8701.556-6.6702 4.047-9.5502C7.444.72 9.849 0 12.254 0c10.0422 0 10.7172 9.2602 10.7172 9.2602z' },
    "git": { color: '#F05032', path: 'M23.546 10.93L13.067.452c-.604-.603-1.582-.603-2.188 0L8.708 2.627l2.76 2.76c.645-.215 1.379-.07 1.889.441.516.515.658 1.258.438 1.9l2.658 2.66c.645-.223 1.387-.078 1.9.435.721.72.721 1.884 0 2.604-.719.719-1.881.719-2.6 0-.539-.541-.674-1.337-.404-1.996L12.86 8.955v6.525c.176.086.342.203.488.348.713.721.713 1.883 0 2.6-.719.721-1.889.721-2.609 0-.719-.719-.719-1.879 0-2.598.182-.18.387-.316.605-.406V8.835c-.217-.091-.424-.222-.6-.401-.545-.545-.676-1.342-.396-2.009L7.636 3.7.45 10.881c-.6.605-.6 1.584 0 2.189l10.48 10.477c.604.604 1.582.604 2.186 0l10.43-10.43c.605-.603.605-1.582 0-2.187' },
  };

  Site.brand = (name, size) => {
    const mark = BRANDS[name];
    if (!mark) return '';
    const s = size || 18;
    return '<svg class="brand-mark" viewBox="0 0 24 24" width="' + s + '" height="' + s + '" fill="' + mark.color + '" aria-hidden="true" focusable="false"><path d="' + mark.path + '"/></svg>';
  };

  Site.icon = (name, size) => {
    const paths = ICONS[name];
    if (!paths) return '';
    const s = size || 18;
    return '<svg class="icon" viewBox="0 0 24 24" width="' + s + '" height="' + s + '" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' + paths + '</svg>';
  };

  /* ---------- Event bus ---------- */
  Site.emit = (name, detail) => document.dispatchEvent(new CustomEvent(`site:${name}`, { detail }));
  Site.on = (name, handler) => document.addEventListener(`site:${name}`, (event) => handler(event.detail));
})();
