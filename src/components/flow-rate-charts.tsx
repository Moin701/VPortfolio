"use client";

import { useSyncExternalStore } from "react";
import {
  CartesianGrid,
  Line,
  LineChart,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import type { StageTwoRow } from "@/types/project";

interface FlowRateChartsProps {
  data: StageTwoRow[];
}

interface ChartPoint {
  flowLpm: number;
  massFlowKgPerS: number;
  outletTempK: number;
  outletTempApproximate?: boolean;
  wallHeatRateW: number;
  pressureDropKpa: number;
  pressureDropPa: number;
  hydraulicPowerW: number;
  selectedCompromise?: boolean;
}

interface CustomDotProps {
  cx?: number;
  cy?: number;
  payload?: ChartPoint;
  highlightApproximate?: boolean;
}

function CustomPointDot({
  cx,
  cy,
  payload,
  highlightApproximate = false,
}: CustomDotProps) {
  if (typeof cx !== "number" || typeof cy !== "number" || !payload) {
    return null;
  }

  if (payload.selectedCompromise) {
    return (
      <g>
        <circle
          cx={cx}
          cy={cy}
          r={7}
          fill="#00d992"
          stroke="#101010"
          strokeWidth={2}
        />
      </g>
    );
  }

  if (highlightApproximate && payload.outletTempApproximate) {
    return (
      <circle
        cx={cx}
        cy={cy}
        r={5}
        fill="#101010"
        stroke="#f2f2f2"
        strokeWidth={2}
      />
    );
  }

  return (
    <circle
      cx={cx}
      cy={cy}
      r={4}
      fill="#f2f2f2"
      stroke="#101010"
      strokeWidth={1.5}
    />
  );
}

interface TooltipPayloadEntry {
  payload?: ChartPoint;
}

interface CustomTooltipProps {
  active?: boolean;
  payload?: TooltipPayloadEntry[];
  metric: "outletTemp" | "wallHeat" | "pressureDrop" | "hydraulicPower";
}

function StageTwoTooltip({ active, payload, metric }: CustomTooltipProps) {
  const point = payload?.[0]?.payload;
  if (!active || !point) return null;

  let valueLine = "";
  if (metric === "outletTemp") {
    valueLine = `${point.outletTempK.toFixed(2)} K${
      point.outletTempApproximate ? " (approximate)" : ""
    }`;
  } else if (metric === "wallHeat") {
    valueLine = `${point.wallHeatRateW.toLocaleString("en-US", {
      minimumFractionDigits: 1,
      maximumFractionDigits: 1,
    })} W`;
  } else if (metric === "pressureDrop") {
    valueLine = `${point.pressureDropKpa.toFixed(2)} kPa (${point.pressureDropPa.toLocaleString(
      "en-US"
    )} Pa)`;
  } else {
    valueLine = `${point.hydraulicPowerW.toFixed(3)} W`;
  }

  return (
    <div className="rounded-[6px] border border-[#3d3a39] bg-[#1a1a1a] px-3 py-2 text-[12px] leading-[18px] text-[#f2f2f2]">
      <p className="font-mono font-semibold text-[#ffffff]">
        {point.flowLpm.toFixed(1)} LPM ({point.massFlowKgPerS.toFixed(6)} kg/s)
      </p>
      <p className="mt-1 font-mono text-[#f2f2f2]">{valueLine}</p>
      {point.selectedCompromise && (
        <p className="mt-1 font-medium text-[#00d992]">
          Selected operating compromise
        </p>
      )}
    </div>
  );
}

const emptySubscribe = () => () => {};

export function FlowRateCharts({ data }: FlowRateChartsProps) {
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  const chartData: ChartPoint[] = data.map((row) => ({
    flowLpm: row.flowLpm,
    massFlowKgPerS: row.massFlowKgPerS,
    outletTempK: row.outletTempK,
    outletTempApproximate: row.outletTempApproximate,
    wallHeatRateW: row.wallHeatRateW,
    pressureDropKpa: Number((row.pressureDropPa / 1000).toFixed(3)),
    pressureDropPa: row.pressureDropPa,
    hydraulicPowerW: row.hydraulicPowerW,
    selectedCompromise: row.selectedCompromise,
  }));

  const panels = [
    {
      id: "outlet-temp",
      title: "Outlet temperature vs flow rate",
      yLabel: "Outlet T (K)",
      dataKey: "outletTempK" as const,
      domain: [338, 355] as [number, number],
      metric: "outletTemp" as const,
      highlightApproximate: true,
      summary:
        "Outlet temperature falls from 353.22 K at 0.2 LPM to 340.75 K at 0.9 LPM and flattens above 0.7 LPM. The 0.3 LPM value (348.31 K) is marked approximate in the report.",
    },
    {
      id: "wall-heat",
      title: "Wall heat transfer rate vs flow rate",
      yLabel: "Wall heat Qw (W)",
      dataKey: "wallHeatRateW" as const,
      domain: [600, 2900] as [number, number],
      metric: "wallHeat" as const,
      highlightApproximate: false,
      summary:
        "Wall heat transfer rate rises from 789.6 W at 0.2 LPM to 2,719.2 W at 0.9 LPM, reaching 1,401.5 W at the selected 0.4 LPM compromise.",
    },
    {
      id: "pressure-drop",
      title: "Static pressure drop vs flow rate",
      yLabel: "Static ΔP (kPa)",
      dataKey: "pressureDropKpa" as const,
      domain: [0, 210] as [number, number],
      metric: "pressureDrop" as const,
      highlightApproximate: false,
      summary:
        "Static pressure drop rises faster than flow rate, from 21.57 kPa (21,567 Pa) at 0.2 LPM to 193.95 kPa (193,952 Pa) at 0.9 LPM. At 0.4 LPM, ΔP is 58.86 kPa (58,861 Pa).",
    },
    {
      id: "hydraulic-power",
      title: "Hydraulic power vs flow rate",
      yLabel: "Hydraulic power Phyd (W)",
      dataKey: "hydraulicPowerW" as const,
      domain: [0, 3.2] as [number, number],
      metric: "hydraulicPower" as const,
      highlightApproximate: false,
      summary:
        "Hydraulic pumping power increases steeply from 0.072 W at 0.2 LPM to 2.909 W at 0.9 LPM. At the selected 0.4 LPM compromise, hydraulic power is 0.392 W.",
    },
  ];

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-4 rounded-[8px] border border-[#3d3a39] bg-[#1a1a1a] px-4 py-3 text-[13px] text-[#bdbdbd]">
        <span className="inline-flex items-center gap-2 text-[#f2f2f2]">
          <span
            aria-hidden="true"
            className="h-3 w-3 rounded-full bg-[#00d992]"
          />
          <span>0.4 LPM — Selected operating compromise</span>
        </span>
        <span className="inline-flex items-center gap-2 text-[#f2f2f2]">
          <span
            aria-hidden="true"
            className="h-3 w-3 rounded-full border-2 border-[#f2f2f2] bg-[#101010]"
          />
          <span>0.3 LPM — Approximate outlet temperature (348.31* K)</span>
        </span>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {panels.map((panel) => (
          <article
            key={panel.id}
            className="rounded-[8px] border border-[#3d3a39] bg-[#101010] p-5"
          >
            <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="text-[18px] font-semibold leading-[26px] text-[#ffffff]">
                {panel.title}
              </h3>
              <span className="font-mono text-[12px] text-[#8b949e]">
                x: Flow rate (LPM) · y: {panel.yLabel}
              </span>
            </div>

            <div className="h-[270px] w-full">
              {mounted ? (
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart
                    data={chartData}
                    margin={{ top: 12, right: 16, left: 4, bottom: 18 }}
                  >
                    <CartesianGrid stroke="#3d3a39" strokeDasharray="3 3" />
                    <XAxis
                      dataKey="flowLpm"
                      stroke="#8b949e"
                      tick={{ fill: "#8b949e", fontSize: 12 }}
                      label={{
                        value: "Flow rate (LPM)",
                        position: "insideBottom",
                        offset: -10,
                        fill: "#bdbdbd",
                        fontSize: 12,
                      }}
                    />
                    <YAxis
                      stroke="#8b949e"
                      domain={panel.domain}
                      tick={{ fill: "#8b949e", fontSize: 12 }}
                      width={58}
                      label={{
                        value: panel.yLabel,
                        angle: -90,
                        position: "insideLeft",
                        offset: 6,
                        style: { textAnchor: "middle", fill: "#bdbdbd", fontSize: 12 },
                      }}
                    />
                    <Tooltip
                      content={<StageTwoTooltip metric={panel.metric} />}
                      cursor={{ stroke: "#3d3a39", strokeDasharray: "3 3" }}
                    />
                    <ReferenceLine
                      x={0.4}
                      stroke="#00d992"
                      strokeDasharray="4 4"
                      strokeOpacity={0.7}
                    />
                    <Line
                      type="monotone"
                      dataKey={panel.dataKey}
                      stroke="#2fd6a1"
                      strokeWidth={2}
                      isAnimationActive={false}
                      dot={(props) => (
                        <CustomPointDot
                          key={`dot-${panel.id}-${props.index}`}
                          cx={props.cx}
                          cy={props.cy}
                          payload={props.payload}
                          highlightApproximate={panel.highlightApproximate}
                        />
                      )}
                      activeDot={{ r: 6, fill: "#00d992", stroke: "#101010" }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              ) : (
                <div className="flex h-full items-center justify-center rounded-[6px] border border-[#3d3a39] bg-[#1a1a1a] font-mono text-[12px] text-[#8b949e]">
                  Loading interactive chart...
                </div>
              )}
            </div>

            <p className="mt-3 text-[13px] leading-[20px] text-[#bdbdbd]">
              {panel.summary}
            </p>
          </article>
        ))}
      </div>
    </div>
  );
}
