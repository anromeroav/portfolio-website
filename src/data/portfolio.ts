export type RoverViewMode = "assembled" | "exploded" | "sintering";

export interface ProjectCaseStudy {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  role: string;
  organization: string;
  timeline: string;
  tags: string[];
  impactSummary: string;
  highlightMetric: string;
  objective: string;
  structuralDesign: string[];
  simulationAndTools: {
    tools: string[];
    methodology: string;
  };
  keyResults: string[];
  visualSlots: {
    label: string;
    caption: string;
    aspect: "16/10" | "4/3";
  }[];
}

export interface SkillCategory {
  id: string;
  title: string;
  code: string;
  description: string;
  tools: {
    name: string;
    detail?: string;
  }[];
}

export interface TimelineEntry {
  id: string;
  kind: "education" | "research" | "experience";
  organization: string;
  roleOrDegree: string;
  location: string;
  period: string;
  status?: string;
  summary: string;
  highlights: string[];
}

export const PROFILE = {
  name: "Andrea Romero",
  initials: "AR",
  eyebrow: "AEROSPACE STRUCTURES · ISAE-SUPAERO '28",
  positioning:
    "Aerospace Engineering M.S. student specializing in spacecraft structures, composite mechanisms, high-precision CAD architecture, and thermo-mechanical V&V.",
  location: "Toulouse, FR (Able to relocate)",
  citizenship: "Spanish citizen",
  phone: "+33 07 5962 1156",
  email: "andrea.romero.av@gmail.com",
  resumePath: "/resume.pdf",
  linkedinUrl: "https://www.linkedin.com/in/andrea-romero-56a0a0245/",
  // Replace with your exact GitHub profile URL when ready
  githubUrl: "https://github.com",
  canvaPortfolioUrl:
    "https://www.canva.com/design/DAGabmS9_Yk/LsT7zAvPOTwlPUCrqsw6sg/edit?utm_content=DAGabmS9_Yk&utm_campaign=designshare&utm_medium=link2&utm_source=sharebutton",
  languages: [
    "English (Fluent)",
    "French (Fluent / C1)",
    "Spanish (Native)",
  ],
  activities: [
    "Georgia Tech Experimental Rocketry — Structures Team",
    "2x Ironman Triathlete",
  ],
};

export const TELEMETRY_METRICS = [
  {
    value: "1,000+",
    label: "FIA 2026 F1 CAD Assembly Parts",
    sublabel: "Full-Scale Hybrid Powertrain & Chassis",
  },
  {
    value: "10 / 10",
    label: "Successful Hot-Fire Campaigns",
    sublabel: "YJSP Thermal Ignition V&V",
  },
  {
    value: "500+",
    label: "Engineers Mentored in DFM",
    sublabel: "AeroMaker Space · CNC & SolidWorks",
  },
  {
    value: "915 MHz",
    label: "Lunar Regolith Sintering Core",
    sublabel: "NASA RASC-AL Frigg Architecture",
  },
];

export const AFFILIATIONS = [
  { name: "ISAE-SUPAERO", tag: "M.S. Structures" },
  { name: "Georgia Tech", tag: "B.S. Aerospace" },
  { name: "NASA RASC-AL", tag: "Lunar Rover" },
  { name: "Yellow Jacket Space Program", tag: "Propulsion V&V" },
  { name: "AeroMaker Space", tag: "Machine Shop PI" },
];

export const SINTERING_SPECS = {
  subsystem: "915 MHz Microwave Sintering Payload",
  nodeIds: ["sinteringSystem", "interm-1", "waveguide_autotunner-1"],
  role: "In-situ lunar landing pad construction via nanophase iron regolith coupling.",
  parameters: [
    { label: "Operating Band", value: "915 MHz Industrial Microwave" },
    { label: "Coupling Mechanism", value: "Nanophase Fe⁰ Regolith Heating" },
    { label: "Thermal & Power Bus", value: "MMRTG Output + Li-Ion Pack" },
    { label: "Protective Shielding", value: "Flasher Origami (CF / Kevlar / Ceramic)" },
  ],
};

export const CORE_PROJECTS: ProjectCaseStudy[] = [
  {
    id: "lunar-sintering-rover",
    index: "01",
    title: "Lunar Microwave Sintering Rover (Frigg)",
    subtitle: "Full-Vehicle CAD Architecture & Deployable Composite Shielding",
    role: "Lead Design Engineer",
    organization: "NASA RASC-AL",
    timeline: "August 2025 – May 2026",
    tags: ["SolidWorks", "Composite Structures", "Flasher Origami", "Tolerance Analysis"],
    highlightMetric: "6-Wheeled Rover + 6-DOF Arm",
    impactSummary:
      "Led full-vehicle CAD integration of a 6-wheeled regolith-mobility rover housing a 915 MHz microwave sintering payload, MMRTG thermal routing, custom 6-DOF manipulator arm, and scaled Flasher origami composite shield.",
    objective:
      "Architect a compact, structurally robust lunar surface rover capable of adapting terrestrial 915 MHz microwave sintering hardware for in-situ lunar landing pad construction under extreme thermo-mechanical loads.",
    structuralDesign: [
      "Resolved tight internal layout and spatial congestion across the chassis to co-locate the 915 MHz sintering waveguide/autotuner payload, Li-ion battery pack, electronics enclosure, and MMRTG thermal output routing.",
      "Integrated a custom-designed 6-DOF robotic manipulator arm alongside a 6-wheeled regolith-mobility suspension architecture.",
      "Engineered a deployable protective shield concept using a Flasher origami pattern in multi-material composites (Carbon Fiber, Kevlar, Ceramic), fabricating a scaled carbon-fiber sheet prototype to validate folding kinematics and compact stowage.",
    ],
    simulationAndTools: {
      tools: [
        "SolidWorks Full-Vehicle CAD",
        "First-Principles Structural Sizing",
        "Tolerance Stack-Up Analysis",
        "Carbon Fiber / Kevlar / Ceramic Layup Prototyping",
      ],
      methodology:
        "Executed first-principles mechanics for chassis and deployable mechanism sizing under severe lunar thermal gradients, validated physically via scaled carbon-fiber Flasher origami folding kinematics.",
    },
    keyResults: [
      "Delivered complete full-vehicle CAD architecture with verified spatial clearance for power, thermal, and sintering subsystems.",
      "Physically validated compact stowage and deployment kinematics with a scaled carbon-fiber Flasher origami prototype.",
      "Established thermo-mechanical sizing and tolerance baselines across the chassis and deployable mechanisms.",
    ],
    visualSlots: [
      {
        label: "FIG 1.1 · FULL-VEHICLE CAD ARCHITECTURE",
        caption: "Frigg 6-wheeled chassis integration with 915 MHz sintering core and 6-DOF arm (see interactive 3D viewer above).",
        aspect: "16/10",
      },
      {
        label: "FIG 1.2 · FLASHER ORIGAMI COMPOSITE PROTOTYPE",
        caption: "Placeholder for scaled Carbon Fiber / Kevlar / Ceramic deployable shield stowage & deployment test photos.",
        aspect: "4/3",
      },
    ],
  },
  {
    id: "f1-2026-replica",
    index: "02",
    title: "Full-Scale 2026 Formula 1 Technical Replica",
    subtitle: "FIA-Compliant 1,000+ Part Hybrid Powertrain & Electro-Mechanical Packaging",
    role: "Mechanical & Powertrain Packaging Lead",
    organization: "Full-Scale Technical Assembly",
    timeline: "August 2025 – May 2026",
    tags: ["CATIA V5 / SolidWorks", "FIA 2026 Regs", "Thermal Packaging", "MGU-K"],
    highlightMetric: "1,000+ Part CAD Assembly",
    impactSummary:
      "Architected a 1,000+ part full-scale CAD assembly adhering strictly to FIA 2026 technical regulations, including 1.6L V6 hybrid powertrain enclosures, cooling circuits, and high-voltage MGU-K integration.",
    objective:
      "Design and integrate a regulation-compliant full-scale 2026 Formula 1 vehicle packaging architecture balancing extreme thermal gradients, high-voltage electrical safety, and tight aerodynamic envelopes.",
    structuralDesign: [
      "Architected a 1,000+ part full-scale CAD assembly strictly conforming to FIA 2026 technical geometry, envelope, and structural regulations.",
      "Engineered mechanical enclosures, structural mounts, and internal cooling circuits for a 1.6L V6 hybrid powertrain.",
      "Executed electro-mechanical packaging and active/passive thermal management layouts to isolate heat-sensitive electronics within tight monocoque envelopes.",
    ],
    simulationAndTools: {
      tools: [
        "CATIA V5 / SolidWorks",
        "FIA 2026 Regulatory Envelope Checking",
        "Active/Passive Thermal Routing",
        "System-Level Interference & Fit Verification",
      ],
      methodology:
        "Iterative top-down master-model CAD assembly management paired with clearance, cooling circuit routing, and hardware troubleshooting reviews.",
    },
    keyResults: [
      "Delivered a fully constrained 1,000+ part vehicle assembly compliant with FIA 2026 technical regulations.",
      "Integrated high-voltage MGU-K electric motor and energy store systems with verified mechanical fit and thermal separation.",
      "Led cross-subsystem hardware troubleshooting and system-level fit verification prior to fabrication/assembly.",
    ],
    visualSlots: [
      {
        label: "FIG 2.1 · 1.6L V6 HYBRID & MGU-K PACKAGING",
        caption: "Placeholder for full-scale CAD render showing MGU-K, energy store, and powertrain enclosure integration.",
        aspect: "16/10",
      },
      {
        label: "FIG 2.2 · COOLING CIRCUIT & THERMAL ENVELOPE",
        caption: "Placeholder for cross-section thermal routing and FIA 2026 bounding-box compliance plot.",
        aspect: "4/3",
      },
    ],
  },
  {
    id: "satellite-simulator-gnc",
    index: "03",
    title: "Satellite Simulator GNC & System Integration",
    subtitle: "Multi-DOF Robotic Air-Bearing Spacecraft Attitude & Dynamics Testbed",
    role: "Precision Systems Design Engineer",
    organization: "Design Control Systems Lab · Georgia Tech",
    timeline: "May 2023 – September 2023",
    tags: ["SolidWorks", "GD&T / ISO GPS", "Cold-Gas Thrusters", "HIL Testing"],
    highlightMetric: "Zero-Backlash Multi-DOF Air Bearing",
    impactSummary:
      "Led mechanical architecture and structural integration of a multi-DOF robotic air-bearing spacecraft simulator, applying GD&T tolerance analysis, cold-gas thruster integration, and HIL validation.",
    objective:
      "Design a high-stiffness, low-friction multi-DOF air-bearing spacecraft simulator and hardware-in-the-loop (HIL) testbed capable of reproducing frictionless orbital dynamics.",
    structuralDesign: [
      "Led mechanical architecture and structural integration of the multi-DOF robotic air-bearing platform to maximize structural stiffness and clean force transmission.",
      "Modeled complex multi-body assemblies in SolidWorks, applying GD&T and tolerance stack-up analysis to minimize friction and eliminate mechanical backlash in precision joints.",
      "Integrated high-pressure pneumatic and cold-gas thruster subsystems alongside electrical harness and circuit analysis for reliable actuator control.",
    ],
    simulationAndTools: {
      tools: [
        "SolidWorks Multi-Body CAD",
        "GD&T / Tolerance Stack-Up",
        "High-Pressure Pneumatics",
        "HIL Instrumentation & DAQ",
      ],
      methodology:
        "Precision tolerance budgeting across rotating air-bearing interfaces combined with electrical circuit verification and closed-loop hardware-in-the-loop (HIL) dynamics validation.",
    },
    keyResults: [
      "Eliminated joint backlash and minimized parasitic friction across multi-DOF air-bearing assemblies.",
      "Commissioned integrated pneumatic/cold-gas thruster actuation and signal distribution hardware.",
      "Built and validated laboratory HIL test infrastructure with full instrumentation and data acquisition for dynamics verification.",
    ],
    visualSlots: [
      {
        label: "FIG 3.1 · AIR-BEARING SPACECRAFT SIMULATOR",
        caption: "Placeholder for SolidWorks multi-body CAD assembly and GD&T critical-interface drawing.",
        aspect: "16/10",
      },
      {
        label: "FIG 3.2 · HIL TESTBED & COLD-GAS MANIFOLD",
        caption: "Placeholder for laboratory hardware-in-the-loop test rig and thruster dynamics acquisition plot.",
        aspect: "4/3",
      },
    ],
  },
  {
    id: "yjsp-propulsion-ignition",
    index: "04",
    title: "Liquid Rocket Thermal Ignition & High-Pressure V&V",
    subtitle: "Regeneratively Cooled Propulsion Hardware & Hot-Fire Test Infrastructure",
    role: "Mechanical Design & Test Engineer",
    organization: "Yellow Jacket Space Program (YJSP)",
    timeline: "August 2023 – July 2025",
    tags: ["ANSYS FEA", "ANSYS CFD", "High-Pressure Fluids", "Hot-Fire V&V"],
    highlightMetric: "10 / 10 Hot-Fire Campaigns",
    impactSummary:
      "Engineered test-bench hardware, high-pressure thermal/fluid subsystems, and ANSYS FEA/CFD models for liquid rocket thermal ignition and regeneratively cooled hardware—achieving 10/10 successful hot-fire campaigns.",
    objective:
      "Design, analyze, and experimentally validate high-pressure thermal ignition and fluid subsystems for liquid rocket propulsion under severe combustion thermal and vibration loads.",
    structuralDesign: [
      "Designed test-bench hardware, mounting fixtures, and high-pressure thermal and fluid subsystems for liquid rocket propulsion test stands.",
      "Supported prototype fabrication and assembly of regeneratively cooled propulsion hardware, feeding hardware assembly insights directly into iterative design revisions.",
      "Executed end-to-end Design Verification and Validation (V&V) protocols across cryogenic/high-pressure feed and ignition sequences.",
    ],
    simulationAndTools: {
      tools: [
        "ANSYS Structural & Thermo-Mechanical FEA",
        "ANSYS CFD",
        "High-Pressure Fluid Systems",
        "Design V&V Test Infrastructure",
      ],
      methodology:
        "Coupled ANSYS FEA thermo-mechanical stress and CFD fluid analyses correlated directly against experimental pressure, thermal, and vibration test-stand telemetry.",
    },
    keyResults: [
      "Achieved 10/10 successful hot-fire test campaigns on thermal ignition test-bench hardware.",
      "Correlated numerical FEA/CFD thermal-stress predictions with empirical hot-fire data under severe thermal and vibration loads.",
      "Accelerated iterative design improvements across regeneratively cooled propulsion hardware prototypes.",
    ],
    visualSlots: [
      {
        label: "FIG 4.1 · ANSYS THERMO-MECHANICAL FEA & CFD",
        caption: "Placeholder for ANSYS thermal-stress contour and cooling-channel CFD velocity/heat-flux plots.",
        aspect: "16/10",
      },
      {
        label: "FIG 4.2 · HOT-FIRE TEST CAMPAIGN HARDWARE",
        caption: "Placeholder for ignition test-bench assembly and correlated hot-fire chamber telemetry.",
        aspect: "4/3",
      },
    ],
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "cad-mechanical",
    code: "01 // CAD & MECHANICS",
    title: "CAD & Mechanical Design",
    description:
      "Flight-grade 3D assembly architecture, parametric surfacing, geometric tolerancing, and composite layup design.",
    tools: [
      { name: "CATIA V5", detail: "Dassault Systèmes Certified" },
      { name: "SolidWorks", detail: "1,000+ Part Assemblies" },
      { name: "GD&T / ISO GPS", detail: "Precision Interfaces" },
      { name: "Tolerance Analysis", detail: "Stack-Up & Backlash Control" },
      { name: "Design for Manufacturing (DFM)", detail: "Machining & Assembly" },
      { name: "Composite Structures", detail: "Carbon Fiber / Kevlar / Ceramic" },
    ],
  },
  {
    id: "fea-cfd",
    code: "02 // SIMULATION & ANALYSIS",
    title: "FEA, CFD & Multiphysics",
    description:
      "Structural sizing, thermo-elastic stress correlation, fluid-thermal modeling, and vibration/fatigue mechanics.",
    tools: [
      { name: "ANSYS Structural FEA", detail: "Stress & Stiffness" },
      { name: "ANSYS Thermo-Mechanical", detail: "Thermal Gradients" },
      { name: "ANSYS CFD", detail: "High-Pressure & Cooling Flow" },
      { name: "Vibration & Fatigue", detail: "Dynamic Loads" },
      { name: "Thermo-Elasticity", detail: "Spacecraft Structures" },
      { name: "First-Principles Sizing", detail: "Flight & Ground Loads" },
    ],
  },
  {
    id: "programming-gnc",
    code: "03 // COMPUTATION & CONTROLS",
    title: "Programming, GNC & Simulation",
    description:
      "Numerical modeling, closed-loop dynamics validation, hardware-in-the-loop acquisition, and computer vision.",
    tools: [
      { name: "MATLAB", detail: "Dynamics & Control" },
      { name: "Python", detail: "Analysis & Vision Pipelines" },
      { name: "Hardware-in-the-Loop (HIL)", detail: "DAQ & Actuation" },
      { name: "Sensor Fusion & CV", detail: "Nano-UAV Obstacle Avoidance" },
      { name: "Closed-Loop Control Laws", detail: "Dynamic Stability" },
    ],
  },
  {
    id: "manufacturing-testing",
    code: "04 // FABRICATION & V&V",
    title: "Manufacturing & Hardware Testing",
    description:
      "Hands-on subtractive and additive fabrication, high-pressure fluid test stands, and hot-fire verification.",
    tools: [
      { name: "CNC & Tormach Milling", detail: "Tight-Tolerance Metals" },
      { name: "Additive Manufacturing", detail: "SLA/Resin, FDM, PolyJet" },
      { name: "Printers & Tooling", detail: "Bambu, Prusa, Formlabs" },
      { name: "High-Pressure Fluid Systems", detail: "Cryo & Pneumatic Rigs" },
      { name: "Jigs & Fixtures", detail: "Test-Bench Hardware" },
      { name: "Design V&V", detail: "10/10 Hot-Fire Qualification" },
    ],
  },
];

export const TIMELINE_ENTRIES: TimelineEntry[] = [
  {
    id: "isae-supaero",
    kind: "education",
    organization: "ISAE-SUPAERO",
    roleOrDegree: "M.S. in Aerospace Engineering (Structures Specialization)",
    location: "Toulouse, FR",
    period: "2026 – 2028",
    status: "Enrolled Full-Time",
    summary:
      "Graduate specialization focused on spacecraft primary structures, composite laminates, structural dynamics, and finite element modeling.",
    highlights: [
      "Core Focus: Spacecraft Structures, Composite Materials, Structural Dynamics, Vibration & Fatigue Mechanics, Thermo-Elasticity, Finite Element Modeling (FEM).",
    ],
  },
  {
    id: "georgia-tech",
    kind: "education",
    organization: "Georgia Institute of Technology",
    roleOrDegree: "B.S. in Aerospace Engineering (GPA: 3.5 / 4.0)",
    location: "Atlanta, USA",
    period: "Grad. May 2026",
    summary:
      "Undergraduate aerospace curriculum spanning structural mechanics, thermo-fluids, flight & ground loads, and embedded systems.",
    highlights: [
      "Relevant Coursework: Deformable Bodies, Systems Dynamics and Controls, Thermodynamics, Heat Transfer, Material Science, Fluid Dynamics, Flight & Ground Loads, Embedded Systems.",
    ],
  },
  {
    id: "aeromaker-space",
    kind: "experience",
    organization: "AeroMaker Space · Georgia Institute of Technology",
    roleOrDegree: "Machine Shop PI & Optimizations Team Lead",
    location: "Atlanta, GA",
    period: "January 2023 – May 2026",
    summary:
      "Owned end-to-end prototyping, CNC machining, and industrial additive manufacturing operations while mentoring 500+ aerospace engineers.",
    highlights: [
      "Owned end-to-end prototyping, precision fabrication, and assembly for complex mechanical, thermal, and fluid hardware.",
      "Authored standardized technical work instructions and mentored 500+ engineers in DFM, machining, and SolidWorks.",
      "Managed industrial additive manufacturing (SLA/Resin, FDM, PolyJet; Bambu, Prusa, Formlabs) and operated CNC / Tormach milling systems for tight-tolerance aerospace parts.",
    ],
  },
  {
    id: "nano-uav-lab",
    kind: "research",
    organization: "Cyber-Physical System Lab · Decision & Control Lab",
    roleOrDegree: "Undergraduate Research Assistant — Autonomous Nano-UAVs",
    location: "Atlanta, GA",
    period: "May 2025 – May 2026",
    summary:
      "Developed real-time computer vision, sensor fusion, and closed-loop path-planning laws for agile Crazyflie nano-UAV obstacle avoidance.",
    highlights: [
      "Built a real-time computer vision and sensor fusion pipeline for Crazyflie nano-UAV obstacle detection.",
      "Designed path-planning algorithms and tuned closed-loop control laws to preserve dynamic stability during high-frequency maneuvering.",
    ],
  },
  {
    id: "yjsp-experience",
    kind: "experience",
    organization: "Yellow Jacket Space Program (YJSP)",
    roleOrDegree: "Mechanical Design & Test Engineer — High-Pressure Systems",
    location: "Atlanta, GA",
    period: "August 2023 – July 2025",
    summary:
      "Engineered liquid rocket ignition test infrastructure, high-pressure fluid subsystems, and correlated ANSYS FEA/CFD models.",
    highlights: [
      "Designed test-bench hardware and executed Design V&V for thermal ignition systems, achieving 10/10 successful hot-fire test campaigns.",
      "Conducted ANSYS FEA and CFD simulations correlated against experimental thermal and vibration test data; supported regeneratively cooled propulsion fabrication.",
    ],
  },
  {
    id: "dcsl-research",
    kind: "research",
    organization: "Design Control Systems Lab · Georgia Tech",
    roleOrDegree: "Precision Systems Design Engineer — Satellite Simulator GNC",
    location: "Atlanta, GA",
    period: "May 2023 – September 2023",
    summary:
      "Led mechanical architecture, GD&T precision tolerancing, cold-gas thruster integration, and HIL testbed construction for a multi-DOF air-bearing simulator.",
    highlights: [
      "Modeled complex multi-body SolidWorks assemblies with GD&T and tolerance analysis to minimize friction and eliminate backlash.",
      "Integrated high-pressure pneumatic/cold-gas thrusters and built HIL instrumentation & DAQ for dynamics verification.",
    ],
  },
];
