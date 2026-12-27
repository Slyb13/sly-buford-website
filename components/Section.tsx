import type { ReactNode } from "react";

type Tone = "white" | "muted" | "black";

const tones: Record<Tone, string> = {
  white: "bg-white text-neutral-900",
  muted: "bg-neutral-50 text-neutral-900",
  black: "bg-black text-white",
};

export function Section({
  children,
  tone = "white",
  id,
  className = "",
}: {
  children: ReactNode;
  tone?: Tone;
  id?: string;
  className?: string;
}) {
  return (
    <section id={id} className={`py-20 md:py-28 ${tones[tone]} ${className}`}>
      <div className="container-site">{children}</div>
    </section>
  );
}

/** Small uppercase label above a heading. */
export function Eyebrow({
  children,
  dark = false,
  className = "",
}: {
  children: ReactNode;
  dark?: boolean;
  className?: string;
}) {
  return (
    <p className={`eyebrow ${dark ? "text-brand" : "text-brand-dark"} ${className}`}>
      {children}
    </p>
  );
}

export function Heading({
  eyebrow,
  children,
  text,
  dark = false,
  align = "left",
  as: Tag = "h2",
  className = "",
}: {
  eyebrow?: string;
  children: ReactNode;
  text?: ReactNode;
  dark?: boolean;
  align?: "left" | "center";
  as?: "h2" | "h3";
  className?: string;
}) {
  return (
    <div
      className={`${align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl"} ${className}`}
    >
      {eyebrow && (
        <Eyebrow dark={dark} className="mb-4">
          {eyebrow}
        </Eyebrow>
      )}
      <Tag
        className={`text-3xl font-bold leading-[1.12] tracking-tight md:text-[2.75rem] ${
          dark ? "text-white" : "text-black"
        }`}
      >
        {children}
      </Tag>
      <div className={`mt-6 h-1 w-16 bg-brand ${align === "center" ? "mx-auto" : ""}`} />
      {text && (
        <p
          className={`mt-6 text-lg leading-relaxed ${
            dark ? "text-neutral-300" : "text-neutral-700"
          }`}
        >
          {text}
        </p>
      )}
    </div>
  );
}
