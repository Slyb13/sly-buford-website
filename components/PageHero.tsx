import Image from "next/image";
import type { ReactNode } from "react";

/** Background photos for the inner page headers. Texture only: shown in
    black and white, dimmed, and faded into black behind the words. The
    industry photos are never presented as Sly's own companies. */
const backgrounds = {
  office: { src: "/images/hero.jpg", position: "object-[40%_22%]" },
  officeWide: { src: "/images/hero.jpg", position: "object-[60%_35%]" },
  metal: { src: "/images/industry-metal.jpg", position: "object-center" },
  materials: { src: "/images/industry-materials.jpg", position: "object-[50%_70%]" },
  building: { src: "/images/industry-building-services.jpg", position: "object-[70%_30%]" },
  utility: { src: "/images/industry-utility.jpg", position: "object-[50%_40%]" },
  rooftop: { src: "/images/industry-plumbing.jpg", position: "object-[30%_55%]" },
} as const;

export type HeroBackground = keyof typeof backgrounds;

/** Hero used on every page except Home. Sits under the fixed menu. */
export default function PageHero({
  eyebrow,
  title,
  text,
  background,
}: {
  eyebrow: string;
  title: ReactNode;
  text: string;
  background?: HeroBackground;
}) {
  const bg = background ? backgrounds[background] : null;
  return (
    <section className="relative overflow-hidden bg-black pb-16 pt-36 text-white md:pb-24 md:pt-44">
      {bg && (
        <div className="absolute inset-0 md:left-[35%]" aria-hidden="true">
          <Image
            src={bg.src}
            alt=""
            fill
            priority
            sizes="100vw"
            className={`object-cover opacity-45 grayscale ${bg.position}`}
          />
          {/* Words sit on near-black; the photo shows through on the right. */}
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/60 to-black/25 max-md:via-black/80" />
          <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-black/80 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/70 to-transparent" />
        </div>
      )}
      <div className="container-site relative">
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
