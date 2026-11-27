import { profile } from "@/data/profile";

export function Footer() {
  return (
    <footer className="theme-dark border-t border-line bg-bg">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-8 md:flex-row md:items-center md:justify-between md:px-8">
        <p className="font-mono text-xs uppercase tracking-widest text-muted">
          © {new Date().getFullYear()} {profile.name} <span className="text-accent">//</span>
        </p>
        <a
          href="#top"
          className="link-slide font-mono text-xs uppercase tracking-widest text-muted transition-colors duration-300 hover:text-fg"
        >
          Insert coin to continue ↑
        </a>
      </div>
    </footer>
  );
}
