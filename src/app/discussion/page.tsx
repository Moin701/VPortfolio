import type { Metadata } from "next";
import { ContradictionsList } from "@/components/contradictions-list";
import { DataTable, type TableColumn } from "@/components/data-table";
import { PageHeading } from "@/components/page-heading";
import { ScopeNote } from "@/components/scope-note";
import { SectionHeading } from "@/components/section-heading";
import {
  CONCLUSIONS,
  CONTRADICTIONS,
  FUTURE_WORK,
  LIMITATIONS,
  OPERATING_REGIONS,
  SCALING_EXPONENTS,
} from "@/data/results";
import type { OperatingRegionRow, ScalingRow } from "@/types/project";

export const metadata: Metadata = {
  title: "Discussion",
  description:
    "Physical interpretation of thermal and hydraulic trends, power-law scaling exponents, operating regions, eight data contradictions, limitations, future work, and conclusions.",
};

const scalingColumns: TableColumn<ScalingRow>[] = [
  {
    key: "quantity",
    header: "Quantity",
    render: (row) => (
      <span className="font-semibold text-[#ffffff]">{row.quantity}</span>
    ),
  },
  {
    key: "valueAt02Lpm",
    header: "Value at 0.2 LPM",
    align: "right",
    mono: true,
    render: (row) => row.valueAt02Lpm,
  },
  {
    key: "valueAt09Lpm",
    header: "Value at 0.9 LPM",
    align: "right",
    mono: true,
    render: (row) => row.valueAt09Lpm,
  },
  {
    key: "exponentN",
    header: "Exponent n",
    align: "right",
    mono: true,
    render: (row) => (
      <span className="font-semibold text-[#00d992]">{row.exponentN}</span>
    ),
  },
];

const regionColumns: TableColumn<OperatingRegionRow>[] = [
  {
    key: "region",
    header: "Region",
    render: (row) => (
      <span className="font-semibold text-[#ffffff]">{row.region}</span>
    ),
  },
  {
    key: "flowLpm",
    header: "Flow (LPM)",
    align: "right",
    mono: true,
    render: (row) => row.flowLpm,
  },
  {
    key: "massFlowKgPerS",
    header: "Mass flow (kg/s)",
    align: "right",
    mono: true,
    render: (row) => row.massFlowKgPerS,
  },
  {
    key: "outletTempK",
    header: "Tout (K)",
    align: "right",
    mono: true,
    render: (row) => row.outletTempK,
  },
  {
    key: "wallHeatRateW",
    header: "Qw (W)",
    align: "right",
    mono: true,
    render: (row) => row.wallHeatRateW,
  },
  {
    key: "pressureDropKpa",
    header: "ΔP (kPa)",
    align: "right",
    mono: true,
    render: (row) => row.pressureDropKpa,
  },
  {
    key: "hydraulicPowerW",
    header: "Phyd (W)",
    align: "right",
    mono: true,
    render: (row) => row.hydraulicPowerW,
  },
];

export default function DiscussionPage() {
  return (
    <div>
      <PageHeading
        eyebrow="Chapter 7, Chapter 8 & Chapter 9"
        title="Discussion, contradictions, limitations, and conclusions"
        description="Interpretation of the thermal and hydraulic behaviour, flow-rate scaling exponents, operating regions, all eight contradictions documented in the report, limitations, future work, and conclusions."
      />

      {/* Sections 1, 2, 3: Physical behaviour */}
      <section aria-labelledby="physical-trends-heading" className="bg-[#101010]">
        <div className="mx-auto max-w-[1320px] px-4 py-12 sm:px-6 lg:px-8">
          <SectionHeading
            id="physical-trends-heading"
            eyebrow="Chapter 7"
            title="Thermal and hydraulic behaviour across flow rates"
          />

          <div className="grid gap-6 lg:grid-cols-3">
            <article className="rounded-[8px] border border-[#3d3a39] bg-[#101010] p-6">
              <p className="font-mono text-[12px] uppercase tracking-[0.08em] text-[#8b949e]">
                Section 7.1
              </p>
              <h3 className="mt-2 text-[20px] font-semibold text-[#ffffff]">
                Temperature behaviour
              </h3>
              <p className="mt-3 text-[15px] leading-[24px] text-[#bdbdbd]">
                At 0.2 LPM the outlet reaches 353.2 K, within 20 K of the 373 K wall temperature; the coolant is almost saturated with heat and the last part of the channel does little work. At 0.9 LPM the outlet is 340.7 K and the wall heat rate is 2,719 W. The outlet-temperature curve flattens above 0.7 LPM, with a decrease of less than 1 K per step.
              </p>
            </article>

            <article className="rounded-[8px] border border-[#3d3a39] bg-[#101010] p-6">
              <p className="font-mono text-[12px] uppercase tracking-[0.08em] text-[#8b949e]">
                Section 7.2
              </p>
              <h3 className="mt-2 text-[20px] font-semibold text-[#ffffff]">
                Wall heat behaviour
              </h3>
              <p className="mt-3 text-[15px] leading-[24px] text-[#bdbdbd]">
                The wall heat rate rises with flow because the coolant remains colder for a longer part of the path and the average wall-to-coolant temperature difference is larger. Added heat per step falls from 316 W at the first step to 249 W at the last step, a fall of about 21%.
              </p>
            </article>

            <article className="rounded-[8px] border border-[#3d3a39] bg-[#101010] p-6">
              <p className="font-mono text-[12px] uppercase tracking-[0.08em] text-[#8b949e]">
                Section 7.3
              </p>
              <h3 className="mt-2 text-[20px] font-semibold text-[#ffffff]">
                Pressure and pumping trade-off
              </h3>
              <p className="mt-3 text-[15px] leading-[24px] text-[#bdbdbd]">
                Static pressure drop increases from 21.6 kPa to 194.0 kPa and hydraulic power grows even faster. Added heat per added watt of hydraulic power falls from about 2,583 W/W to about 335 W/W. The highest heat rate is not automatically the best operating point because the final steps give little additional heat for much more pumping effort.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* Section 4: Flow-rate scaling */}
      <section
        aria-labelledby="scaling-heading"
        className="section-dashed-divider bg-[#101010]"
      >
        <div className="mx-auto max-w-[1320px] px-4 py-12 sm:px-6 lg:px-8">
          <SectionHeading
            id="scaling-heading"
            eyebrow="Section 7.6"
            title="Flow-rate scaling"
          />

          <div className="grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <DataTable
                caption="Table 7.1: Exponents of the flow-rate dependence (0.2 to 0.9 LPM)"
                columns={scalingColumns}
                rows={SCALING_EXPONENTS}
                getRowKey={(row) => row.quantity}
              />
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-[8px] border border-[#3d3a39] bg-[#1a1a1a] p-6">
                <p className="font-mono text-[15px] font-semibold text-[#ffffff]">
                  (quantity) ∝ ṁⁿ
                </p>
                <p className="mt-3 text-[15px] leading-[24px] text-[#bdbdbd]">
                  The exponent <span className="font-mono text-[#f2f2f2]">n</span> is calculated from <span className="font-mono text-[#f2f2f2]">(quantity) ∝ ṁⁿ</span> using the first (0.2 LPM) and last (0.9 LPM) flow-rate values. Wall heat rate grows with an exponent below one (0.82); pressure drop grows faster than flow (1.46); and hydraulic power grows faster still (2.46). The data do not locate an exact limiting flow.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 5: Three operating regions */}
      <section
        aria-labelledby="operating-regions-heading"
        className="section-dashed-divider bg-[#101010]"
      >
        <div className="mx-auto max-w-[1320px] px-4 py-12 sm:px-6 lg:px-8">
          <SectionHeading
            id="operating-regions-heading"
            eyebrow="Section 7.7"
            title="Three operating regions"
          />

          <DataTable
            caption="Table 7.2: Three regions of the flow rate (SP layout, EG+DW)"
            columns={regionColumns}
            rows={OPERATING_REGIONS}
            getRowKey={(row) => row.region}
            isRowHighlighted={(row) => row.region === "Selected"}
          />

          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {OPERATING_REGIONS.map((region) => (
              <div
                key={region.region}
                className={`rounded-[8px] bg-[#101010] p-5 ${
                  region.region === "Selected"
                    ? "border-2 border-[#00d992]"
                    : "border border-[#3d3a39]"
                }`}
              >
                <p className="font-mono text-[12px] uppercase tracking-[0.08em] text-[#8b949e]">
                  {region.region} ({region.flowLpm} LPM)
                </p>
                <p className="mt-2 text-[14px] leading-[22px] text-[#f2f2f2]">
                  {region.interpretation}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 6: Relevance to CPU cooling and data centres */}
      <section
        aria-labelledby="cpu-datacentre-heading"
        className="section-dashed-divider bg-[#101010]"
      >
        <div className="mx-auto max-w-[1320px] px-4 py-12 sm:px-6 lg:px-8">
          <SectionHeading
            id="cpu-datacentre-heading"
            eyebrow="Section 7.5"
            title="Relevance to CPU cooling and data centres"
          />

          <div className="grid gap-6 lg:grid-cols-12">
            <div className="rounded-[8px] border border-[#3d3a39] bg-[#101010] p-6 lg:col-span-7">
              <p className="text-[16px] leading-[26px] text-[#bdbdbd]">
                At 0.4 LPM the heat sink requires a head of about 5.5 m and 0.39 W of hydraulic power; moving to 0.9 LPM raises the head to about 18 m and hydraulic power to 2.9 W for about 94% more wall heat transfer. A higher-power chip may require higher flow or a higher outlet temperature, and in a data centre this pumping cost is multiplied across processors.
              </p>
            </div>
            <div className="lg:col-span-5">
              <ScopeNote
                title="Bounded interpretation"
                body="The project did not run a data-centre simulation and does not establish a general data-centre design result. Discussion is limited to what the single heat-sink simulations show."
              />
            </div>
          </div>
        </div>
      </section>

      {/* Section 7: Contradictions in the data */}
      <section
        aria-labelledby="contradictions-heading"
        className="green-divider-band"
      >
        <div className="mx-auto max-w-[1320px] px-4 py-12 sm:px-6 lg:px-8">
          <SectionHeading
            id="contradictions-heading"
            eyebrow="Chapter 8 · Table 8.1"
            title="Contradictions in the data"
          />

          <ContradictionsList items={CONTRADICTIONS} />
        </div>
      </section>

      {/* Section 8 & 9: Limitations & Future Work */}
      <section
        aria-labelledby="limitations-heading"
        className="bg-[#101010]"
      >
        <div className="mx-auto max-w-[1320px] px-4 py-12 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <SectionHeading
                id="limitations-heading"
                eyebrow="Section 8.4"
                title="Explicit study limitations"
              />
              <ol className="space-y-3">
                {LIMITATIONS.map((limitation, index) => (
                  <li
                    key={limitation}
                    className="flex items-start gap-4 rounded-[8px] border border-[#3d3a39] bg-[#1a1a1a] p-5"
                  >
                    <span className="font-mono text-[13px] font-semibold text-[#00d992]">
                      L{index + 1}
                    </span>
                    <p className="text-[15px] leading-[24px] text-[#f2f2f2]">
                      {limitation}
                    </p>
                  </li>
                ))}
              </ol>
            </div>

            <div className="lg:col-span-5">
              <SectionHeading
                id="future-work-heading"
                eyebrow="Section 9.1"
                title="Future work"
              />
              <ol className="space-y-3">
                {FUTURE_WORK.map((item, index) => (
                  <li
                    key={item}
                    className="flex items-start gap-4 rounded-[8px] border border-[#3d3a39] bg-[#101010] p-5"
                  >
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-[6px] border border-[#3d3a39] bg-[#1a1a1a] font-mono text-[13px] font-semibold text-[#ffffff]">
                      {index + 1}
                    </span>
                    <p className="text-[15px] leading-[24px] text-[#bdbdbd]">
                      {item}
                    </p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* Section 10: Conclusion */}
      <section
        aria-labelledby="conclusion-heading"
        className="section-dashed-divider bg-[#101010]"
      >
        <div className="mx-auto max-w-[1320px] px-4 py-12 sm:px-6 lg:px-8">
          <SectionHeading
            id="conclusion-heading"
            eyebrow="Chapter 9"
            title="Conclusions"
          />

          <ol className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {CONCLUSIONS.map((conclusion, index) => (
              <li
                key={conclusion}
                className="rounded-[8px] border border-[#3d3a39] bg-[#101010] p-6"
              >
                <span className="font-mono text-[12px] uppercase tracking-[0.08em] text-[#00d992]">
                  Conclusion 0{index + 1}
                </span>
                <p className="mt-2 text-[15px] leading-[24px] text-[#f2f2f2]">
                  {conclusion}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </div>
  );
}
