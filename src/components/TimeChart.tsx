"use client";

import { area, curveMonotoneX, line } from "d3-shape";
import { useMemo, useState, type PointerEvent } from "react";
import { timeUse } from "@/data/profile";

const LABEL_INK = "#2b2b2b";

const PALETTE = [
  { fill: "#9dc5f1", strong: "#257de0", strongInk: "#ffffff" },
  { fill: "#f9d78c", strong: "#f2a600", strongInk: "#111111" },
  { fill: "#8cdfcf", strong: "#00b894", strongInk: "#111111" },
  { fill: "#ffb59a", strong: "#ff5a1f", strongInk: "#111111" },
  { fill: "#bcaef2", strong: "#6a4ce2", strongInk: "#ffffff" },
];

const W = 800;
const H = 400;
const M = { top: 12, right: 12, bottom: 40, left: 52 };
const IW = W - M.left - M.right;
const IH = H - M.top - M.bottom;

type Hover = { i: number; layer: number | null } | null;

export function TimeChart() {
  const { ages, series, rest } = timeUse;
  const [hover, setHover] = useState<Hover>(null);

  const minAge = ages[0];
  const maxAge = ages[ages.length - 1];
  const x = (age: number) => M.left + ((age - minAge) / (maxAge - minAge)) * IW;
  const y = (p: number) => M.top + IH - (p / 100) * IH;

  const layers = useMemo(() => {
    const restValues = ages.map((_, i) => Math.max(0, 100 - series.reduce((sum, s) => sum + s.values[i], 0)));
    const all = [...series, { name: rest, values: restValues }];
    let base = ages.map(() => 0);
    return all.map((s, k) => {
      const y0 = base;
      const y1 = base.map((b, i) => b + s.values[i]);
      base = y1;
      return { name: s.name, values: s.values, y0, y1, color: PALETTE[k] ?? PALETTE[PALETTE.length - 1] };
    });
  }, [ages, series, rest]);

  const paths = layers.map((l) => ({
    area:
      area<number>()
        .x((age) => x(age))
        .y0((_, i) => y(l.y0[i]))
        .y1((_, i) => y(l.y1[i]))
        .curve(curveMonotoneX)(ages) ?? "",
    top:
      line<number>()
        .x((age) => x(age))
        .y((_, i) => y(l.y1[i]))
        .curve(curveMonotoneX)(ages) ?? "",
  }));

  const toAge = (px: number) => minAge + ((px - M.left) / IW) * (maxAge - minAge);
  const lerp = (arr: number[], age: number) => {
    const k = Math.max(0, Math.min(ages.length - 2, ages.findIndex((_, i) => age <= ages[i + 1] || i === ages.length - 2)));
    const t = Math.max(0, Math.min(1, (age - ages[k]) / (ages[k + 1] - ages[k])));
    return arr[k] + (arr[k + 1] - arr[k]) * t;
  };

  const labels = layers.map((l) => {
    const half = l.name.length * 6.5 + 16;
    let bestFit = { room: -Infinity, x: 0, y: 0 };
    for (let cx = M.left + half; cx <= W - M.right - half; cx += 8) {
      let lo = -Infinity;
      let hi = Infinity;
      for (let s = 0; s <= 8; s++) {
        const age = toAge(cx - half + (2 * half * s) / 8);
        lo = Math.max(lo, lerp(l.y0, age));
        hi = Math.min(hi, lerp(l.y1, age));
      }
      if (hi - lo > bestFit.room) bestFit = { room: hi - lo, x: cx, y: y((lo + hi) / 2) };
    }
    return { show: bestFit.room >= 8, x: bestFit.x, y: bestFit.y };
  });

  const onPointer = (e: PointerEvent<SVGSVGElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = ((e.clientX - rect.left) / rect.width) * W;
    const py = ((e.clientY - rect.top) / rect.height) * H;
    let i = 0;
    ages.forEach((age, k) => {
      if (Math.abs(x(age) - px) < Math.abs(x(ages[i]) - px)) i = k;
    });
    const p = ((M.top + IH - py) / IH) * 100;
    const layer = layers.findIndex((l) => p >= l.y0[i] && p < l.y1[i]);
    setHover({ i, layer: layer === -1 ? null : layer });
  };

  const active = hover !== null;

  return (
    <div>
      <ul className="mb-4 flex flex-wrap gap-x-5 gap-y-2">
        {[...layers].reverse().map((l) => (
          <li key={l.name} className="flex items-center gap-2 text-sm text-muted">
            <span className="size-3 rounded-[3px]" style={{ background: l.color.fill }} />
            {l.name}
          </li>
        ))}
      </ul>

      <div className="relative">
        <svg
          viewBox={`0 0 ${W} ${H}`}
          className="block w-full touch-pan-y select-none"
          role="img"
          aria-label="Stacked area chart of how my time is split between activities from age 0 to now"
          onPointerMove={onPointer}
          onPointerDown={onPointer}
          onPointerLeave={() => setHover(null)}
        >
          <defs>
            <clipPath id="time-plot">
              <rect x={M.left} y={M.top} width={IW} height={IH} rx="12" />
            </clipPath>
          </defs>

          <g clipPath="url(#time-plot)">
            {layers.map((l, k) => (
              <path
                key={l.name}
                d={paths[k].area}
                style={{
                  fill: hover?.layer === k ? l.color.strong : l.color.fill,
                  transition: "fill 400ms cubic-bezier(0.22, 1, 0.36, 1)",
                }}
              />
            ))}
            {layers.slice(0, -1).map((l, k) => (
              <path
                key={l.name}
                d={paths[k].top}
                fill="none"
                stroke="#ffffff"
                strokeLinejoin="round"
                style={{ strokeWidth: active ? 4 : 1.5, transition: "stroke-width 400ms cubic-bezier(0.22, 1, 0.36, 1)" }}
              />
            ))}
            {layers.map((l, k) =>
              labels[k].show ? (
                <text
                  key={l.name}
                  x={labels[k].x}
                  y={labels[k].y}
                  textAnchor="middle"
                  dominantBaseline="middle"
                  fontSize="22"
                  fontWeight="500"
                  className="pointer-events-none"
                  style={{
                    fill: hover?.layer === k ? l.color.strongInk : LABEL_INK,
                    opacity: hover?.layer != null && hover.layer !== k ? 0.45 : 1,
                    transition: "fill 400ms ease, opacity 400ms ease",
                  }}
                >
                  {l.name}
                </text>
              ) : null,
            )}
          </g>

          {[0, 25, 50, 75, 100].map((t) => (
            <g key={t}>
              <line x1={M.left - 6} x2={M.left} y1={y(t)} y2={y(t)} stroke="#c2c2c2" />
              <text x={M.left - 10} y={y(t)} textAnchor="end" dominantBaseline="middle" fontSize="13" fill="#6b665d" className="tabular-nums">
                {t}%
              </text>
            </g>
          ))}
          {ages.map((age) => (
            <g key={age}>
              <line x1={x(age)} x2={x(age)} y1={M.top + IH} y2={M.top + IH + 6} stroke="#c2c2c2" />
              <text x={x(age)} y={M.top + IH + 22} textAnchor="middle" fontSize="13" fill="#6b665d" className="tabular-nums">
                {age}
              </text>
            </g>
          ))}
          <text x={W - M.right} y={H - 2} textAnchor="end" fontSize="12" fill="#6b665d" letterSpacing="2">
            AGE
          </text>
        </svg>
      </div>
    </div>
  );
}
