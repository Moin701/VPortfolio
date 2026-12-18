import type { StudyStageSummary } from "@/types/project";

interface StageCardProps {
  stage: StudyStageSummary;
}

export function StageCard({ stage }: StageCardProps) {
  return (
    <article className="card-hover-glow flex h-full flex-col justify-between rounded-[8px] border border-[#3d3a39] bg-[#101010] p-6">
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-[14px] font-semibold uppercase leading-[20px] tracking-[2.52px] text-[#8b949e]">
            {stage.stage}
          </span>
          <span className="rounded-full border border-[#3d3a39] bg-[#101010] px-3 py-1 font-mono text-[12px] text-[#f2f2f2]">
            {stage.scopeTag}
          </span>
        </div>
        <h3 className="mt-4 text-[20px] font-semibold leading-[28px] text-[#ffffff]">
          {stage.title}
        </h3>
        <p className="mt-2 text-[16px] leading-[26px] text-[#bdbdbd]">
          {stage.description}
        </p>
      </div>
    </article>
  );
}
