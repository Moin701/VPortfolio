export type RoutePath =
  | "/"
  | "/project"
  | "/methodology"
  | "/results"
  | "/discussion"
  | "/team"
  | "/references";

export interface NavItem {
  href: RoutePath;
  label: string;
  summary: string;
}

export interface MetricCardData {
  id: string;
  value: string;
  unit?: string;
  label: string;
  context?: string;
  highlighted?: boolean;
}

export interface ReportFigureMeta {
  id: string;
  figureNumber: string;
  title: string;
  caption: string;
  alt: string;
  pdfPage: number;
  filename: string;
  src: string;
  requiredUsage: string;
  optional?: boolean;
}

export interface StudyStageSummary {
  stage: string;
  title: string;
  description: string;
  scopeTag: string;
}

export interface ProcessorSpec {
  label: string;
  value: string;
}

export interface VariableDefinition {
  symbol: string;
  description: string;
}

export interface ApplicationItem {
  title: string;
  description: string;
  note?: string;
}

export interface WorkPlanStep {
  step: number;
  title: string;
}

export interface GeometryLayoutSpec {
  id: "UP" | "DP" | "SP";
  name: string;
  abbreviation: string;
  details: string[];
  annotatedSpan: string;
  figureId: string;
  selectedForStage2?: boolean;
}

export interface MeshRow {
  layout: string;
  annotatedSpan: string;
  nodes: string;
  elements: string;
}

export interface CfdSettingRow {
  item: string;
  setting: string;
}

export interface CoolantPropertyRow {
  property: string;
  egDw: string;
  egDwGo: string;
  egDwGa: string;
}

export interface EquationItem {
  label: string;
  formula: string;
  description: string;
}

export interface StageOneRow {
  layout: string;
  outletTempK: number;
  pressureDropPa: number;
  wallHeatRateW: number;
  hydraulicPowerW: number | null;
  referenceOnly?: boolean;
}

export interface StageTwoRow {
  flowLpm: number;
  massFlowKgPerS: number;
  outletTempK: number;
  outletTempApproximate?: boolean;
  deltaTK: number;
  wallHeatRateW: number;
  pressureDropPa: number;
  headM: number;
  hydraulicPowerW: number;
  selectedCompromise?: boolean;
}

export interface StageTwoStepRow {
  stepLabel: string;
  addedQwW: number;
  addedPhydW: number;
  addedHeatPerWatt: number;
}

export interface StageThreeRow {
  quantity: string;
  gaValue: string;
  goValue: string;
  reportedDifference: string;
}

export interface StageThreeChartPoint {
  metric: string;
  unit: string;
  ga: number;
  go: number;
}

export interface ScalingRow {
  quantity: string;
  valueAt02Lpm: string;
  valueAt09Lpm: string;
  exponentN: string;
}

export interface OperatingRegionRow {
  region: string;
  flowLpm: string;
  massFlowKgPerS: string;
  outletTempK: string;
  wallHeatRateW: string;
  pressureDropKpa: string;
  hydraulicPowerW: string;
  interpretation: string;
}

export interface ContradictionItem {
  number: number;
  title: string;
  observation: string;
  whyItMatters: string;
  howItIsTreated: string;
}

export interface ReferenceItem {
  number: number;
  citation: string;
}
