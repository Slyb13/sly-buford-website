"use client";

import { useState } from "react";

export default function CopyButton({ text, label }: { text: string; label: string }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  }

  return (
    <button
      type="button"
      onClick={copy}
      className="rounded-sm border border-white/60 px-4 py-2 text-sm font-semibold uppercase tracking-[0.1em] text-white transition-colors hover:bg-white hover:text-black"
    >
      <span aria-live="polite">{copied ? "Copied" : `Copy ${label}`}</span>
    </button>
  );
}
