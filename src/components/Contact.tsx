import { contact, profile } from "@/data/profile";
import { CopyEmail } from "./CopyEmail";
import { Reveal } from "./Reveal";

export function Contact() {
  const socials = profile.socials.filter((s) => s.href);

  return (
    <section id="contact" className="theme-dark bg-grid relative overflow-hidden bg-bg">
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-1/2 left-1/2 size-[900px] -translate-x-1/2 rounded-full bg-accent/20 blur-[140px]"
      />
      <div className="relative mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28">
        <Reveal>
          <p className="label">
            / 006 <span className="text-accent">//</span> Quest board
          </p>
          <h2 className="mt-6 text-[clamp(3rem,9vw,7.5rem)] font-bold leading-[0.9] tracking-tighter">
            Got a quest
            <br />
            <span className="text-outline transition-colors duration-300 hover:text-accent">for me?</span>
          </h2>
          <p className="mt-8 max-w-xl text-lg leading-relaxed text-muted">{contact.blurb}</p>
        </Reveal>

        <Reveal delay={0.15} className="mt-10 flex flex-wrap gap-4">
          <a
            href={`mailto:${profile.email}`}
            className="btn-pop inline-flex items-center gap-3 bg-accent px-6 py-3.5 font-mono text-sm font-bold uppercase tracking-widest text-black"
          >
            Accept quest →
          </a>
          <CopyEmail email={profile.email} />
        </Reveal>

        {socials.length > 0 && (
          <Reveal delay={0.25}>
            <ul className="mt-14 flex flex-wrap gap-x-8 gap-y-3">
              {socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    className="link-slide font-mono text-sm uppercase tracking-widest text-muted transition-colors duration-300 hover:text-fg"
                  >
                    {s.label} ↗
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>
        )}
      </div>
    </section>
  );
}
