import type {
  ContradictionItem,
  OperatingRegionRow,
  ReportFigureMeta,
  ScalingRow,
  StageOneRow,
  StageThreeChartPoint,
  StageThreeRow,
  StageTwoRow,
  StageTwoStepRow,
} from "@/types/project";

export const STAGE_1_RESULTS: StageOneRow[] = [
  {
    layout: "UP",
    outletTempK: 339.99,
    pressureDropPa: 54287,
    wallHeatRateW: 614.2,
    hydraulicPowerW: 0.226,
  },
  {
    layout: "DP (reference only)",
    outletTempK: 339.67,
    pressureDropPa: 54079,
    wallHeatRateW: 1218.8,
    hydraulicPowerW: null,
    referenceOnly: true,
  },
  {
    layout: "SP",
    outletTempK: 351.43,
    pressureDropPa: 28895,
    wallHeatRateW: 956.1,
    hydraulicPowerW: 0.12,
  },
];

export const STAGE_2_RESULTS: StageTwoRow[] = [
  {
    flowLpm: 0.2,
    massFlowKgPerS: 0.003627,
    outletTempK: 353.22,
    deltaTK: 53.22,
    wallHeatRateW: 789.6,
    pressureDropPa: 21567,
    headM: 2.02,
    hydraulicPowerW: 0.072,
  },
  {
    flowLpm: 0.3,
    massFlowKgPerS: 0.00544,
    outletTempK: 348.31,
    outletTempApproximate: true,
    deltaTK: 48.31,
    wallHeatRateW: 1105.7,
    pressureDropPa: 38848,
    headM: 3.64,
    hydraulicPowerW: 0.194,
  },
  {
    flowLpm: 0.4,
    massFlowKgPerS: 0.007253,
    outletTempK: 345.47,
    deltaTK: 45.47,
    wallHeatRateW: 1401.5,
    pressureDropPa: 58861,
    headM: 5.51,
    hydraulicPowerW: 0.392,
    selectedCompromise: true,
  },
  {
    flowLpm: 0.5,
    massFlowKgPerS: 0.009067,
    outletTempK: 343.66,
    deltaTK: 43.66,
    wallHeatRateW: 1682.8,
    pressureDropPa: 81292,
    headM: 7.62,
    hydraulicPowerW: 0.677,
  },
  {
    flowLpm: 0.6,
    massFlowKgPerS: 0.01088,
    outletTempK: 342.64,
    deltaTK: 42.64,
    wallHeatRateW: 1953.2,
    pressureDropPa: 106047,
    headM: 9.94,
    hydraulicPowerW: 1.06,
  },
  {
    flowLpm: 0.7,
    massFlowKgPerS: 0.012693,
    outletTempK: 341.85,
    deltaTK: 41.85,
    wallHeatRateW: 2215.2,
    pressureDropPa: 133103,
    headM: 12.47,
    hydraulicPowerW: 1.553,
  },
  {
    flowLpm: 0.8,
    massFlowKgPerS: 0.014507,
    outletTempK: 341.08,
    deltaTK: 41.08,
    wallHeatRateW: 2470.0,
    pressureDropPa: 162430,
    headM: 15.22,
    hydraulicPowerW: 2.166,
  },
  {
    flowLpm: 0.9,
    massFlowKgPerS: 0.01632,
    outletTempK: 340.75,
    deltaTK: 40.75,
    wallHeatRateW: 2719.2,
    pressureDropPa: 193952,
    headM: 18.17,
    hydraulicPowerW: 2.909,
  },
];

export const STAGE_2_INCREMENTAL_STEPS: StageTwoStepRow[] = [
  {
    stepLabel: "0.00363 → 0.00544",
    addedQwW: 316,
    addedPhydW: 0.122,
    addedHeatPerWatt: 2583,
  },
  {
    stepLabel: "0.00544 → 0.00725",
    addedQwW: 296,
    addedPhydW: 0.198,
    addedHeatPerWatt: 1492,
  },
  {
    stepLabel: "0.00725 → 0.00907",
    addedQwW: 281,
    addedPhydW: 0.285,
    addedHeatPerWatt: 987,
  },
  {
    stepLabel: "0.00907 → 0.01088",
    addedQwW: 270,
    addedPhydW: 0.383,
    addedHeatPerWatt: 706,
  },
  {
    stepLabel: "0.01088 → 0.01269",
    addedQwW: 262,
    addedPhydW: 0.492,
    addedHeatPerWatt: 532,
  },
  {
    stepLabel: "0.01269 → 0.01451",
    addedQwW: 255,
    addedPhydW: 0.613,
    addedHeatPerWatt: 416,
  },
  {
    stepLabel: "0.01451 → 0.01632",
    addedQwW: 249,
    addedPhydW: 0.744,
    addedHeatPerWatt: 335,
  },
];

export const SELECTED_04_LPM_SUMMARY = {
  totalMassFlow: "0.00725 kg/s",
  volumetricFlow: "0.4 LPM",
  outletTemperature: "345.47 K",
  temperatureRise: "45.47 K",
  wallHeatRate: "1,401.5 W",
  pressureDrop: "58,861 Pa (about 58.9 kPa)",
  hydraulicHead: "5.51 m",
  hydraulicPower: "0.392 W",
  reasons: [
    "Below this flow, the heat rate is lower (790 W at 0.2 LPM).",
    "Above this flow, every step costs more pumping power than the previous step and returns less heat per added watt.",
    "The selected point is a compromise between heat transfer and pressure / pumping effort.",
    "It is not claimed to be an optimum because the weight assigned to pumping power is a design decision and the pump characteristic is not known.",
  ],
  overallComparison:
    "Going from 0.4 to 0.9 LPM increases wall heat rate by 94% but increases hydraulic power by a factor of 7.4.",
  monitorNote:
    "In Figure 5.14, the outlet temperature monitor settles at 345.5 K after about 200 iterations and the pressure monitor settles after an initial transient. The initial pressure transient is not treated as the final pressure result.",
};

export const STAGE_3_RESULTS: StageThreeRow[] = [
  {
    quantity: "Outlet T, phase 1 (K)",
    gaValue: "353.041",
    goValue: "353.041",
    reportedDifference: "0.00003 K",
  },
  {
    quantity: "Outlet T, phase 2 (K)",
    gaValue: "354.072",
    goValue: "354.071",
    reportedDifference: "0.001 K",
  },
  {
    quantity: "Wall heat rate Qw (W)",
    gaValue: "1,528.467",
    goValue: "1,528.450",
    reportedDifference: "0.0011%",
  },
  {
    quantity: "Static pressure drop ΔP (Pa)",
    gaValue: "69,791.4",
    goValue: "69,794.4",
    reportedDifference: "0.0043%",
  },
  {
    quantity: "Head h (m)",
    gaValue: "6.54",
    goValue: "6.54",
    reportedDifference: "—",
  },
  {
    quantity: "Hydraulic power Phyd (W)",
    gaValue: "0.4653",
    goValue: "0.4653",
    reportedDifference: "0.004%",
  },
];

export const STAGE_3_CHART_DATA: StageThreeChartPoint[] = [
  { metric: "Outlet T (Phase 1)", unit: "K", ga: 353.041, go: 353.041 },
  { metric: "Outlet T (Phase 2)", unit: "K", ga: 354.072, go: 354.071 },
  { metric: "Wall Heat Qw", unit: "W", ga: 1528.467, go: 1528.45 },
  { metric: "Static ΔP", unit: "kPa", ga: 69.7914, go: 69.7944 },
  { metric: "Hydraulic Power Phyd", unit: "W", ga: 0.4653, go: 0.4653 },
];

export const STAGE_3_HEAD_QUALIFICATION =
  "Head is calculated using ρ = 1088 kg/m³ for comparison with Table 5.2, while the nanofluid density is slightly higher.";

export const STAGE_3_NON_COMPARISON_NOTE =
  "These Stage 3 results are not a like-for-like comparison with the Stage 2 EG+DW result at 0.4 LPM. The report records that the Stage 3 files show one inlet and two wall zones, whereas the Stage 2 files show two inlets and four wall zones. The difference may be due to geometry or flow split rather than the nanoparticle variant. Therefore, the report does not claim an improvement over EG+DW.";

export const SCALING_EXPONENTS: ScalingRow[] = [
  {
    quantity: "Wall heat rate Qw (W)",
    valueAt02Lpm: "790",
    valueAt09Lpm: "2,719",
    exponentN: "0.82",
  },
  {
    quantity: "Pressure drop ΔP (kPa)",
    valueAt02Lpm: "21.6",
    valueAt09Lpm: "194.0",
    exponentN: "1.46",
  },
  {
    quantity: "Hydraulic power Phyd (W)",
    valueAt02Lpm: "0.072",
    valueAt09Lpm: "2.91",
    exponentN: "2.46",
  },
];

export const OPERATING_REGIONS: OperatingRegionRow[] = [
  {
    region: "Low",
    flowLpm: "0.2",
    massFlowKgPerS: "0.00363",
    outletTempK: "353.2",
    wallHeatRateW: "790",
    pressureDropKpa: "21.6",
    hydraulicPowerW: "0.072",
    interpretation: "Smaller heat rate and coolant outlet close to wall temperature.",
  },
  {
    region: "Selected",
    flowLpm: "0.4",
    massFlowKgPerS: "0.00725",
    outletTempK: "345.5",
    wallHeatRateW: "1,401",
    pressureDropKpa: "58.9",
    hydraulicPowerW: "0.392",
    interpretation: "High heat rate while pumping power is still small.",
  },
  {
    region: "High",
    flowLpm: "0.9",
    massFlowKgPerS: "0.01632",
    outletTempK: "340.7",
    wallHeatRateW: "2,719",
    pressureDropKpa: "194.0",
    hydraulicPowerW: "2.909",
    interpretation: "Heat rate continues to rise, but each step costs much more pumping power.",
  },
];

export const CONTRADICTIONS: ContradictionItem[] = [
  {
    number: 1,
    title: "Specific-heat / energy-balance mismatch",
    observation:
      "Qw / (ṁΔT) gives 4,089–4,251 J/kg·K, around 20–25% above the 3,410 J/kg·K value entered in Fluent.",
    whyItMatters:
      "The outlet temperature is an area-weighted average and may differ from a mixed-mean temperature, so part of the gap may come from averaging.",
    howItIsTreated: "The report keeps both Qw and Tout as read from Fluent.",
  },
  {
    number: 2,
    title: "Stage 2 / Stage 3 mismatch",
    observation:
      "Stage 3 at nominal 0.4 LPM reports 69.8 kPa and 1,528 W; Stage 2 reports 58.9 kPa and 1,401 W. Stage 3 files show one inlet and two wall zones, while Stage 2 files show two inlets and four wall zones.",
    whyItMatters:
      "The difference could be due to geometry or flow split and not to the nanoparticle variant.",
    howItIsTreated:
      "The report does not compare Stage 3 with Stage 2 and claims no improvement over EG+DW.",
  },
  {
    number: 3,
    title: "GO / GA properties versus outputs",
    observation:
      "Thermal conductivity (0.583 vs 0.689 W/m·K) and viscosity (0.0028 vs 0.0023 Pa·s) differ between GO and GA, but their output pressure, heat, and temperature results differ by less than 0.005%.",
    whyItMatters: "A larger difference would be expected from the property inputs.",
    howItIsTreated: "Neither variant is ranked above the other.",
  },
  {
    number: 4,
    title: "Nanofluid conductivity inputs",
    observation:
      "The reported conductivity gains (+45.8% for GO and +72.3% for GA) exceed the approximately 21% gain cited for graphene nanoplatelets in EG at 0.5 vol% (Selvam et al., 2016), although the concentration here is 0.01 vol%.",
    whyItMatters: "The property inputs may be on the high side and should be re-examined.",
    howItIsTreated: "The report uses the values as entered in Fluent and flags them for review.",
  },
  {
    number: 5,
    title: "Secondary-phase conservation",
    observation:
      "Outlet secondary-phase volume fraction is about 8.65 × 10⁻⁵ compared with 1 × 10⁻⁴ at the inlet; phase-2 mass imbalance is 0.46% for GA and 0.54% for GO.",
    whyItMatters: "The secondary phase is not fully conserved in the model.",
    howItIsTreated:
      "The imbalance is below 1% and the report notes this explicitly as a limitation.",
  },
  {
    number: 6,
    title: "Dual-Path reference result",
    observation:
      "DP has almost the same pressure drop as UP (54,079 Pa versus 54,287 Pa) but about twice the heat rate (1,218.8 W versus 614.2 W).",
    whyItMatters:
      "A two-path layout would be expected to need less pressure if the flow is shared.",
    howItIsTreated: "DP remains a reference result and is not ranked.",
  },
  {
    number: 7,
    title: "Incorrect Fluent case label",
    observation:
      "A case titled “0.2 LPM” carries the flow of 0.4 LPM (0.00362667 kg/s through each of two inlets).",
    whyItMatters: "A wrong label could place the case at the wrong point on the curves.",
    howItIsTreated:
      "The report plots the case at 0.4 LPM based on the entered mass flow, not the case title.",
  },
  {
    number: 8,
    title: "GO density discrepancy between documents",
    observation:
      "The report's data use 1097 kg/m³, while some earlier presentation slides used 1097.5 kg/m³.",
    whyItMatters: "A small numerical discrepancy exists between documents.",
    howItIsTreated: "The report uses 1097 kg/m³ consistently.",
  },
];

export const LIMITATIONS: string[] = [
  "The walls are fixed at 373 K and the domain is fluid-only; this does not represent the 253 W processor load.",
  "The work is numerical. Mesh-independence study, y+ check, and experimental comparison remain future work.",
  "Nanofluid properties are used as entered in Fluent.",
  "A like-for-like EG+DW baseline using the Stage 3 geometry and flow split is absent, so no improvement over the base coolant can be claimed.",
  "Channel depth is not annotated; therefore hydraulic diameter, Reynolds number, and heat-transfer coefficient are not reported.",
];

export const FUTURE_WORK: string[] = [
  "Run EG+DW at the Stage 3 geometry and flow split to create a like-for-like baseline for the nanofluids.",
  "Carry out a mesh-independence study and compare pressure drop and wall heat rate with an experiment.",
  "Replace the fixed wall-temperature condition with a conjugate model and the 253 W processor heat load.",
];

export const CONCLUSIONS: string[] = [
  "SP had 28.9 kPa pressure drop compared with 54.3 kPa for UP at the same nominal flow, and a higher wall heat rate (956 W against 614 W); SP was selected for the flow-rate study.",
  "Across 0.2–0.9 LPM, outlet temperature fell from 353.2 K to 340.7 K, wall heat rate rose from 790 W to 2,719 W, and pressure drop rose from 21.6 kPa to 194.0 kPa.",
  "Hydraulic power rose from 0.072 W to 2.91 W; added heat per added watt fell from about 2,583 to about 335 W/W.",
  "0.4 LPM was selected as a compromise: approximately 1,401 W wall heat rate, 345.5 K outlet temperature, 58.9 kPa pressure drop, 5.5 m head, and 0.39 W hydraulic power.",
  "GO and GA gave practically identical Stage 3 results; neither is ranked and no improvement over EG+DW is claimed.",
  "The fixed wall-temperature boundary condition and missing like-for-like EG+DW baseline must be kept in view when interpreting the results.",
];

export const REPORT_FIGURES: Record<string, ReportFigureMeta> = {
  "kle-logo": {
    id: "kle-logo",
    figureNumber: "Cover Mark",
    title: "KLE Technological University emblem",
    caption: "KLE Technological University mark from the report cover page (PDF page 1).",
    alt: "KLE Technological University logo mark from the Senior Design Project report cover page",
    pdfPage: 1,
    filename: "kle-technological-university-logo.png",
    src: "/images/report/kle-technological-university-logo.png",
    requiredUsage: "Optional institutional mark in site header or Team page.",
    optional: true,
  },
  "figure-3-1": {
    id: "figure-3-1",
    figureNumber: "Figure 3.1",
    title: "Work plan of the study",
    caption: "Figure 3.1 — Work plan of the study (PDF page 14).",
    alt: "Flowchart showing the seven sequential steps of the Senior Design Project CFD study from problem definition to limitations",
    pdfPage: 14,
    filename: "figure-3-1-work-plan.png",
    src: "/images/report/figure-3-1-work-plan.png",
    requiredUsage: "Methodology workflow.",
  },
  "figure-4-1": {
    id: "figure-4-1",
    figureNumber: "Figure 4.1",
    title: "Uni-Path (UP) layout",
    caption: "Figure 4.1 — Uni-Path (UP) layout isometric view and dimensioned drawing (PDF page 18).",
    alt: "Isometric CAD model and dimensioned 45 mm by 19 mm drawing of the Uni-Path single-channel serpentine microchannel layout",
    pdfPage: 18,
    filename: "figure-4-1-uni-path.png",
    src: "/images/report/figure-4-1-uni-path.png",
    requiredUsage: "UP geometry card.",
  },
  "figure-4-2": {
    id: "figure-4-2",
    figureNumber: "Figure 4.2",
    title: "Dual-Path (DP) layout",
    caption: "Figure 4.2 — Dual-Path (DP) layout isometric view and dimensioned drawing (PDF page 18).",
    alt: "Isometric CAD model and dimensioned 45 mm by 39 mm drawing of the Dual-Path two-inlet parallel serpentine microchannel layout",
    pdfPage: 18,
    filename: "figure-4-2-dual-path.png",
    src: "/images/report/figure-4-2-dual-path.png",
    requiredUsage: "DP geometry card.",
  },
  "figure-4-3": {
    id: "figure-4-3",
    figureNumber: "Figure 4.3",
    title: "Staggered-Path (SP) layout",
    caption: "Figure 4.3 — Staggered-Path (SP) isometric CAD rendering and drawing (PDF page 19).",
    alt: "Isometric CAD rendering of the two-level Staggered-Path serpentine microchannel heat sink with two inlets and two outlets",
    pdfPage: 19,
    filename: "figure-4-3-staggered-path.png",
    src: "/images/report/figure-4-3-staggered-path.png",
    requiredUsage: "Homepage hero and SP geometry card.",
  },
  "figure-4-4": {
    id: "figure-4-4",
    figureNumber: "Figure 4.4",
    title: "Meshes: UP, DP, SP, and SP inlet / outlet faces",
    caption: "Figure 4.4 — Meshes: (a) UP, (b) DP, (c) SP, and (d) inlet (blue) and outlet (red) faces of the SP model (PDF page 19).",
    alt: "Four-panel mesh view showing tetrahedral meshes for UP, DP, SP, and blue inlet / red outlet boundary faces of the SP model",
    pdfPage: 19,
    filename: "figure-4-4-meshes.png",
    src: "/images/report/figure-4-4-meshes.png",
    requiredUsage: "Mesh section; preserve all four subfigures.",
  },
  "figure-5-1": {
    id: "figure-5-1",
    figureNumber: "Figure 5.1",
    title: "Static temperature of the UP layout",
    caption: "Figure 5.1 — Static temperature contour of the UP layout with EG+DW at nominal 0.25 LPM (PDF page 20).",
    alt: "Static temperature contour plot of the Uni-Path microchannel showing coolant warming from inlet blue to outlet red up to 339.99 K",
    pdfPage: 20,
    filename: "figure-5-1-uni-path-temperature.png",
    src: "/images/report/figure-5-1-uni-path-temperature.png",
    requiredUsage: "Stage 1 UP contour.",
  },
  "figure-5-2": {
    id: "figure-5-2",
    figureNumber: "Figure 5.2",
    title: "Static temperature of the DP layout",
    caption: "Figure 5.2 — Static temperature contour of the DP layout (reference only) at nominal 0.25 LPM (PDF page 21).",
    alt: "Static temperature contour plot of the Dual-Path microchannel layout with temperature scale legend up to 339.67 K",
    pdfPage: 21,
    filename: "figure-5-2-dual-path-temperature.png",
    src: "/images/report/figure-5-2-dual-path-temperature.png",
    requiredUsage: "Stage 1 DP contour.",
  },
  "figure-5-3": {
    id: "figure-5-3",
    figureNumber: "Figure 5.3",
    title: "Static temperature of the SP layout",
    caption: "Figure 5.3 — Static temperature contour of the SP layout with EG+DW at nominal 0.25 LPM (PDF page 22).",
    alt: "Static temperature contour plot of the Staggered-Path microchannel layout with temperature legend reaching 351.43 K",
    pdfPage: 22,
    filename: "figure-5-3-staggered-path-temperature.png",
    src: "/images/report/figure-5-3-staggered-path-temperature.png",
    requiredUsage: "Stage 1 SP contour.",
  },
  "figure-5-5": {
    id: "figure-5-5",
    figureNumber: "Figure 5.5",
    title: "Static temperature of the SP layout at 0.00363 kg/s (0.2 LPM)",
    caption: "Figure 5.5 — Static temperature of the SP layout at 0.2 LPM (0.00363 kg/s), low-flow example (PDF page 24).",
    alt: "Static temperature contour and legend of the SP layout at 0.2 LPM showing outlet temperature reaching 353.22 K",
    pdfPage: 24,
    filename: "figure-5-5-sp-temperature-02-lpm.png",
    src: "/images/report/figure-5-5-sp-temperature-02-lpm.png",
    requiredUsage: "Low-flow representative contour.",
  },
  "figure-5-7": {
    id: "figure-5-7",
    figureNumber: "Figure 5.7",
    title: "Static temperature of the SP layout at 0.00725 kg/s (0.4 LPM)",
    caption: "Figure 5.7 — Static temperature of the SP layout at 0.4 LPM (0.00725 kg/s), selected operating compromise (PDF page 26).",
    alt: "Static temperature contour and legend of the SP layout at 0.4 LPM showing outlet temperature 345.47 K",
    pdfPage: 26,
    filename: "figure-5-7-sp-temperature-04-lpm.png",
    src: "/images/report/figure-5-7-sp-temperature-04-lpm.png",
    requiredUsage: "Selected-flow representative contour.",
  },
  "figure-5-12": {
    id: "figure-5-12",
    figureNumber: "Figure 5.12",
    title: "Static temperature of the SP layout at 0.01632 kg/s (0.9 LPM)",
    caption: "Figure 5.12 — Static temperature of the SP layout at 0.9 LPM (0.01632 kg/s), high-flow example (PDF page 31).",
    alt: "Static temperature contour and legend of the SP layout at 0.9 LPM showing outlet temperature 340.75 K",
    pdfPage: 31,
    filename: "figure-5-12-sp-temperature-09-lpm.png",
    src: "/images/report/figure-5-12-sp-temperature-09-lpm.png",
    requiredUsage: "High-flow representative contour.",
  },
  "figure-5-13": {
    id: "figure-5-13",
    figureNumber: "Figure 5.13",
    title: "Added wall heat rate, added hydraulic power, and added heat per added watt",
    caption: "Figure 5.13 — For each flow-rate step: (a) added wall heat rate, (b) added hydraulic power, (c) added heat per added watt of hydraulic power (PDF page 32).",
    alt: "Three bar charts showing diminishing added wall heat rate, rising added hydraulic power, and falling added heat per watt across consecutive flow steps",
    pdfPage: 32,
    filename: "figure-5-13-incremental-tradeoff.png",
    src: "/images/report/figure-5-13-incremental-tradeoff.png",
    requiredUsage: "Added heat / added pumping-power trade-off.",
  },
  "figure-5-14": {
    id: "figure-5-14",
    figureNumber: "Figure 5.14",
    title: "Monitors of the 0.4 LPM case",
    caption: "Figure 5.14 — Monitors of the 0.4 LPM case: (a) outlet temperature settling at 345.5 K after about 200 iterations, (b) pressure monitors settling after an initial transient (PDF page 34).",
    alt: "Convergence monitor plots for the 0.4 LPM simulation showing temperature and pressure stabilisation over 1000 iterations",
    pdfPage: 34,
    filename: "figure-5-14-04-lpm-monitors.png",
    src: "/images/report/figure-5-14-04-lpm-monitors.png",
    requiredUsage: "Optional convergence-monitor illustration.",
    optional: true,
  },
  "figure-6-1": {
    id: "figure-6-1",
    figureNumber: "Figure 6.1",
    title: "Stage 3 results comparison",
    caption: "Figure 6.1 — Stage 3 results for EG+DW+GA and EG+DW+GO at nominal 0.4 LPM (all axes start at zero) (PDF page 35).",
    alt: "Side-by-side zero-based bar charts comparing EG+DW+GA and EG+DW+GO outlet temperature, wall heat rate, pressure drop, and hydraulic power",
    pdfPage: 35,
    filename: "figure-6-1-nanofluid-results.png",
    src: "/images/report/figure-6-1-nanofluid-results.png",
    requiredUsage: "Stage 3 GO / GA output comparison.",
  },
  "figure-6-2": {
    id: "figure-6-2",
    figureNumber: "Figure 6.2",
    title: "Static temperature of phase-1 coolant, EG+DW+GA",
    caption: "Figure 6.2 — Static temperature contour of the phase-1 coolant for EG+DW+GA at nominal 0.4 LPM (PDF page 36).",
    alt: "Static temperature contour plot of phase-1 coolant for EG+DW+GA showing outlet temperature near 353.04 K",
    pdfPage: 36,
    filename: "figure-6-2-ga-temperature.png",
    src: "/images/report/figure-6-2-ga-temperature.png",
    requiredUsage: "GA phase-1 temperature contour.",
  },
  "figure-6-3": {
    id: "figure-6-3",
    figureNumber: "Figure 6.3",
    title: "Static temperature of phase-1 coolant, EG+DW+GO",
    caption: "Figure 6.3 — Static temperature contour of the phase-1 coolant for EG+DW+GO at nominal 0.4 LPM (PDF page 36).",
    alt: "Static temperature contour plot of phase-1 coolant for EG+DW+GO showing outlet temperature near 353.04 K",
    pdfPage: 36,
    filename: "figure-6-3-go-temperature.png",
    src: "/images/report/figure-6-3-go-temperature.png",
    requiredUsage: "GO phase-1 temperature contour.",
  },
  "figure-6-4": {
    id: "figure-6-4",
    figureNumber: "Figure 6.4",
    title: "Stage 3 monitors",
    caption: "Figure 6.4 — Stage 3 monitors: (a) GA and (b) GO outlet temperature of phase 1; (c) GA and (d) GO outlet volume fraction of phase 2 (PDF page 37).",
    alt: "Iteration monitor plots for GA and GO outlet phase-1 temperatures and phase-2 outlet volume fractions",
    pdfPage: 37,
    filename: "figure-6-4-stage-3-monitors.png",
    src: "/images/report/figure-6-4-stage-3-monitors.png",
    requiredUsage: "Optional Stage 3 convergence behaviour.",
    optional: true,
  },
  "figure-6-5": {
    id: "figure-6-5",
    figureNumber: "Figure 6.5",
    title: "Residuals of the Stage 3 runs",
    caption: "Figure 6.5 — Residuals of the Stage 3 runs: (a) EG+DW+GA, (b) EG+DW+GO (PDF page 38).",
    alt: "Semi-log residual convergence plots over 1000 iterations for EG+DW+GA and EG+DW+GO Eulerian multiphase simulations",
    pdfPage: 38,
    filename: "figure-6-5-stage-3-residuals.png",
    src: "/images/report/figure-6-5-stage-3-residuals.png",
    requiredUsage: "Optional Stage 3 residual plot.",
    optional: true,
  },
};
