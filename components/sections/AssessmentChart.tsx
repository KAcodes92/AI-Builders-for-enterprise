"use client";

import {
  PolarAngleAxis,
  PolarGrid,
  PolarRadiusAxis,
  Radar,
  RadarChart,
  ResponsiveContainer,
} from "recharts";
import { modernize } from "@/lib/content";

/**
 * Illustrative radar for the 6-dimensional assessment.
 *
 * Two deliberate constraints:
 *
 * 1. Only three dimensions are named in approved source material. The other
 *    three render as "Dimension 4/5/6" with reduced opacity rather than
 *    invented names, and the legend states that they are unconfirmed.
 * 2. Values are a uniform placeholder. This is a shape, not data — no scores
 *    are implied, and nothing here should be read as benchmark output.
 */

const PLACEHOLDER_VALUE = 68;

type Axis = { dimension: string; value: number; confirmed: boolean };

const data: Axis[] = [
  ...modernize.chart.confirmed.map((d) => ({
    dimension: d,
    value: PLACEHOLDER_VALUE,
    confirmed: true,
  })),
  ...modernize.chart.unconfirmed.map((d) => ({
    dimension: d,
    value: PLACEHOLDER_VALUE,
    confirmed: false,
  })),
];

function AxisTick({
  payload,
  x,
  y,
  textAnchor,
}: {
  payload?: { value: string };
  x?: number;
  y?: number;
  textAnchor?: "start" | "middle" | "end" | "inherit";
}) {
  const label = payload?.value ?? "";
  const isConfirmed = modernize.chart.confirmed.includes(
    label as (typeof modernize.chart.confirmed)[number]
  );

  return (
    <text
      x={x}
      y={y}
      textAnchor={textAnchor}
      dominantBaseline="central"
      fill={isConfirmed ? "var(--color-body)" : "var(--color-muted)"}
      fontFamily="var(--font-mono)"
      fontSize={10.5}
      letterSpacing="0.08em"
      opacity={isConfirmed ? 1 : 0.6}
      style={{ textTransform: "uppercase" }}
    >
      {label}
    </text>
  );
}

export default function AssessmentChart() {
  return (
    <figure className="m-0">
      <div className="h-[320px] w-full sm:h-[360px]" role="img" aria-label={modernize.chart.caption}>
        <ResponsiveContainer width="100%" height="100%">
          <RadarChart data={data} outerRadius="72%" margin={{ top: 16, right: 40, bottom: 16, left: 40 }}>
            <PolarGrid stroke="var(--color-rule)" strokeDasharray="2 3" />
            <PolarAngleAxis dataKey="dimension" tick={<AxisTick />} />
            <PolarRadiusAxis domain={[0, 100]} tick={false} axisLine={false} />
            <Radar
              name="Assessment profile"
              dataKey="value"
              stroke="var(--color-accent)"
              strokeWidth={1.5}
              fill="var(--color-accent)"
              fillOpacity={0.1}
              isAnimationActive
              animationDuration={900}
              animationEasing="ease-out"
            />
          </RadarChart>
        </ResponsiveContainer>
      </div>

      <figcaption className="mt-4 flex flex-col gap-2 border-t border-rule pt-4 font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-[0.12em] text-muted">
        <span className="flex items-center gap-2">
          <span aria-hidden="true" className="size-2 rounded-full bg-accent/25 ring-1 ring-accent" />
          {modernize.chart.caption}
        </span>
        <span className="flex items-center gap-2 opacity-70">
          <span aria-hidden="true" className="size-2 rounded-full border border-dashed border-muted" />
          {modernize.chart.unconfirmedNote}
        </span>
      </figcaption>
    </figure>
  );
}
