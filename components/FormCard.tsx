import type { ReactNode } from "react";

/** White card that frames a form with its heading and intro. */
export default function FormCard({
  title,
  text,
  children,
  id,
}: {
  title: ReactNode;
  text: string;
  children: ReactNode;
  id?: string;
}) {
  return (
    <div id={id} className="self-start rounded-sm border border-neutral-200 bg-white p-6 text-neutral-900 shadow-sm sm:p-10">
      <h2 className="text-2xl font-bold tracking-tight text-black md:text-3xl">{title}</h2>
      <p className="mt-3 text-lg leading-relaxed text-neutral-700">{text}</p>
      <div className="mt-8">{children}</div>
    </div>
  );
}
