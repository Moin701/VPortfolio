import type { Metadata } from "next";
import { PageHeading } from "@/components/page-heading";
import { REFERENCES } from "@/data/references";

export const metadata: Metadata = {
  title: "References",
  description:
    "Complete 17-entry bibliography cited in the Senior Design Project report on serpentine microchannel heat sinks and nanofluids.",
};

export default function ReferencesPage() {
  return (
    <div>
      <PageHeading
        eyebrow="Bibliography"
        title="References"
        description="Complete 17-entry reference list preserved verbatim from the Senior Design Project report."
      />

      <section aria-labelledby="references-list-heading" className="bg-[#101010]">
        <div className="mx-auto max-w-[1320px] px-4 py-12 sm:px-6 lg:px-8">
          <h2 id="references-list-heading" className="sr-only">
            Cited literature
          </h2>

          <ol className="space-y-3">
            {REFERENCES.map((ref) => (
              <li
                key={ref.number}
                className="flex items-start gap-4 rounded-[8px] border border-[#3d3a39] bg-[#101010] p-5"
              >
                <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-[6px] border border-[#3d3a39] bg-[#1a1a1a] font-mono text-[12px] font-semibold text-[#00d992]">
                  {ref.number}
                </span>
                <p className="text-[15px] leading-[24px] text-[#f2f2f2]">
                  {ref.citation}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </div>
  );
}
