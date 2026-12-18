import type { Metadata } from "next";
import { Figure } from "@/components/figure";
import { PageHeading } from "@/components/page-heading";
import { ScopeNote } from "@/components/scope-note";
import { SectionHeading } from "@/components/section-heading";
import {
  CFD_SETTINGS,
  CHANNEL_DEPTH_NOTE,
  CHANNEL_WIDTH_NOTE,
  COOLANT_DEFINITIONS,
  COOLANT_PROPERTIES,
  COOLANT_QUALIFICATION,
  FLUID_ONLY_NOTE,
  GEOMETRY_LAYOUTS,
  HYDRAULIC_POWER_NOTE,
  MESH_FACTS,
  MESH_ROWS,
  REPORTED_EQUATIONS,
  STAGE_3_MULTIPHASE_SETUP,
  WORK_PLAN_STEPS,
} from "@/data/methodology";
import { REPORT_FIGURES } from "@/data/results";
import { getFigureAvailabilityMap } from "@/lib/static-assets";

export const metadata: Metadata = {
  title: "Methodology",
  description:
    "Work plan, UP/DP/SP serpentine geometries, tetrahedral mesh counts, ANSYS Fluent boundary conditions, coolant properties, and reported equations.",
};

export default function MethodologyPage() {
  const availability = getFigureAvailabilityMap();
  const workPlanFigure = REPORT_FIGURES["figure-3-1"];
  const meshFigure = REPORT_FIGURES["figure-4-4"];

  return (
    <div>
      <PageHeading
        eyebrow="Chapter 3 & Chapter 4"
        title="CFD methodology, geometry, mesh, and coolant setup"
        description="Sequential workflow, three SolidWorks serpentine geometries, ANSYS Meshing details, steady k-ω SST fluid-only boundary conditions, and Fluent coolant property inputs."
      />

      {/* Section 1: Work plan */}
      <section aria-labelledby="work-plan-heading" className="bg-[#101010]">
        <div className="mx-auto max-w-[1320px] px-4 py-12 sm:px-6 lg:px-8">
          <SectionHeading
            id="work-plan-heading"
            eyebrow="Section 3.1"
            title="Work plan of the study"
          />

          <div className="grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <Figure
                figure={workPlanFigure}
                hasStaticFile={availability[workPlanFigure.id]}
              />
            </div>

            <div className="lg:col-span-6">
              <ol className="space-y-3">
                {WORK_PLAN_STEPS.map((item) => (
                  <li
                    key={item.step}
                    className="flex items-start gap-4 rounded-[8px] border border-[#3d3a39] bg-[#101010] p-4"
                  >
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-[6px] border border-[#3d3a39] bg-[#1a1a1a] font-mono text-[13px] font-semibold text-[#00d992]">
                      {item.step}
                    </span>
                    <span className="pt-0.5 text-[15px] leading-[22px] text-[#f2f2f2]">
                      {item.title}
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Geometry comparison */}
      <section
        aria-labelledby="geometry-comparison-heading"
        className="section-dashed-divider bg-[#101010]"
      >
        <div className="mx-auto max-w-[1320px] px-4 py-12 sm:px-6 lg:px-8">
          <SectionHeading
            id="geometry-comparison-heading"
            eyebrow="Chapter 4"
            title="Geometry comparison: UP, DP, and SP"
            description={CHANNEL_WIDTH_NOTE}
          />

          <div className="grid gap-6 lg:grid-cols-3">
            {GEOMETRY_LAYOUTS.map((layout) => {
              const fig = REPORT_FIGURES[layout.figureId];
              return (
                <article
                  key={layout.id}
                  className={`flex flex-col justify-between rounded-[8px] bg-[#101010] p-6 ${
                    layout.selectedForStage2
                      ? "border-2 border-[#00d992]"
                      : "border border-[#3d3a39]"
                  }`}
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="text-[20px] font-semibold leading-[28px] text-[#ffffff]">
                        {layout.name}
                      </h3>
                      {layout.selectedForStage2 && (
                        <span className="rounded-full border border-[#3d3a39] bg-[#1a1a1a] px-3 py-1 text-[12px] font-medium text-[#f2f2f2]">
                          Selected for Stage 2
                        </span>
                      )}
                    </div>

                    <ul className="mt-4 space-y-2 text-[14px] leading-[22px] text-[#bdbdbd]">
                      {layout.details.map((detail) => (
                        <li key={detail} className="flex items-start gap-2">
                          <span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#8b949e]" />
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-5">
                    <Figure
                      figure={fig}
                      hasStaticFile={availability[fig.id]}
                      compact
                    />
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 3: Mesh information */}
      <section
        aria-labelledby="mesh-info-heading"
        className="section-dashed-divider bg-[#101010]"
      >
        <div className="mx-auto max-w-[1320px] px-4 py-12 sm:px-6 lg:px-8">
          <SectionHeading
            id="mesh-info-heading"
            eyebrow="Section 4.4"
            title="Mesh information"
          />

          <div className="grid gap-8 lg:grid-cols-12">
            <div className="space-y-5 lg:col-span-6">
              <div className="overflow-x-auto rounded-[8px] border border-[#3d3a39] bg-[#101010]">
                <table className="w-full min-w-full border-collapse text-left">
                  <caption className="border-b border-[#3d3a39] bg-[#1a1a1a] px-4 py-3 text-left text-[14px] font-semibold text-[#f2f2f2]">
                    Table 4.1: Mesh size of the three layouts
                  </caption>
                  <thead className="bg-[#1a1a1a]">
                    <tr>
                      <th
                        scope="col"
                        className="border-b border-[#3d3a39] px-4 py-3 font-mono text-[12px] uppercase tracking-[0.06em] text-[#bdbdbd]"
                      >
                        Layout
                      </th>
                      <th
                        scope="col"
                        className="border-b border-[#3d3a39] px-4 py-3 text-right font-mono text-[12px] uppercase tracking-[0.06em] text-[#bdbdbd]"
                      >
                        Annotated span
                      </th>
                      <th
                        scope="col"
                        className="border-b border-[#3d3a39] px-4 py-3 text-right font-mono text-[12px] uppercase tracking-[0.06em] text-[#bdbdbd]"
                      >
                        Nodes
                      </th>
                      <th
                        scope="col"
                        className="border-b border-[#3d3a39] px-4 py-3 text-right font-mono text-[12px] uppercase tracking-[0.06em] text-[#bdbdbd]"
                      >
                        Elements
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {MESH_ROWS.map((row) => (
                      <tr key={row.layout} className="border-t border-[#3d3a39]">
                        <td className="px-4 py-3 text-[14px] font-semibold text-[#ffffff]">
                          {row.layout}
                        </td>
                        <td className="px-4 py-3 text-right font-mono text-[14px] text-[#f2f2f2]">
                          {row.annotatedSpan}
                        </td>
                        <td className="px-4 py-3 text-right font-mono text-[14px] tabular-nums text-[#f2f2f2]">
                          {row.nodes}
                        </td>
                        <td className="px-4 py-3 text-right font-mono text-[14px] tabular-nums text-[#f2f2f2]">
                          {row.elements}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="rounded-[8px] border border-[#3d3a39] bg-[#101010] p-5">
                <h3 className="text-[16px] font-semibold text-[#ffffff]">
                  Mesh details
                </h3>
                <ul className="mt-3 space-y-2 text-[14px] leading-[22px] text-[#bdbdbd]">
                  {MESH_FACTS.map((fact) => (
                    <li key={fact} className="flex items-start gap-2">
                      <span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#00d992]" />
                      <span>{fact}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <ScopeNote
                title="Unreported geometric quantities"
                body={CHANNEL_DEPTH_NOTE}
              />
            </div>

            <div className="lg:col-span-6">
              <Figure
                figure={meshFigure}
                hasStaticFile={availability[meshFigure.id]}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Section 4: CFD model and boundary conditions */}
      <section
        aria-labelledby="cfd-model-heading"
        className="section-dashed-divider bg-[#101010]"
      >
        <div className="mx-auto max-w-[1320px] px-4 py-12 sm:px-6 lg:px-8">
          <SectionHeading
            id="cfd-model-heading"
            eyebrow="Section 3.2"
            title="CFD model and boundary conditions"
            description={FLUID_ONLY_NOTE}
          />

          <div className="overflow-x-auto rounded-[8px] border border-[#3d3a39] bg-[#101010]">
            <table className="w-full min-w-full border-collapse text-left">
              <caption className="border-b border-[#3d3a39] bg-[#1a1a1a] px-4 py-3 text-left text-[14px] font-semibold text-[#f2f2f2]">
                Table 3.1: CFD model and boundary conditions
              </caption>
              <thead className="bg-[#1a1a1a]">
                <tr>
                  <th
                    scope="col"
                    className="border-b border-[#3d3a39] px-4 py-3 font-mono text-[12px] uppercase tracking-[0.06em] text-[#bdbdbd]"
                  >
                    Item
                  </th>
                  <th
                    scope="col"
                    className="border-b border-[#3d3a39] px-4 py-3 font-mono text-[12px] uppercase tracking-[0.06em] text-[#bdbdbd]"
                  >
                    Report setting
                  </th>
                </tr>
              </thead>
              <tbody>
                {CFD_SETTINGS.map((row) => (
                  <tr key={row.item} className="border-t border-[#3d3a39]">
                    <td className="px-4 py-3 text-[14px] font-semibold text-[#ffffff]">
                      {row.item}
                    </td>
                    <td className="px-4 py-3 text-[14px] text-[#bdbdbd]">
                      {row.setting}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Section 5 & 6: Coolant properties & Stage 3 multiphase setup */}
      <section
        aria-labelledby="coolant-properties-heading"
        className="section-dashed-divider bg-[#101010]"
      >
        <div className="mx-auto max-w-[1320px] px-4 py-12 sm:px-6 lg:px-8">
          <SectionHeading
            id="coolant-properties-heading"
            eyebrow="Section 3.3"
            title="Coolant properties and Stage 3 multiphase setup"
          />

          <div className="grid gap-8 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-7">
              <div className="overflow-x-auto rounded-[8px] border border-[#3d3a39] bg-[#101010]">
                <table className="w-full min-w-full border-collapse text-left">
                  <caption className="border-b border-[#3d3a39] bg-[#1a1a1a] px-4 py-3 text-left text-[14px] font-semibold text-[#f2f2f2]">
                    Table 3.2: Properties used in the simulations
                  </caption>
                  <thead className="bg-[#1a1a1a]">
                    <tr>
                      <th
                        scope="col"
                        className="border-b border-[#3d3a39] px-4 py-3 font-mono text-[12px] uppercase tracking-[0.06em] text-[#bdbdbd]"
                      >
                        Property
                      </th>
                      <th
                        scope="col"
                        className="border-b border-[#3d3a39] px-4 py-3 text-right font-mono text-[12px] uppercase tracking-[0.06em] text-[#bdbdbd]"
                      >
                        EG+DW
                      </th>
                      <th
                        scope="col"
                        className="border-b border-[#3d3a39] px-4 py-3 text-right font-mono text-[12px] uppercase tracking-[0.06em] text-[#bdbdbd]"
                      >
                        EG+DW+GO
                      </th>
                      <th
                        scope="col"
                        className="border-b border-[#3d3a39] px-4 py-3 text-right font-mono text-[12px] uppercase tracking-[0.06em] text-[#bdbdbd]"
                      >
                        EG+DW+GA
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {COOLANT_PROPERTIES.map((row) => (
                      <tr key={row.property} className="border-t border-[#3d3a39]">
                        <td className="px-4 py-3 text-[14px] font-semibold text-[#ffffff]">
                          {row.property}
                        </td>
                        <td className="px-4 py-3 text-right font-mono text-[14px] tabular-nums text-[#f2f2f2]">
                          {row.egDw}
                        </td>
                        <td className="px-4 py-3 text-right font-mono text-[14px] tabular-nums text-[#f2f2f2]">
                          {row.egDwGo}
                        </td>
                        <td className="px-4 py-3 text-right font-mono text-[14px] tabular-nums text-[#f2f2f2]">
                          {row.egDwGa}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <p className="text-[14px] font-semibold text-[#f2f2f2]">
                {COOLANT_QUALIFICATION}
              </p>

              <div className="grid gap-4 sm:grid-cols-2">
                {COOLANT_DEFINITIONS.map((def) => (
                  <div
                    key={def.name}
                    className="rounded-[8px] border border-[#3d3a39] bg-[#1a1a1a] p-4"
                  >
                    <p className="font-mono text-[13px] font-semibold text-[#ffffff]">
                      {def.name}
                    </p>
                    <p className="mt-1 text-[13px] leading-[20px] text-[#bdbdbd]">
                      {def.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-[8px] border-[3px] border-[#3d3a39] bg-[#1a1a1a] p-6">
                <p className="text-[12px] font-semibold uppercase tracking-[2.52px] text-[#8b949e]">
                  Stage 3 Only (Nanofluid Variants)
                </p>
                <h3 className="mt-2 text-[20px] font-semibold leading-[28px] text-[#ffffff]">
                  Stage 3 multiphase setup
                </h3>
                <p className="mt-2 text-[14px] leading-[22px] text-[#bdbdbd]">
                  Applied only to the EG+DW+GO and EG+DW+GA runs at nominal 0.4 LPM; Stage 1 and Stage 2 use the single-phase EG+DW setup.
                </p>
                <ul className="mt-4 space-y-2 text-[14px] leading-[22px] text-[#f2f2f2]">
                  {STAGE_3_MULTIPHASE_SETUP.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#00d992]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 7: Quantities and equations */}
      <section
        aria-labelledby="quantities-equations-heading"
        className="section-dashed-divider bg-[#101010]"
      >
        <div className="mx-auto max-w-[1320px] px-4 py-12 sm:px-6 lg:px-8">
          <SectionHeading
            id="quantities-equations-heading"
            eyebrow="Section 3.4"
            title="Quantities reported and governing definitions"
          />

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {REPORTED_EQUATIONS.map((eq) => (
              <div
                key={eq.label}
                className="rounded-[8px] border border-[#3d3a39] bg-[#101010] p-5"
              >
                <p className="text-[14px] font-semibold text-[#ffffff]">
                  {eq.label}
                </p>
                <p className="mt-2 inline-block rounded-[4px] bg-[#1a1a1a] px-2.5 py-1 font-mono text-[14px] font-medium text-[#f5f6f7]">
                  {eq.formula}
                </p>
                <p className="mt-3 text-[13px] leading-[20px] text-[#bdbdbd]">
                  {eq.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-6">
            <ScopeNote
              title="Hydraulic power vs pump efficiency"
              body={HYDRAULIC_POWER_NOTE}
            />
          </div>
        </div>
      </section>
    </div>
  );
}
