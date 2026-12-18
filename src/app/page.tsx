import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Figure } from "@/components/figure";
import { MetricCard } from "@/components/metric-card";
import { ScopeNote } from "@/components/scope-note";
import { SectionHeading } from "@/components/section-heading";
import { StageCard } from "@/components/stage-card";
import {
  HERO_CONTENT,
  HOMEPAGE_SCOPE_NOTE,
  NAV_ITEMS,
  OVERVIEW_CORE_FINDING,
  SELECTED_OPERATING_METRICS,
  STUDY_STAGES,
} from "@/data/project";
import { REPORT_FIGURES } from "@/data/results";
import { getFigureAvailabilityMap } from "@/lib/static-assets";

export default function OverviewPage() {
  const figureAvailability = getFigureAvailabilityMap();
  const heroFigure = REPORT_FIGURES["figure-4-3"];
  const nextRoutes = NAV_ITEMS.filter((item) => item.href !== "/");

  return (
    <div>
      {/* Section 1: Project Hero */}
      <section className="bg-[#101010]">
        <div className="mx-auto max-w-[1320px] px-4 py-12 sm:px-6 lg:px-8 lg:py-14">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="text-[14px] font-semibold uppercase leading-[20px] tracking-[2.52px] text-[#8b949e]">
                {HERO_CONTENT.eyebrow}
              </p>
              <h1 className="mt-4 text-[32px] font-normal leading-[38px] tracking-[-0.65px] text-[#ffffff] sm:text-[44px] sm:leading-[48px] lg:text-[60px] lg:leading-[60px]">
                {HERO_CONTENT.title}
              </h1>
              <p className="mt-5 max-w-2xl text-[18px] font-normal leading-[28px] text-[#bdbdbd]">
                {HERO_CONTENT.supportingCopy}
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  href={HERO_CONTENT.primaryCta.href}
                  className="inline-flex items-center gap-2 rounded-[6px] bg-[#00d992] px-4 py-3 text-[16px] font-semibold leading-[24px] text-[#101010] transition-colors hover:bg-[#2fd6a1]"
                >
                  {HERO_CONTENT.primaryCta.label}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href={HERO_CONTENT.secondaryCta.href}
                  className="inline-flex items-center gap-2 rounded-[6px] border border-[#3d3a39] bg-[#101010] px-4 py-3 text-[16px] font-semibold leading-[24px] text-[#f2f2f2] transition-colors hover:bg-[#1a1a1a]"
                >
                  {HERO_CONTENT.secondaryCta.label}
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <Figure
                figure={heroFigure}
                hasStaticFile={figureAvailability[heroFigure.id]}
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Key Project Facts */}
      <section
        aria-labelledby="selected-operating-point-heading"
        className="section-dashed-divider bg-[#101010]"
      >
        <div className="mx-auto max-w-[1320px] px-4 py-12 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-[14px] font-semibold uppercase leading-[20px] tracking-[2.52px] text-[#8b949e]">
                Key Project Facts
              </p>
              <h2
                id="selected-operating-point-heading"
                className="mt-2 text-[28px] font-normal leading-[34px] tracking-[-0.7px] text-[#ffffff] sm:text-[36px] sm:leading-[40px] sm:tracking-[-0.9px]"
              >
                Selected Stage 2 operating point
              </h2>
            </div>
            <p className="rounded-full border border-[#3d3a39] bg-[#1a1a1a] px-4 py-1.5 text-[14px] font-medium text-[#f2f2f2]">
              The selected flow is a compromise, not a claimed optimum.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {SELECTED_OPERATING_METRICS.map((metric) => (
              <MetricCard key={metric.id} metric={metric} />
            ))}
          </div>
        </div>
      </section>

      {/* Section 3: Three Stages of the Study */}
      <section
        aria-labelledby="three-stages-heading"
        className="section-dashed-divider bg-[#101010]"
      >
        <div className="mx-auto max-w-[1320px] px-4 py-12 sm:px-6 lg:px-8">
          <SectionHeading
            id="three-stages-heading"
            eyebrow="Study Architecture"
            title="Three stages of the study"
            description="Each stage isolates a design decision: channel routing, mass flow rate, and nanofluid comparison."
          />

          <div className="grid gap-6 lg:grid-cols-3">
            {STUDY_STAGES.map((stage) => (
              <StageCard key={stage.stage} stage={stage} />
            ))}
          </div>
        </div>
      </section>

      {/* Section 4: Core Finding */}
      <section
        aria-labelledby="core-finding-heading"
        className="section-dashed-divider bg-[#101010]"
      >
        <div className="mx-auto max-w-[1320px] px-4 py-12 sm:px-6 lg:px-8">
          <SectionHeading
            id="core-finding-heading"
            eyebrow="Stage 1 Screening"
            title="Core finding: Staggered-Path vs Uni-Path"
          />

          <div className="grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="overflow-x-auto rounded-[8px] border border-[#3d3a39] bg-[#101010]">
                <table className="w-full min-w-full border-collapse text-left">
                  <caption className="border-b border-[#3d3a39] bg-[#1a1a1a] px-4 py-3 text-left text-[14px] font-semibold text-[#f2f2f2]">
                    {OVERVIEW_CORE_FINDING.caption}
                  </caption>
                  <thead className="bg-[#1a1a1a]">
                    <tr>
                      <th
                        scope="col"
                        className="border-b border-[#3d3a39] px-4 py-3 font-mono text-[12px] font-medium uppercase tracking-[0.06em] text-[#bdbdbd]"
                      >
                        Layout
                      </th>
                      <th
                        scope="col"
                        className="border-b border-[#3d3a39] px-4 py-3 text-right font-mono text-[12px] font-medium uppercase tracking-[0.06em] text-[#bdbdbd]"
                      >
                        Outlet temperature
                      </th>
                      <th
                        scope="col"
                        className="border-b border-[#3d3a39] px-4 py-3 text-right font-mono text-[12px] font-medium uppercase tracking-[0.06em] text-[#bdbdbd]"
                      >
                        Wall heat rate
                      </th>
                      <th
                        scope="col"
                        className="border-b border-[#3d3a39] px-4 py-3 text-right font-mono text-[12px] font-medium uppercase tracking-[0.06em] text-[#bdbdbd]"
                      >
                        Static pressure drop
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-t border-[#3d3a39]">
                      <td className="px-4 py-3 text-[14px] font-semibold text-[#f2f2f2]">
                        Uni-Path (UP)
                      </td>
                      <td className="px-4 py-3 text-right font-mono text-[14px] tabular-nums text-[#f2f2f2]">
                        339.99 K
                      </td>
                      <td className="px-4 py-3 text-right font-mono text-[14px] tabular-nums text-[#f2f2f2]">
                        614.2 W
                      </td>
                      <td className="px-4 py-3 text-right font-mono text-[14px] tabular-nums text-[#f2f2f2]">
                        54.3 kPa
                      </td>
                    </tr>
                    <tr className="border-t border-[#3d3a39] bg-[#1a1a1a]">
                      <td className="px-4 py-3 text-[14px] font-semibold text-[#ffffff]">
                        Staggered-Path (SP)
                      </td>
                      <td className="px-4 py-3 text-right font-mono text-[14px] tabular-nums text-[#ffffff]">
                        351.43 K
                      </td>
                      <td className="px-4 py-3 text-right font-mono text-[14px] tabular-nums text-[#ffffff]">
                        956.1 W
                      </td>
                      <td className="px-4 py-3 text-right font-mono text-[14px] tabular-nums text-[#ffffff]">
                        28.9 kPa
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            <div className="space-y-4 lg:col-span-5">
              <div className="rounded-[8px] border border-[#3d3a39] bg-[#101010] p-6">
                <h3 className="text-[18px] font-semibold leading-[26px] text-[#ffffff]">
                  Why SP was selected
                </h3>
                <p className="mt-2 text-[16px] leading-[26px] text-[#bdbdbd]">
                  {OVERVIEW_CORE_FINDING.explanation}
                </p>
              </div>
              <div className="rounded-[8px] border border-[#3d3a39] bg-[#1a1a1a] p-5">
                <p className="font-mono text-[12px] uppercase tracking-[0.08em] text-[#8b949e]">
                  Dual-Path (DP) Reference Note
                </p>
                <p className="mt-2 text-[14px] leading-[22px] text-[#bdbdbd]">
                  {OVERVIEW_CORE_FINDING.dpReferenceNote}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 5: Prominent Scope / Interpretation Note */}
      <section aria-labelledby="scope-note-heading" className="green-divider-band">
        <div className="mx-auto max-w-[1320px] px-4 py-10 sm:px-6 lg:px-8">
          <h2 id="scope-note-heading" className="sr-only">
            Important scope note
          </h2>
          <ScopeNote
            title="Important scope note"
            body={HOMEPAGE_SCOPE_NOTE}
            emphasis="green"
          />
        </div>
      </section>

      {/* Section 6: Next-Page Links */}
      <section aria-labelledby="explore-sections-heading" className="bg-[#101010]">
        <div className="mx-auto max-w-[1320px] px-4 py-12 sm:px-6 lg:px-8">
          <SectionHeading
            id="explore-sections-heading"
            eyebrow="Portfolio Sections"
            title="Explore the complete report"
          />

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {nextRoutes.map((route) => (
              <Link
                key={route.href}
                href={route.href}
                className="card-hover-glow group flex flex-col justify-between rounded-[8px] border border-[#3d3a39] bg-[#101010] p-6 transition-colors hover:border-[#2fd6a1]"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-[20px] font-semibold leading-[28px] text-[#ffffff]">
                      {route.label}
                    </h3>
                    <ArrowRight
                      aria-hidden="true"
                      className="h-4 w-4 text-[#2fd6a1] transition-transform group-hover:translate-x-0.5"
                    />
                  </div>
                  <p className="mt-2 text-[14px] leading-[22px] text-[#bdbdbd]">
                    {route.summary}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
