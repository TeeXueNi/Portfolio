import { stack } from "@/data/profile";

export function Marquee() {
  const items = [...stack, ...stack];

  return (
    <section aria-label="Tech stack" className="relative overflow-hidden border-y-2 border-fg bg-accent py-5">
      <p className="sr-only">Tech stack: {stack.join(", ")}</p>
      <div aria-hidden className="fade-siblings flex w-max animate-marquee hover:[animation-play-state:paused]">
        {items.map((s, i) => (
          <span
            key={i}
            className="flex items-center gap-10 pr-10 font-mono text-sm font-bold uppercase tracking-[0.2em] text-black"
          >
            {s}
            <span>✦</span>
          </span>
        ))}
      </div>
    </section>
  );
}
