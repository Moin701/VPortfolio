"use client";

import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import type { ContradictionItem } from "@/types/project";

interface ContradictionsListProps {
  items: ContradictionItem[];
}

export function ContradictionsList({ items }: ContradictionsListProps) {
  const [expandedSet, setExpandedSet] = useState<Record<number, boolean>>(() =>
    Object.fromEntries(items.map((item) => [item.number, true]))
  );

  function toggleItem(num: number) {
    setExpandedSet((prev) => ({
      ...prev,
      [num]: !prev[num],
    }));
  }

  function setAll(open: boolean) {
    setExpandedSet(Object.fromEntries(items.map((item) => [item.number, open])));
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-[14px] text-[#bdbdbd]">
          All eight contradictions from Chapter 8 are listed below with observation, relevance, and report treatment.
        </p>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setAll(true)}
            className="rounded-[6px] border border-[#3d3a39] bg-[#101010] px-3 py-1.5 text-[13px] font-medium text-[#f2f2f2] transition-colors hover:bg-[#1a1a1a]"
          >
            Expand all
          </button>
          <button
            type="button"
            onClick={() => setAll(false)}
            className="rounded-[6px] border border-[#3d3a39] bg-[#101010] px-3 py-1.5 text-[13px] font-medium text-[#bdbdbd] transition-colors hover:bg-[#1a1a1a] hover:text-[#f2f2f2]"
          >
            Collapse all
          </button>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {items.map((item) => {
          const isOpen = expandedSet[item.number] ?? true;
          const panelId = `contradiction-panel-${item.number}`;

          return (
            <article
              key={item.number}
              className="rounded-[8px] border border-[#3d3a39] bg-[#101010]"
            >
              <h3>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => toggleItem(item.number)}
                  className="flex w-full items-center justify-between gap-4 p-5 text-left transition-colors hover:bg-[#1a1a1a]/60"
                >
                  <span className="flex items-baseline gap-3">
                    <span className="font-mono text-[13px] font-semibold text-[#00d992]">
                      #{item.number}
                    </span>
                    <span className="text-[18px] font-semibold leading-[24px] text-[#ffffff]">
                      {item.title}
                    </span>
                  </span>
                  {isOpen ? (
                    <ChevronUp className="h-4 w-4 shrink-0 text-[#8b949e]" aria-hidden="true" />
                  ) : (
                    <ChevronDown className="h-4 w-4 shrink-0 text-[#8b949e]" aria-hidden="true" />
                  )}
                </button>
              </h3>

              {isOpen && (
                <div
                  id={panelId}
                  className="space-y-3 border-t border-[#3d3a39] px-5 py-4 text-[14px] leading-[22px]"
                >
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#8b949e]">
                      Observation
                    </p>
                    <p className="mt-1 text-[#f2f2f2]">{item.observation}</p>
                  </div>
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#8b949e]">
                      Why it matters
                    </p>
                    <p className="mt-1 text-[#bdbdbd]">{item.whyItMatters}</p>
                  </div>
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#8b949e]">
                      How it is treated
                    </p>
                    <p className="mt-1 text-[#f2f2f2]">{item.howItIsTreated}</p>
                  </div>
                </div>
              )}
            </article>
          );
        })}
      </div>
    </div>
  );
}
