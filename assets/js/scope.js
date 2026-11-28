/* =============================================================================
   SCOPE: hero visualisation
   Left: the n fixed phase axes of a multiphase machine. Each arrow is that
   phase's current i_k(t) acting along its axis; their (2/n)-scaled sum is the
   constant-length rotating space vector (the rotating field).
   Right: the same balanced currents i_k(t) = cos(θ − 2πk/n) on a rolling scope.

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
        `${this.playing ? 'Animated' : 'Static'} diagram of ${NUMBER_WORDS[n]} balanced phase currents and their rotating space vector`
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

    draw() {
      const { ctx, width: w, height: h, colors: c, phases: n, theta } = this;
      if (!w || !h) return;
      ctx.clearRect(0, 0, w, h);

      const pad = 14;
      const compact = w < 420;
      const R = Math.max(30, Math.min(h / 2 - 26, w * (compact ? 0.21 : 0.2)));
      const cx = pad + R + 10;
      const cy = h / 2;
      const x0 = cx + R + (compact ? 22 : 34);
      const x1 = w - pad;
      const amp = (h / 2 - 30) * 0.86;

      // Background grid (scope graticule)
      ctx.lineWidth = 1;
      ctx.strokeStyle = c.grid;
      const cols = 8;
      for (let i = 0; i <= cols; i++) {
        const x = Math.round(x0 + ((x1 - x0) * i) / cols) + 0.5;
        this.line(x, 14, x, h - 14);
      }
      for (let i = -2; i <= 2; i++) {
        const y = Math.round(cy + (amp * i) / 2) + 0.5;
        this.line(x0, y, x1, y);
      }

      // Scope axes and labels
      ctx.strokeStyle = c.axis;
      this.line(x0, cy, x1, cy);
      this.line(x0 + 0.5, 14, x0 + 0.5, h - 14);
      ctx.fillStyle = c.text;
      ctx.font = '500 10px "JetBrains Mono", ui-monospace, monospace';
      ctx.textBaseline = 'alphabetic';
      ctx.textAlign = 'left';
      ctx.fillText('i(t)', x0 + 6, 24);
      ctx.textAlign = 'right';
      ctx.fillText('t', x1 - 4, cy - 6);

      // Phase-axis diagram: circle, α–β axes
      ctx.setLineDash([3, 4]);
      ctx.strokeStyle = c.axis;
      this.line(cx - R - 8, cy, cx + R + 8, cy);
      this.line(cx, cy - R - 8, cx, cy + R + 8);
      ctx.setLineDash([]);
      ctx.strokeStyle = c.grid;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, TAU);
      ctx.stroke();
      ctx.fillStyle = c.text;
      ctx.textAlign = 'left';
      // Axis names sit just off the axes so they never collide with phase labels.
      ctx.fillText('α', cx + R + 4, cy + 14);
      ctx.textAlign = 'right';
      ctx.fillText('β', cx - 5, cy - R - 2);

      const currents = [];
      for (let k = 0; k < n; k++) currents.push(Math.cos(theta - (TAU * k) / n));

      // Fixed phase axes + pulsating phase contributions
      for (let k = 0; k < n; k++) {
        const axis = (TAU * k) / n;
        const ax = Math.cos(axis);
        const ay = -Math.sin(axis);
        const color = c.phases[k % 9];
        ctx.strokeStyle = c.grid;
        ctx.lineWidth = 1;
        this.line(cx, cy, cx + ax * R, cy + ay * R);
        ctx.fillStyle = color;
        ctx.textAlign = 'center';
        ctx.fillText(LABELS[k], cx + ax * (R + 11), cy + ay * (R + 11) + 3.5);
        // Arrow length ∝ i_k(t); negative currents point along the opposite direction.
        const len = R * 0.9 * currents[k];
        this.arrow(cx, cy, cx + ax * len, cy + ay * len, color, 1.5, 6);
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
      ctx.arc(cx, cy, R * 0.9, 0, TAU);
      ctx.stroke();
      ctx.restore();
      // Glow drawn as a wide translucent stroke: much cheaper per frame than shadowBlur.
      const tipX = cx + sx * R * 0.9;
      const tipY = cy - sy * R * 0.9;
      ctx.save();
      ctx.globalAlpha = 0.28;
      this.arrow(cx, cy, tipX, tipY, c.accent, 7, 13);
      ctx.restore();
      this.arrow(cx, cy, tipX, tipY, c.vector, 2.5, 9);
      ctx.fillStyle = c.vector;
      ctx.beginPath();
      ctx.arc(cx, cy, 3, 0, TAU);
      ctx.fill();

      // Rolling scope traces: newest sample at the right edge
      const steps = Math.max(60, Math.round((x1 - x0) / 3));
      for (let k = n - 1; k >= 0; k--) {
        const color = c.phases[k % 9];
        ctx.strokeStyle = color;
        ctx.lineWidth = k === 0 ? 2 : 1.25;
        ctx.globalAlpha = k === 0 ? 1 : 0.85;
        ctx.beginPath();
        for (let i = 0; i <= steps; i++) {
          const u = i / steps;
          const angle = theta - this.window * (1 - u) - (TAU * k) / n;
          const x = x0 + (x1 - x0) * u;
          const y = cy - amp * Math.cos(angle);
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
        ctx.globalAlpha = 1;
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.arc(x1, cy - amp * currents[k], k === 0 ? 3 : 2.2, 0, TAU);
        ctx.fill();
      }
    }
  }

  Site.initScope = (root) => (root ? new Scope(root) : null);
})();
