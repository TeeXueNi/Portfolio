import Image from "next/image";
import type { CSSProperties } from "react";
import type { Project } from "@/data/profile";
import { ProjectArt } from "./ProjectArt";

const stickerStyles: Record<Project["tone"], string> = {
  legendary: "bg-fg text-accent",
  epic: "bg-accent text-black",
  rare: "bg-surface text-fg",
};

const nn = (n: number) => String(n).padStart(2, "0");

function Polaroid({ project, index }: { project: Project; index: number }) {
  const tilt = index % 2 === 0 ? "-rotate-2" : "rotate-2";

  return (
    <div
      className={`group/polaroid relative w-full transition-transform duration-500 ease-bounce hover:-translate-y-2 hover:scale-[1.03] hover:rotate-0 ${tilt}`}
    >
      <div className="border-2 border-fg bg-surface p-3 pb-12 shadow-[10px_10px_0_0_var(--color-fg)] transition-shadow duration-500 ease-bounce group-hover/polaroid:shadow-[16px_16px_0_0_var(--color-fg)] md:p-4 md:pb-14">
        <div className="relative aspect-[4/3] overflow-hidden">
          <div className="relative size-full transition-transform duration-700 ease-smooth group-hover/polaroid:scale-[1.06]">
            {project.image ? (
              <Image src={project.image} alt={project.title} fill sizes="(min-width: 768px) 45vw, 90vw" className="object-cover" />
            ) : (
              <ProjectArt art={project.art} />
            )}
          </div>
          <div
            aria-hidden
            className="absolute inset-0 flex items-end bg-linear-to-t from-black/85 via-black/35 to-transparent p-4 opacity-0 transition-opacity duration-500 ease-smooth group-hover/polaroid:opacity-100"
          >
            <ul className="flex translate-y-4 flex-wrap gap-1.5 transition-transform duration-500 ease-bounce group-hover/polaroid:translate-y-0">
              {project.tags.map((t) => (
                <li key={t} className="bg-white px-2 py-1 font-mono text-[10px] font-bold text-black uppercase">
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <p className="absolute right-4 bottom-4 left-4 truncate font-mono text-xs uppercase tracking-widest text-muted md:right-5 md:bottom-5 md:left-5">
          {project.caption}
        </p>
      </div>

      <span className="absolute -top-4 left-6 -rotate-3 bg-accent/85 px-5 py-1.5 font-mono text-xs font-bold uppercase tracking-widest text-black shadow-sm transition-transform duration-500 ease-bounce group-hover/polaroid:-translate-y-1 group-hover/polaroid:-rotate-6">
        Quest {nn(index + 1)}
      </span>
      <span
        className={`absolute -top-5 -right-3 rotate-6 rounded-full border-2 border-fg px-4 py-1.5 text-sm font-bold uppercase tracking-wider shadow-[3px_3px_0_0_var(--color-fg)] motion-safe:group-hover/polaroid:animate-wiggle ${stickerStyles[project.tone]}`}
      >
        {project.badge}
      </span>
    </div>
  );
}

type SlideProps = {
  project: Project;
  index: number;
  className?: string;
  style?: CSSProperties;
  compact?: boolean;
};

const SHORT_NUMBER = "[@media(max-height:720px)]:text-[3.25rem]";
const SHORT_HIDE = "[@media(max-height:720px)]:hidden";

export function ProjectSlide({ project, index, className = "", style, compact = false }: SlideProps) {
  const links = project.links.filter((l) => l.href);

  return (
    <article
      style={style}
      className={`grid items-center gap-10 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:gap-14 ${className}`}
    >
      <div className="mx-auto w-full max-w-[min(100%,60vh)]">
        <Polaroid project={project} index={index} />
      </div>

      <div>
        <p
          className={`text-[clamp(3.5rem,7vw,6rem)] leading-[0.85] font-bold tracking-tighter text-accent ${
            compact ? SHORT_NUMBER : ""
          }`}
        >
          {nn(index + 1)}
        </p>
        <h3 className="mt-3 text-2xl leading-tight font-bold tracking-tight md:text-[clamp(1.6rem,2.4vw,2.25rem)]">
          {project.title}
        </h3>
        <p className="mt-2 font-semibold text-accent">{project.subtitle}</p>
        <p className="mt-3 leading-relaxed text-fg/75">{project.description}</p>

        {project.metrics && project.metrics.length > 0 && (
          <dl className="mt-4 flex flex-wrap gap-x-8 gap-y-3">
            {project.metrics.map((m) => (
              <div key={m.label} className="flex flex-col-reverse">
                <dt className="font-mono text-[10px] uppercase tracking-widest text-muted">{m.label}</dt>
                <dd className="text-2xl font-bold tracking-tight md:text-3xl">{m.value}</dd>
              </div>
            ))}
          </dl>
        )}

        <ul className={`mt-4 flex flex-wrap gap-2 ${compact ? SHORT_HIDE : ""}`}>
          {project.tags.map((t) => (
            <li
              key={t}
              className="border border-line bg-surface px-2.5 py-1 font-mono text-[11px] text-muted transition-colors duration-300 hover:border-fg hover:text-fg motion-safe:hover:animate-wiggle"
            >
              {t}
            </li>
          ))}
        </ul>

        {links.length > 0 && (
          <div className="mt-6 flex flex-wrap gap-6">
            {links.map((l) => (
              <a
                key={l.label}
                href={l.href}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest hover:text-accent"
              >
                {l.label}
                <span className="transition-transform duration-300 ease-bounce group-hover:translate-x-1 group-hover:-translate-y-0.5">↗</span>
              </a>
            ))}
          </div>
        )}
      </div>
    </article>
  );
}
