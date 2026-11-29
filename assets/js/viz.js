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
   - { type: 'diagram', svg, label, alt, parts: [{ id, label, text }] }
       Drawing registered by assets/js/drawings.js (2D block diagram or
       isometric 3D scene); every element tagged with data-part="<id>"
       highlights when its part is selected (chips or click).
   - { type: 'plot', label, x, y, series: [{ label, points, muted, marker }] }
       Line plot (e.g. vehicle trajectories).
   - { type: 'set', label, views: [viz, …] }
       Several of the above behind one segmented control (each view's `tab`
       or `label` names its button).
   Diagrams and the dialog artwork are always dark (scope palette), like the
   hero oscilloscope; charts, plots and text follow the light/dark theme.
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
     Line plot (follows the theme, like the bar charts)
     spec: { type: 'plot', label, caption, x: { label, min, max, step },
             y: { label, min, max, step }, series: [{ label, points, muted, marker }], note,
             track: { width } }
     marker: true draws an arrowhead at the end of a series, 'car' a small
     top-view race car. track draws an illustrative road (width in x units)
     along the mean of the series, behind the lines.
     ------------------------------------------------------------------------ */
  const smooth = (pts) => {
    // Catmull-Rom spline through the points, as cubic Bézier segments.
    let d = `M${pts[0][0]} ${pts[0][1]}`;
    for (let i = 0; i < pts.length - 1; i++) {
      const p0 = pts[i - 1] || pts[i];
      const p1 = pts[i];
      const p2 = pts[i + 1];
      const p3 = pts[i + 2] || p2;
      const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
      const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
      d += `C${c1.map(r1).join(' ')} ${c2.map(r1).join(' ')} ${p2.map(r1).join(' ')}`;
    }
    return d;
  };
  const r1 = (v) => Math.round(v * 10) / 10;
  let plotId = 0;

  V.plot = (spec) => {
    const series = (spec.series || []).filter((s) => s && Array.isArray(s.points) && s.points.length > 1);
    if (!series.length) return '';
    const W = 480;
    const H = spec.height || 300;
    const m = { l: 44, r: 16, t: 14, b: 40 };
    const { x, y } = spec;
    const sx = (v) => m.l + ((v - x.min) / (x.max - x.min)) * (W - m.l - m.r);
    const sy = (v) => H - m.b - ((v - y.min) / (y.max - y.min)) * (H - m.t - m.b);
    let grid = '';
    for (let v = x.min; v <= x.max + 1e-9; v += x.step) {
      grid += `<path class="vplot__grid" d="M${r1(sx(v))} ${m.t}V${H - m.b}"/><text class="vplot__tick" x="${r1(sx(v))}" y="${H - m.b + 16}" text-anchor="middle">${v}</text>`;
    }
    for (let v = y.min; v <= y.max + 1e-9; v += y.step) {
      grid += `<path class="vplot__grid" d="M${m.l} ${r1(sy(v))}H${W - m.r}"/><text class="vplot__tick" x="${m.l - 8}" y="${r1(sy(v)) + 4}" text-anchor="end">${v}</text>`;
    }
    const lines = series
      .map((s, i) => {
        const pts = s.points.map(([a, b]) => [sx(a), sy(b)]);
        const cls = s.muted ? 'vplot__line vplot__line--muted' : 'vplot__line';
        let marker = '';
        if (s.marker === 'car') {
          // Small top-view race car just ahead of the last point, pointing along the last segment.
          const [p, q] = pts.slice(-2);
          const a = Math.atan2(q[1] - p[1], q[0] - p[0]);
          const c = [q[0] + 12 * Math.cos(a), q[1] + 12 * Math.sin(a)].map(r1);
          marker = `<g class="vplot__car${s.muted ? ' vplot__car--muted' : ''}" transform="translate(${c[0]} ${c[1]}) rotate(${r1((a * 180) / Math.PI)}) scale(1.15)">
            <rect class="vplot__wheel" x="-10" y="-7.5" width="5.5" height="3.2" rx="1"/><rect class="vplot__wheel" x="-10" y="4.3" width="5.5" height="3.2" rx="1"/>
            <rect class="vplot__wheel" x="4.5" y="-7" width="5" height="3" rx="1"/><rect class="vplot__wheel" x="4.5" y="4" width="5" height="3" rx="1"/>
            <path class="vplot__body" d="M-11 -3.6L3 -4.4L11.5 -1.4V1.4L3 4.4L-11 3.6Z"/>
            <rect class="vplot__body" x="10.6" y="-6" width="2" height="12" rx="0.6"/><rect class="vplot__body" x="-13.5" y="-5.5" width="2.6" height="11" rx="0.6"/>
            <ellipse class="vplot__cockpit" cx="-1.5" cy="0" rx="3.2" ry="2"/>
          </g>`;
        } else if (s.marker) {
          // A small car-like arrowhead at the end of the path, pointing along the last segment.
          const [p, q] = pts.slice(-2);
          const a = Math.atan2(q[1] - p[1], q[0] - p[0]);
          const tip = (dx, dy) => [q[0] + dx * Math.cos(a) - dy * Math.sin(a), q[1] + dx * Math.sin(a) + dy * Math.cos(a)].map(r1).join(' ');
          marker = `<path class="${s.muted ? 'vplot__mark vplot__mark--muted' : 'vplot__mark'}" d="M${tip(9, 0)}L${tip(-5, -6)}L${tip(-2, 0)}L${tip(-5, 6)}Z"/>`;
        }
        return `<path class="${cls}" d="${smooth(pts)}"/>${marker}`;
      })
      .join('');
    let road = '';
    if (spec.track) {
      // Centre line: mean of the series (same number of points) or the first series,
      // extended straight back before the start and forward past the end, then clipped.
      const n = Math.min(...series.map((s) => s.points.length));
      const mid = Array.from({ length: n }, (_, i) => [0, 1].map((k) => series.reduce((acc, s) => acc + s.points[i][k], 0) / series.length));
      const [a0, a1] = mid;
      const [b0, b1] = mid.slice(-2);
      const ext = (p, q, d) => {
        const len = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1;
        return [q[0] + ((q[0] - p[0]) / len) * d, q[1] + ((q[1] - p[1]) / len) * d];
      };
      const line = [ext(a1, a0, 12), ...mid, ext(b0, b1, 12)].map(([a, b]) => [sx(a), sy(b)]);
      const d = smooth(line);
      const w = (spec.track.width || 6) * ((W - m.l - m.r) / (x.max - x.min));
      const id = `vplot-clip-${++plotId}`;
      road = `<clipPath id="${id}"><rect x="${m.l}" y="${m.t}" width="${W - m.l - m.r}" height="${H - m.t - m.b}"/></clipPath>
        <g clip-path="url(#${id})" aria-hidden="true">
          <path class="vplot__kerb" d="${d}" stroke-width="${r1(w + 7)}"/>
          <path class="vplot__kerb vplot__kerb--red" d="${d}" stroke-width="${r1(w + 7)}"/>
          <path class="vplot__road" d="${d}" stroke-width="${r1(w)}"/>
          <path class="vplot__centre" d="${d}"/>
        </g>`;
    }
    const legend = series
      .map((s) => `<span class="vplot__key${s.muted ? ' vplot__key--muted' : ''}"><span aria-hidden="true"></span>${esc(s.label)}</span>`)
      .join('');
    return `
      <figure class="viz viz--plot" data-viz="plot">
        ${spec.label ? `<figcaption class="viz__title">${esc(spec.label)}</figcaption>` : ''}
        ${spec.caption ? `<p class="vchart__caption">${md(spec.caption)}</p>` : ''}
        <svg class="vplot" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(spec.alt || spec.label || 'Plot')}" focusable="false">
          ${grid}
          ${road}
          <path class="vplot__axis" d="M${m.l} ${m.t}V${H - m.b}H${W - m.r}"/>
          ${lines}
          <text class="vplot__name" x="${(W + m.l - m.r) / 2}" y="${H - 6}" text-anchor="middle">${esc(x.label)}</text>
          <text class="vplot__name" x="12" y="${(H - m.b + m.t) / 2}" text-anchor="middle" transform="rotate(-90 12 ${(H - m.b + m.t) / 2})">${esc(y.label)}</text>
        </svg>
        <p class="vplot__legend">${legend}</p>
        ${spec.note ? `<p class="viz__note">${md(spec.note)}</p>` : ''}
      </figure>`;
  };

  /* ---------------------------------------------------------------------------
     Drawing kit shared by assets/js/drawings.js (2D block diagrams, viewBox
     480 wide, and isometric 3D scenes).
     ------------------------------------------------------------------------ */
  const kit = {};
  kit.box = (part, x, y, w, h, title, sub, extra = '', cls = '') => `
    <g class="d-node" data-part="${part}">
      <rect class="d-box ${cls}" x="${x}" y="${y}" width="${w}" height="${h}" rx="7"/>
      <text class="d-title" x="${x + w / 2}" y="${y + h / 2 + (sub ? -3 : 5)}">${title}</text>
      ${sub ? `<text class="d-sub" x="${x + w / 2}" y="${y + h / 2 + 13}">${sub}</text>` : ''}
      ${extra}
    </g>`;
  kit.wire = (d, cls = '') => `<path class="d-wire ${cls}" d="${d}"/>`;
  kit.arrow = (x, y, dir = 'right', cls = '') => {
    const r = { right: `M${x} ${y}l-7 -4v8z`, left: `M${x} ${y}l7 -4v8z`, down: `M${x} ${y}l-4 -7h8z`, up: `M${x} ${y}l-4 7h8z` };
    return `<path class="d-head ${cls}" d="${r[dir]}"/>`;
  };
  kit.label = (x, y, text, cls = '') => `<text class="d-label ${cls}" x="${x}" y="${y}">${text}</text>`;
  /** Text with a subscript and an optional superscript: sub('i', 'q', '*'). */
  kit.sub = (base, s, sup = '') => `${base}<tspan class="d-subscript" dy="3">${s}</tspan><tspan dy="-3">${sup || '​'}</tspan>`;
  kit.coil = (x0, x1, y, cls) => {
    const n = 4;
    const w = (x1 - x0) / n;
    let d = `M${x0} ${y}`;
    for (let i = 0; i < n; i++) d += `c0 -12 ${w} -12 ${w} 0`;
    return `<path class="d-coil ${cls}" d="${d}"/>`;
  };
  /** Vertical coil from y0 down to y1 (bumps to the right). */
  kit.coilV = (x, y0, y1, cls) => {
    const n = 4;
    const h = (y1 - y0) / n;
    let d = `M${x} ${y0}`;
    for (let i = 0; i < n; i++) d += `c10 0 10 ${h} 0 ${h}`;
    return `<path class="d-coil ${cls}" d="${d}"/>`;
  };
  /** Resistor zigzag between two points on a horizontal line. */
  kit.resistor = (x0, x1, y, cls = '') => {
    const n = 6;
    const w = (x1 - x0) / n;
    let d = `M${x0} ${y}`;
    for (let i = 0; i < n; i++) d += `L${x0 + w * (i + 0.5)} ${y + (i % 2 ? 5 : -5)}`;
    return `<path class="d-wire ${cls}" d="${d}L${x1} ${y}"/>`;
  };

  /* Isometric scenes. Shapes are declared in 3D units, drawn in the order they are
     declared (back to front), then the whole scene is fitted into the viewBox.
     Axes: x along the bench (right-down), z towards the viewer (left-down), y up. */
  const shade = (hex, k) => {
    const n = parseInt(hex.slice(1), 16);
    const ch = (v) => Math.max(0, Math.min(255, Math.round(v * k)));
    return `rgb(${ch(n >> 16)},${ch((n >> 8) & 255)},${ch(n & 255)})`;
  };
  kit.shade = shade;

  const hull = (pts) => {
    const p = pts.slice().sort((a, b) => a[0] - b[0] || a[1] - b[1]);
    const cross = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
    const lower = [];
    for (const q of p) {
      while (lower.length >= 2 && cross(lower[lower.length - 2], lower[lower.length - 1], q) <= 0) lower.pop();
      lower.push(q);
    }
    const upper = [];
    for (let i = p.length - 1; i >= 0; i--) {
      const q = p[i];
      while (upper.length >= 2 && cross(upper[upper.length - 2], upper[upper.length - 1], q) <= 0) upper.pop();
      upper.push(q);
    }
    return lower.slice(0, -1).concat(upper.slice(0, -1));
  };

  // Point of a circle of radius r around an axis ('x', 'y' or 'z') through (u, v), at axial position a.
  const onAxis = (axis, a, u, v, r, t) => {
    const cu = u + r * Math.cos(t);
    const cv = v + r * Math.sin(t);
    if (axis === 'x') return [a, cv, cu]; // u = z, v = y
    if (axis === 'y') return [cu, a, cv]; // u = x, v = z
    return [cu, cv, a]; // 'z': u = x, v = y
  };

  /** Collects 2D primitives in projected (unfitted) coordinates. */
  kit.scene = () => {
    const items = [];
    const P = (x, y, z) => [(x - z) * 0.866, (x + z) * 0.5 - y];
    let group = null;
    const push = (item) => (group ? group.items.push(item) : items.push(item));
    const api = {
      items,
      P,
      part(id, draw) {
        group = { id, items: [] };
        draw();
        items.push(group);
        group = null;
      },
      poly(points3, fill, stroke = 'rgba(8,14,26,0.55)', opts = {}) {
        push({ t: 'poly', pts: points3.map((q) => P(...q)), fill, stroke, ...opts });
      },
      line(a, b, cls, color) {
        push({ t: 'line', pts: [P(...a), P(...b)], cls, color });
      },
      path(points3, cls, color) {
        push({ t: 'path', pts: points3.map((q) => P(...q)), cls, color });
      },
      arrow(a, b, cls) {
        push({ t: 'arrow', pts: [P(...a), P(...b)], cls });
      },
      box(x, y, z, w, h, d, color, opts = {}) {
        const o = opts.opacity !== undefined ? { opacity: opts.opacity } : {};
        api.poly([[x, y + h, z], [x + w, y + h, z], [x + w, y + h, z + d], [x, y + h, z + d]], opts.top || shade(color, 1.22), undefined, o);
        api.poly([[x, y, z + d], [x + w, y, z + d], [x + w, y + h, z + d], [x, y + h, z + d]], opts.front || color, undefined, o);
        api.poly([[x + w, y, z], [x + w, y, z + d], [x + w, y + h, z + d], [x + w, y + h, z]], opts.side || shade(color, 0.72), undefined, o);
      },
      /** Flat disc perpendicular to an axis (a face of a cylinder, a cell end, a hole). */
      disc(axis, a, u, v, r, fill, stroke = 'rgba(8,14,26,0.6)', opts = {}) {
        const n = opts.n || 20;
        const pts = [];
        for (let i = 0; i < n; i++) pts.push(onAxis(axis, a, u, v, r, (Math.PI * 2 * i) / n));
        api.poly(pts, fill, stroke, opts);
      },
      /** Cylinder along an axis from a0 to a1 (a1 is the end that faces the viewer). */
      cyl(axis, a0, a1, u, v, r, color, opts = {}) {
        const n = opts.n || 24;
        const ring = (a) => Array.from({ length: n }, (_, i) => onAxis(axis, a, u, v, r, (Math.PI * 2 * i) / n));
        const body = hull(ring(a0).concat(ring(a1)).map((q) => P(...q)));
        push({ t: 'poly', pts: body, fill: color, stroke: 'rgba(8,14,26,0.6)', opacity: opts.opacity });
        push({ t: 'poly', pts: ring(a1).map((q) => P(...q)), fill: opts.cap || shade(color, axis === 'y' ? 1.2 : 0.8), stroke: 'rgba(8,14,26,0.6)', opacity: opts.opacity });
      },
      // Horizontal cylinder along x (an electric machine), with cooling fins and a visible end cap.
      cylinder(x0, x1, yc, zc, r, color, opts = {}) {
        const n = 28;
        const ring = (x) => Array.from({ length: n }, (_, i) => onAxis('x', x, zc, yc, r, (Math.PI * 2 * i) / n));
        push({ t: 'poly', pts: hull(ring(x0).concat(ring(x1)).map((q) => P(...q))), fill: color, stroke: 'rgba(8,14,26,0.6)' });
        if (opts.fins !== false) {
          for (let i = 0; i < 7; i++) {
            const t = 0.25 + (i / 6) * 1.9; // upper-front quadrant, the visible side
            api.line([x0 + 2, yc + r * Math.sin(t), zc + r * Math.cos(t)], [x1 - 2, yc + r * Math.sin(t), zc + r * Math.cos(t)], 'iso-fin');
          }
        }
        push({ t: 'poly', pts: ring(x1).map((q) => P(...q)), fill: shade(color, 0.8), stroke: 'rgba(8,14,26,0.6)' });
        if (opts.shaft) api.cyl('x', x1, x1 + opts.shaft, zc, yc, r * 0.16, '#9aa6b8', { n: 16 });
      },
      label(text, at, dx, dy, cls) {
        push({ t: 'label', text, at: P(...at), dx, dy, cls });
      },
    };
    return api;
  };

  /** Fits a scene into the viewBox and returns SVG markup. */
  const labelWidth = (text) => text.length * 6.3 + 10;

  kit.renderScene = (sc, W, H, margin = 10) => {
    // Fit constraints: projected point p plus a fixed pixel offset c, so that the
    // callout labels (fixed size) stay inside the viewBox as well as the geometry.
    const fx = [];
    const fy = [];
    const walk = (list) =>
      list.forEach((it) => {
        if (it.items) walk(it.items);
        else if (it.t === 'label') {
          const left = it.dx < 0 ? it.dx - labelWidth(it.text) : it.dx;
          [0, left, left + labelWidth(it.text)].forEach((c) => fx.push([it.at[0], c]));
          [0, it.dy - 9, it.dy + 7].forEach((c) => fy.push([it.at[1], c]));
        } else
          it.pts.forEach(([x, y]) => {
            fx.push([x, 0]);
            fy.push([y, 0]);
          });
      });
    walk(sc.items);
    const span = (list, k) => {
      let lo = Infinity;
      let hi = -Infinity;
      list.forEach(([p, c]) => {
        lo = Math.min(lo, p * k + c);
        hi = Math.max(hi, p * k + c);
      });
      return [lo, hi];
    };
    const fits = (k) => {
      const [x0, x1] = span(fx, k);
      const [y0, y1] = span(fy, k);
      return x1 - x0 <= W - 2 * margin && y1 - y0 <= H - 2 * margin;
    };
    let lo = 0;
    let hi = 50;
    for (let i = 0; i < 40; i++) {
      const mid = (lo + hi) / 2;
      if (fits(mid)) lo = mid;
      else hi = mid;
    }
    // If the callouts alone are wider than the viewBox, fit the geometry only.
    const k = lo > 1e-3 ? lo : Math.min((W - 2 * margin) / Math.max(1e-6, span(fx.filter((q) => !q[1]), 1)[1] - span(fx.filter((q) => !q[1]), 1)[0]), (H - 2 * margin) / Math.max(1e-6, span(fy.filter((q) => !q[1]), 1)[1] - span(fy.filter((q) => !q[1]), 1)[0]));
    const [x0, x1] = span(fx, k);
    const [y0, y1] = span(fy, k);
    const ox = (W - x1 - x0) / 2;
    const oy = (H - y1 - y0) / 2;
    const T = ([x, y]) => [r1(x * k + ox), r1(y * k + oy)];
    const draw = (it) => {
      if (it.t === 'poly') {
        const extra = (it.opacity !== undefined ? ` fill-opacity="${it.opacity}"` : '') + (it.dash ? ` stroke-dasharray="${it.dash}"` : '');
        return `<path class="iso-face${it.cls ? ` ${it.cls}` : ''}" d="M${it.pts.map((p) => T(p).join(' ')).join('L')}Z" fill="${it.fill}" stroke="${it.stroke}"${extra}/>`;
      }
      if (it.t === 'line' || it.t === 'path') {
        return `<path class="${it.cls || 'iso-line'}" d="M${it.pts.map((p) => T(p).join(' ')).join('L')}"${it.color ? ` stroke="${it.color}"` : ''}/>`;
      }
      if (it.t === 'arrow') {
        const [a, b] = it.pts.map(T);
        const ang = Math.atan2(b[1] - a[1], b[0] - a[0]);
        const p = (l, w) => [r1(b[0] - l * Math.cos(ang) + w * Math.sin(ang)), r1(b[1] - l * Math.sin(ang) - w * Math.cos(ang))].join(' ');
        return `<path class="iso-flow ${it.cls || ''}" d="M${a.join(' ')}L${p(4, 0)}"/><path class="iso-flow-head ${it.cls || ''}" d="M${b.join(' ')}L${p(7, 3.5)}L${p(7, -3.5)}Z"/>`;
      }
      if (it.t === 'label') {
        const [x, y] = T(it.at);
        const lx = x + it.dx;
        const ly = y + it.dy;
        const wText = labelWidth(it.text);
        const left = it.dx < 0 ? lx - wText : lx;
        return `<path class="iso-leader" d="M${x} ${y}L${lx} ${ly}"/><circle class="iso-anchor" cx="${x}" cy="${y}" r="2.2"/>
          <rect class="iso-tag${it.cls ? ` iso-tag--${it.cls}` : ''}" x="${r1(left)}" y="${ly - 9}" width="${r1(wText)}" height="16" rx="4"/>
          <text class="iso-text" x="${r1(left + 5)}" y="${ly + 3}">${it.text}</text>`;
      }
      return '';
    };
    // Labels are drawn last (on top of all geometry) but stay inside their part group.
    const out = [];
    const labels = [];
    sc.items.forEach((it) => {
      if (it.items) {
        out.push(`<g class="d-node iso-part" data-part="${it.id}">${it.items.filter((x) => x.t !== 'label').map(draw).join('')}</g>`);
        const ls = it.items.filter((x) => x.t === 'label');
        if (ls.length) labels.push(`<g class="d-node iso-part" data-part="${it.id}">${ls.map(draw).join('')}</g>`);
      } else if (it.t === 'label') labels.push(draw(it));
      else out.push(draw(it));
    });
    return out.join('') + labels.join('');
  };

  /* ---------------------------------------------------------------------------
     Diagram registry. assets/js/drawings.js calls Site.viz.define(name, height,
     draw); draw(ids) returns SVG markup and receives the set of described part
     ids, so a drawing can add optional elements when a project describes them.
     ------------------------------------------------------------------------ */
  const DIAGRAMS = {};
  V.kit = kit;
  V.define = (name, height, draw) => {
    DIAGRAMS[name] = { height, draw };
  };

  V.diagram = (spec) => {
    const def = DIAGRAMS[spec.svg];
    if (!def) return '';
    const parts = spec.parts || [];
    const ids = new Set(parts.map((p) => p.id));
    const first = parts[0] ? parts[0].id : '';
    // Elements of undescribed parts stay visible but are not interactive.
    const svg = def
      .draw(ids)
      .replace(/data-part="([^"]+)"/g, (m, id) => (ids.has(id) ? m : `data-part-off="${id}"`))
      .replace(new RegExp(`data-part="${reEsc(first)}"`, 'g'), (m) => `${m} data-active`);
    return `
      <figure class="viz viz--diagram" data-viz="diagram">
        ${spec.label ? `<figcaption class="viz__title">${esc(spec.label)}</figcaption>` : ''}
        <div class="viz__screen">
          <svg class="diagram" viewBox="0 0 480 ${def.height}" role="img" aria-label="${esc(spec.alt || spec.label || 'Diagram')}" focusable="false">${svg}</svg>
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
          <figure class="vfig${f.wide ? ' vfig--wide' : ''}${f.small ? ' vfig--small' : ''}">
            <a class="vfig__link" href="${safeSrc(f.src)}" target="_blank" rel="noopener" aria-label="Open full-size image: ${esc(f.alt)}">
              <img src="${safeSrc(f.src)}" width="${Number(f.w) || ''}" height="${Number(f.h) || ''}" alt="${esc(f.alt)}" loading="lazy" decoding="async">
            </a>
            ${f.caption ? `<figcaption>${md(f.caption)}</figcaption>` : ''}
          </figure>`
          )
          .join('')}</div>`
      : '';

  /** Several views (diagrams, charts or plots) behind one segmented control. */
  V.set = (spec) => {
    const views = (spec.views || []).filter(Boolean);
    if (!views.length) return '';
    return `
      <div class="viz viz--set" data-viz="set">
        ${spec.label ? `<p class="viz__title">${esc(spec.label)}</p>` : ''}
        ${segmented(views.map((v) => v.tab || v.label), spec.label || 'Views')}
        ${views.map((v, i) => `<div class="viz-set__view" data-view="${i}"${i ? ' hidden' : ''}>${V.render(v)}</div>`).join('')}
      </div>`;
  };

  V.render = (spec) => {
    if (!spec) return '';
    if (spec.type === 'chart') return V.chart(spec);
    if (spec.type === 'diagram') return V.diagram(spec);
    if (spec.type === 'plot') return V.plot(spec);
    if (spec.type === 'set') return V.set(spec);
    return '';
  };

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
        const own = (el) => el.closest('[data-viz]') === viz;
        viz.querySelectorAll('[data-seg]').forEach((b) => own(b) && b.setAttribute('aria-pressed', String(b === seg)));
        viz.querySelectorAll('[data-view]').forEach((v) => {
          if (v.parentElement.closest('[data-viz]') === viz) v.hidden = v.dataset.view !== seg.dataset.seg;
        });
        V.mount(viz);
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
        const title = el.closest('.viz') && el.closest('.viz').querySelector('.viz__title');
        el.setAttribute('aria-label', `${title ? title.textContent.trim() : 'Diagram'}: scroll sideways to see all of it`);
      } else {
        el.removeAttribute('tabindex');
        el.removeAttribute('role');
        el.removeAttribute('aria-label');
      }
    });
  };

  Site.viz = V;
})();
