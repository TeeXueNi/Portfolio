"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

type Datum = { label: string; value: number };

const W = 620;
const H = 400;
const CX = W / 2;
const CY = H / 2;
const R = 130;
const ACCENT = "#ff5a1f";

function niceMax(v: number) {
  if (v <= 0) return 1;
  const step = Math.pow(10, Math.floor(Math.log10(v)));
  const n = Math.ceil(v / step);
  const nice = n <= 2 ? 2 : n <= 5 ? 5 : 10;
  return nice * step >= v ? nice * step : 10 * step;
}

export function RadarChart({ data, unit, label }: { data: Datum[]; unit: string; label: string }) {
  const [active, setActive] = useState<number | null>(null);
  const n = data.length;
  const max = niceMax(Math.max(...data.map((d) => d.value)));
  const step = (2 * Math.PI) / n;
  const angle = (i: number) => -Math.PI / 2 + i * step;
  const round = (v: number) => Math.round(v * 100) / 100;
  const polar = (a: number, r: number) => [round(CX + Math.cos(a) * r), round(CY + Math.sin(a) * r)] as const;
  const at = (i: number, r: number) => polar(angle(i), r);
  const pts = data.map((d, i) => at(i, (d.value / max) * R));
  const shape = pts.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)},${y.toFixed(1)}`).join(" ") + "Z";

  const wedge = (i: number) => {
    const r = R + 60;
    const [x0, y0] = polar(angle(i) - step / 2, r);
    const [x1, y1] = polar(angle(i) + step / 2, r);
    return `M${CX},${CY} L${x0},${y0} A${r},${r} 0 0 1 ${x1},${y1} Z`;
  };

  const tip = active !== null ? pts[active] : null;
  const tipRight = tip ? tip[0] <= CX : true;

  return (
    <div className="relative">
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="block w-full select-none"
        role="img"
        aria-label={`Radar chart: ${label}. ${data.map((d) => `${d.label} ${d.value}`).join(", ")}`}
        onPointerLeave={() => setActive(null)}
      >
        {[0.25, 0.5, 0.75, 1].map((f) => (
          <polygon
            key={f}
            points={data.map((_, i) => at(i, R * f).join(",")).join(" ")}
            fill="none"
            stroke="#e3ded4"
            strokeWidth="1"
          />
        ))}
        {data.map((_, i) => {
          const [x, y] = at(i, R);
          return <line key={i} x1={CX} y1={CY} x2={x} y2={y} stroke="#e3ded4" strokeWidth="1" />;
        })}

        <path
          d={shape}
          fill={ACCENT}
          stroke={ACCENT}
          strokeWidth="2.5"
          strokeLinejoin="round"
          style={{ fillOpacity: active !== null ? 0.24 : 0.14, transition: "fill-opacity 400ms ease" }}
        />

        <AnimatePresence>
          {active !== null && (
            <motion.line
              key={active}
              x1={CX}
              y1={CY}
              x2={at(active, R + 14)[0]}
              y2={at(active, R + 14)[1]}
              stroke="#111111"
              strokeWidth="1.5"
              strokeDasharray="4 4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
            />
          )}
        </AnimatePresence>

        {pts.map(([x, y], i) => (
          <circle
            key={i}
            cx={x}
            cy={y}
            r={active === i ? 7 : 4.5}
            fill={ACCENT}
            stroke="#ffffff"
            strokeWidth="2"
            style={{
              opacity: active !== null && active !== i ? 0.35 : 1,
              transition: "r 300ms cubic-bezier(0.34, 1.56, 0.64, 1), opacity 300ms ease",
            }}
          />
        ))}

        {data.map((d, i) => {
          const [x, y] = at(i, R + 22);
          const c = Math.cos(angle(i));
          const s = Math.sin(angle(i));
          const anchor = c > 0.3 ? "start" : c < -0.3 ? "end" : "middle";
          return (
            <text
              key={d.label}
              x={x}
              y={y + (s > 0.9 ? 8 : s < -0.9 ? -6 : 0)}
              textAnchor={anchor}
              dominantBaseline="middle"
              fontSize="19"
              fontWeight={active === i ? 700 : 400}
              style={{
                fill: active === i ? "#111111" : "#3d3a35",
                opacity: active !== null && active !== i ? 0.4 : 1,
                transition: "fill 300ms ease, opacity 300ms ease",
              }}
            >
              {d.label}
            </text>
          );
        })}

        {data.map((d, i) => (
          <path
            key={d.label}
            d={wedge(i)}
            fill="transparent"
            onPointerEnter={() => setActive(i)}
            onPointerDown={() => setActive(i)}
          />
        ))}
      </svg>

      <AnimatePresence>
        {active !== null && tip && (
          <div
            key={active}
            className="pointer-events-none absolute z-10"
            style={{
              left: `${(tip[0] / W) * 100}%`,
              top: `${(tip[1] / H) * 100}%`,
              transform: `translate(${tipRight ? "16px" : "calc(-100% - 16px)"}, -50%)`,
            }}
          >
            <motion.div
              className="border-2 border-fg bg-surface px-3 py-2 shadow-[4px_4px_0_0_var(--color-fg)]"
              style={{ transformOrigin: tipRight ? "left center" : "right center" }}
              initial={{ opacity: 0, scale: 0.9, y: 6 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: -4, transition: { duration: 0.18, ease: "easeOut" } }}
              transition={{ type: "spring", stiffness: 520, damping: 32, opacity: { duration: 0.2 } }}
            >
              <p className="text-sm font-semibold whitespace-nowrap">{data[active].label}</p>
              <p className="mt-1 flex items-center gap-2 text-sm whitespace-nowrap text-fg/75">
                <span className="size-2.5 rounded-[2px]" style={{ background: ACCENT }} />
                {unit}
                <span className="font-semibold text-fg tabular-nums">{data[active].value}</span>
              </p>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
