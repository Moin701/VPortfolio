import Link from "next/link";
import { NAV_ITEMS, SITE_IDENTITY } from "@/data/project";

export function SiteFooter() {
  return (
    <footer className="section-dashed-divider bg-[#101010]">
      <div className="mx-auto max-w-[1320px] px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-12">
          <div className="space-y-2 md:col-span-6">
            <p className="font-mono text-[12px] font-medium uppercase tracking-[0.14em] text-[#8b949e]">
              {SITE_IDENTITY.courseCode}
            </p>
            <p className="text-[16px] font-semibold leading-[24px] text-[#f2f2f2]">
              {SITE_IDENTITY.fullTitle}
            </p>
            <div className="pt-2 text-[14px] leading-[22px] text-[#bdbdbd]">
              <p>{SITE_IDENTITY.academicYear}</p>
              <p>{SITE_IDENTITY.department}</p>
              <p className="text-[#8b949e]">{SITE_IDENTITY.university}</p>
            </div>
          </div>

          <div className="md:col-span-6">
            <p className="mb-3 text-[12px] font-semibold uppercase tracking-[2.52px] text-[#8b949e]">
              Portfolio Routes
            </p>
            <nav aria-label="Footer navigation" className="grid grid-cols-2 gap-2 sm:grid-cols-3">
              {NAV_ITEMS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="rounded-[6px] border border-transparent py-1.5 text-[14px] leading-[20px] text-[#bdbdbd] transition-colors hover:text-[#ffffff]"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>
        </div>
      </div>
    </footer>
  );
}
