/**
 * Newsletter signup that posts straight to Mailchimp's own hosted form, as
 * the old site did. Used while FORMS_ENABLED is false (lib/flags.ts); it
 * needs no API keys. Mailchimp shows its confirmation page in a new tab.
 */
const ACTION =
  "https://slybuford.us14.list-manage.com/subscribe/post?u=a021db2ab0b3e33e42f4a1026&id=8ed099e30e&f_id=0055bfe5f0";
/** Mailchimp's own bot trap. Must stay empty. */
const BOT_FIELD = "b_a021db2ab0b3e33e42f4a1026_8ed099e30e";

export default function MailchimpDirectForm({
  button,
  consent,
  tone = "dark",
  center = false,
}: {
  button: string;
  consent: string;
  tone?: "light" | "dark";
  center?: boolean;
}) {
  const dark = tone === "dark";

  return (
    <div className={center ? "mx-auto max-w-xl" : "max-w-xl"}>
      <form
        action={ACTION}
        method="post"
        target="_blank"
        className="relative flex flex-col gap-3 sm:flex-row"
      >
        <label htmlFor="newsletter-email" className="sr-only">
          Email address
        </label>
        <input
          id="newsletter-email"
          name="EMAIL"
          type="email"
          required
          autoComplete="email"
          maxLength={320}
          placeholder="Your email address"
          className={`w-full rounded-sm border px-4 py-3.5 text-base outline-none transition-colors focus:border-brand focus:ring-1 focus:ring-brand ${
            dark
              ? "border-neutral-600 bg-neutral-950 text-white placeholder:text-neutral-400"
              : "border-neutral-400 bg-white text-neutral-900 placeholder:text-neutral-500"
          }`}
        />
        <div aria-hidden="true" className="absolute -left-[5000px]">
          <input type="text" name={BOT_FIELD} tabIndex={-1} defaultValue="" autoComplete="off" />
        </div>
        <button
          type="submit"
          className="shrink-0 rounded-sm bg-brand px-7 py-3.5 text-sm font-semibold uppercase tracking-[0.1em] text-white transition-colors hover:bg-brand-dark"
        >
          {button}
          <span className="sr-only"> (opens in a new tab)</span>
        </button>
      </form>
      <p className={`mt-4 text-sm leading-relaxed ${dark ? "text-neutral-300" : "text-neutral-600"}`}>
        {consent}
      </p>
    </div>
  );
}
