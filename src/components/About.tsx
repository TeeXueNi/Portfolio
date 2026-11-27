import Image from "next/image";
import { about, education, profile, skills } from "@/data/profile";
import { Reveal } from "./Reveal";
import { SectionHeader } from "./SectionHeader";
import { SkillBars } from "./SkillBars";

function CharacterCard() {
  const rows = [
    ["Name", profile.name],
    ["Guild", education.school],
    ["Origin", profile.location],
    ["Rank", education.honours],
    ["Languages", profile.languages],
  ];

  return (
    <div className="h-full border border-line bg-surface p-6 shadow-[0_12px_32px_-14px_rgb(17_17_17/0.18)] md:p-8">
      <div className="flex items-center justify-between font-mono text-xs uppercase tracking-widest">
        <span className="text-muted">Player 1</span>
        <span className="text-accent">◆ Ready</span>
      </div>

      <div className="group/avatar theme-dark bg-grid relative mt-6 flex aspect-square items-center justify-center overflow-hidden bg-bg">
        {profile.avatar ? (
          <Image
            src={profile.avatar}
            alt={`Portrait of ${profile.name}`}
            fill
            priority
            sizes="(min-width: 1024px) 420px, 100vw"
            className="object-cover transition-transform duration-700 ease-smooth group-hover/avatar:scale-[1.06]"
          />
        ) : (
          <span className="font-mono text-6xl font-bold tracking-[0.2em] text-accent md:text-7xl">
            {profile.initials}
          </span>
        )}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 flex items-end bg-linear-to-t from-black/75 via-black/10 to-transparent p-6 opacity-0 transition-opacity duration-500 ease-smooth group-hover/avatar:opacity-100"
        >
          <p className="translate-y-4 font-mono text-sm tracking-widest text-white uppercase transition-transform duration-500 ease-bounce group-hover/avatar:translate-y-0">
            <span className="text-accent">&gt;</span> hello, world<span className="animate-blink text-accent">_</span>
          </p>
        </div>
        <span aria-hidden className="absolute top-3 left-3 size-4 border-t-2 border-l-2 border-accent transition-transform duration-500 ease-bounce group-hover/avatar:translate-x-2 group-hover/avatar:translate-y-2" />
        <span aria-hidden className="absolute top-3 right-3 size-4 border-t-2 border-r-2 border-accent transition-transform duration-500 ease-bounce group-hover/avatar:-translate-x-2 group-hover/avatar:translate-y-2" />
        <span aria-hidden className="absolute bottom-3 left-3 size-4 border-b-2 border-l-2 border-accent transition-transform duration-500 ease-bounce group-hover/avatar:translate-x-2 group-hover/avatar:-translate-y-2" />
        <span aria-hidden className="absolute right-3 bottom-3 size-4 border-r-2 border-b-2 border-accent transition-transform duration-500 ease-bounce group-hover/avatar:-translate-x-2 group-hover/avatar:-translate-y-2" />
      </div>

      <dl className="mt-6 divide-y divide-line">
        {rows.map(([k, v]) => (
          <div key={k} className="flex justify-between gap-4 py-2.5">
            <dt className="font-mono text-xs uppercase tracking-widest text-muted">{k}</dt>
            <dd className="text-right text-sm">{v}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

function AchievementCard() {
  return (
    <div className="relative overflow-hidden border-2 border-fg bg-accent p-6 text-black shadow-[6px_6px_0_0_var(--color-fg)] md:p-8">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 left-0 w-1/3 animate-shine bg-linear-to-r from-transparent via-white/30 to-transparent"
      />
      <p className="label text-black">★ Achievement unlocked</p>
      <h3 className="mt-3 text-3xl font-bold tracking-tight md:text-4xl">{education.honours}</h3>
      <p className="mt-3 font-medium">{education.degree}</p>
      <p className="mt-1 font-mono text-sm text-black/70">
        {education.school} · {education.period}
      </p>
      <ul className="mt-5 space-y-2 text-sm text-black/80">
        {education.notes.map((n) => (
          <li key={n} className="flex gap-3">
            <span className="font-mono font-bold">+</span>
            {n}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function About() {
  return (
    <section id="profile" className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-20">
      <SectionHeader index="002" code="Player profile" title="Who's playing?" />

      <div className="grid gap-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <Reveal>
          <CharacterCard />
        </Reveal>

        <div className="flex flex-col gap-6">
          <Reveal delay={0.1} className="space-y-5 text-lg leading-relaxed text-fg/85">
            {about.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </Reveal>
          <Reveal delay={0.2}>
            <AchievementCard />
          </Reveal>
        </div>
      </div>

      <Reveal className="mt-16 border border-line bg-surface p-6 shadow-[0_12px_32px_-14px_rgb(17_17_17/0.18)] md:p-10">
        <p className="label mb-8">
          Skill tree <span className="text-accent">//</span> stats
        </p>
        <SkillBars skills={skills} />
      </Reveal>
    </section>
  );
}
