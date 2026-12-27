import { sourceTag, type FormId } from "@/lib/forms";
import { CONTACT_EMAIL } from "@/lib/site";

/**
 * Stands in for a form while FORMS_ENABLED is false (lib/flags.ts): a button
 * that opens the visitor's email app, with the address written out for
 * anyone who prefers to copy it. The subject says which form it replaced.
 */
export default function EmailInstead({
  form,
  tone = "light",
}: {
  form: FormId;
  tone?: "light" | "dark";
}) {
  const dark = tone === "dark";
  const href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(sourceTag(form))}`;

  return (
    <div>
      <a
        href={href}
        className="inline-block rounded-sm bg-brand px-7 py-3.5 text-sm font-semibold uppercase tracking-[0.1em] text-white transition-colors hover:bg-brand-dark"
      >
        Send an Email
      </a>
      <p className={`mt-5 text-base leading-relaxed ${dark ? "text-neutral-200" : "text-neutral-700"}`}>
        Or write to{" "}
        <a
          href={href}
          className={`break-all font-semibold underline underline-offset-4 ${
            dark ? "text-white hover:text-brand" : "text-brand-dark"
          }`}
        >
          {CONTACT_EMAIL}
        </a>
      </p>
    </div>
  );
}
