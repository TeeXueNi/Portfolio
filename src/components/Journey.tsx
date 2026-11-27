import { timeline } from "@/data/profile";
import { Reveal } from "./Reveal";
import { SectionHeader } from "./SectionHeader";

export function Journey() {
  return (
    <section id="journey" className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-20">
      <SectionHeader index="005" code="Save points" title="The journey so far" />

      <ol className="fade-siblings ml-1.5 border-l border-line">
        {timeline.map((t, i) => (
          <Reveal as="li" key={t.world} delay={i * 0.04} className="group/save relative pb-14 pl-8 last:pb-0 md:pl-12">
            <span
              aria-hidden
              className={`absolute top-1.5 -left-[7px] size-3.5 border-2 transition-[rotate,scale,background-color,border-color] duration-500 ease-bounce group-hover/save:scale-125 group-hover/save:rotate-45 ${
                t.current
                  ? "animate-pulse border-accent bg-accent"
                  : "border-fg bg-bg group-hover/save:border-accent group-hover/save:bg-accent"
              }`}
            />
            <div className="grid gap-2 md:grid-cols-[200px_1fr] md:gap-10">
              <div>
                <p className="font-mono text-xs uppercase tracking-widest text-accent">{t.world}</p>
                <p className="mt-1 font-mono text-sm text-muted">{t.date}</p>
              </div>
              <div>
                <h3 className="text-xl font-semibold tracking-tight transition-colors duration-300 group-hover/save:text-accent md:text-2xl">
                  {t.title}
                </h3>
                {t.org && <p className="mt-1 font-mono text-xs uppercase tracking-widest text-muted">{t.org}</p>}
                {t.description && <p className="mt-3 max-w-2xl leading-relaxed text-fg/75">{t.description}</p>}
                {t.points && (
                  <ul className="mt-3 max-w-2xl space-y-2 text-fg/75">
                    {t.points.map((p) => (
                      <li key={p} className="flex gap-3 leading-relaxed">
                        <span className="font-mono text-accent">▸</span>
                        {p}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          </Reveal>
        ))}
      </ol>
    </section>
  );
}
