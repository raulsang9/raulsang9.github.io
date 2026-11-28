/* =============================================================================
   SCOPE: hero visualisation
   Top: a two-level inverter feeding a semi-transparent n-phase PMSM, drawn in
   oblique projection. Each inverter leg lights the switch that conducts; the
   machine's front face shows the stator, the rotor magnets, the n fixed phase
   axes with each current i_k(t) acting along its axis, and their (2/n)-scaled
   sum: the constant-length rotating space vector (the rotating field).
   Bottom: the same balanced currents i_k(t) = cos(θ − 2πk/n) on a rolling scope.

   Canvas 2D only, no dependencies. Pauses when off-screen or in a background
   tab, starts paused with prefers-reduced-motion, and re-reads its colours on
   theme change.
   ========================================================================== */
(function () {
  'use strict';

  const Site = window.Site;
  const TAU = Math.PI * 2;
  const NUMBER_WORDS = { 3: 'three', 5: 'five', 7: 'seven', 9: 'nine' };
  const LABELS = 'abcdefghi';

  class Scope {
    constructor(root) {
      this.root = root;
      this.canvas = root.querySelector('canvas');
      this.ctx = this.canvas.getContext('2d');
      this.toggleBtn = root.querySelector('[data-scope-toggle]');
      this.phaseBtns = Array.from(root.querySelectorAll('[data-phases]'));

      this.phases = 5;
      this.theta = 0.9; // electrical angle (rad)
      this.omega = 1.5; // rad/s: slow enough to follow, fast enough to feel alive
      this.window = 1.35 * TAU; // angle span shown on the rolling scope (≈1.35 periods)
      this.playing = !Site.prefersReducedMotion();
      this.inView = true;
      this.ready = false; // becomes true once the page has finished loading
      this.raf = 0;
      this.last = 0;
      this.width = 0;
      this.height = 0;

      this.tick = this.tick.bind(this);
      this.readColors();
      this.bind();
      this.resize();
      this.updateUi();
      this.draw();

      // Start animating only after the first render and load, when the main
      // thread is idle, so the visualisation never competes with page load.
      const begin = () => {
        this.ready = true;
        this.start();
      };
      const whenIdle = () => {
        if ('requestIdleCallback' in window) window.requestIdleCallback(begin, { timeout: 1500 });
        else window.setTimeout(begin, 300);
      };
      if (document.readyState === 'complete') whenIdle();
      else window.addEventListener('load', whenIdle, { once: true });
    }

    /* ---------- setup ---------- */
    readColors() {
      const cs = getComputedStyle(this.root);
      const v = (name) => cs.getPropertyValue(name).trim();
      this.colors = {
        grid: v('--scope-grid'),
        axis: v('--scope-axis'),
        text: v('--scope-text'),
        accent: v('--scope-accent'),
        vector: v('--scope-vector'),
        phases: [1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => v(`--phase-${i}`)),
      };
    }

    bind() {
      this.phaseBtns.forEach((btn) => {
        btn.addEventListener('click', () => this.setPhases(parseInt(btn.dataset.phases, 10)));
      });

      if (this.toggleBtn) {
        this.toggleBtn.addEventListener('click', () => {
          this.playing = !this.playing;
          this.updateUi();
          if (this.playing) this.start();
          else this.stop();
        });
      }

      if ('ResizeObserver' in window) {
        new ResizeObserver(() => {
          this.resize();
          this.draw();
        }).observe(this.canvas);
      } else {
        window.addEventListener('resize', () => {
          this.resize();
          this.draw();
        });
      }

      if ('IntersectionObserver' in window) {
        new IntersectionObserver((entries) => {
          this.inView = entries[entries.length - 1].isIntersecting; // latest state wins
          if (this.inView && this.playing) this.start();
          else this.stop();
        }).observe(this.root);
      }

      document.addEventListener('visibilitychange', () => {
        if (document.hidden) this.stop();
        else if (this.playing && this.inView) this.start();
      });

      Site.on('themechange', () => {
        this.readColors();
        this.draw();
      });

      if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(() => this.draw());
      }
    }

    resize() {
      const rect = this.canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      this.width = rect.width;
      this.height = rect.height;
      this.canvas.width = Math.max(1, Math.round(rect.width * dpr));
      this.canvas.height = Math.max(1, Math.round(rect.height * dpr));
      this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    setPhases(n) {
      if (!NUMBER_WORDS[n] || n === this.phases) return;
      this.phases = n;
      this.updateUi();
      this.draw();
    }

    updateUi() {
      const n = this.phases;
      this.phaseBtns.forEach((btn) => btn.setAttribute('aria-pressed', String(parseInt(btn.dataset.phases, 10) === n)));
      const nEl = this.root.querySelector('[data-readout="n"]');
      const dEl = this.root.querySelector('[data-readout="delta"]');
      if (nEl) nEl.textContent = String(n);
      if (dEl) dEl.textContent = `${(360 / n).toFixed(1)}°`;
      this.canvas.setAttribute(
        'aria-label',
        `${this.playing ? 'Animated' : 'Static'} diagram of a two-level inverter feeding a ${NUMBER_WORDS[n]}-phase machine: balanced phase currents and their rotating space vector`
      );
      this.root.classList.toggle('is-paused', !this.playing);
      if (this.toggleBtn) this.toggleBtn.setAttribute('aria-label', this.playing ? 'Pause animation' : 'Play animation');
    }

    /* ---------- loop ---------- */
    start() {
      if (this.raf || !this.ready || !this.playing || !this.inView || document.hidden) return;
      this.last = performance.now();
      this.raf = requestAnimationFrame(this.tick);
    }

    stop() {
      if (this.raf) cancelAnimationFrame(this.raf);
      this.raf = 0;
    }

    tick(now) {
      const dt = Math.min(0.05, (now - this.last) / 1000);
      this.last = now;
      this.theta = (this.theta + dt * this.omega) % TAU;
      this.draw();
      this.raf = requestAnimationFrame(this.tick);
    }

    /* ---------- drawing ---------- */
    line(x0, y0, x1, y1) {
      const { ctx } = this;
      ctx.beginPath();
      ctx.moveTo(x0, y0);
      ctx.lineTo(x1, y1);
      ctx.stroke();
    }

    arrow(x0, y0, x1, y1, color, width, head) {
      const { ctx } = this;
      const len = Math.hypot(x1 - x0, y1 - y0);
      ctx.strokeStyle = color;
      ctx.fillStyle = color;
      ctx.lineWidth = width;
      if (len < 1) return;
      const ux = (x1 - x0) / len;
      const uy = (y1 - y0) / len;
      const h = Math.min(head, len * 0.6);
      this.line(x0, y0, x1 - ux * h * 0.8, y1 - uy * h * 0.8);
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x1 - ux * h - uy * h * 0.5, y1 - uy * h + ux * h * 0.5);
      ctx.lineTo(x1 - ux * h + uy * h * 0.5, y1 - uy * h - ux * h * 0.5);
      ctx.closePath();
      ctx.fill();
    }

    /* A closed polygon from projected points. */
    poly(points, fill, stroke, width = 1) {
      const { ctx } = this;
      ctx.beginPath();
      points.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
      ctx.closePath();
      if (fill) {
        ctx.fillStyle = fill;
        ctx.fill();
      }
      if (stroke) {
        ctx.strokeStyle = stroke;
        ctx.lineWidth = width;
        ctx.stroke();
      }
    }

    /* Box in oblique projection: front rectangle (x, y, w, h) extruded by (dx, dy). */
    box3d(x, y, w, h, dx, dy, faces) {
      const front = [[x, y], [x + w, y], [x + w, y + h], [x, y + h]];
      const top = [[x, y], [x + dx, y + dy], [x + w + dx, y + dy], [x + w, y]];
      const side = [[x + w, y], [x + w + dx, y + dy], [x + w + dx, y + h + dy], [x + w, y + h]];
      this.poly(top, faces.top, faces.edge);
      this.poly(side, faces.side, faces.edge);
      this.poly(front, faces.front, faces.edge, 1.2);
    }

    draw() {
      const { ctx, width: w, height: h, colors: c, phases: n, theta } = this;
      if (!w || !h) return;
      ctx.clearRect(0, 0, w, h);
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.font = '500 10px "JetBrains Mono", ui-monospace, monospace';
      ctx.textBaseline = 'alphabetic';

      const pad = 12;
      const sceneH = h * 0.6;
      const currents = [];
      for (let k = 0; k < n; k++) currents.push(Math.cos(theta - (TAU * k) / n));

      /* ---------- Machine geometry (front face is a true circle; depth goes up-right) ---------- */
      const R = Math.max(34, Math.min(sceneH * 0.34, w * 0.16));
      const dx = R * 0.95;
      const dy = -R * 0.55;
      const cx = Math.min(w - pad - R - dx - 4, w * 0.7);
      const cy = sceneH * 0.6;

      /* ---------- Inverter geometry ---------- */
      const ix = pad + 16;
      const iw = Math.max(70, Math.min(w * 0.27, cx - R - ix - 42));
      const ih = sceneH * 0.58;
      const iy = cy - ih / 2 - 4;
      const idx = iw * 0.16;
      const idy = -iw * 0.1;

      // DC link terminals
      ctx.fillStyle = c.text;
      ctx.textAlign = 'left';
      ctx.strokeStyle = c.accent;
      ctx.lineWidth = 2;
      this.line(pad, iy + ih * 0.16, ix, iy + ih * 0.16);
      ctx.strokeStyle = c.phases[1];
      this.line(pad, iy + ih * 0.84, ix, iy + ih * 0.84);
      ctx.fillText('+', pad, iy + ih * 0.16 - 5);
      ctx.fillText('−', pad, iy + ih * 0.84 + 13);

      // Inverter enclosure
      this.box3d(ix, iy, iw, ih, idx, idy, {
        top: 'rgba(90, 162, 255, 0.10)',
        side: 'rgba(90, 162, 255, 0.06)',
        front: 'rgba(12, 22, 40, 0.88)',
        edge: c.axis,
      });

      // Legs: two switches per phase; the conducting one lights up in the phase colour.
      const m = Math.max(6, iw * 0.08);
      const pitch = (iw - 2 * m) / n;
      const sw = Math.max(3.5, Math.min(pitch * 0.55, 11));
      const railTop = iy + ih * 0.16;
      const railBot = iy + ih * 0.84;
      const shH = ih * 0.2;
      ctx.lineWidth = 1.2;
      ctx.strokeStyle = c.accent;
      this.line(ix + m * 0.6, railTop, ix + iw - m * 0.6, railTop);
      ctx.strokeStyle = c.phases[1];
      this.line(ix + m * 0.6, railBot, ix + iw - m * 0.6, railBot);
      for (let k = 0; k < n; k++) {
        const x = ix + m + pitch * (k + 0.5);
        const color = c.phases[k % 9];
        const upper = currents[k] >= 0;
        ctx.strokeStyle = c.axis;
        ctx.lineWidth = 1;
        this.line(x, railTop, x, railBot);
        const y1 = railTop + (ih * 0.34 - shH) / 2 + 2;
        const y2 = railBot - shH - (ih * 0.34 - shH) / 2 - 2;
        ctx.fillStyle = upper ? color : '#0c1628';
        ctx.fillRect(x - sw / 2, y1, sw, shH);
        ctx.fillStyle = upper ? '#0c1628' : color;
        ctx.fillRect(x - sw / 2, y2, sw, shH);
        ctx.strokeStyle = c.axis;
        ctx.strokeRect(x - sw / 2 + 0.5, y1 + 0.5, sw - 1, shH - 1);
        ctx.strokeRect(x - sw / 2 + 0.5, y2 + 0.5, sw - 1, shH - 1);
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.arc(x, (railTop + railBot) / 2, Math.min(2.4, sw * 0.4), 0, TAU);
        ctx.fill();
      }
      ctx.fillStyle = c.text;
      ctx.textAlign = 'center';
      ctx.fillText('2-LEVEL VSC', ix + iw / 2, iy + ih + 14);

      /* ---------- Cables from the inverter to the terminal box ---------- */
      const tbW = R * 0.62;
      const tbH = R * 0.2;
      const tbX = cx + dx * 0.56 - tbW / 2;
      const tbY = cy + dy * 0.56 - R - tbH + 3;
      for (let k = 0; k < n; k++) {
        const sx = ix + iw + idx * 0.5;
        const sy = iy + ih * 0.22 + (ih * 0.56 * k) / Math.max(1, n - 1) + idy * 0.5;
        const ex = tbX + tbW * ((k + 0.5) / n);
        const ey = tbY + 1;
        ctx.strokeStyle = c.phases[k % 9];
        ctx.globalAlpha = 0.85;
        ctx.lineWidth = 1.4;
        // Rise from the inverter, run above the machine and drop into the terminal box.
        const lift = Math.max(pad - 4, ey - 16 - k * 1.5);
        ctx.beginPath();
        ctx.moveTo(sx, sy);
        ctx.bezierCurveTo(sx + (ex - sx) * 0.35, sy, sx + (ex - sx) * 0.3, lift, ex - 6, lift);
        ctx.quadraticCurveTo(ex, lift, ex, ey);
        ctx.stroke();
      }
      ctx.globalAlpha = 1;

      /* ---------- Machine housing (semi-transparent cylinder) ---------- */
      const ang = Math.atan2(dy, dx);
      const bx = cx + dx;
      const by = cy + dy;
      // Shaft leaving through the back
      ctx.strokeStyle = c.axis;
      ctx.lineWidth = 4;
      this.line(bx, by, bx + dx * 0.32, by + dy * 0.32);
      // Body silhouette
      ctx.beginPath();
      ctx.arc(cx, cy, R, ang + Math.PI / 2, ang + (3 * Math.PI) / 2);
      ctx.arc(bx, by, R, ang - Math.PI / 2, ang + Math.PI / 2);
      ctx.closePath();
      const body = ctx.createLinearGradient(cx, cy - R, cx, cy + R);
      body.addColorStop(0, 'rgba(90, 162, 255, 0.16)');
      body.addColorStop(1, 'rgba(90, 162, 255, 0.04)');
      ctx.fillStyle = body;
      ctx.fill();
      ctx.strokeStyle = c.axis;
      ctx.lineWidth = 1.2;
      ctx.stroke();
      // Hidden back rim and cooling ribs (visible halves only)
      ctx.save();
      ctx.setLineDash([3, 4]);
      ctx.globalAlpha = 0.6;
      ctx.beginPath();
      ctx.arc(bx, by, R, ang + Math.PI / 2, ang + (3 * Math.PI) / 2);
      ctx.stroke();
      ctx.restore();
      ctx.strokeStyle = c.grid;
      ctx.lineWidth = 1;
      for (let i = 1; i <= 4; i++) {
        const t = i / 5;
        ctx.beginPath();
        ctx.arc(cx + dx * t, cy + dy * t, R * 1.015, ang - Math.PI / 2, ang + Math.PI / 2);
        ctx.stroke();
      }
      // Terminal box on top
      this.box3d(tbX, tbY, tbW, tbH, tbW * 0.22, -tbW * 0.13, {
        top: 'rgba(90, 162, 255, 0.18)',
        side: 'rgba(90, 162, 255, 0.10)',
        front: 'rgba(12, 22, 40, 0.92)',
        edge: c.axis,
      });

      /* ---------- Front face: stator, rotor, phase axes and space vector ---------- */
      ctx.fillStyle = 'rgba(8, 16, 30, 0.72)';
      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, TAU);
      ctx.fill();
      ctx.strokeStyle = c.axis;
      ctx.lineWidth = 1.4;
      ctx.stroke();
      // Stator ring with slots
      const rs = R * 0.86;
      ctx.lineWidth = 1;
      ctx.strokeStyle = c.grid;
      ctx.beginPath();
      ctx.arc(cx, cy, rs, 0, TAU);
      ctx.stroke();
      const slots = 36;
      for (let i = 0; i < slots; i++) {
        const a = (TAU * i) / slots;
        this.line(cx + Math.cos(a) * rs, cy - Math.sin(a) * rs, cx + Math.cos(a) * R * 0.96, cy - Math.sin(a) * R * 0.96);
      }
      // Rotor: permanent magnets, d-axis 90° behind the current vector (id = 0 control)
      const rr = R * 0.36;
      const rot = theta - Math.PI / 2;
      ctx.save();
      ctx.globalAlpha = 0.32;
      ctx.fillStyle = c.phases[6];
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.arc(cx, cy, rr, -rot - Math.PI / 2, -rot + Math.PI / 2);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = c.phases[0];
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.arc(cx, cy, rr, -rot + Math.PI / 2, -rot + (3 * Math.PI) / 2);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
      ctx.strokeStyle = c.axis;
      ctx.beginPath();
      ctx.arc(cx, cy, rr, 0, TAU);
      ctx.stroke();

      // Phase axes with labels, and each phase current acting along its axis
      const rv = rs * 0.92;
      for (let k = 0; k < n; k++) {
        const axis = (TAU * k) / n;
        const ax = Math.cos(axis);
        const ay = -Math.sin(axis);
        const color = c.phases[k % 9];
        ctx.strokeStyle = color;
        ctx.globalAlpha = 0.35;
        ctx.lineWidth = 1;
        this.line(cx, cy, cx + ax * rs, cy + ay * rs);
        ctx.globalAlpha = 1;
        if (R > 44 || n <= 7) {
          ctx.fillStyle = color;
          ctx.textAlign = 'center';
          ctx.fillText(LABELS[k], cx + ax * (R + 9), cy + ay * (R + 9) + 3.5);
        }
        const len = rv * 0.75 * currents[k];
        this.arrow(cx, cy, cx + ax * len, cy + ay * len, color, 1.3, 5);
      }

      // Resultant space vector (amplitude-invariant Clarke): constant length, rotating
      let sx = 0;
      let sy = 0;
      for (let k = 0; k < n; k++) {
        const axis = (TAU * k) / n;
        sx += currents[k] * Math.cos(axis);
        sy += currents[k] * Math.sin(axis);
      }
      sx = (2 / n) * sx;
      sy = (2 / n) * sy;
      ctx.save();
      ctx.globalAlpha = 0.45;
      ctx.strokeStyle = c.vector;
      ctx.setLineDash([2, 5]);
      ctx.beginPath();
      ctx.arc(cx, cy, rv, 0, TAU);
      ctx.stroke();
      ctx.restore();
      const tipX = cx + sx * rv;
      const tipY = cy - sy * rv;
      ctx.save();
      ctx.globalAlpha = 0.28;
      this.arrow(cx, cy, tipX, tipY, c.accent, 7, 12);
      ctx.restore();
      this.arrow(cx, cy, tipX, tipY, c.vector, 2.4, 8);
      ctx.fillStyle = c.vector;
      ctx.beginPath();
      ctx.arc(cx, cy, 2.6, 0, TAU);
      ctx.fill();
      ctx.fillStyle = c.text;
      ctx.textAlign = 'right';
      ctx.fillText(`${n}-PHASE PMSM`, w - pad, sceneH + 10);

      /* ---------- Phase currents on a rolling scope (bottom strip) ---------- */
      const x0 = pad;
      const x1 = w - pad;
      const top = sceneH + 20;
      const bottom = h - 8;
      const wy = (top + bottom) / 2;
      const amp = ((bottom - top) / 2) * 0.86;
      ctx.lineWidth = 1;
      ctx.strokeStyle = c.grid;
      const cols = 10;
      for (let i = 0; i <= cols; i++) {
        const x = Math.round(x0 + ((x1 - x0) * i) / cols) + 0.5;
        this.line(x, top, x, bottom);
      }
      for (let i = -1; i <= 1; i++) {
        const y = Math.round(wy + amp * i) + 0.5;
        this.line(x0, y, x1, y);
      }
      ctx.strokeStyle = c.axis;
      this.line(x0, wy, x1, wy);
      ctx.textAlign = 'right';
      ctx.fillStyle = c.text;
      ctx.fillText('t', x1 - 2, wy - 5);

      const steps = Math.max(60, Math.round((x1 - x0) / 3));
      for (let k = n - 1; k >= 0; k--) {
        const color = c.phases[k % 9];
        ctx.strokeStyle = color;
        ctx.lineWidth = k === 0 ? 2 : 1.2;
        ctx.globalAlpha = k === 0 ? 1 : 0.85;
        ctx.beginPath();
        for (let i = 0; i <= steps; i++) {
          const u = i / steps;
          const angle = theta - this.window * (1 - u) - (TAU * k) / n;
          const x = x0 + (x1 - x0) * u;
          const y = wy - amp * Math.cos(angle);
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
        ctx.globalAlpha = 1;
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.arc(x1, wy - amp * currents[k], k === 0 ? 3 : 2.2, 0, TAU);
        ctx.fill();
      }
      // Axis label on a dark chip so the traces never cover it
      ctx.textAlign = 'left';
      ctx.fillStyle = 'rgba(8, 16, 30, 0.85)';
      ctx.fillRect(x0 + 1, top - 1, 30, 14);
      ctx.fillStyle = c.text;
      ctx.fillText('i(t)', x0 + 4, top + 10);
    }
  }

  Site.initScope = (root) => (root ? new Scope(root) : null);
})();
