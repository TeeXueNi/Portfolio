"use client";

import { useEffect, useState } from "react";
import { profile } from "@/data/profile";
import { StatusDot } from "./StatusDot";

const links = [
  { href: "#profile", label: "Profile", n: "02" },
  { href: "#quests", label: "Projects", n: "03" },
  { href: "#stats", label: "Stats", n: "04" },
  { href: "#journey", label: "Journey", n: "05" },
  { href: "#contact", label: "Contact", n: "06" },
];

export function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const solid = scrolled || open;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300 ${
        solid ? "border-line bg-bg/80 backdrop-blur-md" : "border-transparent"
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 md:px-8">
        <a href="#top" className="font-mono text-sm font-bold tracking-[0.25em]" aria-label="Back to top">
          <span className="text-accent">[</span>
          {profile.initials}
          <span className="text-accent">]</span>
        </a>

        <ul className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="group link-slide font-mono text-xs uppercase tracking-widest text-muted transition-colors duration-300 hover:text-fg"
              >
                <span className="text-accent/60 transition-colors group-hover:text-accent">{l.n}</span>{" "}
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <span className="hidden items-center gap-2 rounded-full border border-line px-3 py-1 font-mono text-[11px] uppercase tracking-widest text-muted sm:inline-flex">
            <StatusDot />
            {profile.status}
          </span>
          <button
            type="button"
            className="flex size-9 flex-col items-center justify-center gap-1.5 border border-line md:hidden"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
          >
            <span className={`h-px w-4 bg-fg transition-transform ${open ? "translate-y-[3.5px] rotate-45" : ""}`} />
            <span className={`h-px w-4 bg-fg transition-transform ${open ? "-translate-y-[3.5px] -rotate-45" : ""}`} />
          </button>
        </div>
      </nav>

      {open && (
        <ul id="mobile-menu" className="space-y-1 border-t border-line px-5 py-4 md:hidden">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                onClick={() => setOpen(false)}
                className="block py-2 font-mono text-sm uppercase tracking-widest text-muted hover:text-fg"
              >
                <span className="text-accent">{l.n}</span> {l.label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}
