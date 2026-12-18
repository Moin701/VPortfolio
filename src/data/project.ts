import type {
  ApplicationItem,
  MetricCardData,
  NavItem,
  ProcessorSpec,
  StudyStageSummary,
  VariableDefinition,
} from "@/types/project";

export const SITE_IDENTITY = {
  fullTitle:
    "Nanofluid-Cooled Microchannel Heat Sink for Intel Core i9-14900K Thermal Management",
  shortTitle: "Nanofluid-Cooled Microchannel Heat Sink",
  courseCode: "Senior Design Project (20EMEW401)",
  degree: "Bachelor of Engineering in Mechanical Engineering",
  academicYear: "Academic year 2026–27",
  department: "Department of Mechanical Engineering",
  university: "KLE Technological University, Vidyanagar, Hubballi 580031",
  metaDescription:
    "Numerical CFD study of serpentine microchannel heat sink layouts, flow-rate trade-offs, and two nanofluid variants using ANSYS Fluent.",
} as const;

export const NAV_ITEMS: NavItem[] = [
  {
    href: "/",
    label: "Overview",
    summary: "Project summary, selected Stage 2 operating point, and scope note.",
  },
  {
    href: "/project",
    label: "Project",
    summary: "Cooling problem, processor specs, research gaps, objectives, and requirements.",
  },
  {
    href: "/methodology",
    label: "Methodology",
    summary: "Work plan, UP/DP/SP geometries, mesh data, CFD setup, and coolant properties.",
  },
  {
    href: "/results",
    label: "Results",
    summary: "Stage 1 screening, Stage 2 flow-rate study, 0.4 LPM compromise, and Stage 3 variants.",
  },
  {
    href: "/discussion",
    label: "Discussion",
    summary: "Thermal/hydraulic trends, scaling exponents, contradictions, limitations, and future work.",
  },
  {
    href: "/team",
    label: "Team",
    summary: "Project team, academic guides, department leadership, and institutional details.",
  },
  {
    href: "/references",
    label: "References",
    summary: "Complete 17-entry bibliography cited in the Senior Design Project report.",
  },
];

export const HERO_CONTENT = {
  eyebrow: "Senior Design Project (20EMEW401)",
  title:
    "Nanofluid-Cooled Microchannel Heat Sink for Intel Core i9-14900K Thermal Management",
  supportingCopy:
    "This report numerically studies a serpentine microchannel heat sink using ANSYS Fluent and evaluates coolant outlet temperature, heat transfer through the channel walls, static pressure drop, and the resulting hydraulic pumping power.",
  primaryCta: { label: "Explore the Results", href: "/results" as const },
  secondaryCta: { label: "View Methodology", href: "/methodology" as const },
};

export const SELECTED_OPERATING_METRICS: MetricCardData[] = [
  {
    id: "flow-rate",
    value: "0.4 LPM",
    label: "Selected operating flow",
    context: "Equivalent mass flow rate: 0.00725 kg/s",
    highlighted: true,
  },
  {
    id: "wall-heat",
    value: "1,401.5 W",
    label: "Stage 2 wall heat transfer rate",
    context: "At 0.4 LPM with EG+DW",
  },
  {
    id: "pressure-drop",
    value: "58.9 kPa",
    label: "Stage 2 static pressure drop",
    context: "Reported value: 58,861 Pa",
  },
  {
    id: "hydraulic-power",
    value: "0.392 W",
    label: "Stage 2 hydraulic pumping power",
    context: "Hydraulic head: 5.51 m",
  },
];

export const STUDY_STAGES: StudyStageSummary[] = [
  {
    stage: "Stage 1",
    title: "Layout screening",
    scopeTag: "EG+DW · 0.25 LPM nominal",
    description:
      "UP, DP, and SP were assessed using EG+DW at a nominal flow of 0.25 LPM. SP was selected for further study; DP remains a reference result and is not ranked.",
  },
  {
    stage: "Stage 2",
    title: "Flow-rate study",
    scopeTag: "SP · EG+DW · 0.2–0.9 LPM",
    description:
      "The SP layout with EG+DW was studied at eight flow rates from 0.2 to 0.9 LPM. The study weighs rising wall heat rate against rising pressure drop and hydraulic power.",
  },
  {
    stage: "Stage 3",
    title: "Nanofluid variants",
    scopeTag: "0.4 LPM nominal · 0.01 vol%",
    description:
      "EG+DW+GO and EG+DW+GA were studied at a nominal 0.4 LPM with 0.01 vol% secondary phase. Their reported results are practically identical; the report does not claim improvement over EG+DW.",
  },
];

export const OVERVIEW_CORE_FINDING = {
  caption: "Stage 1 comparison using EG+DW at nominal 0.25 LPM.",
  explanation:
    "SP had a 46.8% lower pressure drop than UP and transferred 55.7% more heat through the walls under this comparison. Its outlet temperature was higher (351.43 K against 339.99 K) because it carried more heat with the same coolant.",
  dpReferenceNote:
    "Reference result only: Dual-Path (DP) recorded an outlet temperature of 339.67 K, a wall heat rate of 1,218.8 W, and a static pressure drop of 54.1 kPa (54,079 Pa). DP is not included in a ranked comparison and has not been established as better or worse.",
};

export const HOMEPAGE_SCOPE_NOTE =
  "The model uses a fluid-only domain with channel walls held at a fixed temperature of 373 K. The reported wall heat rates are not the 253 W processor load, and the model does not predict the actual Intel Core i9-14900K temperature. All results are numerical; experimental validation remains future work.";

export const PROJECT_PROBLEM = {
  heading: "Heat removal from a high-power processor",
  paragraphs: [
    "Almost all the electrical power that enters a processor leaves it as heat. Because the heat is produced over a very small area, insufficient heat removal raises silicon temperature and can cause the processor to reduce its clock speed to protect itself.",
    "The manufacturer specifications for the Intel Core i9-14900K are quoted below as engineering context for compact heat removal. They are not test conditions imposed as a 253 W heat load in the CFD model.",
  ],
  processorSpecs: [
    { label: "Intel Core i9-14900K base power", value: "125 W" },
    { label: "Maximum turbo power", value: "253 W" },
    { label: "Maximum junction temperature", value: "100 °C" },
  ] satisfies ProcessorSpec[],
  microchannelConcept:
    "A liquid coolant flowing through small channels gains heat from the channel walls, rises in temperature along the channel, and carries heat away. The engineering balance is between the heat transferred through the walls and the static pressure drop and hydraulic pumping effort required to push the coolant through the channels.",
  energyEquation: "Q = ṁ cp ΔT",
  variableDefinitions: [
    { symbol: "ṁ", description: "Total coolant mass flow rate (kg/s)" },
    { symbol: "cp", description: "Specific heat (J/kg·K)" },
    { symbol: "ΔT", description: "Coolant temperature rise, Tout − Tin (K)" },
    { symbol: "Qw", description: "Total heat transfer rate through the channel walls (W)" },
    { symbol: "ΔP", description: "Static pressure drop, Pin − Pout (Pa)" },
    { symbol: "Phyd = ΔP · V̇", description: "Hydraulic pumping power (W)" },
  ] satisfies VariableDefinition[],
};

export const RESEARCH_GAPS: string[] = [
  "Many studies report heat-transfer gains from a layout or nanofluid but give pressure drop and pumping power less attention.",
  "The effect of flow rate on heat rate, pressure drop, and pumping power for one serpentine layout is often reported for only a few flow rates.",
  "Published reports disagree on whether the heat-transfer benefit of nanofluids is worth the pumping cost, so temperature, heat, and pressure should be shown together.",
];

export const PROJECT_OBJECTIVES: string[] = [
  "Compare three serpentine layouts (UP, DP, and SP) in terms of outlet temperature, wall heat rate, and pressure drop.",
  "Study the selected layout at eight mass flow rates and show how temperature, wall heat rate, pressure drop, and hydraulic power change with flow rate.",
  "Select an operating flow rate by weighing added heat against added pumping power.",
  "Compare two nanofluid variants (GO and GA) at the selected flow rate, and state the contradictions and limitations of the data.",
];

export const APPLICATIONS: ApplicationItem[] = [
  {
    title: "Desktop and workstation computers",
    description: "Liquid cooling of high-power processors.",
  },
  {
    title: "Data centres",
    description: "Direct liquid cooling of servers.",
    note: "No data-centre simulation was performed in this project.",
  },
  {
    title: "Power electronics",
    description: "Cooling of inverters and converters.",
  },
  {
    title: "Lasers and high-power LEDs",
    description: "Removal of concentrated heat from small devices.",
  },
];

export const DESIGN_REQUIREMENTS: string[] = [
  "Layout footprint must fit the heated area of the processor package.",
  "Coolant inlet temperature: 300 K.",
  "Heated wall temperature: 373 K, giving a 73 K wall-to-inlet temperature difference.",
  "Keep static pressure drop and hydraulic power as low as possible for a given heat rate.",
  "Distribute coolant over the whole heated area using serpentine layouts.",
  "Use a 60:40 ethylene glycol / deionised water base coolant and allow nanofluid variants without changing geometry.",
];

export const TEAM_DATA = {
  projectTeamLabel: "Project Team",
  students: ["Swaroop Biradar", "Vivek Padi", "Vishal Chavannavar"],
  guides: [
    { name: "Dr. N.R. Banapuramath", role: "Guide" },
    { name: "Dr. Narayan Swamy", role: "Guide" },
  ],
  hod: {
    name: "Dr. G U Raju",
    role: "Head of Department",
  },
  acknowledgement:
    "The project report expresses gratitude to the project guides Dr. N.R. Banapuramath and Dr. Narayan Swamy for their guidance, thanks the project reviewers for their feedback, and acknowledges Dr. G U Raju and the faculty members of the Department of Mechanical Engineering, KLE Technological University.",
};
