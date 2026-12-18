import type { ReactNode } from "react";

interface PageHeadingProps {
  eyebrow: string;
  title: string;
  description: string;
  badge?: string;
  children?: ReactNode;
}

export function PageHeading({
  eyebrow,
  title,
  description,
  badge,
  children,
}: PageHeadingProps) {
  return (
    <section className="border-b border-[#3d3a39] bg-[#101010]">
      <div className="mx-auto max-w-[1320px] px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center gap-3">
          <p className="text-[14px] font-semibold uppercase leading-[20px] tracking-[2.52px] text-[#8b949e]">
            {eyebrow}
          </p>
          {badge && (
            <span className="inline-flex items-center rounded-full border border-[#3d3a39] bg-[#101010] px-3 py-1 font-mono text-[12px] font-medium text-[#f2f2f2]">
              {badge}
            </span>
          )}
        </div>
        <h1 className="mt-4 max-w-4xl text-[32px] font-normal leading-[38px] tracking-[-0.65px] text-[#ffffff] md:text-[44px] md:leading-[48px] lg:text-[48px] lg:leading-[52px]">
          {title}
        </h1>
        <p className="mt-4 max-w-3xl text-[18px] font-normal leading-[28px] text-[#bdbdbd]">
          {description}
        </p>
        {children && <div className="mt-6">{children}</div>}
      </div>
    </section>
  );
}
