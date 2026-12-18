import type { MetricCardData } from "@/types/project";

interface MetricCardProps {
  metric: MetricCardData;
}

export function MetricCard({ metric }: MetricCardProps) {
  return (
    <div
      className={`card-hover-glow rounded-[8px] bg-[#101010] p-6 ${
        metric.highlighted
          ? "border-2 border-[#00d992]"
          : "border border-[#3d3a39]"
      }`}
    >
      <div className="flex items-start justify-between gap-2">
        <p className="font-mono text-[26px] font-semibold leading-[32px] tracking-[-0.02em] text-[#ffffff]">
          {metric.value}
        </p>
        {metric.highlighted && (
          <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[#3d3a39] bg-[#101010] px-3 py-1 text-[12px] font-medium text-[#f2f2f2]">
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[#00d992]" />
            Selected
          </span>
        )}
      </div>
      <p className="mt-2 text-[14px] font-semibold leading-[20px] text-[#f2f2f2]">
        {metric.label}
      </p>
      {metric.context && (
        <p className="mt-1 font-mono text-[12px] leading-[18px] text-[#8b949e]">
          {metric.context}
        </p>
      )}
    </div>
  );
}
