"use client";

import { useState } from "react";

export function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  };

  return (
    <button
      type="button"
      onClick={copy}
      className="inline-flex items-center gap-3 border border-line px-6 py-3.5 font-mono text-sm tracking-wider transition-[border-color,translate] duration-300 ease-bounce hover:-translate-y-0.5 hover:border-fg"
    >
      <span aria-live="polite">{copied ? "Copied! +10 XP" : email}</span>
      <span className="text-muted">{copied ? "✓" : "⧉"}</span>
    </button>
  );
}
