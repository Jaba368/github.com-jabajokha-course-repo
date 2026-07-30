"use client";

import * as React from "react";
import { MOOD_BY_VALUE } from "@/lib/constants";
import type { MoodPoint } from "@/lib/data/engagement";

/**
 * Dependency-free responsive SVG line chart for the 30-day mood history.
 * Gaps (days with no entry) break the line; each recorded day is a dot.
 */
export function MoodChart({ series }: { series: MoodPoint[] }) {
  const W = 720;
  const H = 200;
  const padX = 28;
  const padY = 24;
  const innerW = W - padX * 2;
  const innerH = H - padY * 2;

  const n = series.length;
  const x = (i: number) => padX + (n <= 1 ? 0 : (i / (n - 1)) * innerW);
  const y = (v: number) => padY + innerH - ((v - 1) / 4) * innerH; // scale 1..5

  // Build path segments, breaking on null values.
  const segments: string[] = [];
  let current: string[] = [];
  series.forEach((p, i) => {
    if (p.value === null) {
      if (current.length) segments.push(current.join(" "));
      current = [];
    } else {
      current.push(`${current.length ? "L" : "M"} ${x(i).toFixed(1)} ${y(p.value).toFixed(1)}`);
    }
  });
  if (current.length) segments.push(current.join(" "));

  const hasData = series.some((p) => p.value !== null);

  return (
    <div className="w-full overflow-x-auto">
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="h-48 w-full min-w-[520px]"
        role="img"
        aria-label="განწყობის 30-დღიანი გრაფიკი"
      >
        {/* gridlines for each mood level */}
        {[1, 2, 3, 4, 5].map((lvl) => (
          <g key={lvl}>
            <line
              x1={padX}
              x2={W - padX}
              y1={y(lvl)}
              y2={y(lvl)}
              className="stroke-border"
              strokeWidth={1}
              strokeDasharray="3 4"
            />
            <text
              x={8}
              y={y(lvl) + 4}
              className="fill-muted-foreground"
              fontSize={11}
            >
              {MOOD_BY_VALUE[lvl]?.emoji ?? lvl}
            </text>
          </g>
        ))}

        {segments.map((d, i) => (
          <path
            key={i}
            d={d}
            fill="none"
            className="stroke-primary"
            strokeWidth={2.5}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        ))}

        {series.map((p, i) =>
          p.value === null ? null : (
            <circle
              key={i}
              cx={x(i)}
              cy={y(p.value)}
              r={3.5}
              className="fill-primary"
            >
              <title>
                {p.label}: {MOOD_BY_VALUE[p.value]?.label ?? p.value}
              </title>
            </circle>
          ),
        )}

        {!hasData && (
          <text
            x={W / 2}
            y={H / 2}
            textAnchor="middle"
            className="fill-muted-foreground"
            fontSize={14}
          >
            ჯერ არ არის ჩანაწერები
          </text>
        )}
      </svg>
    </div>
  );
}
