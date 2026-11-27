"use client";

import {
  motion,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { useEffect, useRef, useState } from "react";
import { profile, projects } from "@/data/profile";
import { ProjectSlide } from "./ProjectSlide";
import { Reveal } from "./Reveal";
import { SectionHeader } from "./SectionHeader";

const nn = (n: number) => String(n).padStart(2, "0");

function useMediaQuery(query: string) {
  const [matches, setMatches] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia(query);
    const update = () => setMatches(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, [query]);
  return matches;
}

function GithubLink() {
  if (!profile.github) return null;
  return (
    <a
      href={profile.github}
      target="_blank"
      rel="noreferrer"
      className="btn-pop inline-flex items-center gap-3 bg-accent px-6 py-3.5 font-mono text-sm font-bold uppercase tracking-widest text-black"
    >
      Open GitHub ↗
    </a>
  );
}

function HorizontalProjects() {
  const sectionRef = useRef<HTMLElement>(null);
  const areaRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [distance, setDistance] = useState(0);
  const [active, setActive] = useState(0);
  const distanceMv = useMotionValue(0);
  const scaleMv = useMotionValue(1);

  useEffect(() => {
    const track = trackRef.current;
    const area = areaRef.current;
    if (!track || !area) return;
    const tallest = () => Math.max(...Array.from(track.children).map((c) => (c as HTMLElement).offsetHeight));

    const measure = () => {
      const room = area.clientHeight - 48;
      let s = 1;
      for (let i = 0; i < 4; i++) {
        track.style.setProperty("--s", String(s));
        const h = tallest();
        const next = h > 0 ? Math.max(0.45, Math.min(1, room / h)) : 1;
        if (Math.abs(next - s) < 0.005) break;
        s = next;
      }
      const h = tallest();
      const fit = h > 0 ? Math.max(0.45, Math.min(1, room / h)) : 1;
      scaleMv.set(fit);
      const d = Math.max(0, track.scrollWidth * fit - window.innerWidth);
      setDistance(d);
      distanceMv.set(d);
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(track);
    ro.observe(area);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [distanceMv, scaleMv]);

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end end"] });
  const x = useTransform(() => -scrollYProgress.get() * distanceMv.get());

  useMotionValueEvent(x, "change", (latest) => {
    const track = trackRef.current;
    if (!track) return;
    const s = scaleMv.get();
    const pad = parseFloat(getComputedStyle(track).paddingLeft) || 0;
    const shifted = -latest + window.innerWidth * 0.35;
    let idx = 0;
    Array.from(track.children).forEach((el, i) => {
      if (((el as HTMLElement).offsetLeft - pad) * s <= shifted) idx = i;
    });
    setActive(idx);
  });
  const done = active >= projects.length;

  return (
    <section
      id="quests"
      ref={sectionRef}
      className="relative border-t border-line"
      style={{ height: `calc(100vh + ${distance}px)` }}
    >
      <div className="sticky top-0 flex h-screen flex-col overflow-hidden">
        <div className="mx-auto flex w-full max-w-6xl items-end justify-between gap-6 px-8 pt-20 [@media(max-height:720px)]:pt-[4.75rem]">
          <div>
            <p className="label">
              / 003 <span className="text-accent">//</span> Quest log
            </p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight lg:text-4xl [@media(max-height:720px)]:mt-1 [@media(max-height:720px)]:text-2xl">
              Selected projects
            </h2>
          </div>
          <span className="inline-flex shrink-0 items-center gap-2 rounded-full border-2 border-fg bg-surface px-4 py-2 font-mono text-xs uppercase tracking-widest">
            {done ? (
              <>✓ Quest log complete</>
            ) : (
              <>
                <motion.span
                  className="text-accent"
                  animate={{ y: [0, 3, 0] }}
                  transition={{ duration: 1.2, repeat: Infinity, ease: "easeInOut" }}
                >
                  ↓
                </motion.span>
                Keep scrolling · {active + 1} / {projects.length}
              </>
            )}
          </span>
        </div>

        <div ref={areaRef} className="flex min-h-0 flex-1 items-center">
          <motion.div
            ref={trackRef}
            style={{
              x,
              scale: scaleMv,
              transformOrigin: "0% 50%",
              paddingLeft: "calc(max(2rem, (100vw - 72rem) / 2 + 2rem) / var(--s, 1))",
              paddingRight: "calc(12vw / var(--s, 1))",
              gap: "calc(7vw / var(--s, 1))",
            }}
            className="flex w-max shrink-0 items-center"
          >
            {projects.map((p, i) => (
              <ProjectSlide
                key={p.title}
                project={p}
                index={i}
                compact
                className="shrink-0"
                style={{ width: "calc(min(84vw, 1100px) / var(--s, 1))" }}
              />
            ))}

            <div
              className="flex shrink-0 flex-col items-start"
              style={{ width: "calc(min(60vw, 620px) / var(--s, 1))" }}
            >
              <p className="label">
                Quest log <span className="text-accent">//</span> complete
              </p>
              <p className="mt-4 text-[clamp(2.5rem,5vw,4.5rem)] leading-[0.9] font-bold tracking-tighter">
                More quests
                <br />
                <span className="text-outline">on GitHub</span>
              </p>
              <p className="mt-5 max-w-sm text-muted">Code, experiments and everything else I&apos;m building.</p>
              <div className="mt-8">
                <GithubLink />
              </div>
            </div>
          </motion.div>
        </div>

        <div className="mx-auto flex w-full max-w-6xl items-center gap-6 px-8 pb-8 font-mono text-xs uppercase tracking-widest text-muted">
          <span>Quest 01</span>
          <div className="relative h-0.5 flex-1 bg-line">
            <motion.div className="absolute inset-0 origin-left bg-accent" style={{ scaleX: scrollYProgress }} />
          </div>
          <span>Quest {nn(projects.length)}</span>
        </div>
      </div>
    </section>
  );
}

function StackedProjects() {
  return (
    <section id="quests" className="border-t border-line">
      <div className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-20">
        <SectionHeader index="003" code="Quest log" title="Selected projects" />
        <div className="space-y-24">
          {projects.map((p, i) => (
            <Reveal key={p.title}>
              <ProjectSlide project={p} index={i} />
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-20">
          <GithubLink />
        </Reveal>
      </div>
    </section>
  );
}

export function Projects() {
  const wide = useMediaQuery("(min-width: 768px)");
  const reduce = useReducedMotion();
  return wide && !reduce ? <HorizontalProjects /> : <StackedProjects />;
}
