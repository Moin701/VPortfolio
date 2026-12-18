import type { Metadata } from "next";
import { DataTable, type TableColumn } from "@/components/data-table";
import { Figure } from "@/components/figure";
import { FlowRateCharts } from "@/components/flow-rate-charts";
import { PageHeading } from "@/components/page-heading";
import { ScopeNote } from "@/components/scope-note";
import { SectionHeading } from "@/components/section-heading";
import { StageThreeChart } from "@/components/stage-three-chart";
import {
  REPORT_FIGURES,
  SELECTED_04_LPM_SUMMARY,
  STAGE_1_RESULTS,
  STAGE_2_INCREMENTAL_STEPS,
  STAGE_2_RESULTS,
  STAGE_3_CHART_DATA,
  STAGE_3_HEAD_QUALIFICATION,
  STAGE_3_NON_COMPARISON_NOTE,
  STAGE_3_RESULTS,
} from "@/data/results";
import { getFigureAvailabilityMap } from "@/lib/static-assets";
import type {
  StageOneRow,
  StageThreeRow,
  StageTwoRow,
  StageTwoStepRow,
} from "@/types/project";

export const metadata: Metadata = {
  title: "Results",
  description:
    "Stage 1 layout screening, Stage 2 eight-point flow-rate study (0.2–0.9 LPM), 0.4 LPM operating compromise, and Stage 3 GO/GA nanofluid results.",
};

const stageOneColumns: TableColumn<StageOneRow>[] = [
  {
    key: "layout",
    header: "Layout",
    render: (row) => (
      <span className="font-semibold text-[#ffffff]">{row.layout}</span>
    ),
  },
  {
    key: "outletTempK",
    header: "Outlet T (K)",
    align: "right",
    mono: true,
    render: (row) => row.outletTempK.toFixed(2),
  },
  {
    key: "pressureDropPa",
    header: "Static pressure drop (Pa)",
    align: "right",
    mono: true,
    render: (row) => row.pressureDropPa.toLocaleString("en-US"),
  },
  {
    key: "wallHeatRateW",
    header: "Wall heat rate Qw (W)",
    align: "right",
    mono: true,
    render: (row) =>
      row.wallHeatRateW.toLocaleString("en-US", {
        minimumFractionDigits: 1,
        maximumFractionDigits: 1,
      }),
  },
  {
    key: "hydraulicPowerW",
    header: "Hydraulic power (W)",
    align: "right",
    mono: true,
    render: (row) =>
      row.hydraulicPowerW === null ? (
        <span className="text-[#8b949e]">Not reported</span>
      ) : (
        row.hydraulicPowerW.toFixed(3)
      ),
  },
];

const stageTwoColumns: TableColumn<StageTwoRow>[] = [
  {
    key: "flowLpm",
    header: "Flow (LPM)",
    align: "right",
    mono: true,
    render: (row) => (
      <span className="inline-flex items-center gap-2">
        {row.selectedCompromise && (
          <span className="rounded-full border border-[#00d992] px-2 py-0.5 text-[11px] font-medium text-[#00d992]">
            Selected
          </span>
        )}
        <span>{row.flowLpm.toFixed(1)}</span>
      </span>
    ),
  },
  {
    key: "massFlowKgPerS",
    header: "Total mass flow (kg/s)",
    align: "right",
    mono: true,
    render: (row) => row.massFlowKgPerS.toFixed(6),
  },
  {
    key: "outletTempK",
    header: "Tout (K)",
    align: "right",
    mono: true,
    render: (row) =>
      `${row.outletTempK.toFixed(2)}${row.outletTempApproximate ? "*" : ""}`,
  },
  {
    key: "deltaTK",
    header: "ΔT (K)",
    align: "right",
    mono: true,
    render: (row) => row.deltaTK.toFixed(2),
  },
  {
    key: "wallHeatRateW",
    header: "Qw (W)",
    align: "right",
    mono: true,
    render: (row) =>
      row.wallHeatRateW.toLocaleString("en-US", {
        minimumFractionDigits: 1,
        maximumFractionDigits: 1,
      }),
  },
  {
    key: "pressureDropPa",
    header: "ΔP (Pa)",
    align: "right",
    mono: true,
    render: (row) => row.pressureDropPa.toLocaleString("en-US"),
  },
  {
    key: "headM",
    header: "Head (m)",
    align: "right",
    mono: true,
    render: (row) => row.headM.toFixed(2),
  },
  {
    key: "hydraulicPowerW",
    header: "Phyd (W)",
    align: "right",
    mono: true,
    render: (row) => row.hydraulicPowerW.toFixed(3),
  },
];

const stageTwoStepColumns: TableColumn<StageTwoStepRow>[] = [
  {
    key: "stepLabel",
    header: "Flow step (kg/s)",
    mono: true,
    render: (row) => row.stepLabel,
  },
  {
    key: "addedQwW",
    header: "Added Qw (W)",
    align: "right",
    mono: true,
    render: (row) => row.addedQwW.toLocaleString("en-US"),
  },
  {
    key: "addedPhydW",
    header: "Added Phyd (W)",
    align: "right",
    mono: true,
    render: (row) => row.addedPhydW.toFixed(3),
  },
  {
    key: "addedHeatPerWatt",
    header: "Added heat per added watt (W/W)",
    align: "right",
    mono: true,
    render: (row) => row.addedHeatPerWatt.toLocaleString("en-US"),
  },
];

const stageThreeColumns: TableColumn<StageThreeRow>[] = [
  {
    key: "quantity",
    header: "Quantity",
    render: (row) => (
      <span className="font-semibold text-[#ffffff]">{row.quantity}</span>
    ),
  },
  {
    key: "gaValue",
    header: "EG+DW+GA",
    align: "right",
    mono: true,
    render: (row) => row.gaValue,
  },
  {
    key: "goValue",
    header: "EG+DW+GO",
    align: "right",
    mono: true,
    render: (row) => row.goValue,
  },
  {
    key: "reportedDifference",
    header: "Reported difference",
    align: "right",
    mono: true,
    render: (row) => row.reportedDifference,
  },
];

export default function ResultsPage() {
  const availability = getFigureAvailabilityMap();

  return (
    <div>
      <PageHeading
        eyebrow="Chapter 5 & Chapter 6"
        title="Numerical CFD results across all three stages"
        description="Stage 1 layout screening at nominal 0.25 LPM, Stage 2 flow-rate sweep from 0.2 to 0.9 LPM on Staggered-Path (SP), selection of the 0.4 LPM operating compromise, and Stage 3 nanofluid variants."
      />

      {/* Section 1: Stage 1 — layout screening */}
      <section aria-labelledby="stage-1-heading" className="bg-[#101010]">
        <div className="mx-auto max-w-[1320px] px-4 py-12 sm:px-6 lg:px-8">
          <SectionHeading
            id="stage-1-heading"
            eyebrow="Stage 1 · EG+DW · Nominal 0.25 LPM"
            title="Three layouts at nominal 0.25 LPM"
            description="All three layouts (UP, DP, and SP) were run with the EG+DW base coolant at nominal 0.25 LPM."
          />

          <div className="grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <DataTable
                caption="Table 5.1: Stage 1 results (EG+DW, nominal 0.25 LPM)"
                columns={stageOneColumns}
                rows={STAGE_1_RESULTS}
                getRowKey={(row) => row.layout}
                isRowHighlighted={(row) => row.layout === "SP"}
                footnote="DP is included for reference only; its hydraulic power is not reported in the study."
              />
            </div>

            <div className="space-y-4 lg:col-span-5">
              <div className="rounded-[8px] border border-[#3d3a39] bg-[#101010] p-6">
                <h3 className="text-[18px] font-semibold text-[#ffffff]">
                  Stage 1 interpretation
                </h3>
                <ul className="mt-3 space-y-2.5 text-[14px] leading-[22px] text-[#bdbdbd]">
                  <li>SP had a 46.8% lower static pressure drop than UP (28,895 Pa vs 54,287 Pa).</li>
                  <li>SP transferred 55.7% more heat through the walls than UP (956.1 W vs 614.2 W).</li>
                  <li>SP was selected for the Stage 2 flow-rate study.</li>
                  <li>DP is included for reference only and is not ranked against UP or SP.</li>
                  <li>
                    SP&apos;s higher outlet temperature (351.43 K vs 339.99 K) reflects the greater heat carried by the coolant at the same nominal flow; a higher outlet temperature is not automatically better or lower cooling.
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="mt-8 grid gap-6 lg:grid-cols-3">
            <Figure
              figure={REPORT_FIGURES["figure-5-1"]}
              hasStaticFile={availability["figure-5-1"]}
              compact
            />
            <Figure
              figure={REPORT_FIGURES["figure-5-2"]}
              hasStaticFile={availability["figure-5-2"]}
              compact
            />
            <Figure
              figure={REPORT_FIGURES["figure-5-3"]}
              hasStaticFile={availability["figure-5-3"]}
              compact
            />
          </div>
        </div>
      </section>

      {/* Section 2: Stage 2 — flow-rate study */}
      <section
        aria-labelledby="stage-2-heading"
        className="section-dashed-divider bg-[#101010]"
      >
        <div className="mx-auto max-w-[1320px] px-4 py-12 sm:px-6 lg:px-8">
          <SectionHeading
            id="stage-2-heading"
            eyebrow="Stage 2 · SP Layout · EG+DW · Tin = 300 K · Twall = 373 K"
            title="How flow rate changes thermal and hydraulic performance"
            description="The Staggered-Path (SP) layout with EG+DW was simulated at eight total mass flow settings corresponding to 0.2–0.9 LPM."
          />

          <DataTable
            caption="Table 5.2: Stage 2 results for the SP layout (EG+DW)"
            columns={stageTwoColumns}
            rows={STAGE_2_RESULTS}
            getRowKey={(row) => String(row.flowLpm)}
            isRowHighlighted={(row) => Boolean(row.selectedCompromise)}
            footnote="* The 0.3 LPM outlet temperature (348.31 K) is marked approximate in the report and is not presented as an exact measurement."
          />

          <div className="mt-8">
            <FlowRateCharts data={STAGE_2_RESULTS} />
          </div>
        </div>
      </section>

      {/* Section 3: Temperature-field examples */}
      <section
        aria-labelledby="temperature-fields-heading"
        className="section-dashed-divider bg-[#101010]"
      >
        <div className="mx-auto max-w-[1320px] px-4 py-12 sm:px-6 lg:px-8">
          <SectionHeading
            id="temperature-fields-heading"
            eyebrow="Stage 2 Temperature Contours"
            title="Representative temperature-field examples"
            description="Three representative SP contour figures from the eight-point sweep: low flow (0.2 LPM), selected compromise (0.4 LPM), and high flow (0.9 LPM)."
          />

          <div className="grid gap-6 lg:grid-cols-3">
            <Figure
              figure={REPORT_FIGURES["figure-5-5"]}
              hasStaticFile={availability["figure-5-5"]}
              compact
            />
            <Figure
              figure={REPORT_FIGURES["figure-5-7"]}
              hasStaticFile={availability["figure-5-7"]}
              compact
            />
            <Figure
              figure={REPORT_FIGURES["figure-5-12"]}
              hasStaticFile={availability["figure-5-12"]}
              compact
            />
          </div>
        </div>
      </section>

      {/* Section 4: Why 0.4 LPM was selected */}
      <section
        aria-labelledby="selected-04-heading"
        className="section-dashed-divider bg-[#101010]"
      >
        <div className="mx-auto max-w-[1320px] px-4 py-12 sm:px-6 lg:px-8">
          <SectionHeading
            id="selected-04-heading"
            eyebrow="Section 5.4 & Section 5.5"
            title="Why 0.4 LPM was selected as an operating compromise"
          />

          <div className="grid gap-8 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-5">
              <div className="rounded-[8px] border-2 border-[#00d992] bg-[#101010] p-6">
                <p className="text-[12px] font-semibold uppercase tracking-[2.52px] text-[#8b949e]">
                  Selected Stage 2 Operating Point
                </p>
                <dl className="mt-4 grid grid-cols-2 gap-4 text-[14px]">
                  <div>
                    <dt className="text-[#8b949e]">Total mass flow</dt>
                    <dd className="font-mono font-semibold text-[#ffffff]">
                      {SELECTED_04_LPM_SUMMARY.totalMassFlow}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[#8b949e]">Volumetric flow</dt>
                    <dd className="font-mono font-semibold text-[#ffffff]">
                      {SELECTED_04_LPM_SUMMARY.volumetricFlow}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[#8b949e]">Outlet temperature</dt>
                    <dd className="font-mono font-semibold text-[#ffffff]">
                      {SELECTED_04_LPM_SUMMARY.outletTemperature}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[#8b949e]">Temperature rise</dt>
                    <dd className="font-mono font-semibold text-[#ffffff]">
                      {SELECTED_04_LPM_SUMMARY.temperatureRise}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[#8b949e]">Wall heat rate</dt>
                    <dd className="font-mono font-semibold text-[#ffffff]">
                      {SELECTED_04_LPM_SUMMARY.wallHeatRate}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[#8b949e]">Static pressure drop</dt>
                    <dd className="font-mono font-semibold text-[#ffffff]">
                      {SELECTED_04_LPM_SUMMARY.pressureDrop}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[#8b949e]">Hydraulic head</dt>
                    <dd className="font-mono font-semibold text-[#ffffff]">
                      {SELECTED_04_LPM_SUMMARY.hydraulicHead}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[#8b949e]">Hydraulic power</dt>
                    <dd className="font-mono font-semibold text-[#ffffff]">
                      {SELECTED_04_LPM_SUMMARY.hydraulicPower}
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="rounded-[8px] border border-[#3d3a39] bg-[#1a1a1a] p-6">
                <h3 className="text-[18px] font-semibold text-[#ffffff]">
                  Decision rationale
                </h3>
                <ul className="mt-3 space-y-2 text-[14px] leading-[22px] text-[#bdbdbd]">
                  {SELECTED_04_LPM_SUMMARY.reasons.map((reason) => (
                    <li key={reason} className="flex items-start gap-2.5">
                      <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#00d992]" />
                      <span>{reason}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-4 rounded-[6px] border border-[#3d3a39] bg-[#101010] p-3 text-[14px] font-medium text-[#f2f2f2]">
                  {SELECTED_04_LPM_SUMMARY.overallComparison}
                </p>
              </div>
            </div>

            <div className="space-y-6 lg:col-span-7">
              <DataTable
                caption="Table 5.11: Added heat and added hydraulic power for each flow-rate step"
                columns={stageTwoStepColumns}
                rows={STAGE_2_INCREMENTAL_STEPS}
                getRowKey={(row) => row.stepLabel}
              />

              <Figure
                figure={REPORT_FIGURES["figure-5-13"]}
                hasStaticFile={availability["figure-5-13"]}
                compact
              />
            </div>
          </div>

          <div className="mt-10 rounded-[8px] border border-[#3d3a39] bg-[#1a1a1a] p-6">
            <div className="grid items-center gap-6 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <p className="text-[12px] font-semibold uppercase tracking-[2.52px] text-[#8b949e]">
                  Secondary Convergence Visual
                </p>
                <h3 className="mt-2 text-[20px] font-semibold text-[#ffffff]">
                  Monitors of the 0.4 LPM case
                </h3>
                <p className="mt-3 text-[14px] leading-[22px] text-[#bdbdbd]">
                  {SELECTED_04_LPM_SUMMARY.monitorNote}
                </p>
              </div>
              <div className="lg:col-span-7">
                <Figure
                  figure={REPORT_FIGURES["figure-5-14"]}
                  hasStaticFile={availability["figure-5-14"]}
                  compact
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 5 & 6: Stage 3 — nanofluid variants (visually separated) */}
      <section
        aria-labelledby="stage-3-heading"
        className="green-divider-band"
      >
        <div className="mx-auto max-w-[1320px] px-4 py-12 sm:px-6 lg:px-8">
          <SectionHeading
            id="stage-3-heading"
            eyebrow="Stage 3 · Separate Eulerian Multiphase Setup · 0.01 vol%"
            title="GO and GA at nominal 0.4 LPM"
            description="Both EG+DW+GA and EG+DW+GO runs use an Eulerian multiphase model with 0.01 vol% secondary phase concentration. Neither variant is ranked above the other."
          />

          <div className="grid gap-8 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-6">
              <DataTable
                caption="Table 6.1: Stage 3 results (nominal 0.4 LPM, 0.01 vol%)"
                columns={stageThreeColumns}
                rows={STAGE_3_RESULTS}
                getRowKey={(row) => row.quantity}
                footnote={STAGE_3_HEAD_QUALIFICATION}
              />

              <div className="rounded-[8px] border border-[#3d3a39] bg-[#1a1a1a] p-5">
                <p className="text-[14px] leading-[22px] text-[#f2f2f2]">
                  GO and GA give practically the same reported outlet temperature, wall heat rate, and static pressure drop (differences below 0.005%). The report does not rank either variant above the other.
                </p>
              </div>
            </div>

            <div className="lg:col-span-6">
              <Figure
                figure={REPORT_FIGURES["figure-6-1"]}
                hasStaticFile={availability["figure-6-1"]}
                compact
              />
            </div>
          </div>

          <div className="mt-8">
            <StageThreeChart data={STAGE_3_CHART_DATA} />
          </div>

          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            <Figure
              figure={REPORT_FIGURES["figure-6-2"]}
              hasStaticFile={availability["figure-6-2"]}
              compact
            />
            <Figure
              figure={REPORT_FIGURES["figure-6-3"]}
              hasStaticFile={availability["figure-6-3"]}
              compact
            />
          </div>

          {/* Non-negotiable Stage 2 / Stage 3 distinction directly below Stage 3 results */}
          <div className="mt-8">
            <ScopeNote
              title="Stage 2 / Stage 3 data-integrity distinction"
              body={STAGE_3_NON_COMPARISON_NOTE}
              emphasis="green"
            />
          </div>

          {/* Optional Stage 3 convergence / solution behaviour */}
          <div className="mt-10 border-t border-[#3d3a39] pt-8">
            <h3 className="text-[20px] font-semibold text-[#ffffff]">
              Stage 3 convergence and solution behaviour (1000 iterations)
            </h3>
            <p className="mt-2 max-w-3xl text-[14px] leading-[22px] text-[#bdbdbd]">
              Monitors for phase-1 outlet temperature and phase-2 outlet volume fraction settle after the first few hundred iterations, and residuals fall by several orders of magnitude during the first 300 iterations before stabilising.
            </p>
            <div className="mt-6 grid gap-6 lg:grid-cols-2">
              <Figure
                figure={REPORT_FIGURES["figure-6-4"]}
                hasStaticFile={availability["figure-6-4"]}
                compact
              />
              <Figure
                figure={REPORT_FIGURES["figure-6-5"]}
                hasStaticFile={availability["figure-6-5"]}
                compact
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
