"use client";

import { motion, useReducedMotion } from "motion/react";
import { ease } from "./Reveal";

type Skill = { name: string; level: number };

export function SkillBars({ skills }: { skills: Skill[] }) {
  const reduce = useReducedMotion();

  return (
    <ul className="fade-siblings grid gap-x-12 gap-y-6 sm:grid-cols-2">
      {skills.map((s, i) => (
        <li key={s.name} className="group/skill">
          <div className="flex items-baseline justify-between font-mono text-xs uppercase tracking-widest">
            <span>{s.name}</span>
            <span className="text-muted transition-colors duration-300 group-hover/skill:text-accent">
              LV {Math.max(1, Math.round(s.level / 10))}
            </span>
          </div>
          <div
            className="relative mt-2 h-3 border border-line bg-surface-2"
            role="meter"
            aria-label={s.name}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={s.level}
          >
            <motion.div
              className="absolute inset-y-0 left-0 w-full origin-left bg-accent"
              initial={reduce ? { scaleX: s.level / 100 } : { scaleX: 0 }}
              whileInView={{ scaleX: s.level / 100 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, delay: i * 0.06, ease }}
            />
            <div
              aria-hidden
              className="absolute inset-0 bg-[repeating-linear-gradient(90deg,transparent_0_14px,var(--color-surface-2)_14px_17px)]"
            />
          </div>
        </li>
      ))}
    </ul>
  );
}
