import type { ReactNode } from "react";
import { albums, movies } from "@/data/profile";
import { RadarChart } from "./RadarChart";
import { Reveal } from "./Reveal";
import { SectionHeader } from "./SectionHeader";
import { TimeChart } from "./TimeChart";

function Card({ title, subtitle, children, className = "" }: { title: string; subtitle: string; children: ReactNode; className?: string }) {
  return (
    <div className={`h-full border border-line bg-surface p-6 shadow-[0_12px_32px_-14px_rgb(17_17_17/0.18)] md:p-8 ${className}`}>
      <h3 className="text-2xl font-semibold tracking-tight md:text-3xl">{title}</h3>
      <p className="mt-1 text-muted">{subtitle}</p>
      <div className="mt-6">{children}</div>
    </div>
  );
}

export function Stats() {
  return (
    <section id="stats" className="border-t border-line">
      <div className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-20">
        <SectionHeader
          index="004"
          code="Player stats"
          title="Off the clock"
          kicker="How I spend my time, and what I watch and listen to."
        />

        <Reveal>
          <Card title="Time" subtitle="This is how I spend my time. My biggest hobby is learning: I'm curious about almost everything.">
            <TimeChart />
          </Card>
        </Reveal>

        <div className="mt-6 grid gap-6 md:grid-cols-2">
          <Reveal>
            <Card title="Movie" subtitle="The statistics of movies I have watched.">
              <RadarChart data={movies} unit="count" label="movies watched by genre" />
            </Card>
          </Reveal>
          <Reveal delay={0.1}>
            <Card title="Album" subtitle="The statistics of music albums I have listened to.">
              <RadarChart data={albums} unit="count" label="albums listened to by genre" />
            </Card>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
