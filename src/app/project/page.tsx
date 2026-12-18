import type { Metadata } from "next";
import { PageHeading } from "@/components/page-heading";
import { SectionHeading } from "@/components/section-heading";
import { ScopeNote } from "@/components/scope-note";
import {
  APPLICATIONS,
  DESIGN_REQUIREMENTS,
  PROJECT_OBJECTIVES,
  PROJECT_PROBLEM,
  RESEARCH_GAPS,
} from "@/data/project";

export const metadata: Metadata = {
  title: "Project",
  description:
    "Cooling problem, Intel Core i9-14900K specifications, energy balance, research gaps, objectives, applications, and design requirements.",
};

export default function ProjectPage() {
  return (
    <div>
      <PageHeading
        eyebrow="Chapter 1 & Chapter 2"
        title="Cooling problem, scope, and design requirements"
        description="Motivation, processor thermal specifications used as context, research gaps in serpentine microchannel and nanofluid literature, and the six requirements framing the simulation study."
      />

      {/* Section 1: Problem statement */}
      <section aria-labelledby="problem-statement-heading" className="bg-[#101010]">
        <div className="mx-auto max-w-[1320px] px-4 py-12 sm:px-6 lg:px-8">
          <SectionHeading
            id="problem-statement-heading"
            eyebrow="Problem Statement"
            title={PROJECT_PROBLEM.heading}
          />

          <div className="grid gap-8 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-7">
              {PROJECT_PROBLEM.paragraphs.map((paragraph) => (
                <p
                  key={paragraph}
                  className="text-[16px] leading-[26px] text-[#bdbdbd]"
                >
                  {paragraph}
                </p>
              ))}
              <ScopeNote
                title="Processor specification context"
                body="The 125 W base power, 253 W maximum turbo power, and 100 °C maximum junction temperature are manufacturer specifications quoted in the report as engineering context. They are not test conditions imposed as a 253 W heat load in the CFD model."
              />
            </div>

            <div className="space-y-4 lg:col-span-5">
              {PROJECT_PROBLEM.processorSpecs.map((spec) => (
                <div
                  key={spec.label}
                  className="flex items-center justify-between gap-4 rounded-[8px] border border-[#3d3a39] bg-[#1a1a1a] p-5"
                >
                  <span className="text-[14px] font-medium text-[#f2f2f2]">
                    {spec.label}
                  </span>
                  <span className="font-mono text-[20px] font-semibold text-[#ffffff]">
                    {spec.value}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Why a microchannel heat sink */}
      <section
        aria-labelledby="microchannel-concept-heading"
        className="section-dashed-divider bg-[#101010]"
      >
        <div className="mx-auto max-w-[1320px] px-4 py-12 sm:px-6 lg:px-8">
          <SectionHeading
            id="microchannel-concept-heading"
            eyebrow="Thermal-Hydraulic Balance"
            title="Why a microchannel heat sink"
            description={PROJECT_PROBLEM.microchannelConcept}
          />

          <div className="grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="rounded-[8px] border border-[#3d3a39] bg-[#1a1a1a] p-6">
                <p className="font-mono text-[12px] uppercase tracking-[0.08em] text-[#8b949e]">
                  Coolant stream energy relation
                </p>
                <p className="mt-4 font-mono text-[28px] font-semibold tracking-[-0.02em] text-[#ffffff]">
                  {PROJECT_PROBLEM.energyEquation}
                </p>
                <p className="mt-4 text-[14px] leading-[22px] text-[#bdbdbd]">
                  For a given heat rate, a smaller mass flow rate gives a larger coolant temperature rise ΔT, while a larger mass flow rate reduces ΔT at the cost of higher static pressure drop through the channels.
                </p>
              </div>
            </div>

            <div className="lg:col-span-7">
              <dl className="grid gap-4 sm:grid-cols-2">
                {PROJECT_PROBLEM.variableDefinitions.map((item) => (
                  <div
                    key={item.symbol}
                    className="rounded-[8px] border border-[#3d3a39] bg-[#101010] p-4"
                  >
                    <dt className="font-mono text-[16px] font-semibold text-[#ffffff]">
                      {item.symbol}
                    </dt>
                    <dd className="mt-1 text-[14px] leading-[20px] text-[#bdbdbd]">
                      {item.description}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Research gaps */}
      <section
        aria-labelledby="research-gaps-heading"
        className="section-dashed-divider bg-[#101010]"
      >
        <div className="mx-auto max-w-[1320px] px-4 py-12 sm:px-6 lg:px-8">
          <SectionHeading
            id="research-gaps-heading"
            eyebrow="Chapter 2"
            title="Research gaps"
          />

          <ol className="grid gap-6 lg:grid-cols-3">
            {RESEARCH_GAPS.map((gap, index) => (
              <li
                key={gap}
                className="rounded-[8px] border border-[#3d3a39] bg-[#101010] p-6"
              >
                <span className="font-mono text-[13px] font-semibold text-[#00d992]">
                  Gap 0{index + 1}
                </span>
                <p className="mt-3 text-[16px] leading-[26px] text-[#f2f2f2]">
                  {gap}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Section 4: Project objectives */}
      <section
        aria-labelledby="objectives-heading"
        className="section-dashed-divider bg-[#101010]"
      >
        <div className="mx-auto max-w-[1320px] px-4 py-12 sm:px-6 lg:px-8">
          <SectionHeading
            id="objectives-heading"
            eyebrow="Chapter 2"
            title="Project objectives"
          />

          <ol className="grid gap-4 md:grid-cols-2">
            {PROJECT_OBJECTIVES.map((objective, index) => (
              <li
                key={objective}
                className="flex items-start gap-4 rounded-[8px] border border-[#3d3a39] bg-[#101010] p-6"
              >
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[6px] border border-[#3d3a39] bg-[#1a1a1a] font-mono text-[13px] font-semibold text-[#ffffff]">
                  {index + 1}
                </span>
                <p className="text-[16px] leading-[26px] text-[#f2f2f2]">
                  {objective}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Section 5: Applications identified in the report */}
      <section
        aria-labelledby="applications-heading"
        className="section-dashed-divider bg-[#101010]"
      >
        <div className="mx-auto max-w-[1320px] px-4 py-12 sm:px-6 lg:px-8">
          <SectionHeading
            id="applications-heading"
            eyebrow="Chapter 1"
            title="Applications identified in the report"
          />

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {APPLICATIONS.map((app) => (
              <article
                key={app.title}
                className="flex flex-col justify-between rounded-[8px] border border-[#3d3a39] bg-[#101010] p-6"
              >
                <div>
                  <h3 className="text-[18px] font-semibold leading-[26px] text-[#ffffff]">
                    {app.title}
                  </h3>
                  <p className="mt-2 text-[14px] leading-[22px] text-[#bdbdbd]">
                    {app.description}
                  </p>
                </div>
                {app.note && (
                  <p className="mt-4 rounded-[6px] border border-[#3d3a39] bg-[#1a1a1a] px-3 py-2 text-[12px] leading-[18px] text-[#f2f2f2]">
                    {app.note}
                  </p>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Section 6: Design requirements */}
      <section
        aria-labelledby="design-requirements-heading"
        className="section-dashed-divider bg-[#101010]"
      >
        <div className="mx-auto max-w-[1320px] px-4 py-12 sm:px-6 lg:px-8">
          <SectionHeading
            id="design-requirements-heading"
            eyebrow="Chapter 1"
            title="Design requirements"
          />

          <ol className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {DESIGN_REQUIREMENTS.map((req, index) => (
              <li
                key={req}
                className="rounded-[8px] border border-[#3d3a39] bg-[#101010] p-6"
              >
                <span className="font-mono text-[12px] uppercase tracking-[0.08em] text-[#8b949e]">
                  Requirement {index + 1}
                </span>
                <p className="mt-2 text-[15px] leading-[24px] text-[#f2f2f2]">
                  {req}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </div>
  );
}
