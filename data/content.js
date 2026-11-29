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
   - `paper` puts the publication that came out of a project at the top of its
     dialog: { lead, title, authors, venue, year, url }.
   - Always write "FOC-PI" for field-oriented control with PI regulators.
   - Lines marked TODO are waiting for confirmation from Raúl.

   Not in this file: the hero (name, headline, CTA, profile links and the four
   highlight stats), the <head> meta tags and the JSON-LD block live as static
   HTML in index.html so the first paint and link previews never wait for JS.
   Keep them in sync when the profile changes.
   ========================================================================== */

(function () {
'use strict';

// Figure helper for project dialogs: fig(file, width, height, alt, caption, size).
// size: true = full width, 'small' = thumbnail with the caption beside it.
const IMG = 'assets/img/projects/';
const fig = (file, w, h, alt, caption, size) => ({ src: IMG + file + '.webp', w, h, alt, caption, wide: size === true, small: size === 'small' });

// IECON 2025 paper: listed under Publications and quoted at the top of the five-phase project.
const IECON_2025 = {
  title: 'Single and Multi-vector Model Predictive Control for Open-end-Winding Five-phase Electric Drives',
  authors: 'R. Sánchez-González, M. J. Duran, N. K. Nguyen, I. González-Prieto, M. Madueño Navarro, X. Kestelyn',
  venue: 'IECON 2025, 51st Annual Conference of the IEEE Industrial Electronics Society',
  year: '2025',
  url: 'https://ieeexplore.ieee.org/document/11221191',
};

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
      id: 'five-phase-oew',
      title: 'Five-phase open-end winding PMSM drive',
      context: 'AMVALOR · Arts et Métiers, L2EP Lille',
      period: '2025 – 2026',
      type: 'Industry R&D · IEEE IECON 2025 paper',
      categories: ['control', 'realtime', 'simulation'],
      glyph: { name: 'oew' },
      summary: 'Test bench and real-time control of a five-phase open-end winding PMSM on dSPACE: FOC-PI, single-vector and virtual-vector MPC. The work led to my first-author IEEE IECON 2025 paper.',
      paper: { lead: 'This project led to my first-author paper at IEEE IECON 2025, written with the University of Málaga and Arts et Métiers (ENSAM) Lille.', ...IECON_2025 },
      overview: 'R&D at the L2EP laboratory in Lille with AMVALOR (September to December 2025), continued in parallel during 2026 with Arts et Métiers. In the open-end winding topology each phase winding is fed from both ends by two inverters, which makes better use of the DC bus, but zero-sequence currents and common-mode voltage must be carefully controlled.',
      viz: [{
        type: 'diagram',
        svg: 'bench5',
        label: 'Five-phase open-end winding test bench (3D view)',
        alt: 'Isometric view of the Lille bench: control desk and dSPACE MicroLabBox on a table, the cabinet with the two inverters, the DC source, and the five-phase PMSM coupled to the load machine, with ten phase cables from the cabinet to both ends of the windings.',
        parts: [
          { id: 'pmsm', label: '5-phase PMSM', text: 'Five-phase permanent-magnet machine with its windings opened at both ends (open-end winding).' },
          { id: 'vsc', label: 'VSC1 · VSC2', text: 'Cabinet with the two five-phase voltage source converters, one at each end of the windings.' },
          { id: 'cables', label: 'Phase cables', text: 'Ten phase cables: a1–e1 from VSC1 and a2–e2 from VSC2 to the two ends of the five windings.' },
          { id: 'mlbx', label: 'MicroLabBox', text: 'dSPACE MicroLabBox: runs the control schemes in real time and sends the switching signals of both converters.' },
          { id: 'desk', label: 'Control desk', text: 'dSPACE ControlDesk on the host PC, to set references and record the measurements.' },
          { id: 'dc', label: 'DC source', text: 'Programmable DC source: the single DC bus shared by both converters.' },
          { id: 'coupling', label: 'Coupling', text: 'Shaft coupling between the five-phase PMSM and the load machine.' },
          { id: 'load', label: 'Load machine', text: 'Load machine coupled to the shaft of the five-phase PMSM: it applies the load torque during the tests.' },
        ],
      }],
      stages: [
        {
          label: 'Open-end winding topology',
          text: 'Two two-level, five-leg inverters feed the two ends of the five windings from a **single DC source**. Each phase sees the difference between its two inverter legs, but the shared bus lets the common-mode voltage drive zero-sequence currents, so every control scheme has to keep them in check.',
          viz: [{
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
          }],
        },
        {
          label: 'Control schemes',
          text: 'On the dSPACE bench I implemented **FOC-PI** variants and **model predictive control** with single and virtual voltage vectors. The two inverters have 1024 switching states, which give 211 distinct voltage vectors. The IECON paper compares the predictive schemes in simulation, with the parameters of this machine.',
          viz: [
            {
              type: 'set',
              label: 'Control schemes implemented',
              views: [
                {
                  type: 'diagram',
                  svg: 'oewFoc',
                  tab: 'FOC-PI',
                  label: 'FOC-PI for the open-end winding drive',
                  alt: 'Speed PI, five PI current loops for d, q, x, y and zero sequence, inverse transformation, PWM of the two inverters and the five-phase machine with current and angle feedback.',
                  parts: [
                    { id: 'pi', label: 'PI current loops', text: 'One PI regulator per d, q, x, y and zero-sequence current. The zero-sequence loop is needed because the single DC bus lets the common-mode voltage drive zero-sequence current. The variants I tested added harmonic mitigation.' },
                    { id: 'refs', label: 'Speed PI', text: 'The speed loop sets the q-axis current reference; the d, x–y and zero-sequence references are zero.' },
                    { id: 'transform', label: 'Transformations', text: 'Extended Clarke and Park transformations (T) between the five phase currents and the d–q, x–y and zero-sequence subspaces, and the inverse (T⁻¹) for the voltage references.' },
                    { id: 'pwm', label: 'Modulation', text: 'Pulse-width modulation of the two inverters from the phase-voltage references.' },
                    { id: 'vsc', label: 'Inverters and machine', text: 'VSC-I and VSC-II feed both ends of the five open windings; the phase currents and the encoder angle are measured.' },
                  ],
                },
                {
                  type: 'diagram',
                  svg: 'oewMpcSv',
                  tab: 'MPC · single vector',
                  label: 'Single-vector MPC (MPC1 and MPC2)',
                  alt: 'Finite-control-set MPC: delay compensation, prediction for each voltage vector, cost function with x–y and zero-sequence weights, and the optimal vector applied by the two inverters for the whole period.',
                  parts: [
                    { id: 'vectors', label: 'Candidate vectors', text: 'MPC1 evaluates all 211 voltage vectors. MPC2 uses only the second-size vectors, which have zero common-mode voltage: easier to run in real time, but the zero-sequence current is no longer controlled.' },
                    { id: 'cost', label: 'Cost function', text: 'αβ current error plus the x–y and zero-sequence errors, weighted by kxy and k0. The vector with the lowest cost is selected.' },
                    { id: 'apply', label: 'Application', text: 'The selected vector is applied for the whole sampling period.' },
                    { id: 'model', label: 'Prediction', text: 'The machine model predicts the currents at k+2 for every candidate vector.' },
                    { id: 'delay', label: 'Delay compensation', text: 'The measured currents, through the extended Clarke transformation (C), are first projected to k+1 to compensate for the one-step computation delay.' },
                    { id: 'refs', label: 'Speed PI', text: 'The speed loop sets iq*; the d, x–y and zero-sequence references are zero.' },
                    { id: 'transform', label: 'Inverse Park', text: 'Rotates the d–q references into the stationary αβ frame with the rotor angle θ.' },
                    { id: 'vsc', label: 'Inverters and machine', text: 'VSC-I and VSC-II apply the switching states of the selected vector at both ends of the windings.' },
                  ],
                },
                {
                  type: 'diagram',
                  svg: 'oewMpcVv',
                  tab: 'MPC · virtual vectors',
                  label: 'Multi-vector MPC with virtual vectors (MPC3)',
                  alt: 'Finite-control-set MPC over virtual vectors: delay compensation, prediction for each virtual vector, αβ-only cost function and the selected virtual vector applied as three vectors.',
                  parts: [
                    { id: 'vectors', label: 'Virtual vectors', text: 'Each virtual vector (VV1) combines three consecutive second-size vectors, which have zero common-mode voltage, with equal duty cycles so that the average x–y voltage is also zero. They reach 81.2% of the size of the largest vectors.' },
                    { id: 'cost', label: 'Cost function', text: 'Only the αβ current error: no weighting factors to tune. The x–y and zero-sequence currents are left in open loop.' },
                    { id: 'apply', label: 'Application', text: 'The three vectors of the selected virtual vector are applied for a third of the period each, with only two switching changes per period.' },
                    { id: 'model', label: 'Prediction', text: 'The machine model predicts the currents at k+2 for every virtual vector.' },
                    { id: 'delay', label: 'Delay compensation', text: 'The measured currents, through the extended Clarke transformation (C), are first projected to k+1 to compensate for the one-step computation delay.' },
                    { id: 'refs', label: 'Speed PI', text: 'The speed loop sets iq*; the d-axis reference is zero.' },
                    { id: 'transform', label: 'Inverse Park', text: 'Rotates the d–q references into the stationary αβ frame with the rotor angle θ.' },
                    { id: 'vsc', label: 'Inverters and machine', text: 'VSC-I and VSC-II apply the three vectors of the selected virtual vector.' },
                  ],
                },
              ],
            },
            {
              type: 'chart',
              label: 'MPC comparison in simulation (IECON 2025 paper · 1000 rpm, 5 N·m)',
              views: [
                {
                  label: 'THD at 5 kHz',
                  caption: 'Phase-current THD with **5 kHz** sampling: the virtual-vector MPC gives the lowest THD at this low sampling rate.',
                  unit: '%',
                  bars: [
                    { label: 'MPC1 · single vector, all vectors', value: 19.33 },
                    { label: 'MPC2 · single vector, reduced set', value: 21.96 },
                    { label: 'MPC3 · virtual vectors', value: 13.69 },
                  ],
                },
                {
                  label: 'THD at 10 kHz',
                  caption: 'With **10 kHz** sampling, single-vector MPC uses common-mode voltage to cancel back-EMF harmonics and reaches the lowest THD.',
                  unit: '%',
                  bars: [
                    { label: 'MPC1 · single vector, all vectors', value: 8.46 },
                    { label: 'MPC2 · single vector, reduced set', value: 10.59 },
                    { label: 'MPC3 · virtual vectors', value: 9.71 },
                  ],
                },
                {
                  label: 'Switching frequency',
                  caption: 'Average switching frequency with 10 kHz sampling: single-vector MPC switches about half as often.',
                  unit: 'kHz',
                  bars: [
                    { label: 'MPC1 · single vector, all vectors', value: 1.49 },
                    { label: 'MPC2 · single vector, reduced set', value: 1.81 },
                    { label: 'MPC3 · virtual vectors', value: 2.91 },
                  ],
                },
              ],
            },
          ],
        },
      ],
      contributions: [
        'Set up the experimental test bench for the five-phase open-end winding PMSM.',
        'Developed and tested several FOC-PI variants with harmonic mitigation and performance improvements.',
        'Designed and implemented Model Predictive Control with both single and virtual voltage vectors on a dSPACE real-time platform.',
        'Formulated, for the first time in five-phase open-end winding drives, virtual voltage vectors with zero average common-mode voltage and zero average x–y voltage (IECON 2025).',
        'Compared single-vector MPC with all 211 vectors, single-vector MPC with a reduced set and multi-vector MPC with virtual vectors in MATLAB/Simulink.',
        'Worked in parallel on a second platform with a seven-phase star-connected machine, developing advanced FOC-PI algorithms.',
      ],
      outcomes: [
        'Extended speed range and reduced current harmonics of the five-phase drive.',
        'In simulation at 5 kHz sampling, multi-vector MPC gave the lowest current THD: 13.7%, against 19.3% for single-vector MPC.',
        'At 10 kHz, single-vector MPC reached 8.5% THD at about half the switching frequency of the multi-vector scheme.',
      ],
      skills: ['foc', 'mpc', 'dspace', 'multiphase', 'oew', 'pmsm', 'modulation', 'harmonics', 'matlab', 'simulink', 'testbench'],
      links: [{ label: 'Paper on IEEE Xplore', url: 'https://ieeexplore.ieee.org/document/11221191', icon: 'external' }],
      // TODO: add bench photos or experimental waveforms and quantitative results from Lille.
    },
    {
      id: 'msc-thesis',
      title: 'Advanced control strategies for race electric vehicles',
      context: 'Master’s thesis · University of Málaga',
      period: '2025',
      type: 'Thesis · 10/10 with honours',
      categories: ['control', 'simulation', 'realtime'],
      glyph: { name: 'car' },
      summary: 'Complete model of a four in-wheel-motor race EV, comparison of FOC-PI and predictive control of its nine-phase machines (including my new MPC-ta), and experimental tests on a multiphase bench.',
      overview: 'Master’s thesis in three stages: a complete electric-vehicle model, the analysis of vehicle- and machine-level control schemes in simulation, and experimental tests on a multiphase test bench. It was defended with a grade of 10/10 with honours.',
      stages: [
        {
          label: 'Vehicle model',
          text: 'A modular, object-oriented MATLAB/Simulink model of a Formula Student race car with **four in-wheel nine-phase PMSM drives**. It covers vehicle dynamics with load transfer, tyres, drivetrain, high-voltage battery, power converters and machines, and can be driven by real track data.',
          viz: [{
            type: 'diagram',
            svg: 'ev',
            label: 'Complete electric vehicle model',
            alt: 'Top view of the modelled race car: four wheels with in-wheel nine-phase motors, planetary reducers and converters, a central battery, the vehicle control unit and the track-data input.',
            parts: [
              { id: 'vehicle', label: 'Vehicle dynamics', text: 'Three-degree-of-freedom chassis model (longitudinal, lateral and yaw) with longitudinal and lateral load transfer.' },
              { id: 'tyres', label: 'Tyres', text: 'Longitudinal grip from a look-up table of experimental tyre data; lateral force from a Pacejka-type formula fitted to the same data.' },
              { id: 'drivetrain', label: 'Drivetrain', text: 'Inertia and damping of each in-wheel motor with its single-stage planetary reducer, hub and wheel.' },
              { id: 'motors', label: 'Nine-phase motors', text: 'Four symmetrical nine-phase PMSMs (three three-phase sets with isolated neutrals), modelled in the d–q and x–y subspaces.' },
              { id: 'converter', label: 'Converters', text: 'One ideal two-level nine-phase voltage source converter per machine, fed from the DC link.' },
              { id: 'battery', label: 'Battery', text: 'First-order Thévenin model (R0, R1, C1) fitted to Samsung 21700-40T cell data: 12 modules of 11s5p, 132 cells in series.' },
              { id: 'vcu', label: 'Vehicle control', text: 'Traction control, PI-based torque vectoring on the yaw rate (with an electronic differential as reference), and MTPA current references with automatic transition to field weakening.' },
              { id: 'data', label: 'Track data', text: 'Torque and steering commands recorded in a real track test of the MART MA24RT Formula Student car (a corner exit) drive the simulation.' },
            ],
          }, {
            type: 'plot',
            label: 'Torque vectoring vs electronic differential (simulation)',
            caption: 'Trajectory of the car in the same turn, with the same total torque: torque vectoring turns tighter (heading change of 103.5° against 93.8°).',
            alt: 'Two trajectories that start straight and curve left; the torque-vectoring path turns tighter and ends at about x = 26.6 m, y = 18.4 m, the electronic-differential path at about x = 28.3 m, y = 17.4 m.',
            x: { label: 'X (m)', min: 0, max: 30, step: 5 },
            y: { label: 'Y (m)', min: -5, max: 20, step: 5 },
            height: 340,
            track: { width: 7 },
            series: [
              { label: 'Torque vectoring', marker: 'car', points: [[0, 0], [5, 0.02], [10, 0.15], [12.5, 0.4], [15, 0.9], [17.5, 1.8], [20, 3.1], [22, 4.8], [23.5, 6.6], [24.6, 8.6], [25.4, 10.6], [25.9, 12.6], [26.3, 14.6], [26.5, 16.5], [26.6, 18.4]] },
              { label: 'Electronic differential', muted: true, marker: 'car', points: [[0, 0], [5, 0.02], [10, 0.12], [12.5, 0.33], [15, 0.75], [17.5, 1.5], [20, 2.6], [22, 4], [23.5, 5.4], [25, 7.2], [26.3, 9.6], [27.2, 12], [27.8, 14.4], [28.1, 16], [28.3, 17.4]] },
            ],
            note: 'Redrawn from the simulation results of the thesis; the track outline is only illustrative.',
          }],
          figures: [
            fig('msc-vehicle-model', 1200, 657, 'Simulink model of the complete race car', 'Simulink model of the complete vehicle: tyres and transmission at each corner, load transfer, e-powertrain, telemetry and data logging.', true),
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
            {
              type: 'set',
              label: 'Control schemes',
              views: [
                {
                  type: 'diagram',
                  svg: 'mtpa',
                  tab: 'Current references',
                  label: 'Current references in the d–q plane',
                  alt: 'd–q current plane with the current-limit circle, two voltage-limit ellipses and the MTPA, field-weakening and MTPV trajectories.',
                  parts: [
                    { id: 'mtpa', label: 'MTPA (I)', text: 'Maximum torque per ampere: below base speed, the d–q current that gives the required torque with the smallest current. The references switch between regions automatically, using the current angle and a voltage reduction factor.' },
                    { id: 'fw', label: 'Field weakening (II)', text: 'Above base speed the voltage limit is reached: a negative d-axis current weakens the flux and the operating point moves along the current limit.' },
                    { id: 'mtpv', label: 'MTPV (III)', text: 'Maximum torque per volt, for the highest speeds. With the parameters of the simulated machine this region is not reached.' },
                    { id: 'ilim', label: 'Current limit', text: 'Circle of the rated current: every reference stays inside it.' },
                    { id: 'vlim', label: 'Voltage limit', text: 'Ellipses of the available voltage, which shrink as the speed rises (base speed and MTPV speed shown).' },
                    { id: 'torque', label: 'Torque curves', text: 'Constant-torque curves (T2 > T1): the reference is where the requested torque meets the active limit.' },
                  ],
                },
                {
                  type: 'diagram',
                  svg: 'focpi',
                  tab: 'FOC-PI',
                  label: 'FOC-PI with carrier-based PWM',
                  alt: 'Block diagram: MTPA references, six PI current loops, inverse Park and Clarke transformations, carrier-based PWM, two-level converter and nine-phase PMSM, with current and flux-angle feedback.',
                  parts: [
                    { id: 'pi', label: 'PI current loops', text: 'Six PI controllers, one per d, q, x1, y1, x2 and y2 current: 12 gains to tune.' },
                    { id: 'refs', label: 'MTPA', text: 'd–q current references from the torque command and the speed (MTPA and field weakening); the x–y references are zero.' },
                    { id: 'transform', label: 'Transformations', text: 'Park (P) and Clarke (C) transformations between the nine phase quantities and the d–q and x–y subspaces.' },
                    { id: 'pwm', label: 'Carrier-based PWM', text: 'Turns the nine phase-voltage references into switching signals. A space-vector modulation variant (FOC-PI · SVM) was also compared.' },
                    { id: 'vsc', label: 'Converter and machine', text: 'Two-level nine-phase converter feeding the nine-phase PMSM; the nine phase currents and the encoder speed are measured.' },
                    { id: 'theta', label: 'Flux angle', text: 'The rotor flux angle is the integral of the electrical speed (pole pairs × encoder speed) plus an initial offset θ0.' },
                  ],
                },
                {
                  type: 'diagram',
                  svg: 'mpcta',
                  tab: 'MPC-ta',
                  label: 'MPC-ta (proposed in the thesis)',
                  alt: 'Block diagram of MPC-ta: delay compensation, prediction of every long vector, cost function, optimal vector and application-time calculation, feeding the two-level converter and the nine-phase PMSM.',
                  parts: [
                    { id: 'ta', label: 'Application time', text: 'The new step of MPC-ta: the selected long vector is applied for a fraction ta = |v*αβ| / (0.64·vdc) of the period and the zero vector for the rest. It depends explicitly on the DC-link voltage, which varies with the battery state of charge.' },
                    { id: 'cost', label: 'Cost function', text: 'Each candidate is scored by its αβ current error plus the weighted x–y errors (2 weighting factors); the vector with the lowest cost is selected.' },
                    { id: 'model', label: 'Prediction', text: 'The machine model predicts the currents at k+2 for every candidate vector.' },
                    { id: 'delay', label: 'Delay compensation', text: 'The measured currents, through the Clarke transformation (C), are first projected to k+1 to compensate for the one-step computation delay.' },
                    { id: 'vectors', label: 'Long vectors', text: 'Candidate set: the long voltage vectors of the nine-phase converter.' },
                    { id: 'refs', label: 'MTPA', text: 'Same MTPA and field-weakening references as FOC-PI; the x–y references are zero.' },
                    { id: 'transform', label: 'Inverse Park', text: 'Rotates the d–q references into the stationary αβ frame with the rotor angle θ.' },
                    { id: 'vsc', label: 'Converter and machine', text: 'The converter applies the selected vector for ta and the zero vector for the rest of the period.' },
                  ],
                },
              ],
            },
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
      id: 'gearbox-vibration-bench',
      title: 'Gearbox vibration test bench',
      context: 'Arts et Métiers · L2EP Lille',
      period: '2026',
      type: 'Research R&D',
      categories: ['simulation', 'control', 'realtime', 'mechanical'],
      glyph: { name: 'gear' },
      summary: 'Simulator, interface electronics and test bench for gearbox torsional vibration: the PMSM load emulates an RC shunt to damp the vibration, cutting simulated transmission error by about 72%.',
      overview: 'Main project at Arts et Métiers (L2EP, Lille) from March to September 2026, in three parts: a simulator of the bench to study the gear-mesh vibration and how to damp it, the PCBs that connect the dSPACE controller to the power stage, and the experimental bench itself, which I designed and assembled. The experimental validation of the bench was not completed during my stay.',
      stages: [
        {
          label: 'Simulator',
          text: 'Simulink model of the bench: drivetrain modal model, speed-controlled drive and PMSM load transducer. I compared three control architectures for the transducer to see how much of the gear-mesh vibration each one removes.',
          viz: [
            {
              type: 'set',
              label: 'Transducer control architectures (simulator)',
              views: [
                {
                  type: 'diagram',
                  svg: 'gbv1',
                  tab: 'V1 · torque only',
                  label: 'V1: torque control only',
                  alt: 'Motor 2, on the gearbox output shaft, driven by a FOC-PI torque controller.',
                  parts: [
                    { id: 'te', label: 'Transmission error', text: 'Simulated transmission error at the 365 Hz resonance: 9.45 µm peak with torque control only.' },
                    { id: 'ctrl', label: 'Torque control', text: 'FOC-PI torque control of the load PMSM: the baseline, with no vibration damping.' },
                    { id: 'motor2', label: 'Motor 2', text: 'Load PMSM on the gearbox output shaft (speed Ω2) that applies the torque Γ2.' },
                    { id: 'gearbox', label: 'Gearbox', text: 'Gear mesh that excites the torsional vibration.' },
                  ],
                },
                {
                  type: 'diagram',
                  svg: 'gbv2',
                  tab: 'V2 · separate shunt',
                  label: 'V2: separate shunt-emulator machine',
                  alt: 'A transducer machine with a capacitor emulator and motor 2 with FOC-PI torque control share the gearbox output shaft.',
                  parts: [
                    { id: 'te', label: 'Transmission error', text: 'With the separate shunt-emulator machine the peak falls to 2.96 µm (dashed lines: the V1 peak, same scale).' },
                    { id: 'shunt', label: 'Capacitor emulator', text: 'Phase-voltage references v = (Rs − Rshunt)·i − Q/C make the machine behave like an RC shunt tuned to the resonance (C = 1/(ω0²L)).' },
                    { id: 'transducer', label: 'Transducer', text: 'Second PMSM on the same shaft, dedicated to damping (torque Γt).' },
                    { id: 'ctrl', label: 'Torque control', text: 'FOC-PI torque control of motor 2.' },
                    { id: 'motor2', label: 'Motor 2', text: 'Load PMSM that applies the torque Γ2.' },
                    { id: 'gearbox', label: 'Gearbox', text: 'Gear mesh that excites the torsional vibration.' },
                  ],
                },
                {
                  type: 'diagram',
                  svg: 'gbv3',
                  tab: 'V3 · one PMSM',
                  label: 'V3: torque and vibration control on one PMSM',
                  alt: 'Motor 2 driven by a combined torque and vibration controller.',
                  parts: [
                    { id: 'te', label: 'Transmission error', text: 'With torque and vibration control on one PMSM the peak falls to 2.66 µm, the lowest of the three (dashed lines: the V1 peak).' },
                    { id: 'ctrl', label: 'Combined control', text: 'One controller adds the shunt-emulation term to the FOC-PI torque control, so a single PMSM loads the gearbox and damps the vibration.' },
                    { id: 'motor2', label: 'Motor 2', text: 'Load PMSM that applies the torque Γ2 and damps the vibration.' },
                    { id: 'gearbox', label: 'Gearbox', text: 'Gear mesh that excites the torsional vibration.' },
                  ],
                },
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
                    { label: 'V3 · torque + damping on one PMSM', value: 2.66 },
                  ],
                  note: 'A speed-adaptive emulated capacitance also removes the antiresonant peaks of a fixed tuning across the 700–900 rpm sweep.',
                },
              ],
            },
          ],
          figures: [
            fig('gearbox-te-results', 1400, 382, 'Transmission error plots from the simulator', 'Simulated transmission error: (a) constant speed for different shunt resistances; (b) speed ramp with fixed and speed-adaptive capacitance.', true),
          ],
        },
        {
          label: 'Interface PCBs',
          text: 'Two boards connect the dSPACE MicroLabBox II to the power stage: one conditions the phase-current measurements for its 16-bit ADCs, the other isolates the PWM and gate-kill signals that drive two Infineon inverters.',
          viz: [{
            type: 'diagram',
            svg: 'pcb',
            label: 'Signal paths',
            alt: 'Current-sensing chain from the sensor to the ADC, and PWM path through digital isolators to two inverters.',
            parts: [
              { id: 'sensor', label: 'Sensors', text: 'Two isolated current sensors measure the phase currents of the load machine.' },
              { id: 'diff', label: 'Differential stage', text: 'Differential amplifier, verified in LTspice, that removes the sensor reference and centres the signal.' },
              { id: 'filter', label: 'Anti-aliasing', text: 'Eighth-order low-pass filter at 15 kHz, half the sampling rate.' },
              { id: 'gain', label: 'Gain', text: 'Jumper-selectable gain: ×2 for a ±20 A range or ×4 for ±11 A.' },
              { id: 'adc', label: 'ADC', text: 'dSPACE MicroLabBox II 16-bit ADC at 30 kHz: a 1.46 mA quantisation step.' },
              { id: 'pwm', label: 'PWM outputs', text: '12 PWM and 2 gate-kill signals from the MicroLabBox II.' },
              { id: 'iso', label: 'Isolators', text: 'High-CMTI digital isolators (±100 kV/µs) and two isolated 3.3 V supplies separate the controller from the power stage.' },
              { id: 'inv', label: 'Inverters', text: 'Gate signals of the two inverter boards of the bench.' },
            ],
          }],
          figures: [
            fig('pcb-current-board', 800, 703, '3D render of the current-sensing board', '**Current-sensing board** (Altium 3D view). Used on the gearbox bench between the phase-current sensors of the transducer machine (motor 2) and the 16-bit ADC inputs of the dSPACE MicroLabBox II.', 'small'),
            fig('pcb-isolation-board', 720, 806, '3D render of the PWM isolation board', '**PWM and gate-kill isolation board** (Altium 3D view). Used between the PWM and gate-kill outputs of the MicroLabBox II and the gate drivers of the two Infineon inverters.', 'small'),
          ],
        },
        {
          label: 'Test bench',
          text: 'Motor 1, run in speed control by a commercial Kollmorgen drive, drives the gearbox. Motor 2, a PMSM transducer fed by an Infineon inverter and controlled from the MicroLabBox II, loads it and damps the vibration.',
          viz: [
            {
              type: 'diagram',
              svg: 'gearbox3d',
              label: 'Experimental test bench (3D view)',
              alt: 'Isometric view of the bench: motor 1, the green gearbox and motor 2 on a bed plate, with the Kollmorgen drive, the dSPACE MicroLabBox II, the interface PCBs and the Infineon inverter on the table behind.',
              parts: [
                { id: 'gearbox', label: 'Gearbox', text: 'Gearbox under test: the time-varying gear-mesh stiffness excites torsional vibration, measured as transmission error between the shafts.' },
                { id: 'motor1', label: 'Motor 1', text: 'Drive motor that imposes the input-shaft speed.' },
                { id: 'kollmorgen', label: 'Kollmorgen drive', text: 'Commercial Kollmorgen drive, set up with its own software, that runs motor 1 in speed control.' },
                { id: 'motor2', label: 'Motor 2 (transducer)', text: 'PMSM that applies the load torque and, at the same time, damps the vibration by emulating an electrical RC shunt tuned to the mechanical resonance.' },
                { id: 'infineon', label: 'Infineon inverter', text: 'Inverter that feeds the transducer machine.' },
                { id: 'dspace', label: 'dSPACE MicroLabBox II', text: 'Real-time controller of the transducer: torque and vibration control.' },
                { id: 'pcbs', label: 'Interface PCBs', text: 'Current-sensing and PWM-isolation boards I designed between the MicroLabBox II and the inverter (see the Interface PCBs tab).' },
              ],
            },
          ],
        },
      ],
      contributions: [
        'Built the bench simulator in Simulink: drivetrain modal model, speed-controlled drive and PMSM load transducer.',
        'Designed the transducer control with FOC-PI, MTPA and PI tuning by pole–zero cancellation.',
        'Compared three architectures and introduced a speed-adaptive emulated capacitance.',
        'Current board: sensor selection, differential stage, anti-aliasing filter and selectable ranges.',
        'Isolation board: 12 PWM and 2 gate-kill channels through high-CMTI digital isolators, with two isolated 3.3 V domains; schematics and layout in Altium Designer.',
        'Designed and assembled the experimental test bench.',
      ],
      outcomes: [
        'Simulated transmission error at resonance fell from 9.45 µm to 2.66 µm with the single-PMSM controller.',
        'Current quantisation step of 1.46 mA at 30 kHz sampling, well below the 27 mA accuracy of the sensors, and galvanic isolation of all 14 control signals.',
        'Bench designed and assembled; experimental validation pending.',
      ],
      skills: ['simulink', 'matlab', 'pmsm', 'foc', 'vibration', 'pcb', 'altium', 'dspace', 'converters', 'testbench', 'mech-design'],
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
      viz: [{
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
      }, {
        type: 'diagram',
        svg: 'firmware',
        label: 'Firmware and hardware',
        alt: 'Code Composer Studio project (main programs, lablib, data_type, Vel_profile) loaded into the TMS320F28388D DSP, which drives the SiC converter of the nine-phase PMSM and the Q2A drive of the induction machine, with current and encoder feedback.',
        parts: [
          { id: 'main', label: 'Main programs', text: 'MAIN_FOC.c and MAIN_MPC.c: the main programs of the control schemes, with their interrupt routines.' },
          { id: 'lablib', label: 'lablib', text: 'Configuration library: lablib.h selects the control scheme and the test parameters with macros; lablib.c holds the control functions, data acquisition and hardware set-up.' },
          { id: 'datatype', label: 'data_type', text: 'Data structures and global variables shared by the modules.' },
          { id: 'profile', label: 'Vel_profile', text: 'Speed and torque profiles as a C library, generated by a MATLAB script from real track data, with variable time steps so they fit in the DSP memory.' },
          { id: 'dsp', label: 'DSP', text: 'TI TMS320F28388D (C2000): ePWM for the gate signals, ADC for the phase currents and eQEP for the encoder.' },
          { id: 'vsc', label: 'SiC converter', text: 'Nine-phase converter made of three two-level SiC inverters.' },
          { id: 'q2a', label: 'Q2A drive', text: 'Omron Q2A drive of the three-phase load machine, commanded from the same DSP (see the Q2A project).' },
          { id: 'machines', label: 'Machines', text: 'Nine-phase PMSM coupled by the shaft to the 15 kW three-phase induction machine that loads it.' },
        ],
      }],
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
        alt: 'Isometric view of the bench: the Q2A drive with its green interface PCB and the braking unit on the table power the three-phase induction machine, coupled on the bed plate to the nine-phase PMSM.',
        parts: [
          { id: 'q2a', label: 'Q2A drive', text: 'Omron Q2A-A4038-AAA drive in closed-loop vector control, with torque and speed modes and motor auto-tuning.' },
          { id: 'board', label: 'Interface PCB', text: 'Opto-isolated board I designed in Altium, then built and tested as a prototype: 8 digital and 3 PWM-generated analogue signals between the DSP and the drive.' },
          { id: 'im', label: 'Induction machine', text: '15 kW three-phase induction machine (148 N·m rated) with a 2000 PPR encoder: the controllable load of the nine-phase machine.' },
          { id: 'brake', label: 'Braking unit', text: 'Braking unit that dissipates the regenerated energy in an 8 kW resistor.' },
          { id: 'dsp', label: 'Control desk', text: 'The same TMS320F28388D DSP that controls the nine-phase machine generates the torque and speed profiles, written in C.' },
          { id: 'coupling', label: 'Coupling', text: 'Shaft coupling between the two machines.' },
          { id: 'pmsm', label: 'Nine-phase PMSM', text: 'During the tests it ran as a generator into 3 × 14 Ω resistors.' },
        ],
      },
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
      viz: [
        {
          type: 'set',
          label: 'Accumulator and CFD domain (3D views)',
          views: [
            {
              type: 'diagram',
              svg: 'accumulator',
              tab: 'Accumulator',
              label: 'Air-cooled accumulator',
              alt: 'Cut-away isometric view of the accumulator: twelve battery modules in pairs along six air channels, separated by FR-4 sheets, with inlet air on one side and extraction fans on the other.',
              parts: [
                { id: 'modules', label: 'Modules', text: '12 modules of 55 Samsung 21700-40T cells (11s5p) connected in series: 132s5p and 554 V maximum.' },
                { id: 'separators', label: 'FR-4 sheets', text: 'FR-4 sheets separate each pair of modules; a perforated sheet between the two modules of a pair lets the air through (holes under 25% of the area, as the rules require).' },
                { id: 'fans', label: 'Fans', text: 'Two 43.1 CFM fans per module pair extract the air: 0.049 kg/s.' },
                { id: 'container', label: 'Container', text: 'The air enters at the front of the container and crosses each pair of modules in series.' },
                { id: 'hv', label: 'Series links', text: 'High-voltage links that connect the modules in series.' },
              ],
            },
            {
              type: 'diagram',
              svg: 'cfd',
              tab: 'CFD domain',
              label: 'CFD domain: one module pair',
              alt: 'Transparent box with two blocks of 55 horizontal cylindrical cells separated by a perforated sheet; cold air enters through two inlets on the left and leaves through two fans on the right.',
              parts: [
                { id: 'cells', label: 'Cells', text: '2 × 55 cells, each a heat source: 24.3 W in the worst case (45 A, I²·R0 with R0 = 12 mΩ).' },
                { id: 'fr4', label: 'Perforated sheet', text: 'Perforated FR-4 sheet between the two modules of the pair.' },
                { id: 'inlet', label: 'Inlets', text: 'Air inlets at 1 atm and 30 °C.' },
                { id: 'fans', label: 'Fans', text: 'Outlet with the mass flow of the two fans: 0.049 kg/s.' },
              ],
            },
          ],
        },
        {
          type: 'diagram',
          svg: 'cellmodel',
          label: 'Simulink cell model',
          alt: 'Equivalent circuit with an open-circuit voltage source, a series resistance and one RC branch, whose parameters come from look-up tables; the losses heat the cell thermal mass, cooled by convection.',
          parts: [
            { id: 'ocv', label: 'Open-circuit voltage', text: 'Em, a function of the state of charge and the temperature.' },
            { id: 'r0', label: 'R0', text: 'Series resistance: the instantaneous voltage drop.' },
            { id: 'rc', label: 'R1–C1', text: 'One RC branch for the transient response.' },
            { id: 'lut', label: 'Look-up tables', text: 'Every parameter depends on the state of charge and the temperature through look-up tables from cell test data.' },
            { id: 'heat', label: 'Heat losses', text: 'Heat generated in the resistances.' },
            { id: 'thermal', label: 'Thermal mass', text: 'Cell temperature from its thermal mass; in the module model each cell is linked to its neighbours by convection.' },
            { id: 'conv', label: 'Convection', text: 'Convection coefficient from my own Nusselt–Reynolds correlations for flow over cylinders, reduced to 8 temperature sectors.' },
          ],
        },
        {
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
      viz: [
        {
          type: 'set',
          label: 'Test benches (3D views)',
          views: [
            {
              type: 'diagram',
              svg: 'rigHydraulic',
              tab: 'Existing rig',
              label: 'Existing servo-hydraulic rig (orange: what the new design replaces)',
              alt: 'Isometric view of the existing rig: a steel column with the specimen, a hydraulic cylinder below it and a hydraulic power unit beside it, both marked as to be replaced.',
              parts: [
                { id: 'hyd', label: 'Hydraulic actuator', text: 'Servo-hydraulic cylinder (±8 kN, 350 mm stroke, up to 25 Hz). It performs poorly at very low speeds and small strokes, so the new electromechanical actuator replaces it.' },
                { id: 'hpu', label: 'Hydraulic power unit', text: 'Pump and tank of the hydraulic system. It adds electrical noise to the measurements, and the new design does without it.' },
                { id: 'rig', label: 'Rig column', text: 'Existing column and anchor points, which the new actuator keeps.' },
                { id: 'specimen', label: 'Specimen', text: 'Suspension element under test.' },
              ],
            },
            {
              type: 'diagram',
              svg: 'rigElectric',
              tab: 'New actuator',
              label: 'Main electromechanical actuator in the existing rig',
              alt: 'Isometric view of the same rig with the hydraulic cylinder replaced by a ball-screw actuator driven by a motor through a belt, powered by a battery.',
              parts: [
                { id: 'actuator', label: 'Electromechanical actuator', text: 'Ball-screw actuator (190 mm, ±10 kN) that fits the anchor points of the existing rig, with tapered roller bearings and a low-cost nut preload against backlash.' },
                { id: 'motor', label: 'Motor and belt', text: 'Electric motor that drives the screw through a belt and pulleys.' },
                { id: 'battery', label: 'Battery supply', text: 'The motor runs from batteries, isolated from the grid, for clean measurements.' },
                { id: 'rig', label: 'Rig column', text: 'Existing column and anchor points, unchanged.' },
                { id: 'specimen', label: 'Specimen', text: 'Suspension element under test.' },
              ],
            },
            {
              type: 'diagram',
              svg: 'portable',
              tab: 'Portable bench',
              label: 'Portable scaled bench (150 mm, ±8 kN)',
              alt: 'Isometric view of the portable bench: a tall column with triangular lightening holes, a ball screw and piston, a motor with pulleys on the actuator base, the specimen and the load-cell base on top.',
              parts: [
                { id: 'column', label: 'Column', text: '1.1 m aluminium column, reinforced after nine parametric FEA studies.' },
                { id: 'screw', label: 'Ball screw and piston', text: '16 mm ball screw with a 5 mm lead and a double nut preloaded with spring washers; it drives the piston along a linear guide.' },
                { id: 'motor', label: 'Motor and pulleys', text: 'ODrive D6374 motor with a 1:2 belt drive: up to 229 mm/s.' },
                { id: 'base', label: 'Actuator base', text: 'Holds the angular-contact bearing; its FEA redesign cut the deflection by 37%.' },
                { id: 'loadcells', label: 'Load-cell base', text: 'Four 3 kN load cells measure the force.' },
                { id: 'specimen', label: 'Specimen', text: 'Suspension element under test, up to 440 mm high.' },
              ],
            },
          ],
        },
        {
          type: 'chart',
          label: 'FEA design iterations: mass against stiffness',
          accentLabel: 'design kept',
          views: [
            {
              label: 'Actuator base',
              caption: 'Mass of each design iteration, with its deflection under 8 kN. The final design adds 13.5% mass but cuts the deflection by 37%: about 39% more stiffness per kilogram.',
              unit: 'kg',
              bars: [
                { label: 'Initial · 24.3 µm', value: 3.98, display: '3.98 kg' },
                { label: 'Taller gusset · 22.4 µm', value: 4.17, display: '4.17 kg' },
                { label: 'Final · 15.4 µm', value: 4.52, display: '4.52 kg', accent: true },
              ],
            },
            {
              label: 'Load-cell base',
              caption: 'Plate material: aluminium plates save 89 g (2%), but stainless-steel plates cut the deflection by 29%, so they were chosen.',
              unit: 'kg',
              bars: [
                { label: 'Aluminium plates · 46.5 µm', value: 4.34, display: '4.34 kg' },
                { label: 'Stainless plates · 33.0 µm', value: 4.43, display: '4.43 kg', accent: true },
              ],
            },
            {
              label: 'Column',
              caption: 'Two final reinforcements with the same stiffness (0.10 mm deflection, against 3.02 mm unreinforced): extending the main support saves 1.4 kg (3%) over a bolted extra support.',
              unit: 'kg',
              bars: [
                { label: 'Bolted support · 0.103 mm', value: 43.55, display: '43.55 kg' },
                { label: 'Extended support · 0.102 mm', value: 42.19, display: '42.19 kg' },
              ],
            },
          ],
          note: 'The thesis gives masses for these parts only. The piston deflection fell by 57% after reinforcing it against buckling.',
        },
      ],
      figures: [
        fig('suspension-fea', 700, 779, 'FEA plot of the vertical displacement of the actuator base', '**FEA, vertical displacement** of the actuator base of the portable bench (SolidWorks Simulation, first model of the design iterations above).', 'small'),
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

  publications: [IECON_2025],
};
})();
