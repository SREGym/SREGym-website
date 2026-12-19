"use client";

import React from "react";
import { cn } from "@/lib/utils";
import {
  Bar,
  BarChart,
  XAxis,
  YAxis,
  LabelList,
  ResponsiveContainer,
} from "recharts";
import {
  formatTokenCount,
  parseTokenCount,
  RankedRunEntry,
  THIRD_PARTY_SUBMISSION_NOTE,
} from "@/lib/leaderboard-data";

const metricTabs = [
  { key: "e2ePct", label: "E2E (%)", suffix: "%" },
  { key: "diagPct", label: "Diag. (%)", suffix: "%" },
  { key: "mitPct", label: "Mit. (%)", suffix: "%" },
  { key: "ttdSeconds", label: "TTD (s)", suffix: "s" },
  { key: "ttmSeconds", label: "TTM (s)", suffix: "s" },
  { key: "tokens", label: "Tokens", suffix: "" },
] as const;

type MetricKey = (typeof metricTabs)[number]["key"];

function CustomTick({
  x,
  y,
  payload,
  modelNote,
}: {
  x: number;
  y: number;
  payload: { value: string };
  modelNote?: string;
}) {
  const [agent, model] = payload.value.split("\n");
  return (
    <g transform={`translate(${x},${y})`}>
      {modelNote && <title>{modelNote}</title>}
      <text
        x={-8}
        y={-6}
        textAnchor="end"
        fill="var(--foreground)"
        fontSize={11}
        fontFamily="var(--font-mono)"
      >
        {agent}
      </text>
      <text
        x={-8}
        y={8}
        textAnchor="end"
        fill="var(--muted-foreground)"
        fontSize={10}
        fontFamily="var(--font-mono)"
      >
        {model}
      </text>
    </g>
  );
}

export function LeaderboardChart({ data }: { data: RankedRunEntry[] }) {
  const [metric, setMetric] = React.useState<MetricKey>("e2ePct");
  const tab = metricTabs.find((t) => t.key === metric)!;
  const hasNoisyRuns = data.some((entry) => entry.noise);
  const hasThirdPartySubmissions = data.some((entry) => entry.thirdParty);

  const chartData = [...data]
    .sort((a, b) => a.rank - b.rank)
    .map((d) => ({
      name: `${d.agent}${d.thirdParty ? " *" : ""}${d.noise ? " ✱" : ""}\n${d.model}`,
      modelNote: d.modelNote,
      value:
        metric === "tokens"
          ? parseTokenCount(d.tokens)
          : (d[metric as keyof RankedRunEntry] as number),
      display:
        metric === "tokens"
          ? formatTokenCount(d.tokens)
          : `${d[metric as keyof RankedRunEntry]}${tab.suffix}`,
    }));

  return (
    <div className="bg-card border-y font-mono md:border-x">
      <div className="flex gap-0 overflow-x-auto border-b px-4 pt-4">
        {metricTabs.map((t) => (
          <button
            key={t.key}
            onClick={() => setMetric(t.key)}
            className={cn(
              "px-3 py-2 text-xs whitespace-nowrap transition-colors",
              metric === t.key
                ? "border-foreground text-foreground border-b-2"
                : "text-muted-foreground hover:text-foreground",
            )}
          >
            {t.label}
          </button>
        ))}
      </div>
      <div className="overflow-x-auto p-4 sm:p-6">
        <div style={{ minWidth: 500 }}>
          <ResponsiveContainer width="100%" height={data.length * 58 + 32}>
            <BarChart
              data={chartData}
              layout="vertical"
              margin={{ left: 0, right: 56, top: 4, bottom: 4 }}
            >
              <XAxis type="number" hide />
              <YAxis
                type="category"
                dataKey="name"
                width={200}
                tickLine={false}
                axisLine={false}
                tick={(props) => (
                  <CustomTick
                    {...props}
                    modelNote={
                      chartData.find(
                        (entry) => entry.name === props.payload.value,
                      )?.modelNote
                    }
                  />
                )}
              />
              <Bar
                dataKey="value"
                fill="var(--primary)"
                radius={[0, 4, 4, 0]}
                barSize={28}
              >
                <LabelList
                  dataKey="display"
                  position="right"
                  offset={8}
                  className="fill-foreground font-mono"
                  fontSize={12}
                />
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
      {(hasNoisyRuns || hasThirdPartySubmissions) && (
        <div className="text-muted-foreground space-y-2 border-t px-6 py-3 text-xs">
          {hasThirdPartySubmissions && <p>{THIRD_PARTY_SUBMISSION_NOTE}</p>}
          {hasNoisyRuns && <p>✱ = noisy environment</p>}
        </div>
      )}
    </div>
  );
}
