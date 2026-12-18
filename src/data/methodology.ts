import type {
  CfdSettingRow,
  CoolantPropertyRow,
  EquationItem,
  GeometryLayoutSpec,
  MeshRow,
  WorkPlanStep,
} from "@/types/project";

export const WORK_PLAN_STEPS: WorkPlanStep[] = [
  { step: 1, title: "Problem definition and literature review" },
  { step: 2, title: "CAD modelling and meshing of UP, DP, and SP" },
  { step: 3, title: "Stage 1: layout screening using EG+DW" },
  { step: 4, title: "Stage 2: flow-rate study of the Staggered-Path layout using EG+DW" },
  { step: 5, title: "Selection of the operating flow rate by trade-off" },
  { step: 6, title: "Stage 3: EG+DW+GO and EG+DW+GA at the selected nominal flow rate" },
  { step: 7, title: "Discussion, contradictions, and limitations" },
];

export const GEOMETRY_LAYOUTS: GeometryLayoutSpec[] = [
  {
    id: "UP",
    name: "Uni-Path (UP)",
    abbreviation: "UP",
    annotatedSpan: "45 mm × 19 mm",
    figureId: "figure-4-1",
    details: [
      "One continuous channel.",
      "Turns back on itself six times.",
      "One inlet and one outlet.",
      "Annotated span: 45 mm × 19 mm.",
    ],
  },
  {
    id: "DP",
    name: "Dual-Path (DP)",
    abbreviation: "DP",
    annotatedSpan: "45 mm × 39 mm",
    figureId: "figure-4-2",
    details: [
      "Two parallel serpentine paths side by side.",
      "Each path has its own inlet.",
      "Annotated span: 45 mm × 39 mm.",
      "Coolant is shared between the two paths.",
    ],
  },
  {
    id: "SP",
    name: "Staggered-Path (SP)",
    abbreviation: "SP",
    annotatedSpan: "42.30 mm overall length",
    figureId: "figure-4-3",
    selectedForStage2: true,
    details: [
      "Channels are staggered over two levels.",
      "Two inlets and two outlets.",
      "Annotated overall length: 42.30 mm.",
      "Selected after Stage 1 for the flow-rate study.",
    ],
  },
];

export const CHANNEL_WIDTH_NOTE =
  "All three layouts use a channel width of 1.50 mm (modelled in SolidWorks).";

export const MESH_ROWS: MeshRow[] = [
  {
    layout: "UP",
    annotatedSpan: "45 × 19 mm",
    nodes: "49,128",
    elements: "236,937",
  },
  {
    layout: "DP",
    annotatedSpan: "45 × 39 mm",
    nodes: "97,752",
    elements: "471,509",
  },
  {
    layout: "SP",
    annotatedSpan: "42.30 mm length",
    nodes: "123,768",
    elements: "581,756",
  },
];

export const MESH_FACTS: string[] = [
  "Tetrahedral elements.",
  "Nominal element size: 0.5 mm.",
  "SP has the largest mesh because it has two levels of channels.",
];

export const CHANNEL_DEPTH_NOTE =
  "The channel depth is not annotated in the drawings. Therefore, the report does not state hydraulic diameter, Reynolds number, or heat-transfer coefficient.";

export const CFD_SETTINGS: CfdSettingRow[] = [
  { item: "CAD software", setting: "SolidWorks" },
  { item: "Meshing software", setting: "ANSYS Meshing" },
  { item: "CFD software", setting: "ANSYS Fluent" },
  { item: "Solver", setting: "Pressure-based, steady; energy equation on" },
  { item: "Turbulence model", setting: "k-ω SST (Menter, 1994)" },
  { item: "Mesh", setting: "Tetrahedral; nominal element size 0.5 mm" },
  { item: "Inlet", setting: "Mass-flow inlet at 300 K; equal flow through each inlet" },
  { item: "Outlet", setting: "Pressure outlet at 0 Pa gauge" },
  { item: "Channel wall", setting: "No-slip; fixed temperature 373 K" },
  { item: "Domain", setting: "Fluid-only" },
  { item: "Outlet temperature", setting: "Area-weighted average" },
];

export const FLUID_ONLY_NOTE =
  "The wall temperature of 373 K is imposed because the computational domain contains the fluid only; the wall heat transfer rate Qw is a calculated output of the CFD solution.";

export const COOLANT_PROPERTIES: CoolantPropertyRow[] = [
  {
    property: "Density, ρ (kg/m³)",
    egDw: "1088",
    egDwGo: "1097",
    egDwGa: "1097.24",
  },
  {
    property: "Specific heat, cp (J/kg·K)",
    egDw: "3410",
    egDwGo: "3340",
    egDwGa: "3350",
  },
  {
    property: "Thermal conductivity, k (W/m·K)",
    egDw: "0.400",
    egDwGo: "0.583",
    egDwGa: "0.689",
  },
  {
    property: "Dynamic viscosity, μ (Pa·s)",
    egDw: "0.0026",
    egDwGo: "0.0028",
    egDwGa: "0.0023",
  },
];

export const COOLANT_QUALIFICATION = "Values as entered in the Fluent set-up.";

export const COOLANT_DEFINITIONS = [
  {
    name: "EG+DW",
    description: "60:40 ethylene glycol and deionised water base mixture.",
  },
  {
    name: "EG+DW+GO and EG+DW+GA",
    description:
      "The two nanofluid variants named in the report (GO and GA); the report does not expand GO or GA into full chemical names.",
  },
];

export const STAGE_3_MULTIPHASE_SETUP: string[] = [
  "Eulerian multiphase model.",
  "EG+DW as the primary phase.",
  "Nanoparticle phase as the secondary phase.",
  "Secondary phase volume fraction: 0.01 vol%.",
  "Phase Coupled SIMPLE scheme.",
  "Schiller and Naumann model for interphase drag.",
  "Ranz and Marshall model for interphase heat exchange.",
  "1000 iterations.",
];

export const REPORTED_EQUATIONS: EquationItem[] = [
  {
    label: "Outlet temperature",
    formula: "Tout",
    description: "Area-weighted average temperature at the outlet (K).",
  },
  {
    label: "Coolant temperature rise",
    formula: "ΔT = Tout − Tin",
    description: "Temperature increase across the channel; the inlet temperature Tin is 300 K.",
  },
  {
    label: "Wall heat transfer rate",
    formula: "Qw",
    description: "Total heat flowing from the 373 K walls into the coolant (W).",
  },
  {
    label: "Static pressure drop",
    formula: "ΔP = Pin − Pout",
    description: "Difference between inlet static pressure and outlet static pressure (Pa).",
  },
  {
    label: "Hydraulic head",
    formula: "h = ΔP / (ρg)",
    description: "Equivalent coolant column head (m).",
  },
  {
    label: "Volumetric flow rate",
    formula: "V̇ = ṁ / ρ",
    description: "Total volumetric flow rate in m³/s (also quoted as LPM = V̇ × 60,000).",
  },
  {
    label: "Hydraulic pumping power",
    formula: "Phyd = ΔP · V̇",
    description: "Hydraulic power delivered to the fluid (W).",
  },
];

export const HYDRAULIC_POWER_NOTE =
  "Hydraulic power Phyd is the power delivered to the fluid; an actual pump would require more electrical/shaft power because of pump efficiency. The report uses hydraulic power only to compare cases.";
