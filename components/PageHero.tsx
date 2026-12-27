import type { ReactNode } from "react";

/** Black hero used on every page except Home. Sits under the fixed menu. */
export default function PageHero({
  eyebrow,
  title,
  text,
}: {
  eyebrow: string;
  title: ReactNode;
  text: string;
}) {
  return (
    <section className="bg-black pb-16 pt-36 text-white md:pb-24 md:pt-44">
      <div className="container-site">
        <p className="eyebrow mb-5 text-brand">{eyebrow}</p>
        <h1 className="max-w-4xl text-4xl font-bold leading-[1.06] tracking-tight md:text-6xl">
          {title}
        </h1>
        <div className="mt-7 h-1 w-16 bg-brand" />
        <p className="mt-7 max-w-2xl text-lg leading-relaxed text-neutral-200 md:text-xl">
          {text}
        </p>
      </div>
    </section>
  );
}
