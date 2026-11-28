/* =============================================================================
   SITE CONTENT: single source of truth for the CV
   -----------------------------------------------------------------------------
   Edit this file to update the website. Every section (experience, projects,
   skills, education, honours, contact) is rendered from the data below.

   Conventions
   - Dates: 'YYYY-MM' (or 'YYYY' when the month is unknown). Use 'present' for
     ongoing roles.
   - Text supports **bold** for emphasis; everything else is escaped.
   - `skills: [...]` on experience / projects / education must reference ids
     declared in `skills.groups[].items[].id`. They power the "where I applied
     this skill" panel in the Skills section.
   - Empty arrays (publications, certifications, languages) hide their block.
   - Projects can add interactive content to their dialog (assets/js/viz.js):
     `viz` (one spec or a list), `figures` (images) or `stages` (tabs, each
     with text, bullets, viz and figures). See the header of viz.js.
   - Always write "FOC-PI" for field-oriented control with PI regulators.
   - Lines marked TODO are waiting for confirmation from Raúl.

   Not in this file: the hero (name, headline, CTA, profile links and the four
   highlight stats), the <head> meta tags and the JSON-LD block live as static
   HTML in index.html so the first paint and link previews never wait for JS.
   Keep them in sync when the profile changes.
   ========================================================================== */

(function () {
'use strict';

// Figure helper for project dialogs: fig(file, width, height, alt, caption, wide).
const IMG = 'assets/img/projects/';
const fig = (file, w, h, alt, caption, wide) => ({ src: IMG + file + '.webp', w, h, alt, caption, wide: !!wide });

window.SITE_CONTENT = {
  meta: {
    lastUpdated: '2026-11', // shown in the footer
  },

  profile: {
    name: 'Raúl Sánchez González',
    role: 'Research Engineer',
    location: 'Málaga, Spain',
    email: 'raulsang9@gmail.com',
    phone: '+34 644 969 635',
    links: {
      linkedin: 'https://www.linkedin.com/in/raul-sanchez-gonzalez-b94b521b5/',
      github: 'https://github.com/raulsang9',
    },
    photo: 'assets/img/profile/raul-640.webp',
    photoSrcset: 'assets/img/profile/raul-320.webp 320w, assets/img/profile/raul-640.webp 640w',
    // Path to a PDF version of the CV (e.g. 'files/raul-sanchez-gonzalez-cv.pdf').
    // While it is null, the CV button prints the page with a CV-optimised layout.
    cvPdf: null, // TODO: add the PDF CV when available
    about: [
      'I am a **research engineer** in electric drive control at the **ACE-TI research group** of the University of Málaga. I hold a double degree in **Electrical and Mechanical Engineering** and a **Master’s in Mechatronics Engineering**, both from the University of Málaga.',
      'My work sits where control theory meets hardware: I design **Field-Oriented Control (FOC-PI)** and **Model Predictive Control** for multiphase permanent-magnet machines, verify it in simulation and take it to real-time platforms (dSPACE, TI C2000) on experimental test benches. I am first author of an **IEEE IECON 2025** paper on predictive control of five-phase open-end winding drives.',
      'Between 2025 and 2026 I worked at the **L2EP laboratory in Lille** (France), first with AMVALOR and then with Arts et Métiers, on multiphase drive control, a gearbox-vibration test bench and its interface electronics. Earlier, I worked on the electric powertrain of the **Málaga Racing Team** in Formula Student.',
    ],
    facts: [
      { label: 'Based in', value: 'Málaga, Spain' },
      { label: 'Currently', value: 'Research Engineer, ACE-TI group (University of Málaga)' },
      { label: 'Education', value: 'MSc Mechatronics Eng. · BSc Electrical + Mechanical Eng.' },
      { label: 'Experience', value: 'Research & industrial R&D in Spain and France' },
    ],
    focusAreas: [
      {
        icon: 'activity',
        title: 'Advanced motor control',
        text: 'FOC-PI and finite-control-set Model Predictive Control, single- and multi-vector, for permanent-magnet and multiphase machines.',
      },
      {
        icon: 'layers',
        title: 'Multiphase drives',
        text: 'Three-, five-, six-, seven- and nine-phase machines, open-end winding topologies, virtual voltage vectors, common-mode voltage and harmonic analysis.',
      },
      {
        icon: 'cpu',
        title: 'Real-time & hardware',
        text: 'From model to hardware on dSPACE and TI C2000 DSPs, test-bench design and commissioning, and custom interface PCBs for current sensing and isolated PWM.',
      },
      {
        icon: 'tool',
        title: 'Modelling & design',
        text: 'Vehicle- and drivetrain-level Simulink models, electro-thermal battery models with CFD, and mechanical design with SolidWorks and FEA.',
      },
    ],
    languages: [
      { name: 'Spanish', level: 'Native' },
      { name: 'English', level: 'Professional working · Cambridge B2 First' },
      { name: 'French', level: 'Limited working · DELF B2' },
    ],
  },

  experience: [
    {
      id: 'ace-ti',
      role: 'Research Engineer',
      org: 'ACE-TI Research Group',
      orgNote: 'University of Málaga',
      orgUrl: 'https://ofertaidi.uma.es/en/TIC201.php',
      logo: 'assets/img/orgs/aceti.webp',
      type: 'Research',
      location: 'Málaga, Spain',
      start: '2026-10',
      end: 'present',
      bullets: [
        'Research engineer in the **ACE-TI group** (Department of Electrical Engineering, University of Málaga), which develops new generations of multiphase electric drives and where I previously held my research collaboration grant.',
        // TODO: describe the current research line once Raúl confirms it.
      ],
      skills: [],
    },
    {
      id: 'ensam',
      role: 'R&D Engineer, L2EP Laboratory',
      org: 'Arts et Métiers (ENSAM)',
      orgNote: 'Lille campus',
      orgUrl: 'https://artsetmetiers.fr/en',
      logo: 'assets/img/orgs/ensam.webp',
      type: 'Research R&D',
      location: 'Lille, France',
      start: '2026-03',
      end: '2026-09',
      bullets: [
        'Designed and assembled a new **experimental test bench for gearbox torsional vibration**, and built its **Simulink simulator** (drivetrain modal model, speed-controlled drive and PMSM load).',
        'Designed and compared three control architectures in which the load PMSM **emulates an electrical RC shunt**; simulated transmission error at resonance fell from 9.45 µm to 2.66 µm (**about 72%**).',
        'Designed two interface **PCBs** for the dSPACE MicroLabBox II bench: a two-channel ±20 A current-sensing board and a 14-channel isolation board for PWM and gate-kill signals.',
        'In parallel, continued the research on advanced control of the **five-phase open-end winding PMSM** setup.',
      ],
      skills: ['simulink', 'matlab', 'pmsm', 'foc', 'vibration', 'pcb', 'altium', 'dspace', 'testbench', 'oew'],
    },
    {
      id: 'amvalor',
      role: 'R&D Engineer, L2EP Laboratory',
      org: 'AMVALOR',
      orgNote: 'Arts et Métiers Sciences et Technologies',
      orgUrl: 'https://www.artsetmetiers.fr/en/amvalor-le-bras-economique-des-arts-et-metiers',
      logo: 'assets/img/orgs/amvalor.webp',
      type: 'Industry R&D',
      location: 'Lille, France',
      start: '2025-09',
      end: '2025-12',
      bullets: [
        'Set up an experimental test bench for a **five-phase open-end winding PMSM**, a topology that makes better use of the DC bus.',
        'Developed and tested several **FOC-PI** variants with harmonic mitigation, implemented on **dSPACE**.',
        'Designed and implemented **Model Predictive Control** with both single and **virtual voltage vectors**.',
        'In parallel, developed advanced FOC-PI algorithms on a second platform with a **seven-phase star-connected machine**.',
      ],
      skills: ['foc', 'mpc', 'dspace', 'multiphase', 'oew', 'harmonics', 'testbench', 'matlab', 'simulink'],
    },
    {
      id: 'uma-research',
      role: 'Research Intern, Collaboration Grant',
      org: 'ACE-TI Research Group',
      orgNote: 'University of Málaga',
      orgUrl: 'https://ofertaidi.uma.es/en/TIC201.php',
      logo: 'assets/img/orgs/aceti.webp',
      type: 'Research',
      location: 'Málaga, Spain',
      start: '2024-10',
      end: '2025-08',
      bullets: [
        'Research collaboration grant (2024/25) awarded by the **Spanish Ministry of Education, Vocational Training and Sports**, in the Department of Electrical Engineering.',
        'Developed advanced control strategies for **ultra-efficient multiphase drives**, in collaboration with a research team from **Arts et Métiers (ENSAM) Lille**.',
        'Supervised by Mario Javier Durán Martínez.',
      ],
      skills: ['mpc', 'multiphase', 'oew', 'pmsm', 'modulation', 'matlab', 'simulink'],
    },
    {
      id: 'mart',
      role: 'Junior Engineer, E‑Powertrain', // non-breaking hyphen keeps "E-Powertrain" together
      org: 'Málaga Racing Team (MART)',
      orgNote: 'Formula Student',
      orgUrl: 'https://www.linkedin.com/company/martfs/',
      logo: 'assets/img/orgs/mart.webp',
      type: 'University racing team',
      location: 'Málaga, Spain',
      start: '2023-05',
      end: '2024-09',
      bullets: [
        'Built an **electro-thermal model of the accumulator** in MATLAB/Simulink: an equivalent-circuit cell model with temperature- and SOC-dependent parameters, coupled to a convective thermal network.',
        'Ran **CFD simulations** (ANSYS Fluent) of the air-cooled battery modules to check cell temperatures against the 60 °C limit of the rules.',
        'Supported powertrain development for the team’s electric race car.',
      ],
      skills: ['simulink', 'matlab', 'battery', 'cfd'],
    },
  ],

  projectCategories: [
    { id: 'control', label: 'Motor control' },
    { id: 'realtime', label: 'Real-time & hardware' },
    { id: 'simulation', label: 'Modelling & simulation' },
    { id: 'mechanical', label: 'Mechanical design' },
  ],

  projects: [
    {
      id: 'iecon-oew-mpc',
      title: 'Single- and multi-vector MPC for five-phase open-end winding drives',
      context: 'University of Málaga · with Arts et Métiers Lille',
      period: '2025',
      type: 'IEEE IECON 2025 paper',
      categories: ['control', 'simulation'],
      glyph: { name: 'mpc' },
      summary: 'First-author IEEE IECON 2025 paper: virtual voltage vectors with zero average common-mode voltage, proposed for the first time for five-phase open-end winding drives.',
      overview: 'Joint work of the University of Málaga and Arts et Métiers (ENSAM) Lille. A five-phase open-end winding PMSM fed from a single DC source offers more voltage and fault tolerance, but zero-sequence currents and common-mode voltage must be tightly regulated. The paper compares standard single-vector MPC with a new multi-vector MPC built on virtual vectors.',
      viz: {
        type: 'chart',
        label: 'Simulation results (1000 rpm, 5 N·m)',
        views: [
          {
            label: 'THD at 5 kHz',
            caption: 'Phase-current THD with **5 kHz** sampling: the virtual-vector MPC wins at low sampling rates.',
            unit: '%',
            bars: [
              { label: 'MPC1 · single vector, all vectors', value: 19.33 },
              { label: 'MPC2 · single vector, reduced set', value: 21.96 },
              { label: 'MPC3 · virtual vectors (proposed)', value: 13.69, accent: true },
            ],
          },
          {
            label: 'THD at 10 kHz',
            caption: 'With **10 kHz** sampling, single-vector MPC uses common-mode voltage to cancel back-EMF harmonics and reaches the lowest THD.',
            unit: '%',
            bars: [
              { label: 'MPC1 · single vector, all vectors', value: 8.46 },
              { label: 'MPC2 · single vector, reduced set', value: 10.59 },
              { label: 'MPC3 · virtual vectors (proposed)', value: 9.71, accent: true },
            ],
          },
          {
            label: 'Switching frequency',
            caption: 'Average switching frequency with 10 kHz sampling: single-vector MPC switches about half as often.',
            unit: 'kHz',
            bars: [
              { label: 'MPC1 · single vector, all vectors', value: 1.49 },
              { label: 'MPC2 · single vector, reduced set', value: 1.81 },
              { label: 'MPC3 · virtual vectors (proposed)', value: 2.91, accent: true },
            ],
          },
        ],
      },
      contributions: [
        'Proposed, for the first time in five-phase systems, virtual voltage vectors with zero average common-mode voltage and zero average x–y voltage.',
        'Compared three predictive controllers: single-vector MPC with all 211 voltage vectors, single-vector MPC with a reduced vector set, and multi-vector MPC with virtual vectors and no weighting factors.',
        'Evaluated them in MATLAB/Simulink with the parameters of the Lille test-rig machine.',
      ],
      outcomes: [
        'Multi-vector MPC gave the lowest current THD at 5 kHz sampling: 13.7%, against 19.3% for single-vector MPC.',
        'At 10 kHz, single-vector MPC reached 8.5% THD at about half the switching frequency of the multi-vector scheme.',
      ],
      skills: ['mpc', 'multiphase', 'oew', 'pmsm', 'modulation', 'harmonics', 'matlab', 'simulink'],
      links: [{ label: 'Paper on IEEE Xplore', url: 'https://ieeexplore.ieee.org/document/11221191', icon: 'external' }],
    },
    {
      id: 'msc-thesis',
      title: 'Advanced control strategies for race electric vehicles',
      context: 'Master’s thesis · University of Málaga',
      period: '2025',
      type: 'Thesis · 10/10 with honours',
      categories: ['control', 'simulation', 'realtime'],
      glyph: { name: 'torque' },
      summary: 'Complete model of a four in-wheel-motor race EV, comparison of FOC-PI and predictive control of its nine-phase machines (including my new MPC-ta), and experimental tests on a multiphase bench.',
      overview: 'Master’s thesis in three stages: a complete electric-vehicle model, the analysis of vehicle- and machine-level control schemes in simulation, and experimental tests on a multiphase test bench. It was defended with a grade of 10/10 with honours.',
      stages: [
        {
          label: 'Vehicle model',
          text: 'A modular, object-oriented MATLAB/Simulink model of a Formula Student race car with **four in-wheel nine-phase PMSM drives**. It covers vehicle dynamics with load transfer, tyres, drivetrain, high-voltage battery, power converters and machines, and can be driven by real track data.',
          viz: {
            type: 'diagram',
            svg: 'ev',
            label: 'Complete electric vehicle model',
            alt: 'Top view of the modelled race car: four wheels with in-wheel nine-phase motors and converters, a central battery and a vehicle control unit.',
            parts: [
              { id: 'vehicle', label: 'Vehicle dynamics', text: 'Three-degree-of-freedom model (longitudinal, lateral and yaw) with longitudinal and lateral load transfer.' },
              { id: 'tyres', label: 'Tyres', text: 'Pacejka-type tyre model fitted to experimental tyre data.' },
              { id: 'motors', label: 'Nine-phase motors', text: 'Four in-wheel symmetrical nine-phase PMSMs (three three-phase sets with isolated neutrals) driving the wheels through a planetary reducer.' },
              { id: 'converter', label: 'Converters', text: 'One two-level nine-phase voltage source converter per machine.' },
              { id: 'battery', label: 'Battery', text: 'High-voltage battery of 132 series × 5 parallel Samsung 21700-40T cells.' },
              { id: 'vcu', label: 'Vehicle control', text: 'Traction control, PI-based torque vectoring on the yaw rate, and MTPA current references with automatic transition to field weakening.' },
              { id: 'data', label: 'Track data', text: 'Torque and speed profiles from a real track test of the MART MA24RT Formula Student car drive the simulation.' },
            ],
          },
          figures: [
            fig('msc-vehicle-model', 1200, 657, 'Simulink model of the complete race car', 'Simulink model of the complete vehicle: tyres and transmission at each corner, load transfer, e-powertrain, telemetry and data logging.', true),
            fig('msc-torque-vectoring', 668, 456, 'Plot of two vehicle trajectories in a turn', 'Trajectory in a turn: torque vectoring (dark) turns tighter than an electronic differential (light).'),
          ],
        },
        {
          label: 'Control analysis',
          text: [
            'At vehicle level, **traction control** and **torque vectoring** were tested in demanding manoeuvres. At machine level, four schemes were compared under the same conditions: FOC-PI with carrier-based PWM, FOC-PI with space-vector modulation, finite-control-set MPC, and **MPC-ta**, a new MPC with radial modulation that scales the application time of the selected voltage vector.',
          ],
          viz: [
            {
              type: 'chart',
              label: 'Vehicle-level control (simulation)',
              accentLabel: 'with the controller',
              views: [
                {
                  label: 'Traction control',
                  caption: 'Drivetrain efficiency in a low-grip launch.',
                  unit: '%',
                  bars: [
                    { label: 'Traction control off', value: 39.3 },
                    { label: 'Traction control on', value: 49.5, accent: true },
                  ],
                },
                {
                  label: 'Torque vectoring',
                  caption: 'Heading change of the car in the same turn.',
                  unit: '°',
                  bars: [
                    { label: 'Electronic differential', value: 93.8, display: '93.8°' },
                    { label: 'Torque vectoring', value: 103.5, display: '103.5°', accent: true },
                  ],
                },
              ],
            },
            {
              type: 'chart',
              label: 'Nine-phase machine control (simulation, 10 kHz control rate)',
              views: [
                {
                  label: 'Current THD',
                  caption: 'Phase-current THD in the dynamic test. MPC-ta cuts the THD of conventional MPC by 25%.',
                  unit: '%',
                  bars: [
                    { label: 'FOC-PI · carrier-based', value: 5.49 },
                    { label: 'FOC-PI · SVM', value: 5.29 },
                    { label: 'FCS-MPC', value: 15.15 },
                    { label: 'MPC-ta (proposed)', value: 11.33, accent: true },
                  ],
                },
                {
                  label: 'Switching frequency',
                  caption: 'Average switching frequency of the converter.',
                  unit: 'kHz',
                  bars: [
                    { label: 'FOC-PI · carrier-based', value: 10 },
                    { label: 'FOC-PI · SVM', value: 8.24 },
                    { label: 'FCS-MPC', value: 1.99 },
                    { label: 'MPC-ta (proposed)', value: 2.77, accent: true },
                  ],
                },
                {
                  label: 'DC-link use',
                  caption: 'Maximum phase voltage: predictive control keeps tracking torque where FOC-PI loses control (97 N·m at about 755 rpm).',
                  max: 0.75,
                  bars: [
                    { label: 'FOC-PI · carrier-based', value: 0.5, display: 'Vdc/2' },
                    { label: 'FOC-PI · SVM', value: 0.577, display: 'Vdc/√3' },
                    { label: 'MPC / MPC-ta', value: 0.667, display: '2Vdc/3', accent: true },
                  ],
                },
                {
                  label: 'Tuning effort',
                  caption: 'Parameters to tune: FOC-PI needs 12, the predictive controllers only 2 weighting factors.',
                  bars: [
                    { label: 'FOC-PI', value: 12, display: '12' },
                    { label: 'MPC / MPC-ta', value: 2, display: '2', accent: true },
                  ],
                },
              ],
            },
          ],
          figures: [
            fig('msc-mtpa', 484, 325, 'MTPA, field-weakening and MTPV curves in the d–q current plane', 'Current references: MTPA, field weakening and MTPV regions, limited by current and voltage.'),
            fig('msc-mpc-ta', 1200, 517, 'Block diagram of the MPC-ta controller', 'Proposed MPC-ta: predictive algorithm with the application-time calculation for the nine-phase machine.'),
            fig('msc-foc-pi', 1200, 560, 'Block diagram of the FOC-PI controller', 'FOC-PI with carrier-based PWM: one PI current loop per d–q and x–y subspace.', true),
          ],
        },
        {
          label: 'Experimental test',
          text: 'The control code was written in C for TI C2000 DSPs and prepared for the **nine-phase bench** in Lab 32 of the School of Industrial Engineering. The experimental results were measured on the **six-phase bench** of Lab 3507 (SEMIKRON converter, TMS320F28335 DSP), with a torque profile taken from the vehicle simulation.',
          viz: [
          {
            type: 'diagram',
            svg: 'bench6',
            label: 'Six-phase experimental bench (3D view)',
            alt: 'Isometric view of the bench: five-phase machine, DC load machine and six-phase machine on one bed, with the converters cabinet, DC supply and load resistors behind.',
            parts: [
              { id: 'm6', label: 'Six-phase machine', text: 'Asymmetrical six-phase machine under test.' },
              { id: 'conv', label: 'Converters', text: 'Two three-phase SEMIKRON converters feed the six phases, controlled by a TI TMS320F28335 DSP.' },
              { id: 'dcm', label: 'DC load machine', text: 'DC machine coupled to the six-phase machine to load the shaft.' },
              { id: 'res', label: 'Load resistors', text: 'Resistor bank used to vary the load.' },
              { id: 'supply', label: 'DC supply', text: 'DC supply of the bench.' },
              { id: 'm5', label: 'Five-phase machine', text: 'Five-phase machine that shares the bed.' },
            ],
          },
          {
            type: 'chart',
            label: 'Experimental results (six-phase bench)',
            views: [
              {
                label: 'THD at 10 kHz',
                caption: 'Same 10 kHz control rate: MPC-ta cuts the phase-current THD by **33%**.',
                unit: '%',
                bars: [
                  { label: 'FCS-MPC', value: 15.22 },
                  { label: 'MPC-ta (proposed)', value: 10.17, accent: true },
                ],
                note: 'MPC-ta also lowers the standard deviation of the x–y currents by 26.9%, at the cost of a higher switching frequency (2.75 → 4.89 kHz).',
              },
              {
                label: 'Against FOC-PI',
                caption: 'Predictive control at 20 kHz against FOC-PI (carrier-based) at 10 kHz.',
                unit: '%',
                bars: [
                  { label: 'FCS-MPC · 20 kHz', value: 9.12 },
                  { label: 'MPC-ta · 20 kHz', value: 7.41, accent: true },
                  { label: 'FOC-PI · 10 kHz', value: 5.49 },
                ],
                note: 'Switching frequencies: 4.02 kHz (FCS-MPC), 6.29 kHz (MPC-ta) and 10 kHz (FOC-PI).',
              },
            ],
          },
          ],
          figures: [
            fig('msc-six-phase-bench', 1200, 663, 'Six-phase experimental system in the laboratory', 'Six-phase experimental system (Lab 3507) where the results were measured.', true),
            fig('nine-phase-bench-photo', 1200, 507, 'Annotated photo of the nine-phase test bench', 'Nine-phase test bench in Lab 32, the target platform of the control code.'),
            fig('nine-phase-bench-setup', 1200, 696, 'DSP, converters and machines of the nine-phase bench', 'Nine-phase bench: Code Composer Studio project, TMS320F28388D DSP, SiC and Q2A converters, and the coupled machines.'),
          ],
        },
      ],
      contributions: [],
      outcomes: [
        'The proposed MPC-ta cut phase-current THD by 25% against conventional MPC in simulation, and by 33% in experiments (15.2% → 10.2% at a 10 kHz control rate).',
        'Predictive control kept tracking torque where FOC-PI lost control (97 N·m at about 755 rpm), thanks to better DC-link utilisation.',
        'In simulation, traction control raised drivetrain efficiency in a low-grip launch from 39.3% to 49.5%, and torque vectoring increased the heading change in a turn from 93.8° to 103.5°.',
      ],
      skills: ['simulink', 'matlab', 'foc', 'mpc', 'multiphase', 'pmsm', 'modulation', 'ev-control', 'c2000', 'embedded-c', 'harmonics', 'testbench'],
      links: [],
    },
    {
      id: 'five-phase-oew',
      title: 'Five-phase open-end winding PMSM drive',
      context: 'AMVALOR · Arts et Métiers, L2EP Lille',
      period: '2025 – 2026',
      type: 'Industry R&D',
      categories: ['control', 'realtime'],
      glyph: { name: 'oew' },
      summary: 'Experimental test bench and real-time control of a five-phase open-end winding PMSM on dSPACE: FOC-PI variants with harmonic mitigation, and MPC with single and virtual vectors.',
      overview: 'R&D at the L2EP laboratory in Lille with AMVALOR (September to December 2025), continued in parallel during 2026 with Arts et Métiers. In the open-end winding topology each phase winding is fed from both ends by two inverters, which makes better use of the DC bus, but zero-sequence currents and common-mode voltage must be carefully controlled.',
      viz: {
        type: 'diagram',
        svg: 'oew',
        label: 'Open-end winding topology',
        alt: 'Two five-leg inverters sharing one DC bus, with the five phase windings of the machine connected between them.',
        parts: [
          { id: 'windings', label: 'Phase windings', text: 'The five windings (a–e) are opened at both ends. Each one sees the difference between the voltages of its two inverter legs, which roughly doubles the voltage available per phase for the same DC bus.' },
          { id: 'vsc1', label: 'Inverter 1', text: 'Two-level, five-leg inverter feeding one end of every winding.' },
          { id: 'vsc2', label: 'Inverter 2', text: 'Second five-leg inverter on the other end. Both inverters are switched by the same controller on dSPACE.' },
          { id: 'dc', label: 'Shared DC bus', text: 'A single DC source feeds both inverters. This creates a path for zero-sequence currents, so the controller must also regulate the common-mode voltage.' },
        ],
      },
      contributions: [
        'Set up the experimental test bench for the five-phase open-end winding PMSM.',
        'Developed and tested several FOC-PI variants with harmonic mitigation and performance improvements.',
        'Designed and implemented Model Predictive Control with both single and virtual voltage vectors on a dSPACE real-time platform.',
        'Worked in parallel on a second platform with a seven-phase star-connected machine, developing advanced FOC-PI algorithms.',
      ],
      outcomes: ['Extended speed range of the five-phase drive.', 'Reduced current harmonics.'],
      skills: ['foc', 'mpc', 'dspace', 'multiphase', 'oew', 'harmonics', 'testbench'],
      links: [{ label: 'Related paper (IECON 2025)', url: 'https://ieeexplore.ieee.org/document/11221191', icon: 'external' }],
      // TODO: add figures (bench photo, experimental waveforms) and any quantitative result.
    },
    {
      id: 'gearbox-vibration-bench',
      title: 'Gearbox vibration test bench',
      context: 'Arts et Métiers · L2EP Lille',
      period: '2026',
      type: 'Research R&D',
      categories: ['simulation', 'control', 'mechanical'],
      glyph: { name: 'gear' },
      summary: 'Design and assembly of a test bench for gearbox torsional vibration, and its Simulink simulator: the PMSM load emulates an RC shunt to damp the vibration, cutting simulated transmission error by about 72%.',
      overview: 'Main project at Arts et Métiers (L2EP, Lille) from March to September 2026. I designed and assembled a new experimental bench in which a speed-controlled motor drives a gearbox and a second machine, a PMSM, loads it. Before the experiments, I built a simulator of the bench to develop a control strategy that damps the gear-mesh vibration. The experimental validation of the bench was not completed during my stay.',
      viz: [
        {
          type: 'diagram',
          svg: 'gearbox',
          label: 'Experimental test bench',
          alt: 'Motor 1 drives the gearbox, which is loaded by motor 2; both are controlled from a dSPACE MicroLabBox II through custom interface boards.',
          parts: [
            { id: 'gearbox', label: 'Gearbox', text: 'Gearbox under test: the gear mesh excites torsional vibration, measured as transmission error between the shafts.' },
            { id: 'motor1', label: 'Motor 1', text: 'Imposes the input-shaft speed with a cascaded PI speed controller.' },
            { id: 'motor2', label: 'Motor 2', text: 'PMSM that applies the load torque and, at the same time, damps the vibration by emulating an electrical RC shunt tuned to the mechanical resonance.' },
            { id: 'control', label: 'Controller', text: 'Both drives are controlled in real time from a dSPACE MicroLabBox II.' },
            { id: 'pcbs', label: 'Interface PCBs', text: 'Custom current-sensing and PWM-isolation boards connect the controller to the inverters (see the PCB project).' },
          ],
        },
        {
          type: 'chart',
          label: 'Simulated transmission error at the 365 Hz resonance',
          views: [
            {
              label: 'Transducer architectures',
              caption: 'Peak transmission error for the three load-machine control architectures.',
              unit: 'µm',
              bars: [
                { label: 'V1 · torque control only', value: 9.45 },
                { label: 'V2 · separate shunt-emulator machine', value: 2.96 },
                { label: 'V3 · torque + damping on one PMSM', value: 2.66, accent: true },
              ],
              note: 'A speed-adaptive emulated capacitance also removes the antiresonant peaks of a fixed tuning across the 700–900 rpm sweep.',
            },
          ],
        },
      ],
      figures: [
        fig('gearbox-v1', 640, 667, 'Diagram of the torque-only transducer', 'V1: the load PMSM only controls torque (FOC-PI).'),
        fig('gearbox-v2', 800, 571, 'Diagram with a separate shunt-emulator machine', 'V2: a second machine emulates the RC shunt.'),
        fig('gearbox-v3', 640, 670, 'Diagram of combined torque and vibration control', 'V3: torque and vibration control combined on a single PMSM.'),
        fig('gearbox-te-results', 1400, 382, 'Transmission error plots from the simulator', 'Simulated transmission error: (a) constant speed for different shunt resistances; (b) speed ramp with fixed and speed-adaptive capacitance.', true),
      ],
      contributions: [
        'Designed and assembled the experimental test bench.',
        'Built the bench simulator in Simulink: drivetrain modal model, speed-controlled drive and PMSM load transducer.',
        'Designed the transducer control with FOC-PI, MTPA and PI tuning by pole–zero cancellation.',
        'Compared three architectures and introduced a speed-adaptive emulated capacitance.',
      ],
      outcomes: [
        'Simulated transmission error at resonance fell from 9.45 µm to 2.66 µm with the single-PMSM controller.',
        'Bench designed and assembled; experimental validation pending.',
      ],
      skills: ['simulink', 'matlab', 'pmsm', 'foc', 'vibration', 'testbench', 'mech-design'],
      links: [],
    },
    {
      id: 'interface-pcbs',
      title: 'Current-sensing and PWM-isolation PCBs',
      context: 'Arts et Métiers · L2EP Lille',
      period: '2026',
      type: 'Hardware design',
      categories: ['realtime'],
      glyph: { name: 'pcb' },
      summary: 'Two interface boards for the dSPACE MicroLabBox II of the gearbox bench: a two-channel ±20 A current-sensing board with 15 kHz anti-aliasing, and a 14-channel digital isolation board for PWM and gate-kill signals.',
      overview: 'Interface electronics for the gearbox vibration bench. One board conditions the phase-current measurements for the controller’s 16-bit ADCs; the other isolates the PWM and gate-kill signals that drive two Infineon inverters.',
      viz: {
        type: 'diagram',
        svg: 'pcb',
        label: 'Signal paths',
        alt: 'Current-sensing chain from the sensor to the ADC, and PWM path through digital isolators to two inverters.',
        parts: [
          { id: 'sensor', label: 'Sensors', text: 'Two LEM LXSR 6-NPS current sensors (6 A nominal, 27 mA accuracy).' },
          { id: 'diff', label: 'Differential stage', text: 'Subtractor with an OPA2197, verified in LTspice, that centres the sensor output.' },
          { id: 'filter', label: 'Anti-aliasing', text: 'Eighth-order MAX292 low-pass filter at 15 kHz.' },
          { id: 'gain', label: 'Gain', text: 'Jumper-selectable gain: ×2 for a ±20 A range or ×4 for ±11 A.' },
          { id: 'adc', label: 'ADC', text: 'dSPACE MicroLabBox II 16-bit ADC at 30 kHz: a 1.46 mA quantisation step.' },
          { id: 'pwm', label: 'PWM outputs', text: '12 PWM and 2 gate-kill signals from the MicroLabBox II.' },
          { id: 'iso', label: 'Isolators', text: 'ISO7760 and ISO7720 digital isolators (100 Mbit/s, ±100 kV/µs CMTI) with two isolated 3.3 V supplies.' },
          { id: 'inv', label: 'Inverters', text: 'Two Infineon EVAL-M1-IM828-A inverter boards.' },
        ],
      },
      figures: [
        fig('pcb-current-board', 800, 703, '3D render of the current-sensing board', 'Current-sensing board (Altium 3D view).'),
        fig('pcb-isolation-board', 720, 806, '3D render of the PWM isolation board', 'PWM and gate-kill isolation board (Altium 3D view).'),
        fig('pcb-signal-chain', 1200, 350, 'Signal-conditioning chain of the current board', 'Signal conditioning: centring, anti-aliasing and gain stages before the 30 kHz ADC.', true),
      ],
      contributions: [
        'Current board: sensor selection, differential stage, anti-aliasing filter and selectable ranges.',
        'Isolation board: 12 PWM and 2 gate-kill channels through high-CMTI digital isolators, with two isolated 3.3 V domains.',
        'Schematic capture and layout in Altium Designer, power-supply design and documentation for the laboratory team.',
      ],
      outcomes: [
        'Quantisation step of 1.46 mA at 30 kHz sampling, well below the 27 mA accuracy of the sensors.',
        'Galvanic isolation of all 14 control signals between the dSPACE controller and the two inverters.',
      ],
      skills: ['pcb', 'altium', 'dspace', 'converters', 'testbench'],
      links: [],
    },
    {
      id: 'nine-phase-rig',
      title: 'Nine-phase PMSM test-rig firmware',
      context: 'University of Málaga',
      period: '2024 – 2025',
      type: 'Research · Open source',
      categories: ['realtime', 'control'],
      glyph: { name: 'chip' },
      summary: 'Real-time C firmware for a TI C2000 DSP driving a nine-phase SiC converter, with FOC-PI, finite-control-set MPC and the MPC-ta scheme from my Master’s thesis.',
      overview: 'Laboratory bench at the University of Málaga: a nine-phase permanent-magnet machine fed by three two-level SiC inverters and loaded by an induction machine with an Omron Q2A drive. The firmware runs on a Texas Instruments TMS320F28388D (C2000) DSP and is developed in Code Composer Studio.',
      viz: {
        type: 'diagram',
        svg: 'bench9',
        label: 'Nine-phase test bench (3D view)',
        alt: 'Isometric view of the bench: nine-phase PMSM coupled to a three-phase induction machine on a bed plate, with the SiC converter, Q2A drive, braking unit, DC source and control desk on the table behind.',
        parts: [
          { id: 'pmsm', label: 'Nine-phase PMSM', text: 'Nine-phase permanent-magnet machine under test (ENERKOI).' },
          { id: 'vsc', label: 'SiC converter', text: 'Nine-phase converter made of three two-level SiC inverters (teknoCEA).' },
          { id: 'dsp', label: 'Control desk', text: 'PC with Code Composer Studio and the TI TMS320F28388D DSP running the firmware: FOC-PI, FCS-MPC and MPC-ta, using the ePWM, ADC and eQEP peripherals.' },
          { id: 'dc', label: 'DC source', text: 'DC source that feeds the SiC converter.' },
          { id: 'coupling', label: 'Coupling', text: 'Shaft coupling between the nine-phase machine and the load machine.' },
          { id: 'im', label: 'Load machine', text: '15 kW three-phase induction machine driven by the Omron Q2A drive, which imposes the load torque (see the Q2A project).' },
          { id: 'q2a', label: 'Q2A drive', text: 'Omron Q2A drive of the load machine.' },
        ],
      },
      figures: [
        fig('nine-phase-bench-photo', 1200, 507, 'Annotated photo of the nine-phase test bench', 'The bench in Lab 32 (School of Industrial Engineering, University of Málaga).', true),
        fig('nine-phase-bench-setup', 1200, 696, 'DSP, converters and machines of the nine-phase bench', 'Firmware structure, DSP, converters and coupled machines.', true),
      ],
      contributions: [
        'Co-developed the control firmware in C for the TMS320F28388D DSP.',
        'Implemented FOC-PI, finite-control-set MPC and MPC-ta as separate main programs, selected from a single configuration library that also sets the test parameters.',
        'Worked with the DSP peripherals used by the drive: PWM generation, ADC acquisition and encoder interface (eQEP).',
        'Generated speed and load-torque profiles for bench tests, including profiles derived from real track data.',
      ],
      outcomes: [],
      skills: ['c2000', 'embedded-c', 'foc', 'mpc', 'multiphase', 'pmsm', 'converters', 'testbench', 'git'],
      links: [{ label: 'Source code', url: 'https://github.com/raulsang9/9Ph-PMSM-test-rig', icon: 'github' }],
    },
    {
      id: 'drive-simulator',
      title: 'Electric Drive Simulator',
      context: 'Personal research tool',
      period: '2025 – 2026',
      type: 'Open source',
      categories: ['simulation', 'control'],
      glyph: { name: 'blocks' },
      summary: 'MATLAB/Simulink framework to compare control strategies (FOC-PI, MPC and more) across multiphase machines and winding topologies under identical test conditions.',
      overview: 'A simulation framework for multiphase electric drives, built to study and compare control strategies under identical test conditions: speed, load torque, DC-link voltage and control frequency.',
      viz: {
        type: 'diagram',
        svg: 'simulator',
        label: 'Simulator architecture',
        alt: 'Parameter scripts feed a Simulink model with control, converter and machine blocks, whose results go to metrics and FFT analysis.',
        parts: [
          { id: 'control', label: 'Control', text: 'Finite-control-set MPC, MPC with virtual vectors, FOC-PI with carrier-based or space-vector modulation, V/f and hybrid schemes.' },
          { id: 'vsc', label: 'Converter', text: 'Star-connected, open-end winding and SEW topologies.' }, // TODO: spell out "SEW"
          { id: 'machine', label: 'Machine', text: 'Five- and seven-phase machines from Lille, and five-, six- and nine-phase machines from Málaga.' },
          { id: 'params', label: 'Parameters', text: 'MATLAB scripts generate the machine, control, converter, sensor and voltage-vector data for each test.' },
          { id: 'results', label: 'Results', text: 'Automated metrics and FFT-based harmonic analysis of phase currents and voltages, plus plotting scripts.' },
        ],
      },
      contributions: [
        'Configurable control schemes: finite-control-set MPC, MPC with virtual vectors, FOC-PI with carrier-based or space-vector modulation, V/f and hybrid schemes.',
        'Machine library with five- and seven-phase machines (Lille) and five-, six- and nine-phase machines (Málaga).',
        'Analysis scripts for modulation (five-phase open-end winding, six-phase) and parameter estimation of a six-phase induction machine.',
      ],
      outcomes: [],
      skills: ['matlab', 'simulink', 'mpc', 'foc', 'modulation', 'multiphase', 'oew', 'harmonics', 'param-est', 'git'],
      links: [{ label: 'Source code', url: 'https://github.com/raulsang9/Electric_Drive_Simulator', icon: 'github' }],
    },
    {
      id: 'q2a-inverter',
      title: 'Three-phase load drive for a nine-phase test bench',
      context: 'Electrical Engineering thesis · University of Málaga',
      period: '2024',
      type: 'Thesis · 9.5/10',
      categories: ['realtime'],
      glyph: { name: 'inverter', legs: 3 },
      summary: 'Installed and controlled an Omron Q2A drive and a 15 kW three-phase induction machine as the programmable load of a nine-phase test bench, commanded from a TI C2000 DSP through a custom isolated interface board.',
      overview: 'Bachelor’s thesis in Electrical Engineering: “Installation and control of a Q2A Drive inverter in an ultra-efficient multiphase test bench”. The bench couples a nine-phase permanent-magnet machine to a three-phase induction machine. I worked on the three-phase side, so that the induction machine can load the nine-phase machine with programmed torque profiles, commanded from the same DSP that controls the nine-phase machine.',
      viz: {
        type: 'diagram',
        svg: 'bench9',
        label: 'Load side of the nine-phase bench (3D view)',
        alt: 'Isometric view of the bench: the Q2A drive and braking unit on the table power the three-phase induction machine, coupled on the bed plate to the nine-phase PMSM.',
        parts: [
          { id: 'q2a', label: 'Q2A drive', text: 'Omron Q2A-A4038-AAA drive in closed-loop vector control (torque and speed modes, motor auto-tuning), commanded from the DSP through the opto-isolated board I designed in Altium (8 digital and 3 PWM-generated analogue signals).' },
          { id: 'im', label: 'Induction machine', text: '15 kW three-phase induction machine (148 N·m rated) with a 2000 PPR encoder: the controllable load of the nine-phase machine.' },
          { id: 'brake', label: 'Braking unit', text: 'Braking unit that dissipates the regenerated energy in an 8 kW resistor.' },
          { id: 'dsp', label: 'Control desk', text: 'The same TMS320F28388D DSP that controls the nine-phase machine generates the torque and speed profiles, written in C.' },
          { id: 'coupling', label: 'Coupling', text: 'Shaft coupling between the two machines.' },
          { id: 'pmsm', label: 'Nine-phase PMSM', text: 'During the tests it ran as a generator into 3 × 14 Ω resistors.' },
        ],
      },
      figures: [
        fig('q2a-bench', 1200, 679, 'Annotated photo of the test bench with the Q2A drive', 'Bench in Lab 32: nine-phase machine coupled to the induction machine, with the Q2A drive, braking unit and resistors.', true),
        fig('q2a-cabinet', 1000, 836, 'Electrical cabinet with the Q2A drive and the interface board', 'Q2A drive installed in the cabinet, with its keypad and the interface PCB prototype.'),
        fig('q2a-pcb', 1100, 680, '3D render of the opto-isolated interface board', 'Opto-isolated interface board (Altium 3D view).'),
      ],
      contributions: [
        'Installed and wired the drive, braking unit with an 8 kW resistor and a 2000 PPR encoder, sizing the cables to Spanish low-voltage regulations.',
        'Designed an opto-isolated interface board in Altium Designer, then built and tested a prototype with a 3D-printed mount designed in SolidWorks.',
        'Configured closed-loop vector control, torque and speed modes and motor auto-tuning.',
        'Wrote C code on the DSP to generate parameterised torque and speed profiles with load-step perturbations.',
      ],
      outcomes: [
        'Validated speed and torque control of the 15 kW (148 N·m rated) induction machine.',
        'In torque mode, the d-axis current stayed constant while the q-axis current tracked the torque reference.',
        'Raised the PWM frequency of the analogue command signals from 10 kHz to 100 kHz to replace a non-linear RC filter.',
      ],
      skills: ['converters', 'multiphase', 'testbench', 'c2000', 'embedded-c', 'pcb', 'altium', 'solidworks'],
      links: [],
    },
    {
      id: 'battery-model',
      title: 'Electro-thermal battery model for a Formula Student car',
      context: 'Málaga Racing Team',
      period: '2023 – 2024',
      type: 'University racing team',
      categories: ['simulation'],
      glyph: { name: 'battery' },
      summary: 'Electro-thermal model of the race car’s accumulator in MATLAB/Simulink, plus ANSYS Fluent CFD of the air-cooled modules to check cell temperatures against the 60 °C limit of the rules.',
      overview: 'Work within the e-powertrain department of Málaga Racing Team (Formula Student) to predict how the air-cooled accumulator heats up under race loads.',
      viz: {
        type: 'chart',
        label: 'CFD results',
        views: [
          {
            label: 'Hottest cell',
            caption: 'Steady-state temperature of the hottest cell for two continuous discharge currents.',
            unit: '°C',
            max: 70,
            ref: { value: 60, label: 'Cell temperature limit set by the rules: 60 °C' },
            bars: [
              { label: '16 A per cell (4C)', value: 37 },
              { label: '28 A per cell (7C)', value: 59.5 },
            ],
            note: 'At the 45 A maximum discharge, the hottest cell reaches the limit after about 70 s.',
          },
        ],
      },
      figures: [
        fig('battery-accumulator', 760, 634, 'CAD model of the accumulator', 'Accumulator with its air-cooled modules (CAD).'),
        fig('battery-cfd-module', 1200, 501, 'CFD geometry of a battery module', 'CFD geometry of one module with the cooling air inlets.'),
      ],
      contributions: [
        'Modelled the Samsung 21700 cells with a one-RC equivalent circuit whose parameters depend on temperature and state of charge.',
        'Coupled it to a lumped thermal network with my own convection correlations, reduced to 8 temperature sectors.',
        'Wrote MATLAB classes and scripts to set up simulations and post-process cell temperature, state of charge and voltage.',
        'Built a module-level Simulink model with BATEMO cell data and compared it with ANSYS Fluent CFD of the cooling air flow.',
      ],
      outcomes: [
        'At the 45 A maximum discharge, the hottest cell reaches the 60 °C limit after about 70 s.',
        'Steady-state hottest-cell temperature of 59.5 °C at 28 A and 37 °C at 16 A.',
      ],
      skills: ['simulink', 'matlab', 'battery', 'cfd'],
      links: [],
    },
    {
      id: 'suspension-bench',
      title: 'Electromechanical suspension test bench',
      context: 'Mechanical Engineering thesis · University of Málaga',
      period: '2023',
      type: 'Thesis · 9.5/10',
      categories: ['mechanical'],
      glyph: { name: 'spring' },
      summary: 'Design of a low-cost ball-screw actuator to replace a servo-hydraulic suspension test rig in low-speed tests, plus a portable scaled bench, optimised through SolidWorks FEA.',
      overview: 'Bachelor’s thesis in Mechanical Engineering: “Design and construction of a suspension elements test bench with an electromechanical actuator”. The department’s servo-hydraulic damper rig performs poorly at very low speeds and small strokes, and its hydraulic unit adds electrical noise to the measurements. This work proposes a battery-powered screw-nut actuator instead, with a portable bench (150 mm, ±8 kN) and a main actuator (190 mm, ±10 kN) that fits the existing rig.',
      viz: {
        type: 'chart',
        label: 'FEA-driven redesign: vertical deflection under 8 kN',
        accentLabel: 'optimised design',
        views: [
          {
            label: 'Column',
            caption: 'Column of the portable bench, before and after reinforcement.',
            unit: 'mm',
            bars: [
              { label: 'Initial design', value: 3.02 },
              { label: 'Optimised', value: 0.1, display: '0.10 mm', accent: true },
            ],
          },
          {
            label: 'Piston',
            caption: 'Actuator piston.',
            unit: 'µm',
            bars: [
              { label: 'Initial design', value: 63.98 },
              { label: 'Optimised', value: 27.79, accent: true },
            ],
          },
          {
            label: 'Actuator base',
            caption: 'Base of the actuator.',
            unit: 'µm',
            bars: [
              { label: 'Initial design', value: 24.32 },
              { label: 'Optimised', value: 15.36, accent: true },
            ],
          },
        ],
      },
      figures: [
        fig('suspension-portable', 520, 766, 'Render of the portable suspension test bench', 'Portable scaled bench (SolidWorks).'),
        fig('suspension-hydraulic-rig', 520, 853, 'Photo of the existing servo-hydraulic rig', 'Existing servo-hydraulic rig of the department, which the new actuator replaces for low-speed tests.'),
        fig('suspension-main-actuator', 1100, 709, 'Render of the main electromechanical actuator', 'Main actuator (190 mm, ±10 kN), designed to fit the existing rig’s anchor points.', true),
        fig('suspension-fea', 700, 779, 'FEA displacement plot of a bench component', 'FEA displacement results (SolidWorks Simulation).'),
      ],
      contributions: [
        'Specified both benches and sized the ball screws, bearings and key from catalogue data.',
        'Modelled every part in SolidWorks and ran iterative FEA, with mesh-convergence errors below 3%.',
        'Designed a screw-based alignment support and a low-cost nut preload to minimise backlash.',
        'Redesigned the mounting plates so the new actuator keeps the original rig’s anchor points.',
      ],
      outcomes: [
        'Column reinforcement cut vertical deflection under 8 kN by about 97% (3.02 mm to 0.10 mm).',
        'Piston and actuator-base deflections reduced by 57% and 37%.',
        'Estimated worst-case position error of 201 µm for the portable bench and 145 µm for the main actuator.',
      ],
      skills: ['mech-design', 'solidworks', 'fea', 'testbench'],
      links: [],
    },
  ],

  skills: {
    featured: 'mpc', // skill shown in the "where I applied it" panel on load
    groups: [
      {
        id: 'control',
        title: 'Control & electric drives',
        icon: 'activity',
        items: [
          { id: 'mpc', name: 'Model Predictive Control', icon: 'forecast' },
          { id: 'foc', name: 'Field-Oriented Control (FOC\u2011PI)', icon: 'axes' },
          { id: 'multiphase', name: 'Multiphase machines', icon: 'phases' },
          { id: 'oew', name: 'Open-end winding drives', icon: 'coil' },
          { id: 'pmsm', name: 'PMSM drives', icon: 'motor' },
          { id: 'modulation', name: 'SVM & carrier-based PWM', icon: 'pwm' },
          { id: 'harmonics', name: 'Harmonic analysis', icon: 'spectrum' },
          { id: 'ev-control', name: 'Traction control & torque vectoring', icon: 'car' },
          { id: 'vibration', name: 'Active vibration damping', icon: 'vibration' },
          { id: 'param-est', name: 'Parameter estimation', icon: 'sliders' },
        ],
      },
      {
        id: 'realtime',
        title: 'Real-time & hardware',
        icon: 'cpu',
        items: [
          { id: 'dspace', name: 'dSPACE', logo: 'assets/img/tools/dspace.png' },
          { id: 'c2000', name: 'TI C2000 DSP', icon: 'cpu' },
          { id: 'embedded-c', name: 'Embedded C', brand: 'c' },
          { id: 'converters', name: 'Power converters', icon: 'zap' },
          { id: 'pcb', name: 'PCB design & signal conditioning', icon: 'board' },
          { id: 'testbench', name: 'Test-bench design & commissioning', icon: 'gauge' },
          { id: 'hil', name: 'Hardware-in-the-loop', icon: 'loop' },
        ],
      },
      {
        id: 'simulation',
        title: 'Modelling & simulation',
        icon: 'layers',
        items: [
          { id: 'matlab', name: 'MATLAB', logo: 'assets/img/tools/matlab.png' },
          { id: 'simulink', name: 'Simulink', logo: 'assets/img/tools/simulink.png' },
          { id: 'python', name: 'Python', logo: 'assets/img/tools/python.png' },
          { id: 'battery', name: 'Battery electro-thermal modelling', icon: 'battery' },
          { id: 'cfd', name: 'CFD (ANSYS Fluent)', icon: 'wind' },
          { id: 'fea', name: 'FEA (SolidWorks Simulation)', icon: 'mesh' },
        ],
      },
      {
        id: 'design',
        title: 'Design & tooling',
        icon: 'tool',
        items: [
          { id: 'solidworks', name: 'SolidWorks', logo: 'assets/img/tools/solidworks.png' },
          { id: 'mech-design', name: 'Mechanical design', icon: 'cog' },
          { id: 'altium', name: 'Altium Designer', logo: 'assets/img/tools/altium.png' },
          { id: 'autocad', name: 'AutoCAD', brand: 'autocad' },
          { id: 'solid-edge', name: 'Solid Edge', icon: 'cube' },
          { id: 'latex', name: 'LaTeX', logo: 'assets/img/tools/latex.svg', logoMono: true }, // black logo: inverted in dark mode
          { id: 'git', name: 'Git & GitHub', brand: 'git' },
        ],
      },
    ],
  },

  education: [
    {
      id: 'msc',
      degree: 'Master’s Degree in Mechatronics Engineering',
      org: 'University of Málaga',
      orgUrl: 'https://www.uma.es/',
      logo: 'assets/img/orgs/uma.webp',
      location: 'Málaga, Spain',
      start: '2024-09',
      end: '2025-09',
      grade: 'Master’s thesis defence: 10/10 with honours',
      bullets: [
        'Master’s thesis: “Characterisation of advanced control strategies applied to race electric vehicles”, supervised by Mario Javier Durán Martínez and Pablo Mora Moreno. Grade: **10/10 with honours**.',
      ],
      skills: ['simulink', 'matlab', 'foc', 'mpc', 'multiphase', 'ev-control', 'c2000', 'embedded-c'],
    },
    {
      id: 'bsc',
      degree: 'Double Degree in Electrical and Mechanical Engineering',
      org: 'University of Málaga',
      orgUrl: 'https://www.uma.es/',
      logo: 'assets/img/orgs/uma.webp',
      location: 'Málaga, Spain',
      start: '2019', // LinkedIn says 2019; the previous website said 2018. TODO: confirm.
      end: '2024',
      grade: 'Best academic record award · Electrical Engineering',
      bullets: [
        'Electrical Engineering thesis (2024): “Installation and control of a Q2A Drive inverter in an ultra-efficient multiphase test bench”. Grade: **9.5/10**.',
        'Mechanical Engineering thesis (2023): “Design and construction of a suspension elements test bench with an electromechanical actuator”. Grade: **9.5/10**.',
      ],
      skills: ['converters', 'testbench', 'pcb', 'altium', 'solidworks', 'fea', 'mech-design'],
    },
  ],

  awards: [
    {
      icon: 'award',
      title: 'Best Academic Record Award',
      issuer: 'Electrical Engineering · University of Málaga',
      date: '2025',
    },
    {
      icon: 'star',
      title: 'Master’s thesis: 10/10 with honours',
      issuer: 'MSc in Mechatronics Engineering · University of Málaga',
      date: '2025',
    },
    {
      icon: 'book',
      title: 'Research Collaboration Grant',
      issuer: 'Spanish Ministry of Education, Vocational Training and Sports',
      date: '2024 – 2025',
    },
    {
      icon: 'file',
      title: 'Two bachelor’s theses graded 9.5/10',
      issuer: 'Electrical & Mechanical Engineering · University of Málaga',
      date: '2023 – 2024',
    },
  ],

  certifications: [
    { name: 'SOLIDWORKS CAD Design Professional (CSWP)', issuer: 'Dassault Systèmes', date: '2024-07', logo: 'assets/img/tools/solidworks.png' },
    { name: 'SOLIDWORKS Associate: Additive Manufacturing', issuer: 'Dassault Systèmes', date: '2024-05', logo: 'assets/img/tools/solidworks.png' },
    { name: 'SOLIDWORKS Associate: Mechanical Design (CSWA)', issuer: 'Dassault Systèmes', date: '2023-05', logo: 'assets/img/tools/solidworks.png' },
    { name: 'Cambridge B2 First (FCE)', issuer: 'Cambridge English', date: '2025-04', icon: 'globe' },
    { name: 'DELF B2 (French)', issuer: 'Alliance Française Málaga', date: '2018-05', icon: 'globe' },
    { name: 'Learning AI Through Visualization', issuer: 'Columbia University', date: '2026-01', icon: 'graduation' },
  ],

  publications: [
    {
      title: 'Single and Multi-vector Model Predictive Control for Open-end-Winding Five-phase Electric Drives',
      authors: 'R. Sánchez-González, M. J. Duran, N. K. Nguyen, I. González-Prieto, M. Madueño Navarro, X. Kestelyn',
      venue: 'IECON 2025, 51st Annual Conference of the IEEE Industrial Electronics Society',
      year: '2025',
      url: 'https://ieeexplore.ieee.org/document/11221191',
    },
  ],
};
})();
