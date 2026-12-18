"use client";

import { useSyncExternalStore } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import type { StageThreeChartPoint } from "@/types/project";

interface StageThreeChartProps {
  data: StageThreeChartPoint[];
}

const emptySubscribe = () => () => {};

export function StageThreeChart({ data }: StageThreeChartProps) {
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-[8px] border border-[#3d3a39] bg-[#1a1a1a] px-4 py-3 text-[13px] text-[#bdbdbd]">
        <span className="font-mono text-[#f2f2f2]">
          Stage 3 only · Nominal 0.4 LPM · 0.01 vol% · Zero-based y-axes
        </span>
        <div className="flex items-center gap-4">
          <span className="inline-flex items-center gap-2 text-[#f2f2f2]">
            <span aria-hidden="true" className="h-3 w-3 rounded-[2px] bg-[#00d992]" />
            EG+DW+GA
          </span>
          <span className="inline-flex items-center gap-2 text-[#f2f2f2]">
            <span aria-hidden="true" className="h-3 w-3 rounded-[2px] bg-[#bdbdbd]" />
            EG+DW+GO
          </span>
        </div>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {data.map((item) => {
          const singleMetricRows = [
            { variant: "EG+DW+GA", value: item.ga },
            { variant: "EG+DW+GO", value: item.go },
          ];
          return (
            <article
              key={item.metric}
              className="rounded-[8px] border border-[#3d3a39] bg-[#101010] p-4"
            >
              <div className="mb-2 flex items-baseline justify-between gap-2">
                <h3 className="text-[15px] font-semibold text-[#ffffff]">
                  {item.metric}
                </h3>
                <span className="font-mono text-[12px] text-[#8b949e]">
                  {item.unit}
                </span>
              </div>

              <div className="h-[190px] w-full">
                {mounted ? (
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                      data={singleMetricRows}
                      margin={{ top: 10, right: 12, left: 0, bottom: 4 }}
                    >
                      <CartesianGrid stroke="#3d3a39" strokeDasharray="3 3" />
                      <XAxis
                        dataKey="variant"
                        stroke="#8b949e"
                        tick={{ fill: "#bdbdbd", fontSize: 11 }}
                      />
                      <YAxis
                        domain={[0, "auto"]}
                        stroke="#8b949e"
                        tick={{ fill: "#8b949e", fontSize: 11 }}
                        width={54}
                      />
                      <Tooltip
                        formatter={(val) => [`${val} ${item.unit}`, item.metric]}
                        contentStyle={{
                          backgroundColor: "#1a1a1a",
                          borderColor: "#3d3a39",
                          borderRadius: "6px",
                          color: "#f2f2f2",
                          fontSize: "12px",
                        }}
                      />
                      <Bar
                        dataKey="value"
                        isAnimationActive={false}
                        radius={[4, 4, 0, 0]}
                        fill="#00d992"
                      />
                    </BarChart>
                  </ResponsiveContainer>
                ) : (
                  <div className="flex h-full items-center justify-center rounded-[6px] border border-[#3d3a39] bg-[#1a1a1a] font-mono text-[12px] text-[#8b949e]">
                    Loading chart...
                  </div>
                )}
              </div>

              <p className="mt-2 font-mono text-[12px] text-[#bdbdbd]">
                GA: {item.ga} {item.unit} · GO: {item.go} {item.unit}
              </p>
            </article>
          );
        })}
      </div>
    </div>
  );
}
