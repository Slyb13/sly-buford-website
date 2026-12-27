import Link from "next/link";
import type { ReactNode } from "react";

type Variant = "primary" | "outline" | "outlineLight" | "black";

const base =
  "inline-flex items-center justify-center rounded-sm px-7 py-3.5 text-sm font-semibold uppercase tracking-[0.1em] transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2";

const variants: Record<Variant, string> = {
  primary: "bg-brand text-white hover:bg-brand-dark",
  black: "bg-black text-white hover:bg-neutral-800",
  outline: "border border-black bg-transparent text-black hover:bg-black hover:text-white",
  outlineLight:
    "border border-white/70 bg-transparent text-white hover:bg-white hover:text-black",
};

type ButtonProps = {
  children: ReactNode;
  href: string;
  variant?: Variant;
  className?: string;
  download?: boolean;
};

export default function Button({
  children,
  href,
  variant = "primary",
  className = "",
  download = false,
}: ButtonProps) {
  const classes = `${base} ${variants[variant]} ${className}`;

  if (download) {
    return (
      <a href={href} className={classes} download>
        {children}
      </a>
    );
  }

  if (/^https?:/.test(href)) {
    return (
      <a href={href} className={classes} target="_blank" rel="noopener noreferrer">
        {children}
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      {children}
    </Link>
  );
}
