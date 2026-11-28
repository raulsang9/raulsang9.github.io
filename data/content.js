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
   - Lines marked TODO are waiting for confirmation from Raúl.

   Not in this file: the hero (name, headline, CTA, profile links and the four
   highlight stats), the <head> meta tags and the JSON-LD block live as static
   HTML in index.html so the first paint and link previews never wait for JS.
   Keep them in sync when the profile changes.
   ========================================================================== */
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
      'My work sits where control theory meets hardware: I design **Field-Oriented** and **Model Predictive Control** for multiphase permanent-magnet machines, verify it in simulation and take it to real-time platforms (dSPACE, TI C2000) on experimental test benches. I am first author of an **IEEE IECON 2025** paper on predictive control of five-phase open-end winding drives.',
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
        text: 'Field-Oriented Control and finite-control-set Model Predictive Control, single- and multi-vector, for permanent-magnet and multiphase machines.',
      },
      {
        icon: 'layers',
        title: 'Multiphase drives',
        text: 'Five-, six-, seven- and nine-phase machines, open-end winding topologies, virtual voltage vectors, common-mode voltage and harmonic analysis.',
      },
      {
        icon: 'cpu',
        title: 'Real-time & hardware',
        text: 'From model to hardware on dSPACE and TI C2000 DSPs, test-bench commissioning, and custom interface PCBs for current sensing and isolated PWM.',
      },
      {
        icon: 'tool',
        title: 'Modelling & mechanical design',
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
      orgUrl: 'https://www.uma.es/',
      logo: 'assets/img/orgs/aceti.webp',
      type: 'Research',
      location: 'Málaga, Spain',
      start: '2026-10',
      end: 'present',
      bullets: [
        'Research engineer in the **ACE-TI group** (Department of Electrical Engineering, University of Málaga), where I previously held my research collaboration grant.',
        // TODO: describe the current research line once Raúl confirms it.
      ],
      skills: [],
    },
    {
      id: 'ensam',
      role: 'R&D Engineer, L2EP Laboratory',
      org: 'Arts et Métiers (ENSAM)',
      orgNote: 'Lille campus',
      logo: 'assets/img/orgs/ensam.webp',
      type: 'Research R&D',
      location: 'Lille, France',
      start: '2026-03',
      end: '2026-09',
      bullets: [
        'Built the **Simulink simulator** of a new test bench for **gearbox torsional vibration** (drivetrain modal model, speed-controlled drive and PMSM load) and worked on the design of the experimental bench.',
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
      logo: 'assets/img/orgs/amvalor.webp',
      type: 'Industry R&D',
      location: 'Lille, France',
      start: '2025-09',
      end: '2025-12',
      bullets: [
        'Set up an experimental test bench for a **five-phase open-end winding PMSM**, a topology that makes better use of the DC bus.',
        'Developed and tested several **Field-Oriented Control** variants with harmonic mitigation, implemented on **dSPACE**.',
        'Designed and implemented **Model Predictive Control** with both single and **virtual voltage vectors**.',
        'In parallel, developed advanced FOC algorithms on a second platform with a **seven-phase star-connected machine**.',
      ],
      skills: ['foc', 'mpc', 'dspace', 'multiphase', 'oew', 'harmonics', 'testbench', 'matlab', 'simulink'],
    },
    {
      id: 'uma-research',
      role: 'Research Intern, Collaboration Grant',
      org: 'ACE-TI Research Group',
      orgNote: 'University of Málaga',
      orgUrl: 'https://www.uma.es/',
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
      overview: 'Joint work of the University of Málaga and Arts et Métiers (ENSAM) Lille on predictive control of five-phase open-end winding PMSM drives fed from a single DC source, where zero-sequence currents and common-mode voltage must be tightly regulated.',
      contributions: [
        'Proposed, for the first time in five-phase systems, virtual voltage vectors with zero average common-mode voltage and zero average x–y voltage.',
        'Compared three predictive controllers: single-vector MPC with all 211 voltage vectors, single-vector MPC with a reduced vector set, and multi-vector MPC with virtual vectors and no weighting factors.',
        'Evaluated them in MATLAB/Simulink with the parameters of the Lille test-rig machine (1000 rpm, 5 N·m, 5 and 10 kHz sampling).',
      ],
      outcomes: [
        'Multi-vector MPC gave the lowest current THD at 5 kHz sampling: 13.7%, against 19.3% for single-vector MPC.',
        'At 10 kHz, single-vector MPC reached 8.5% THD at about half the switching frequency, using common-mode voltage to cancel back-EMF harmonics.',
      ],
      skills: ['mpc', 'multiphase', 'oew', 'pmsm', 'modulation', 'harmonics', 'matlab', 'simulink'],
      links: [{ label: 'Paper on IEEE Xplore', url: 'https://ieeexplore.ieee.org/document/11221191', icon: 'external' }],
    },
    {
      id: 'msc-thesis',
      title: 'Advanced control strategies for race electric vehicles',
      context: 'Master’s thesis · University of Málaga',
      period: '2025',
      type: 'Thesis',
      categories: ['control', 'simulation', 'realtime'],
      glyph: { name: 'torque' },
      summary: 'Simulink model of a four in-wheel-motor race EV with torque vectoring and traction control, comparing FOC and predictive control of a nine-phase PMSM, including a new MPC with radial modulation.',
      overview: 'Master’s thesis characterising advanced control schemes for a racing car with four in-wheel nine-phase permanent-magnet motors. A MATLAB/Simulink model covering vehicle dynamics, tyres, drivetrain, battery, converter and machine was used to evaluate traction control, torque vectoring, MTPA with field weakening and four machine-control schemes, including a scenario driven by real Formula Student track data. The findings were then contrasted with experiments on a six-phase test bench controlled by a TI DSP.',
      contributions: [
        'Built a modular, object-oriented MATLAB/Simulink model of a race EV with four in-wheel nine-phase PMSM drives.',
        'Implemented traction control, PI-based torque vectoring and MTPA current references with automatic transition to field weakening.',
        'Implemented and benchmarked FOC (carrier-based and space-vector PWM), finite-control-set MPC and a proposed MPC with radial modulation (**MPC-ta**) that scales the application time of the selected voltage vector.',
        'Co-developed embedded C control software for TI C2000 DSPs and a MATLAB tool that turns real track torque and speed profiles into a C library for bench tests.',
      ],
      outcomes: [
        'The proposed MPC-ta cut phase-current THD by 25% against conventional MPC in simulation, and by 33% in experiments (15.2% → 10.2% at a 10 kHz control rate).',
        'Predictive control kept tracking torque where FOC lost control (97 N·m at about 755 rpm), thanks to better DC-link utilisation: 2Vdc/3, against Vdc/√3 with SVM and Vdc/2 with carrier-based PWM.',
        'In simulation, traction control raised drivetrain efficiency in a low-grip launch from 39.3% to 49.5%, and torque vectoring increased the heading change in a turn from 93.8° to 103.5° with slightly less energy.',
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
      glyph: { name: 'phasors', phases: 5 },
      summary: 'Experimental test bench and real-time control of a five-phase open-end winding PMSM on dSPACE: FOC variants with harmonic mitigation, and MPC with single and virtual vectors.',
      overview: 'R&D at the L2EP laboratory in Lille with AMVALOR (September to December 2025), continued in parallel during 2026 with Arts et Métiers. Feeding each phase from both ends makes better use of the DC bus, but zero-sequence currents and common-mode voltage must be carefully controlled.',
      contributions: [
        'Set up the experimental test bench for the five-phase open-end winding PMSM.',
        'Developed and tested several Field-Oriented Control variants with harmonic mitigation and performance improvements.',
        'Designed and implemented Model Predictive Control with both single and virtual voltage vectors on a dSPACE real-time platform.',
        'Worked in parallel on a second platform with a seven-phase star-connected machine, developing advanced FOC algorithms.',
      ],
      outcomes: ['Extended speed range of the five-phase drive.', 'Reduced current harmonics.'],
      skills: ['foc', 'mpc', 'dspace', 'multiphase', 'oew', 'harmonics', 'testbench'],
      links: [{ label: 'Related paper (IECON 2025)', url: 'https://ieeexplore.ieee.org/document/11221191', icon: 'external' }],
      // TODO: add figures (bench photo, experimental waveforms) and any quantitative result.
    },
    {
      id: 'gearbox-vibration-bench',
      title: 'Gearbox vibration test bench simulator',
      context: 'Arts et Métiers · L2EP Lille',
      period: '2026',
      type: 'Research R&D',
      categories: ['simulation', 'control'],
      glyph: { name: 'gear' },
      summary: 'Simulink simulator of a gearbox test bench in which the PMSM load emulates an electrical RC shunt to damp gear-mesh torsional vibration, cutting simulated transmission error by about 72% at resonance.',
      overview: 'Main project at Arts et Métiers (L2EP, Lille) from March to September 2026: a simulation model of the electric-drive platform and the design of a new experimental test bench to investigate mechanical vibration originating in gearboxes.',
      contributions: [
        'Built the bench simulator in Simulink: drivetrain modal model, speed-controlled drive and PMSM load transducer.',
        'Designed the transducer control with FOC, MTPA and PI tuning by pole–zero cancellation.',
        'Compared three architectures: a torque-only baseline, a separate shunt-emulator machine, and combined torque and damping control on a single PMSM.',
        'Introduced a speed-adaptive emulated capacitance that removes the antiresonant peaks of fixed tuning.',
      ],
      outcomes: [
        'Simulated transmission error at the 365 Hz resonance fell from 9.45 µm to 2.66 µm with the single-PMSM controller.',
        'Vibration attenuated across the whole 700–900 rpm speed sweep with the adaptive capacitance.',
      ],
      skills: ['simulink', 'matlab', 'pmsm', 'foc', 'vibration', 'testbench'],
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
      summary: 'Two interface boards for a dSPACE MicroLabBox II test bench: a two-channel ±20 A current-sensing board with 15 kHz anti-aliasing, and a 14-channel digital isolation board for PWM and gate-kill signals.',
      overview: 'Interface electronics for the new gearbox test bench, controlled from a dSPACE MicroLabBox II: one board conditions the phase-current measurements for its 16-bit ADCs, the other isolates the PWM and gate-kill signals that drive two Infineon inverters.',
      contributions: [
        'Current board: two LEM LXSR current sensors, a differential stage verified in LTspice, an 8th-order 15 kHz anti-aliasing filter and jumper-selectable ±20 A or ±11 A ranges.',
        'Isolation board: 12 PWM and 2 gate-kill channels through high-CMTI digital isolators (±100 kV/µs), with two isolated 3.3 V domains.',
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
      summary: 'Real-time C firmware for a TI C2000 DSP driving a nine-phase SiC converter, with FOC, finite-control-set MPC and the MPC-ta scheme from my Master’s thesis.',
      overview: 'Laboratory bench at the University of Málaga: a nine-phase permanent-magnet machine fed by three two-level SiC inverters and loaded by an induction machine with an Omron Q2A drive. The firmware runs on a Texas Instruments TMS320F28388D (C2000) DSP and is developed in Code Composer Studio.',
      contributions: [
        'Co-developed the control firmware in C for the TMS320F28388D DSP.',
        'Implemented Field-Oriented Control, finite-control-set MPC and MPC-ta as separate main programs, selected from a single configuration library that also sets the test parameters.',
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
      summary: 'MATLAB/Simulink framework to compare control strategies across multiphase machines and winding topologies.',
      overview: 'A simulation framework for multiphase electric drives, built to study and compare control strategies under identical test conditions (speed, load torque, DC-link voltage and control frequency).',
      contributions: [
        'Configurable control schemes: finite-control-set MPC, MPC with virtual vectors, FOC with carrier-based or space-vector modulation, V/f and hybrid schemes.',
        'Machine library with five- and seven-phase machines (Lille) and five-, six- and nine-phase machines (Málaga).',
        'Star-connected, open-end winding and SEW topologies.', // TODO: spell out "SEW"
        'Automated metrics and FFT-based harmonic analysis of phase currents and voltages.',
        'Analysis scripts for modulation (five-phase open-end winding, six-phase) and parameter estimation of a six-phase induction machine.',
      ],
      outcomes: [],
      skills: ['matlab', 'simulink', 'mpc', 'foc', 'modulation', 'multiphase', 'oew', 'harmonics', 'param-est', 'git'],
      links: [{ label: 'Source code', url: 'https://github.com/raulsang9/Electric_Drive_Simulator', icon: 'github' }],
    },
    {
      id: 'q2a-inverter',
      title: 'Programmable load for a nine-phase test bench',
      context: 'Electrical Engineering thesis · University of Málaga',
      period: '2024',
      type: 'Thesis · 9.5/10',
      categories: ['realtime'],
      glyph: { name: 'inverter' },
      summary: 'Commissioned a 15 kW Omron Q2A drive as a programmable load for a nine-phase SiC test bench, commanded from a TI C2000 DSP through a custom opto-isolated interface board.',
      overview: 'Bachelor’s thesis in Electrical Engineering: “Installation and control of a Q2A Drive inverter in an ultra-efficient multiphase test bench”. The bench couples a nine-phase permanent-magnet machine, fed by three two-level SiC inverters, to a three-phase induction machine; this work set up the three-phase side so that it can impose programmed load-torque profiles, commanded from the same TMS320F28388D DSP that controls the nine-phase machine.',
      contributions: [
        'Installed and wired the drive, braking unit with an 8 kW resistor and a 2000 PPR encoder, sizing the cables to Spanish low-voltage regulations.',
        'Designed an opto-isolated interface board in Altium Designer (8 digital and 3 PWM-generated analogue signals), then built and tested a prototype with a 3D-printed mount designed in SolidWorks.',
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
      overview: 'Bachelor’s thesis in Mechanical Engineering: “Design and construction of a suspension elements test bench with an electromechanical actuator”. The department’s servo-hydraulic damper rig performs poorly at very low speeds and small strokes, and its hydraulic unit adds electrical noise to the measurements; this work proposes a battery-powered screw-nut actuator instead, with a portable bench (150 mm, ±8 kN) and a main actuator (190 mm, ±10 kN) that fits the existing rig.',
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
          { id: 'mpc', name: 'Model Predictive Control' },
          { id: 'foc', name: 'Field-Oriented Control' },
          { id: 'multiphase', name: 'Multiphase machines' },
          { id: 'oew', name: 'Open-end winding drives' },
          { id: 'pmsm', name: 'PMSM drives' },
          { id: 'modulation', name: 'SVM & carrier-based PWM' },
          { id: 'harmonics', name: 'Harmonic analysis' },
          { id: 'ev-control', name: 'Traction control & torque vectoring' },
          { id: 'vibration', name: 'Active vibration damping' },
          { id: 'param-est', name: 'Parameter estimation' },
        ],
      },
      {
        id: 'realtime',
        title: 'Real-time & hardware',
        icon: 'cpu',
        items: [
          { id: 'dspace', name: 'dSPACE', logo: 'assets/img/tools/dspace.png' },
          { id: 'c2000', name: 'TI C2000 DSP' },
          { id: 'embedded-c', name: 'Embedded C' },
          { id: 'converters', name: 'Power converters' },
          { id: 'pcb', name: 'PCB design & signal conditioning' },
          { id: 'testbench', name: 'Test-bench commissioning' },
          { id: 'hil', name: 'Hardware-in-the-loop' },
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
          { id: 'battery', name: 'Battery electro-thermal modelling' },
          { id: 'cfd', name: 'CFD (ANSYS Fluent)' },
          { id: 'fea', name: 'FEA (SolidWorks Simulation)' },
        ],
      },
      {
        id: 'design',
        title: 'Design & tooling',
        icon: 'tool',
        items: [
          { id: 'solidworks', name: 'SolidWorks', logo: 'assets/img/tools/solidworks.png' },
          { id: 'mech-design', name: 'Mechanical design' },
          { id: 'altium', name: 'Altium Designer', logo: 'assets/img/tools/altium.png' },
          { id: 'autocad', name: 'AutoCAD' },
          { id: 'solid-edge', name: 'Solid Edge' },
          { id: 'latex', name: 'LaTeX', logo: 'assets/img/tools/latex.svg', logoMono: true }, // black logo: inverted in dark mode
          { id: 'git', name: 'Git & GitHub' },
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
      // TODO: confirm whether 10/10 with honours is the thesis grade or the overall programme grade.
      grade: '10/10 with honours',
      bullets: [
        'Master’s thesis: “Characterisation of advanced control strategies applied to race electric vehicles”, supervised by Mario Javier Durán Martínez and Pablo Mora Moreno.',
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
      title: 'Master’s with honours: 10/10',
      issuer: 'Master’s in Mechatronics Engineering · University of Málaga',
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
    { name: 'SOLIDWORKS CAD Design Professional (CSWP)', issuer: 'Dassault Systèmes', date: '2024-07' },
    { name: 'SOLIDWORKS Associate: Additive Manufacturing', issuer: 'Dassault Systèmes', date: '2024-05' },
    { name: 'SOLIDWORKS Associate: Mechanical Design (CSWA)', issuer: 'Dassault Systèmes', date: '2023-05' },
    { name: 'Cambridge B2 First (FCE)', issuer: 'Cambridge English', date: '2025-04' },
    { name: 'DELF B2 (French)', issuer: 'Alliance Française Málaga', date: '2018-05' },
    { name: 'Learning AI Through Visualization', issuer: 'Columbia University', date: '2026-01' },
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
