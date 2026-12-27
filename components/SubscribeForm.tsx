"use client";

import { useId, useRef, useState, type FormEvent } from "react";
import EmailInstead from "./EmailInstead";
import HoneypotField from "./HoneypotField";
import MailchimpDirectForm from "./MailchimpDirectForm";
import { FORMS_ENABLED } from "@/lib/flags";
import { HONEYPOT_FIELD, submitForm, type FormId } from "@/lib/forms";

type SubscribeFormProps = {
  form: FormId;
  button: string;
  consent: string;
  success: string;
  error?: string;
  tone?: "light" | "dark";
  center?: boolean;
};

/** Email-only signup (newsletter, book waitlist). Posts to /api/subscribe. */
function LiveSubscribeForm({
  form,
  button,
  consent,
  success,
  error = "Something went wrong. Please try again.",
  tone = "dark",
  center = false,
}: SubscribeFormProps) {
  const id = useId();
  const startedAt = useRef<number | null>(null);
  const [state, setState] = useState<"idle" | "sending" | "sent">("idle");
  const [message, setMessage] = useState("");

  const dark = tone === "dark";

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (state === "sending") return;

    const data = new FormData(event.currentTarget);
    const text = (name: string) => {
      const value = data.get(name);
      return typeof value === "string" ? value.trim() : "";
    };

    setState("sending");
    setMessage("");

    const result = await submitForm({
      form,
      email: text("email"),
      honeypot: text(HONEYPOT_FIELD),
      elapsedMs: startedAt.current ? Date.now() - startedAt.current : 0,
    });

    if (!result.ok) {
      setState("idle");
      setMessage(result.error || error);
      return;
    }

    setState("sent");
  }

  if (state === "sent") {
    return (
      <p
        role="status"
        className={`rounded-sm border-l-4 border-brand px-5 py-4 text-lg font-semibold ${
          dark ? "bg-neutral-900 text-white" : "bg-brand-light text-black"
        } ${center ? "mx-auto max-w-xl text-left" : ""}`}
      >
        {success}
      </p>
    );
  }

  return (
    <div className={center ? "mx-auto max-w-xl" : "max-w-xl"}>
      <form
        onSubmit={handleSubmit}
        onFocus={() => {
          startedAt.current ??= Date.now();
        }}
        className="relative flex flex-col gap-3 sm:flex-row"
      >
        <label htmlFor={`${id}-email`} className="sr-only">
          Email address
        </label>
        <input
          id={`${id}-email`}
          name="email"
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
        <button
          type="submit"
          disabled={state === "sending"}
          className="shrink-0 rounded-sm bg-brand px-7 py-3.5 text-sm font-semibold uppercase tracking-[0.1em] text-white transition-colors hover:bg-brand-dark disabled:cursor-not-allowed disabled:opacity-60"
        >
          {state === "sending" ? "Sending..." : button}
        </button>
        <HoneypotField />
      </form>

      {message && (
        <p
          role="alert"
          className={`mt-3 rounded-sm border-l-4 border-red-500 px-4 py-3 text-left text-base font-medium ${
            dark ? "bg-red-950 text-red-100" : "bg-red-50 text-red-800"
          }`}
        >
          {message}
        </p>
      )}

      <p className={`mt-4 text-sm leading-relaxed ${dark ? "text-neutral-300" : "text-neutral-600"}`}>
        {consent}
      </p>
    </div>
  );
}

/**
 * Shows the on-site form. While the forms are switched off, the newsletter
 * posts straight to Mailchimp and the book waitlist becomes an email link.
 */
export default function SubscribeForm(props: SubscribeFormProps) {
  if (FORMS_ENABLED) return <LiveSubscribeForm {...props} />;
  if (props.form === "newsletter") {
    return <MailchimpDirectForm button={props.button} consent={props.consent} tone={props.tone} center={props.center} />;
  }
  return <EmailInstead form={props.form} tone={props.tone ?? "dark"} />;
}
