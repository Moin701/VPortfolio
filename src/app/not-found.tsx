import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <section className="mx-auto max-w-[1320px] px-4 py-20 sm:px-6 lg:px-8">
      <div className="max-w-2xl rounded-[8px] border border-[#3d3a39] bg-[#1a1a1a] p-8">
        <p className="text-[14px] font-semibold uppercase leading-[20px] tracking-[2.52px] text-[#8b949e]">
          404 · Route Not Found
        </p>
        <h1 className="mt-4 text-[32px] font-normal leading-[38px] tracking-[-0.65px] text-[#ffffff]">
          This portfolio page does not exist.
        </h1>
        <p className="mt-3 text-[16px] leading-[26px] text-[#bdbdbd]">
          Use the navigation bar or return to the Overview page to inspect the Senior Design Project report results, methodology, discussion, team, and references.
        </p>
        <div className="mt-6">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-[6px] bg-[#00d992] px-4 py-3 text-[16px] font-semibold leading-[24px] text-[#101010] transition-colors hover:bg-[#2fd6a1]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to Overview
          </Link>
        </div>
      </div>
    </section>
  );
}
