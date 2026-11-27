"use client";

import { motion, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState, type PointerEvent } from "react";
import { profile } from "@/data/profile";
import { CountUp } from "./CountUp";
import { ease } from "./Reveal";
import { StatusDot } from "./StatusDot";

function AnimatedWord({
  text,
  outline = false,
  delay = 0,
  className = "",
}: {
  text: string;
  outline?: boolean;
  delay?: number;
  className?: string;
}) {
  const reduce = useReducedMotion();
  return (
    <span className={`inline-block overflow-hidden pb-[0.04em] ${className}`} aria-hidden>
      {text.split("").map((ch, i) => (
        <motion.span
          key={i}
          className={`inline-block ${outline ? "text-outline" : ""}`}
          initial={reduce ? false : { y: "110%" }}
          animate={{ y: 0 }}
          transition={{ duration: 0.9, delay: delay + i * 0.045, ease }}
        >
          {ch === " " ? " " : ch}
        </motion.span>
      ))}
    </span>
  );
}

function Typewriter({ lines }: { lines: string[] }) {
  const [text, setText] = useState("");

  useEffect(() => {
    let line = 0;
    let char = 0;
    let deleting = false;
    let timer: ReturnType<typeof setTimeout>;

    const tick = () => {
      const full = lines[line];
      if (!deleting) {
        char++;
        setText(full.slice(0, char));
        if (char === full.length) {
          deleting = true;
          timer = setTimeout(tick, 1600);
          return;
        }
      } else {
        char--;
        setText(full.slice(0, char));
        if (char === 0) {
          deleting = false;
          line = (line + 1) % lines.length;
        }
      }
      timer = setTimeout(tick, deleting ? 30 : 65);
    };

    timer = setTimeout(tick, 1200);
    return () => clearTimeout(timer);
  }, [lines]);

  return (
    <p className="mt-6 font-mono text-sm text-muted" aria-hidden>
      <span className="text-accent">~/{profile.initials.toLowerCase()} $</span> {text}
      <span className="animate-blink text-accent">▋</span>
    </p>
  );
}

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, delay, ease },
});

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const anim = (delay: number) => (reduce ? {} : fadeUp(delay));

  const onPointerMove = (e: PointerEvent<HTMLElement>) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - r.left}px`);
    el.style.setProperty("--my", `${e.clientY - r.top}px`);
  };

  return (
    <section
      id="top"
      ref={ref}
      onPointerMove={onPointerMove}
      className="bg-grid relative overflow-hidden pt-32 pb-16 md:pt-40 md:pb-24"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(650px circle at var(--mx, 75%) var(--my, 25%), rgb(255 90 31 / 0.16), transparent 60%)",
        }}
      />
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-linear-to-b from-transparent to-bg" />

      <div className="relative mx-auto max-w-6xl px-5 md:px-8">
        <motion.div {...anim(0)} className="flex flex-wrap items-center gap-x-6 gap-y-3">
          <p className="label">
            / 001 <span className="text-accent">//</span> Boot
          </p>
          <span className="inline-flex items-center gap-2 bg-fg px-3 py-1 font-mono text-[11px] uppercase tracking-widest text-bg">
            <StatusDot />
            Status: // {profile.status}
          </span>
        </motion.div>

        <h1 className="mt-8 w-fit whitespace-nowrap text-[clamp(2.5rem,11.5vw,8.75rem)] font-bold leading-[0.9] tracking-tighter">
          <span className="sr-only">{profile.name}</span>
          <AnimatedWord text={profile.firstLine} delay={0.1} />
          <AnimatedWord text={profile.secondLine} outline delay={0.3} className="ml-[0.22em]" />
        </h1>

        <div className="mt-10 grid gap-10 md:mt-14 md:grid-cols-[1.25fr_1fr] md:items-end">
          <motion.div {...anim(0.6)}>
            <p className="max-w-xl text-lg leading-relaxed text-fg/90 md:text-xl">
              {profile.intro}
            </p>
            <Typewriter lines={profile.typingLines} />

            <div className="mt-9 flex flex-wrap gap-4">
              <a
                href="#quests"
                className="btn-pop inline-flex items-center gap-3 bg-accent px-6 py-3.5 font-mono text-sm font-bold uppercase tracking-widest text-black"
              >
                ▶ Start game
              </a>
              <a
                href="#contact"
                className="inline-flex items-center border-2 border-fg px-6 py-3.5 font-mono text-sm uppercase tracking-widest transition-[background-color,color,translate] duration-300 ease-bounce hover:-translate-y-0.5 hover:bg-fg hover:text-bg"
              >
                Contact
              </a>
              {profile.resumeUrl && (
                <a
                  href={profile.resumeUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center border-2 border-fg px-6 py-3.5 font-mono text-sm uppercase tracking-widest transition-[background-color,color,translate] duration-300 ease-bounce hover:-translate-y-0.5 hover:bg-fg hover:text-bg"
                >
                  Resume ↗
                </a>
              )}
            </div>
          </motion.div>

          <motion.ul {...anim(0.75)} className="fade-siblings space-y-4 border-l border-line pl-6">
            {profile.highlights.map((h) => (
              <li key={h} className="flex gap-3 text-fg/85">
                <span className="font-mono text-accent">▸</span>
                {h}
              </li>
            ))}
          </motion.ul>
        </div>

        <motion.dl
          {...anim(0.9)}
          className="mt-16 grid divide-x divide-line border-y border-line md:mt-20"
          style={{ gridTemplateColumns: `repeat(${profile.stats.length}, minmax(0, 1fr))` }}
        >
          {profile.stats.map((s) => (
            <div key={s.label} className="flex flex-col-reverse px-3 py-6 first:pl-0 md:px-8 md:first:pl-0">
              <dt className="label mt-2">{s.label}</dt>
              <dd className="text-4xl font-semibold tracking-tight md:text-6xl">
                <CountUp value={s.value} decimals={s.decimals} />
                <span className="text-accent">{s.suffix}</span>
              </dd>
            </div>
          ))}
        </motion.dl>
      </div>
    </section>
  );
}
