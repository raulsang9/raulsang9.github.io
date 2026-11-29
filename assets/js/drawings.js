/* =============================================================================
   DRAWINGS: the diagrams and 3D scenes of the project dialogs
   -----------------------------------------------------------------------------
   Each drawing is registered with Site.viz.define(name, height, draw) and used
   from data/content.js as { type: 'diagram', svg: name, parts: [...] }.
   - 2D block diagrams use a 480-wide viewBox and the d-* classes.
   - 3D scenes are isometric (scene() / renderScene() in viz.js), drawn from the
     photos, CAD models and figures of the original reports.
   Every element tagged with data-part="<id>" is selectable when the project
   describes that part. draw(ids) receives the described ids, so a drawing can
   add optional elements (e.g. the interface PCB in the Q2A project).
   ========================================================================== */
(function () {
  'use strict';

  const V = window.Site && window.Site.viz;
  if (!V || !V.define) return;
  const { box, wire, arrow, label, sub, coil, coilV, resistor, scene, renderScene } = V.kit;
  const def = V.define;

  // Compact box: title and an optional subtitle (and a second subtitle line).
  const cbox = (part, x, y, w, h, title, s1, s2, cls = '') => `
    <g class="d-node" data-part="${part}">
      <rect class="d-box ${cls}" x="${x}" y="${y}" width="${w}" height="${h}" rx="6"/>
      <text class="d-title d-title--sm" x="${x + w / 2}" y="${y + h / 2 + (s2 ? -9 : s1 ? -2.5 : 4.5)}">${title}</text>
      ${s1 ? `<text class="d-sub d-sub--sm" x="${x + w / 2}" y="${y + h / 2 + (s2 ? 5 : 11.5)}">${s1}</text>` : ''}
      ${s2 ? `<text class="d-sub d-sub--sm" x="${x + w / 2}" y="${y + h / 2 + 18}">${s2}</text>` : ''}
    </g>`;
  // Power switch (simplified transistor) whose top edge is at y.
  const sw = (x, y) => `<rect class="d-sw" x="${x - 7}" y="${y}" width="14" height="24" rx="3"/><path class="d-sw-mark" d="M${x - 3} ${y + 18}L${x + 3} ${y + 6}"/>`;
  const dot = (x, y) => `<circle class="d-dot" cx="${x}" cy="${y}" r="2.6"/>`;
  const up = (x, y0, y1) => `${wire(`M${x} ${y0}V${y1 + 6}`)}${arrow(x, y1, 'up')}`;

  /* ===========================================================================
     MSc thesis
     ======================================================================== */

  // Race car seen from above: four in-wheel nine-phase drives.
  def('ev', 250, () => {
    const wheel = (x, y) => `<rect class="d-box d-tyre" x="${x}" y="${y}" width="56" height="28" rx="7"/>`;
    const motor = (cx, cy) => `<circle class="d-box d-motor" cx="${cx}" cy="${cy}" r="10.5"/><text class="d-mini" x="${cx}" y="${cy + 3.5}">9φ</text>`;
    const reducer = (x, y) => `<rect class="d-box" x="${x}" y="${y}" width="12" height="12" rx="2"/><circle class="d-gear-s" cx="${x + 6}" cy="${y + 6}" r="3"/>`;
    const vsc = (x, y) => `<rect class="d-box" x="${x}" y="${y}" width="34" height="18" rx="4"/><text class="d-mini" x="${x + 17}" y="${y + 12.5}">VSC</text>`;
    const corners = [
      [100, 26, 82],
      [330, 26, 103],
      [100, 196, 168],
      [330, 196, 147],
    ];
    const arms = corners
      .map(([x, y, yb]) => {
        const ye = y < 100 ? y + 28 : y;
        return `M${x + 14} ${ye}L${x + 22} ${yb}M${x + 42} ${ye}L${x + 34} ${yb}`;
      })
      .join('');
    return `
      <path class="d-arm" d="${arms}"/>
      <g class="d-node" data-part="vehicle">
        <path class="d-box d-body" d="M66 104L118 96L148 80L300 80L322 98L420 116Q434 125 420 134L322 152L300 170L148 170L118 154L66 146Z"/>
        <rect class="d-box" x="34" y="58" width="22" height="134" rx="4"/>
        <rect class="d-box" x="424" y="64" width="20" height="122" rx="4"/>
        <ellipse class="d-box" cx="284" cy="125" rx="16" ry="10"/><circle class="d-box" cx="280" cy="125" r="6"/>
        <circle class="d-cog" cx="176" cy="125" r="7"/><path class="d-cog-q" d="M176 118a7 7 0 0 1 7 7h-7zM176 132a7 7 0 0 1 -7 -7h7z"/>
        <path class="d-wire d-wire--dash" d="M448 125h18"/>${arrow(474, 125)}
      </g>
      <g class="d-node" data-part="tyres">${corners.map(([x, y]) => wheel(x, y)).join('')}</g>
      <g class="d-node" data-part="drivetrain">${corners.map(([x, y]) => reducer(x + 36, y + 8)).join('')}</g>
      <g class="d-node" data-part="motors">${corners.map(([x, y]) => motor(x + 18, y + 14)).join('')}</g>
      ${wire('M175 86V66H118V50.5M175 164V184H118V199.5M287 86V66H348V50.5M287 164V184H348V199.5', 'd-wire--thin')}
      <g class="d-node" data-part="converter">${vsc(158, 86)}${vsc(158, 146)}${vsc(270, 86)}${vsc(270, 146)}</g>
      ${wire('M196 110H175V104M196 140H175V146M256 110H287V104M256 140H287V146', 'd-wire--thin')}
      ${box('battery', 196, 102, 60, 46, 'Battery', '132s5p')}
      ${box('vcu', 334, 113, 42, 24, 'VCU')}
      <g class="d-node" data-part="data">
        <rect class="d-box" x="170" y="218" width="130" height="26" rx="6"/>
        <text class="d-sub" x="235" y="235">Track data</text>
      </g>
      ${wire('M300 231H316V125H327', 'd-wire--dash')}${arrow(334, 125)}`;
  });

  // Current references in the d–q plane: MTPA, field weakening, MTPV.
  def('mtpa', 250, () => {
    const O = [300, 150];
    const A = [262, 68.4];
    const B = [222.1, 105];
    const C = [210, 150];
    const tq = (K) => {
      let d = '';
      for (let x = 140; x <= 322; x += 6) d += `${d ? 'L' : 'M'}${x} ${(150 - K / (1 + 0.006 * (300 - x))).toFixed(1)}`;
      return d;
    };
    return `
      <path class="d-axis" d="M40 150H468M300 236V14"/>${arrow(474, 150, 'right', 'd-head--axis')}<path class="d-head d-head--axis" d="M300 8l-4 7h8z"/>
      <text class="d-label d-halo" x="462" y="168" text-anchor="end">${sub('i', 'd')}</text>
      <text class="d-label d-halo" x="308" y="20">${sub('i', 'q')}</text>
      <g class="d-node" data-part="torque">
        <path class="d-curve d-curve--soft" d="${tq(62)}"/><path class="d-curve d-curve--soft" d="${tq(95)}"/>
        <text class="d-label d-halo" x="326" y="84">${sub('T', '1')}</text><text class="d-label d-halo" x="326" y="45">${sub('T', '2')} &gt; ${sub('T', '1')}</text>
      </g>
      <g class="d-node" data-part="vlim">
        <ellipse class="d-curve ph2" cx="${C[0]}" cy="${C[1]}" rx="113.8" ry="91.7"/>
        <ellipse class="d-curve ph2" cx="${C[0]}" cy="${C[1]}" rx="57.1" ry="46"/>
        <circle class="d-dot" cx="${C[0]}" cy="${C[1]}" r="2.4"/>
        <text class="d-label d-halo ph-text ph2" x="18" y="236">Voltage limit</text>
        <text class="d-label d-halo ph-text ph2" x="108" y="196" text-anchor="end">${sub('ω', 'base')}</text>
        <text class="d-label d-halo ph-text ph2" x="150" y="210">${sub('ω', 'MTPV')}</text>
      </g>
      <g class="d-node" data-part="ilim">
        <circle class="d-curve d-curve--grey" cx="${O[0]}" cy="${O[1]}" r="90"/>
        <text class="d-label d-halo" x="384" y="92">Current limit</text>
      </g>
      <g class="d-node" data-part="mtpa">
        <path class="d-curve d-curve--main ph7" d="M${O[0]} ${O[1]}Q298 92 ${A[0]} ${A[1]}"/>
        <text class="d-label d-halo ph-text ph7" x="312" y="112">MTPA (I)</text>
      </g>
      <g class="d-node" data-part="fw">
        <path class="d-curve d-curve--main ph5" d="M${A[0]} ${A[1]}A90 90 0 0 0 ${B[0]} ${B[1]}"/>
        <text class="d-label d-halo ph-text ph5" x="236" y="54" text-anchor="end">Field weakening (II)</text>
      </g>
      <g class="d-node" data-part="mtpv">
        <path class="d-curve d-curve--main ph1" d="M${C[0]} ${C[1]}Q208 118 ${B[0]} ${B[1]}"/>
        <text class="d-label d-halo ph-text ph1" x="202" y="130" text-anchor="end">MTPV (III)</text>
      </g>
      <circle class="d-dot" cx="${A[0]}" cy="${A[1]}" r="3"/><circle class="d-dot" cx="${B[0]}" cy="${B[1]}" r="3"/>`;
  });

  // FOC-PI with carrier-based PWM: one PI current loop per d–q and x–y component.
  def('focpi', 270, () => {
    const rows = [44, 76, 108, 140, 172, 204];
    const refs = [sub('i', 'q', '*'), sub('i', 'd', '*'), `${sub('i', 'x1', '*')}=0`, `${sub('i', 'y1', '*')}=0`, `${sub('i', 'x2', '*')}=0`, `${sub('i', 'y2', '*')}=0`];
    let loops = '';
    rows.forEach((y, i) => {
      const x0 = i < 2 ? 84 : 102;
      loops += `${wire(`M${x0} ${y}H108`)}${arrow(115, y)}`;
      loops += `<text class="d-label" x="${i < 2 ? 88 : 62}" y="${i < 2 ? y - 5 : y + 4}">${refs[i]}</text>`;
      loops += `<circle class="d-sum" cx="122" cy="${y}" r="7"/><path class="d-sum-x" d="M118 ${y}h8M122 ${y - 4}v8"/>`;
      loops += `${wire(`M129 ${y}H134`)}${arrow(140, y)}<rect class="d-box" x="140" y="${y - 11}" width="36" height="22" rx="5"/><text class="d-title d-title--sm" x="158" y="${y + 4.5}">PI</text>`;
      loops += wire(`M176 ${y}H190`);
    });
    return `
      <text class="d-label" x="4" y="54">${sub('T', 'e', '*')}</text>${wire('M4 61H24')}${arrow(30, 61)}
      ${cbox('refs', 30, 30, 54, 62, 'MTPA')}
      ${wire('M42 118V98')}${arrow(42, 92, 'up')}<text class="d-label" x="47" y="118">ω</text>
      ${wire('M258 252H122V51', 'd-wire--dots')}
      <g class="d-node" data-part="pi">${loops}<path class="d-bus" d="M190 44V204"/></g>
      <text class="d-label" x="180" y="30">${sub('v', 'dqxy', '*')}</text>
      ${wire('M190 76H196')}${arrow(202, 76)}
      <g class="d-node" data-part="transform">
        <rect class="d-box" x="202" y="62" width="36" height="28" rx="5"/><text class="d-title d-title--sm" x="220" y="81">P⁻¹</text>
        ${wire('M238 76H242')}${arrow(248, 76)}
        <rect class="d-box" x="248" y="62" width="36" height="28" rx="5"/><text class="d-title d-title--sm" x="266" y="81">C⁻¹</text>
        <rect class="d-box" x="203" y="240" width="34" height="24" rx="5"/><text class="d-title d-title--sm" x="220" y="257">P</text>
        <rect class="d-box" x="250" y="240" width="34" height="24" rx="5"/><text class="d-title d-title--sm" x="267" y="257">C</text>
        ${wire('M250 252H243')}${arrow(237, 252, 'left')}${wire('M203 252H196')}
      </g>
      ${wire('M284 76H290')}${arrow(296, 76)}
      ${cbox('pwm', 296, 52, 50, 48, 'PWM', 'carrier')}
      ${wire('M346 76H352')}${arrow(358, 76)}
      <g class="d-node" data-part="vsc">
        <rect class="d-box" x="358" y="52" width="52" height="48" rx="6"/>
        <text class="d-title d-title--sm" x="384" y="72">VSC</text><text class="d-sub d-sub--sm" x="384" y="88">2-level</text>
        ${wire('M410 76H420')}
        <circle class="d-box" cx="446" cy="76" r="26"/><text class="d-title d-title--sm" x="446" y="74">PMSM</text><text class="d-sub d-sub--sm" x="446" y="89">9φ</text>
        <rect class="d-box" x="440" y="102" width="12" height="10" rx="2"/>
      </g>
      ${dot(414, 76)}${wire('M414 76V252H290')}${arrow(284, 252, 'left')}
      <text class="d-label" x="296" y="246">9 phase currents</text>
      ${wire('M446 112V173H419a5 5 0 0 0 -10 0H406')}${arrow(400, 173, 'left')}
      ${cbox('theta', 300, 150, 100, 46, 'Flux angle', 'θ = ∫p·ω + θ₀')}
      ${wire('M300 173H220V96')}${arrow(220, 90, 'up')}${dot(267, 173)}${wire('M267 173V234')}${arrow(267, 240, 'down')}`;
  });

  // MPC-ta: finite-control-set MPC with the application time of the selected vector.
  def('mpcta', 290, () => {
    const bx = 188;
    const bw = 134;
    const steps = [
      ['ta', 40, 'Application time', 't<tspan class="d-subscript" dy="3">a</tspan><tspan dy="-3"> ∝ |v*αβ| / v</tspan><tspan class="d-subscript" dy="3">dc</tspan><tspan dy="-3">​</tspan>'],
      ['cost', 80, 'Optimal vector', 'min J → v<tspan class="d-subscript" dy="3">sel</tspan><tspan dy="-3">​</tspan>'],
      ['cost', 120, 'Cost function', 'αβ + K·xy errors'],
      ['model', 160, 'Predict i(k+2)', 'machine model'],
      ['loop', 200, 'Each long vector', ''],
      ['delay', 240, 'Estimate i(k+1)', 'delay compensation'],
    ];
    let algo = '';
    steps.forEach(([part, y, t, s], i) => {
      algo += cbox(part, bx, y, bw, 30, t, s);
      if (i) algo += up(255, y, y - 10);
    });
    let dots = '';
    for (let k = 0; k < 18; k++) {
      const a = (Math.PI * 2 * k) / 18;
      dots += `<circle class="d-vdot" cx="${(372 + 17 * Math.cos(a)).toFixed(1)}" cy="${(210 + 17 * Math.sin(a)).toFixed(1)}" r="1.8"/>`;
    }
    const zeros = ['x1', 'y1', 'x2', 'y2']
      .map((c, i) => `<text class="d-label" x="106" y="${116 + i * 18}">${sub('i', c, '*')} = 0</text>${wire(`M160 ${112 + i * 18}H170`)}`)
      .join('');
    return `
      <text class="d-label" x="4" y="66">${sub('T', 'e', '*')}</text>${wire('M4 74H16')}${arrow(22, 74)}
      ${cbox('refs', 22, 54, 62, 40, 'MTPA')}
      ${wire('M84 64H98')}${arrow(104, 64)}${wire('M84 84H98')}${arrow(104, 84)}
      <text class="d-label" x="86" y="60">${sub('i', 'q', '*')}</text><text class="d-label" x="86" y="80">${sub('i', 'd', '*')}</text>
      <g class="d-node" data-part="transform">
        <rect class="d-box" x="104" y="54" width="36" height="40" rx="5"/><text class="d-title d-title--sm" x="122" y="79">P⁻¹</text>
      </g>
      ${wire('M122 34V48')}${arrow(122, 54, 'down')}<text class="d-label" x="128" y="38">θ</text>
      ${wire('M140 64H170M140 84H170')}<text class="d-label" x="146" y="60">${sub('i', 'α', '*')}</text><text class="d-label" x="146" y="80">${sub('i', 'β', '*')}</text>
      ${zeros}
      <path class="d-bus" d="M170 58V166"/>${wire('M170 135H182')}${arrow(188, 135)}
      <rect class="d-frame" x="180" y="14" width="152" height="264" rx="10"/>
      <text class="d-label" x="188" y="30">MPC-ta ALGORITHM</text>
      ${algo}
      ${wire('M322 95H327V208')}${arrow(322, 208, 'left')}
      <g class="d-node" data-part="vectors">
        <rect class="d-box" x="338" y="172" width="68" height="62" rx="6"/>
        <text class="d-title d-title--sm" x="372" y="186">Vectors</text>${dots}<circle class="d-dot" cx="372" cy="210" r="2"/>
      </g>
      ${wire('M338 222H330')}${arrow(322, 222, 'left')}
      ${wire('M322 55H338')}${arrow(344, 55)}
      <g class="d-node" data-part="vsc">
        <rect class="d-box" x="344" y="40" width="60" height="56" rx="6"/>
        <text class="d-title d-title--sm" x="374" y="64">VSC-2L</text><text class="d-sub d-sub--sm" x="374" y="80">9 phases</text>
        ${wire('M404 68H420')}
        <circle class="d-box" cx="446" cy="68" r="26"/><text class="d-title d-title--sm" x="446" y="66">PMSM</text><text class="d-sub d-sub--sm" x="446" y="81">9φ</text>
        <rect class="d-box" x="440" y="94" width="12" height="10" rx="2"/>
      </g>
      ${dot(412, 68)}${wire('M412 68V255H398')}${arrow(392, 255, 'left')}
      <g class="d-node" data-part="delay">
        <rect class="d-box" x="352" y="243" width="40" height="24" rx="5"/><text class="d-title d-title--sm" x="372" y="260">C</text>
      </g>
      ${wire('M352 255H328')}${arrow(322, 255, 'left')}
      ${wire('M446 104V282H53V100')}${arrow(53, 94, 'up')}<text class="d-label" x="60" y="276">ω (encoder)</text>`;
  });

  /* ===========================================================================
     Five-phase open-end winding drive
     ======================================================================== */
  def('oew', 290, () => {
    const legs = [140, 200, 260, 320, 380];
    let inv1 = '';
    let inv2 = '';
    let wind = '';
    legs.forEach((x, k) => {
      inv1 += `${wire(`M${x} 20V26M${x} 50V84M${x} 108V112`)}${sw(x, 26)}${sw(x, 84)}`;
      inv2 += `${wire(`M${x} 178V182M${x} 206V240M${x} 264V270`)}${sw(x, 182)}${sw(x, 240)}`;
      const xw = x + 18;
      const ph = `ph${k + 1}`;
      wind += `<path class="d-phase ${ph}" d="M${x} 67H${xw}V107a5 5 0 0 1 0 10V132M${xw} 164V173a5 5 0 0 1 0 10V223H${x}"/>`;
      wind += coilV(xw, 132, 164, ph);
      wind += `<circle class="d-dot ${ph}" cx="${x}" cy="67" r="3"/><circle class="d-dot ${ph}" cx="${x}" cy="223" r="3"/>`;
      wind += `<text class="d-label ph-text ${ph}" x="${xw - 12}" y="152">${'abcde'[k]}</text>`;
    });
    return `
      <g class="d-node" data-part="dc">
        <path class="d-rail" d="M40 20H410M40 270H410M40 20V270"/>
        <path class="d-rail d-rail--neg" d="M70 112H410M70 178H410M70 112V178"/>
        <path class="d-wire" d="M40 145H50M58 145H70"/><path class="d-plate" d="M51 131V159"/><path class="d-plate" d="M58 138V152"/>
        <text class="d-label" x="4" y="149">Vdc</text>
        ${dot(40, 20)}${dot(40, 270)}${dot(70, 112)}${dot(70, 178)}
      </g>
      <g class="d-node" data-part="vsc1">${inv1}<text class="d-label" x="418" y="62">Inverter</text><text class="d-label" x="418" y="76">1</text></g>
      <g class="d-node" data-part="vsc2">${inv2}<text class="d-label" x="418" y="218">Inverter</text><text class="d-label" x="418" y="232">2</text></g>
      <g class="d-node" data-part="windings">
        <rect class="d-frame d-frame--part" x="116" y="124" width="296" height="48" rx="8"/>
        ${wind}
        <text class="d-label" x="418" y="144">PMSM</text><text class="d-label" x="418" y="158">5 phases</text>
      </g>`;
  });

  /* ===========================================================================
     Gearbox vibration bench
     ======================================================================== */
  def('gearbox3d', 300, () => {
    const s = scene();
    // Table behind the bed with the drives and the controller
    [[-10, -92], [206, -92], [-10, -60], [206, -60]].forEach(([x, z]) => s.box(x, 0, z, 3, 52, 3, '#5b6474'));
    s.box(-14, 52, -96, 228, 4, 40, '#8a6d4c');
    s.part('kollmorgen', () => {
      s.box(0, 56, -88, 16, 32, 22, '#3a3f47', { front: '#2a2f37' });
      s.box(3, 78, -65.8, 10, 6, 0.4, '#93c5fd');
      s.box(24, 56, -84, 26, 1.5, 18, '#2b3445');
      s.poly([[24, 57.5, -84], [50, 57.5, -84], [50, 74, -88], [24, 74, -88]], '#1e3a5f');
      s.label('Kollmorgen drive', [8, 88, -77], -6, -22);
    });
    s.part('dspace', () => {
      s.box(68, 56, -90, 46, 16, 30, '#1f2937', { front: '#273449' });
      for (let i = 0; i < 6; i++) s.box(72 + i * 6.5, 60, -60.2, 4, 6, 0.4, '#94a3b8');
      s.label('dSPACE MicroLabBox II', [92, 72, -75], 6, -46);
    });
    s.part('pcbs', () => {
      [122, 140].forEach((x) => {
        s.box(x, 56, -74, 14, 1.4, 11, '#15803d');
        s.box(x + 3, 57.4, -71, 4, 1.4, 4, '#111827');
        s.box(x + 9, 57.4, -70, 3, 1.4, 3, '#111827');
      });
      s.label('Interface PCBs', [140, 58, -68], 34, -30);
    });
    s.part('infineon', () => {
      s.box(164, 56, -88, 28, 1.6, 20, '#1d4f91');
      s.box(170, 57.6, -84, 14, 8, 10, '#a3acb9');
      for (let i = 0; i < 4; i++) s.line([171 + i * 3.6, 65.6, -84], [171 + i * 3.6, 65.6, -74], 'iso-detail');
      s.label('Infineon inverter', [182, 66, -79], 26, -12);
    });
    // Power and signal cables (behind the bed and the machines)
    s.path([[8, 56, -66], [8, 30, -40], [27, 62, 0]], 'iso-cable', '#fb923c');
    s.path([[178, 56, -68], [178, 30, -40], [167, 62, 0]], 'iso-cable', '#22d3ee');
    s.path([[114, 62, -72], [122, 57.4, -68]], 'iso-signal');
    s.path([[154, 57.4, -68], [164, 57.6, -76]], 'iso-signal');
    // Bed plate
    s.box(0, 0, -24, 210, 10, 56, '#151b26');
    s.part('motor1', () => {
      s.box(10, 10, -8, 40, 5, 24, '#2a3446');
      s.cylinder(4, 56, 36, 4, 18, '#8d95a3', { shaft: 20 });
      s.box(20, 54, -4, 14, 8, 12, '#8d95a3');
      s.label('Motor 1 · speed', [18, 36, 22], -16, 40);
    });
    s.part('gearbox', () => {
      s.box(76, 10, -16, 46, 48, 40, '#3fae6a');
      s.disc('z', 24.2, 92, 36, 11, 'rgba(255,255,255,0.12)', 'rgba(220,252,231,0.75)');
      s.disc('z', 24.2, 110, 26, 7, 'rgba(255,255,255,0.12)', 'rgba(220,252,231,0.75)');
      s.cyl('x', 122, 140, 4, 26, 2.4, '#9aa6b8', { n: 14 });
      s.label('Gearbox', [100, 14, 24], -30, 50);
    });
    s.part('motor2', () => {
      s.box(150, 10, -8, 44, 5, 24, '#2a3446');
      s.box(136, 10, -2, 6, 22, 12, '#2a3446');
      s.cylinder(140, 198, 26, 4, 16, '#8d95a3');
      s.box(160, 42, -4, 14, 8, 12, '#8d95a3');
      s.label('Motor 2 · transducer', [188, 26, 20], 14, 30);
    });
    return renderScene(s, 480, 300);
  });

  // Transducer control architectures compared in the simulator (V1, V2, V3).
  const gearboxBlock = () => `
    <g class="d-node" data-part="gearbox">
      <rect class="d-box d-box--green" x="14" y="44" width="96" height="124" rx="8"/>
      <circle class="d-gear d-gear--green" cx="52" cy="88" r="20"/><circle class="d-gear d-gear--green" cx="80" cy="124" r="13"/>
      <text class="d-sub" x="62" y="160">gearbox</text>
    </g>`;
  const machine = (part, x, title, header, torque) => `
    <text class="d-label d-label--c" x="${x + 50}" y="22">${header}</text>
    <g class="d-node" data-part="${part}">
      <rect class="d-box" x="${x}" y="84" width="100" height="44" rx="7"/>
      <text class="d-title d-title--sm" x="${x + 50}" y="110">${title}</text>
      <path class="d-torque" d="M${x + 50} 84V44"/><path class="d-torque-head" d="M${x + 50} 36l-4 8h8z"/>
      <text class="d-label d-torque-text" x="${x + 58}" y="52">${torque}</text>
    </g>`;
  const ctrl = (part, x, w, title, s1, inputs) => `
    ${cbox(part, x, 158, w, 38, title, s1)}
    ${up(x + w / 2, 158, 128)}<text class="d-label" x="${x + w / 2 + 6}" y="148">v*</text>
    ${wire(`M${x + w / 2 + 50} 116H${x + w + 12}V177H${x + w + 6}`)}${arrow(x + w, 177, 'left')}<text class="d-label" x="${x + w + 16}" y="150">i</text>
    ${inputs ? `<text class="d-label d-torque-text" x="${x - 54}" y="174">${sub('Γ', '2', '*')}</text>${wire(`M${x - 30} 170H${x - 6}`, 'd-torque-wire')}${arrow(x, 170, 'right', 'd-head--torque')}
    <text class="d-label" x="${x - 54}" y="192">${sub('θ', '2')}</text>${wire(`M${x - 30} 188H${x - 6}`)}${arrow(x, 188)}` : ''}`;
  const shaft = (x0, x1, lbl) => `<path class="d-shaft d-shaft--grey" d="M${x0} 106H${x1}"/>${lbl ? `<text class="d-label" x="${(x0 + x1) / 2 - 8}" y="98">${lbl}</text>` : ''}`;

  def('gbv1', 206, () => `
    ${gearboxBlock()}${shaft(110, 220, sub('Ω', '2'))}
    ${machine('motor2', 220, 'Motor 2', 'TORQUE CONTROL', sub('Γ', '2'))}
    ${ctrl('ctrl', 210, 120, 'Torque control', 'FOC-PI', true)}`);
  def('gbv2', 206, () => `
    ${gearboxBlock()}${shaft(110, 156, sub('Ω', '2'))}
    ${machine('transducer', 156, 'Transducer', 'SHUNT', sub('Γ', 't'))}
    ${shaft(256, 340)}
    ${machine('motor2', 340, 'Motor 2', 'TORQUE CONTROL', sub('Γ', '2'))}
    ${ctrl('shunt', 146, 120, 'Capacitor', 'RC shunt emulator', false)}
    ${ctrl('ctrl', 330, 120, 'Torque control', 'FOC-PI', false)}`);
  def('gbv3', 206, () => `
    ${gearboxBlock()}${shaft(110, 220, sub('Ω', '2'))}
    ${machine('motor2', 220, 'Motor 2', 'TORQUE + VIBRATION CONTROL', sub('Γ', '2'))}
    ${ctrl('ctrl', 200, 140, 'Combined control', 'torque + vibration', true)}`);

  /* ===========================================================================
     Interface PCBs (gearbox bench)
     ======================================================================== */
  def('pcb', 204, () => {
    const row1 = [
      ['sensor', 'Sensors', 'isolated'],
      ['diff', 'Diff. amp', 'centring'],
      ['filter', 'Filter', 'anti-alias'],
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
    out += box('iso', 172, 148, 136, 46, 'Digital isolators', 'high CMTI');
    out += wire('M308 171H354') + arrow(354, 171);
    out += box('inv', 354, 148, 120, 46, '2 inverters', 'gate signals');
    return out;
  });

  /* ===========================================================================
     Nine-phase bench (Lab 32, School of Industrial Engineering, University of Málaga)
     ======================================================================== */
  def('bench9', 300, (ids) => {
    const s = scene();
    // Back table with the power electronics and the control desk
    s.box(-20, 0, -95, 250, 2, 40, '#1d2638');
    [[-16, -92], [222, -92], [-16, -59], [222, -59]].forEach(([x, z]) => s.box(x, 0, z, 3, 62, 3, '#5b6474'));
    s.box(-20, 62, -95, 250, 4, 40, '#8a6d4c');
    s.part('dsp', () => {
      s.box(-8, 66, -86, 34, 3, 16, '#2b3445');
      s.box(-4, 69, -84, 2, 10, 2, '#2b3445');
      s.box(-12, 79, -86, 22, 20, 2, '#111827', { front: '#1e3a5f' });
      s.box(12, 79, -84, 18, 16, 2, '#111827', { front: '#1e3a5f' });
      s.box(0, 66, -70, 14, 2, 8, '#3b82f6');
      s.label('Control desk + DSP', [-12, 92, -85], -12, 6);
    });
    s.part('vsc', () => {
      s.box(50, 66, -90, 46, 58, 30, '#b8c4b0');
      s.line([56, 116, -60], [90, 116, -60], 'iso-detail');
      s.label('SiC converter (9φ)', [60, 124, -75], -18, -18);
    });
    s.part('q2a', () => {
      s.box(106, 66, -86, 16, 24, 14, '#2f6fd0');
      s.box(109, 80, -72.5, 10, 6, 0.5, '#93c5fd');
      s.label('Q2A drive', [114, 90, -79], 26, -64);
    });
    if (ids.has('board')) {
      // Opto-isolated interface board designed for the Q2A drive (Electrical Engineering thesis)
      s.part('board', () => {
        s.box(104, 66, -68, 18, 1.6, 10, '#16a34a');
        s.box(107, 67.6, -66, 4, 1.4, 3, '#111827');
        s.box(113, 67.6, -66, 4, 1.4, 3, '#111827');
        s.box(107, 67.6, -61.5, 10, 1.4, 2, '#e5e7eb');
        s.path([[113, 67.6, -68], [113, 72, -72]], 'iso-signal');
        s.label('Interface PCB', [116, 68, -59], 40, 40, 'green');
      });
    }
    s.part('brake', () => {
      s.box(126, 66, -84, 14, 20, 12, '#8a94a6');
      s.label('Braking unit', [133, 86, -78], 44, -40);
    });
    s.part('dc', () => {
      s.box(152, 66, -90, 54, 36, 30, '#d7dce3');
      for (let i = 0; i < 9; i++) s.line([158 + i * 5, 70, -60], [158 + i * 5, 96, -60], 'iso-grille');
      s.label('DC source', [192, 98, -75], 30, -6);
    });
    s.part('resistor', () => {
      s.box(204, 0, -46, 10, 34, 8, '#3a3f4a');
      for (let i = 0; i < 4; i++) s.line([205 + i * 2.6, 3, -38], [205 + i * 2.6, 32, -38], 'iso-fin');
      s.label('Resistor', [214, 20, -42], 22, 18);
    });
    // Bed plate with safety stripes
    s.box(0, 0, -20, 200, 14, 56, '#151b26');
    for (let i = 0; i < 4; i++) s.poly([[78 + i * 9, 14.1, 0], [84 + i * 9, 14.1, 0], [80 + i * 9, 14.1, 12], [74 + i * 9, 14.1, 12]], '#facc15', 'none');
    s.part('pmsm', () => {
      s.box(18, 14, -6, 46, 6, 28, '#2a3446');
      s.cylinder(14, 66, 40, 8, 20, '#4a5870', { shaft: 8 });
      s.box(30, 58, -2, 18, 10, 16, '#4a5870');
      s.label('Nine-phase PMSM', [30, 60, 14], -24, 26);
    });
    s.part('coupling', () => {
      s.cylinder(74, 88, 40, 8, 7, '#facc15', { fins: false });
      s.label('Coupling', [82, 46, 14], -12, 52);
    });
    s.part('im', () => {
      s.box(100, 14, -10, 74, 6, 36, '#2a3446');
      s.cylinder(88, 186, 46, 8, 27, '#4a5870');
      s.box(116, 72, -6, 22, 8, 18, '#4a5870');
      s.label('Induction machine (3φ)', [150, 52, 30], 18, 18);
    });
    return renderScene(s, 480, 300);
  });

  // Firmware and hardware of the nine-phase bench: CCS project → DSP → converters → machines.
  def('firmware', 250, () => `
    <rect class="d-frame" x="4" y="8" width="192" height="236" rx="10"/>
    <text class="d-label" x="12" y="24">CODE COMPOSER STUDIO</text>
    ${cbox('main', 14, 32, 172, 40, 'Main programs', 'MAIN_FOC.c · MAIN_MPC.c')}
    ${cbox('lablib', 14, 80, 172, 54, 'lablib', 'control &amp; test settings', 'acquisition · hardware')}
    ${cbox('datatype', 14, 142, 172, 40, 'data_type', 'structures · globals')}
    ${cbox('profile', 14, 190, 172, 46, 'Vel_profile', 'speed/torque profiles')}
    ${wire('M196 126H208')}${arrow(214, 126)}<text class="d-label" x="194" y="117">USB</text>
    <g class="d-node" data-part="dsp">
      <rect class="d-box" x="214" y="92" width="104" height="68" rx="7"/>
      <text class="d-title d-title--sm" x="266" y="112">DSP</text>
      <text class="d-sub d-sub--sm" x="266" y="128">TMS320F28388D</text>
      <text class="d-mini" x="266" y="148">ePWM ADC eQEP</text>
    </g>
    ${wire('M266 92V53H332')}${arrow(338, 53)}<text class="d-label" x="272" y="70">PWM</text>
    ${wire('M266 160V197H332')}${arrow(338, 197)}<text class="d-label" x="272" y="186">commands</text>
    ${cbox('vsc', 338, 30, 74, 46, 'SiC VSC', '9 phases')}
    ${cbox('q2a', 338, 174, 74, 46, 'Q2A', 'drive · 3φ')}
    ${wire('M412 53H418')}${arrow(424, 53)}${wire('M412 197H418')}${arrow(424, 197)}
    <g class="d-node" data-part="machines">
      <rect class="d-box" x="424" y="30" width="52" height="46" rx="7"/><text class="d-title d-title--sm" x="450" y="50">PMSM</text><text class="d-sub d-sub--sm" x="450" y="66">9φ</text>
      <rect class="d-box" x="424" y="174" width="52" height="46" rx="7"/><text class="d-title d-title--sm" x="450" y="194">IM</text><text class="d-sub d-sub--sm" x="450" y="210">3φ</text>
      <path class="d-shaft" d="M450 80V170"/>
    </g>
    ${wire('M375 76V108H324', 'd-wire--dash')}${arrow(318, 108, 'left')}<text class="d-label" x="381" y="100">currents</text>
    ${wire('M450 140H324', 'd-wire--dash')}${arrow(318, 140, 'left')}<text class="d-label" x="326" y="134">encoder</text>`);

  // Six-phase bench, Lab 3507 (University of Málaga), where the MSc results were measured
  def('bench6', 300, () => {
    const s = scene();
    s.part('res', () => {
      s.box(-44, 0, -60, 36, 4, 26, '#6b7280');
      for (let i = 0; i < 5; i++) s.box(-40 + i * 7, 4, -50, 4, 40, 4, '#8b9a7a');
      s.box(-42, 6, -36, 32, 10, 4, '#d4a017');
      s.label('Load resistors', [-26, 44, -48], -10, -30);
    });
    s.part('control', () => {
      s.box(38, 0, -88, 3, 120, 3, '#9aa3b2');
      s.box(84, 0, -88, 3, 120, 3, '#9aa3b2');
      s.box(36, 74, -90, 54, 64, 16, '#c7ccd4');
      s.box(52, 104, -74, 22, 8, 0.6, '#1f2937');
    });
    s.part('conv', () => {
      s.box(150, 0, -90, 3, 118, 3, '#9aa3b2');
      s.box(196, 0, -90, 3, 118, 3, '#9aa3b2');
      s.box(146, 64, -92, 56, 66, 18, '#e9e3e6');
      s.box(150, 70, -74, 48, 54, 0.6, '#3b2f3a');
      s.box(155, 98, -73.4, 14, 16, 0.4, '#d6c08f');
      s.box(176, 80, -73.4, 16, 20, 0.4, '#a7b3c2');
      s.label('Converters', [174, 130, -83], 12, -12);
    });
    s.part('supply', () => {
      s.box(104, 0, -52, 40, 34, 26, '#e5e7eb');
      s.box(106, 34, -50, 36, 8, 22, '#efe7c9');
      s.label('DC supply', [124, 42, -39], 34, -30);
    });
    s.box(0, 0, -16, 214, 8, 44, '#3c4656');
    s.part('m5', () => {
      s.box(10, 8, -4, 38, 5, 20, '#22304a');
      s.cylinder(6, 52, 30, 6, 17, '#2b5aa8', { shaft: 6 });
      s.label('Five-phase machine', [20, 40, 20], -8, 46);
    });
    s.part('dcm', () => {
      s.box(62, 8, -10, 66, 54, 34, '#86b886');
      s.box(74, 62, -6, 30, 14, 22, '#9cc99c');
      s.cylinder(128, 140, 32, 7, 7, '#facc15', { fins: false });
      s.label('DC load machine', [92, 62, 8], 6, -62);
    });
    s.part('m6', () => {
      s.box(152, 8, -6, 48, 5, 26, '#22304a');
      s.cylinder(140, 206, 34, 7, 22, '#2b5aa8');
      s.box(158, 56, -2, 16, 9, 14, '#2b5aa8');
      s.label('Six-phase machine (DUT)', [186, 40, 28], 14, 16);
    });
    return renderScene(s, 480, 300);
  });

  /* ===========================================================================
     Electric Drive Simulator
     ======================================================================== */
  def('simulator', 214, () => `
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
    </g>`);

  /* ===========================================================================
     Battery model (Málaga Racing Team)
     ======================================================================== */

  // Accumulator: 12 modules of 11s5p cells, in pairs along six air channels.
  def('accumulator', 280, () => {
    const s = scene();
    const X0 = -10;
    const X1 = 150;
    const Z0 = -130;
    const Z1 = 6;
    const H = 40;
    s.part('container', () => {
      s.poly([[X0, 0, Z0], [X1, 0, Z0], [X1, 0, Z1], [X0, 0, Z1]], '#3a3f47');
      s.poly([[X0, 0, Z0], [X1, 0, Z0], [X1, H, Z0], [X0, H, Z0]], '#7a6648', undefined, { opacity: 0.6 });
      s.poly([[X0, 0, Z0], [X0, 0, Z1], [X0, H, Z1], [X0, H, Z0]], '#7a6648', undefined, { opacity: 0.45 });
      s.label('Container', [X0, H, -100], -10, -14);
    });
    for (let c = 0; c < 6; c++) {
      const z = -124 + c * 21;
      // Inlet air on the left end of every channel
      s.arrow([X0 - 22, 18, z + 8.5], [X0 - 2, 18, z + 8.5], 'iso-flow--cold');
      s.part('modules', () => {
        [0, 74].forEach((x) => {
          s.box(x, 2, z, 66, 30, 17, '#7f8899', { front: '#4f5765' });
          if (c === 5) {
            for (let r = 0; r < 5; r++) {
              for (let k = 0; k < 11; k++) s.disc('z', z + 17.1, x + 3.2 + k * 5.9 + (r % 2 ? 1.5 : 0), 5.5 + r * 5.8, 2.3, '#c9d0da', 'rgba(8,14,26,0.6)', { n: 10 });
            }
          }
        });
        if (c === 5) s.label('12 modules · 11s5p', [36, 32, z + 17], -40, 40);
      });
      s.part('separators', () => {
        s.box(67, 2, z, 3, 32, 17, '#d8c56a', { opacity: 0.85 });
        s.box(0, 2, z + 17.5, 140, 32, 1.4, '#d8c56a', { opacity: 0.35 });
        if (c === 5) s.label('FR-4 sheets', [68, 2, z + 17], 10, 46);
      });
      s.part('fans', () => {
        s.box(141, 3, z + 1, 4, 30, 15, '#1f2937');
        s.disc('x', 145.2, z + 8.5, 18, 6.5, '#0f172a', '#94a3b8', { n: 16 });
        s.line([145.3, 18, z + 3], [145.3, 18, z + 14], 'iso-blade');
        s.line([145.3, 12.5, z + 8.5], [145.3, 23.5, z + 8.5], 'iso-blade');
        if (c === 5) s.label('Extraction fans', [145, 26, z + 12], 24, 22);
      });
      s.part('hv', () => {
        s.path([[10, 32, z + 8], [30, 37, z + 8], [86, 37, z + 8], [130, 32, z + 8]], 'iso-cable', '#f59e0b');
        if (c < 5) s.path([[130, 32, z + 8], [138, 36, z + 18], [130, 32, z + 29]], 'iso-cable', '#f59e0b');
        if (c === 5) s.label('Series HV links', [60, 37, z + 8], 20, -60);
      });
      s.arrow([X1 + 2, 18, z + 8.5], [X1 + 22, 18, z + 8.5], 'iso-flow--hot');
    }
    s.poly([[X0, H, Z1], [X1, H, Z1], [X1, 0, Z1], [X0, 0, Z1]], 'rgba(160,180,210,0.04)', 'rgba(160,180,210,0.45)', { dash: '4 3' });
    return renderScene(s, 480, 280);
  });

  // CFD domain: one pair of modules crossed in series by the cooling air.
  def('cfd', 250, () => {
    const s = scene();
    const L = 300;
    const H = 64;
    const D = 34;
    s.poly([[0, 0, 0], [L, 0, 0], [L, H, 0], [0, H, 0]], '#8fa3bf', 'rgba(160,180,210,0.35)', { opacity: 0.08 });
    s.poly([[0, 0, 0], [L, 0, 0], [L, 0, D], [0, 0, D]], '#8fa3bf', 'rgba(160,180,210,0.35)', { opacity: 0.12 });
    s.part('inlet', () => {
      s.poly([[0, 0, 0], [0, 0, D], [0, H, D], [0, H, 0]], '#8fa3bf', 'rgba(160,180,210,0.35)', { opacity: 0.12 });
      [46, 18].forEach((y) => s.disc('x', 0, 17, y, 9, '#0b1220', '#7dd3fc', { n: 20 }));
      s.label('Air inlets', [0, 46, 17], -20, -40);
    });
    const cells = (x0) => {
      const list = [];
      for (let r = 0; r < 5; r++) for (let k = 0; k < 11; k++) list.push([x0 + 7 + k * 12 + (r % 2 ? 6 : 0), 8 + r * 11.5]);
      list.sort((a, b) => a[0] + a[1] - (b[0] + b[1]));
      list.forEach(([x, y]) => s.cyl('z', 2, 32, x, y, 4.7, '#aab4c4', { n: 14, cap: '#c9d1dd' }));
    };
    s.part('cells', () => {
      cells(4);
      s.label('2 × 55 cells (11s5p)', [60, 6, 32], -30, 46);
    });
    s.part('fr4', () => {
      s.box(147, 0, 0, 3, H, D, '#d8c56a', { opacity: 0.55 });
      for (let i = 0; i < 6; i++) s.poly([[150.1, 6 + i * 10, 12], [150.1, 6 + i * 10, 22], [150.1, 10 + i * 10, 22], [150.1, 10 + i * 10, 12]], '#0b1220', 'none');
      s.label('Perforated FR-4 sheet', [149, H, 17], 6, -46);
    });
    s.part('cells', () => cells(152));
    s.part('fans', () => {
      s.poly([[L, 0, 0], [L, 0, D], [L, H, D], [L, H, 0]], '#8fa3bf', 'rgba(160,180,210,0.45)', { opacity: 0.1 });
      [46, 18].forEach((y) => {
        s.disc('x', L, 17, y, 9, '#111827', '#fb923c', { n: 20 });
        s.line([L + 0.1, y - 7, 17], [L + 0.1, y + 7, 17], 'iso-blade');
        s.line([L + 0.1, y, 10], [L + 0.1, y, 24], 'iso-blade');
      });
      s.label('Extraction fans', [L, 18, 17], 20, 34);
    });
    s.poly([[0, H, 0], [L, H, 0], [L, H, D], [0, H, D]], '#c7d2fe', 'rgba(160,180,210,0.45)', { opacity: 0.05 });
    s.poly([[0, 0, D], [L, 0, D], [L, H, D], [0, H, D]], '#c7d2fe', 'rgba(160,180,210,0.45)', { opacity: 0.05 });
    [46, 18].forEach((y) => {
      s.arrow([-30, y, 17], [-3, y, 17], 'iso-flow--cold');
      s.arrow([L + 3, y, 17], [L + 30, y, 17], 'iso-flow--hot');
    });
    [10, 30, 50].forEach((y) => s.arrow([140, y, D + 1], [158, y, D + 1], 'iso-flow--mid'));
    return renderScene(s, 480, 250);
  });

  // Simulink cell model: equivalent circuit plus thermal network.
  def('cellmodel', 214, () => `
    <text class="d-label" x="8" y="14">EQUIVALENT CIRCUIT</text>
    <g class="d-node" data-part="ocv">
      <circle class="d-box" cx="46" cy="74" r="16"/><text class="d-title d-title--sm" x="46" y="79">${sub('E', 'm')}</text>
      ${wire('M46 58V44M46 90V104')}<text class="d-label" x="66" y="66">+</text>
    </g>
    ${wire('M46 44H96')}
    <g class="d-node" data-part="r0">${resistor(96, 136, 44, 'd-wire--bold')}<text class="d-label d-label--c" x="116" y="32">${sub('R', '0')}</text></g>
    ${wire('M136 44H170')}
    <g class="d-node" data-part="rc">
      ${wire('M170 44V30H186M228 30H244V44M170 44V60H204M212 60H244V44')}
      ${resistor(186, 228, 30, 'd-wire--bold')}<path class="d-plate" d="M205 50V70M211 50V70"/>
      <text class="d-label d-label--c" x="207" y="20">${sub('R', '1')}</text><text class="d-label d-label--c" x="207" y="84">${sub('C', '1')}</text>
      ${dot(170, 44)}${dot(244, 44)}
    </g>
    ${wire('M244 44H287M46 104H287')}${arrow(272, 44)}<text class="d-label" x="262" y="36">I</text>
    <circle class="d-term" cx="290" cy="44" r="3"/><circle class="d-term" cx="290" cy="104" r="3"/>
    <text class="d-label" x="282" y="78">${sub('V', 'cell')}</text>
    ${cbox('lut', 336, 32, 136, 66, 'Look-up tables', 'R0, R1, C1, Em', '= f(SoC, T)')}
    ${wire('M336 65H328', 'd-wire--dash')}${arrow(322, 65, 'left')}
    <text class="d-label" x="8" y="134">THERMAL</text>
    ${wire('M100 104V140')}${arrow(100, 146, 'down')}<text class="d-label" x="106" y="128">I</text>
    ${cbox('heat', 14, 146, 126, 44, 'Heat losses', 'Q = I²·R')}
    ${wire('M140 168H154')}${arrow(160, 168)}
    ${cbox('thermal', 160, 146, 140, 44, 'Thermal mass', 'cell temperature')}
    ${wire('M300 168H314')}${arrow(320, 168)}
    ${cbox('conv', 320, 146, 152, 44, 'Convection', 'h(Re, Nu) · 8 sectors')}
    ${wire('M230 146V122H404V104', 'd-wire--dash')}${arrow(404, 98, 'up')}<text class="d-label" x="236" y="136">T</text>`);

  /* ===========================================================================
     Suspension test bench (Mechanical Engineering thesis)
     ======================================================================== */
  const rigFrame = (s) => {
    s.part('rig', () => {
      s.box(-40, 0, -34, 80, 5, 64, '#2b2f36');
      s.box(-7, 5, -26, 14, 200, 12, '#2a2e35');
      s.box(-9, 5, -14, 18, 200, 2, '#3a3f47');
      s.box(-10, 186, -14, 20, 8, 18, '#9aa3b2');
      s.box(-5, 160, -12, 10, 26, 10, '#b8c0cc');
      s.box(-12, 92, -12, 24, 6, 16, '#9aa3b2');
      s.poly([[-30, 5, -14], [-9, 5, -14], [-9, 60, -14]], '#3a3f47');
      s.label('Existing rig column', [-7, 180, -14], -16, -10);
    });
  };
  const specimen = (s) => {
    s.part('specimen', () => {
      s.cyl('z', -2, 12, 0, 132, 28, '#1f2126', { n: 36, cap: '#26282e' });
      s.disc('z', 12.1, 0, 132, 18, '#cfd5dd', 'rgba(8,14,26,0.6)', { n: 30 });
      for (let i = 0; i < 6; i++) {
        const a = (Math.PI * i) / 3;
        s.line([3 * Math.cos(a), 132 + 3 * Math.sin(a), 12.2], [16 * Math.cos(a), 132 + 16 * Math.sin(a), 12.2], 'iso-spoke');
      }
      s.disc('z', 12.3, 0, 132, 4, '#8b929c', 'rgba(8,14,26,0.6)', { n: 14 });
      s.label('Specimen', [24, 150, 12], 24, -16);
    });
  };

  def('rigHydraulic', 300, () => {
    const s = scene();
    rigFrame(s);
    s.part('hyd', () => {
      s.cyl('y', 22, 74, 0, -4, 7, '#2c5bb5');
      s.cyl('y', 74, 92, 0, -4, 2.4, '#d0d5dc', { n: 14 });
      s.box(-4, 30, 2, 8, 6, 3, '#1e3a8a');
      s.box(-4, 62, 2, 8, 6, 3, '#1e3a8a');
      s.label('Hydraulic actuator', [-7, 44, -4], -30, 30, 'warn');
    });
    specimen(s);
    s.part('hpu', () => {
      s.box(40, 0, -32, 44, 28, 30, '#2f8f3a');
      s.cyl('x', 46, 72, -16, 40, 8, '#a7aeb8', { n: 20 });
      s.box(72, 28, -21, 8, 16, 10, '#6b7280');
      s.cyl('y', 28, 70, 78, -28, 4, '#18181b', { n: 14 });
      s.path([[40, 26, -8], [20, 36, -2], [6, 34, 2]], 'iso-hose');
      s.path([[40, 20, -8], [22, 60, -2], [6, 66, 2]], 'iso-hose');
      s.box(90, 0, -4, 16, 16, 6, '#111827');
      for (let i = 0; i < 5; i++) s.line([92 + i * 3, 2, 2.1], [92 + i * 3, 14, 2.1], 'iso-fin');
      s.label('Hydraulic unit', [84, 28, -10], 18, 58, 'warn');
    });
    return renderScene(s, 480, 300);
  });

  def('rigElectric', 300, () => {
    const s = scene();
    rigFrame(s);
    s.part('battery', () => {
      s.box(40, 0, -18, 26, 16, 18, '#1f2937', { front: '#334155' });
      s.box(44, 16, -10, 3, 2, 3, '#ef4444');
      s.box(58, 16, -10, 3, 2, 3, '#94a3b8');
      s.path([[45, 18, -8], [32, 26, -4], [22, 30, 0]], 'iso-cable', '#f59e0b');
      s.label('Battery supply', [66, 10, 0], 24, 30);
    });
    s.part('actuator', () => {
      s.box(-12, 14, -14, 24, 6, 18, '#aab2bd');
      s.box(-7, 20, -11, 14, 50, 12, '#c3c9d2');
      s.poly([[-3, 30, 1.1], [3, 30, 1.1], [3, 64, 1.1], [-3, 64, 1.1]], '#3b4250', 'none');
      for (let y = 32; y < 64; y += 3) s.line([-2.2, y, 1.2], [2.2, y + 1.6, 1.2], 'iso-thread');
      s.cyl('y', 70, 92, 0, -5, 3, '#d0d5dc', { n: 14 });
      s.label('Electromechanical actuator', [-7, 52, 1], -30, 24, 'green');
    });
    s.part('motor', () => {
      s.box(12, 4, -12, 18, 2, 14, '#aab2bd');
      s.cyl('y', 2, 6, 0, -5, 4, '#6b7280', { n: 16 });
      s.cyl('y', 2, 6, 21, -5, 3, '#6b7280', { n: 16 });
      s.line([0, 6.1, -1], [21, 6.1, -2], 'iso-belt');
      s.line([0, 6.1, -9], [21, 6.1, -8], 'iso-belt');
      s.cyl('y', 6, 30, 21, -5, 6.5, '#7fb2e5', { n: 20 });
      s.box(16, 30, -10, 10, 3, 10, '#aab2bd');
      s.label('Motor + belt drive', [27, 22, 1], 26, 14, 'green');
    });
    specimen(s);
    return renderScene(s, 480, 300);
  });

  def('portable', 300, () => {
    const s = scene();
    s.part('base', () => {
      s.box(-34, 0, -26, 76, 6, 48, '#9aa3b2');
      s.poly([[-24, 6, -6], [-10, 6, -6], [-10, 40, -6]], '#b8c0cc');
      s.box(-6, 6, -10, 44, 20, 20, '#aab2bd');
      s.label('Actuator base', [38, 18, 10], 22, 22);
    });
    s.part('motor', () => {
      s.cyl('y', 26, 30, 6, 0, 4, '#6b7280', { n: 16 });
      s.cyl('y', 26, 30, 26, 0, 3.4, '#6b7280', { n: 16 });
      s.line([6, 30.1, 4], [26, 30.1, 3.4], 'iso-belt');
      s.line([6, 30.1, -4], [26, 30.1, -3.4], 'iso-belt');
      s.cyl('y', 30, 50, 26, 0, 7, '#7fb2e5', { n: 20 });
      s.box(20, 50, -6, 12, 3, 12, '#aab2bd');
      s.label('Motor + pulleys', [33, 42, 4], 26, -8);
    });
    s.part('column', () => {
      s.box(-24, 6, -8, 14, 112, 10, '#c3c9d2');
      for (let i = 0; i < 6; i++) {
        const y = 14 + i * 17;
        const tri = i % 2 ? [[-22, y, 2.1], [-12, y, 2.1], [-22, y + 13, 2.1]] : [[-12, y, 2.1], [-12, y + 13, 2.1], [-22, y + 13, 2.1]];
        s.poly(tri, '#5b6474', 'none');
      }
      s.box(-10, 6, -4, 3, 106, 5, '#eef0f3');
      s.label('Column (1.1 m)', [-24, 100, 2], -20, -10);
    });
    s.part('screw', () => {
      s.cyl('y', 30, 90, 6, 0, 1.8, '#9aa3b2', { n: 12 });
      for (let y = 32; y < 60; y += 3) s.line([4.4, y, 1.4], [7.6, y + 1.5, 1.4], 'iso-thread');
      s.box(-7, 60, -6, 20, 8, 12, '#d0d5dc');
      s.cyl('y', 68, 74, 4, 0, 4, '#d0d5dc', { n: 16 });
      s.label('Ball screw + piston', [13, 64, 6], 26, 10);
    });
    s.part('specimen', () => {
      s.cyl('y', 74, 92, 4, 0, 3.2, '#3b4250', { n: 14 });
      const pts = [];
      for (let i = 0; i <= 144; i++) {
        const t = (i / 144) * Math.PI * 2 * 6;
        pts.push([4 + 6 * Math.cos(t), 76 + (i / 144) * 26, 6 * Math.sin(t)]);
      }
      s.path(pts, 'iso-spring');
      s.label('Specimen', [10, 88, 0], 30, -6);
    });
    s.part('loadcells', () => {
      s.box(-8, 104, -8, 24, 6, 16, '#9aa3b2');
      [[-5, -5], [13, -5], [-5, 5], [13, 5]].forEach(([x, z]) => s.cyl('y', 102, 104, x, z, 2, '#e5e7eb', { n: 10 }));
      s.label('Load-cell base', [16, 108, 4], 26, -12);
    });
    return renderScene(s, 480, 300);
  });
})();
