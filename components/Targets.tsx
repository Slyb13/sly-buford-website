import { TARGETS_NOTE, targets } from "@/lib/site";

/** The three long-term targets. They are always labeled as targets. */
export default function Targets() {
  return (
    <div>
      <dl className="grid gap-8 border-y border-neutral-800 py-10 sm:grid-cols-3">
        {targets.map((target) => (
          <div key={target.label} className="flex flex-col-reverse gap-2">
            <dt className="eyebrow text-neutral-200">{target.label}</dt>
            <dd className="text-5xl font-bold tracking-tight text-white md:text-6xl">
              {target.figure}
            </dd>
          </div>
        ))}
      </dl>
      <p className="mt-4 text-base text-neutral-300">{TARGETS_NOTE}</p>
    </div>
  );
}
