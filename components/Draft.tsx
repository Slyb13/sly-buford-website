import type { ReactNode } from "react";

/**
 * Visible marker for wording that has not been approved by an attorney.
 * Every use of this component must be removed before the site goes live.
 */
export function DraftLabel({ children = "Draft - for attorney review" }: { children?: ReactNode }) {
  return (
    <span className="inline-block rounded-sm bg-amber-300 px-2 py-1 text-sm font-bold uppercase tracking-[0.1em] text-black">
      {children}
    </span>
  );
}

/** A bracketed note addressed to the attorney. */
export function AttorneyNote({ children }: { children: ReactNode }) {
  return (
    <p className="rounded-sm border border-amber-400 bg-amber-50 px-4 py-3 text-sm leading-relaxed text-amber-950">
      <strong>Attorney:</strong> {children}
    </p>
  );
}

export const FOOTER_DISCLAIMER =
  "This website is for informational purposes only and is not an offer to sell or a solicitation of an offer to buy any security. Any offer is made only through definitive offering documents to accredited investors. Investing involves risk, including loss of principal. Targets are goals, not results.";
