"use client";

import { useId, useRef, useState, type FormEvent } from "react";
import EmailInstead from "./EmailInstead";
import HoneypotField from "./HoneypotField";
import { FORMS_ENABLED } from "@/lib/flags";
import { HONEYPOT_FIELD, submitForm, type FormId } from "@/lib/forms";

export type LeadField = {
  /** Readable label sent to Pipedrive, e.g. "Investment range". */
  key: string;
  label: string;
  type: "text" | "tel" | "select" | "textarea";
  required?: boolean;
  options?: string[];
  placeholder?: string;
  autoComplete?: string;
};

type LeadFormProps = {
  form: FormId;
  fields: LeadField[];
  button: string;
  success: string;
  error: string;
  smallPrint?: string;
  tone?: "light" | "dark";
};

const CONSENT_LABEL = "Send me updates from Sly Buford and Tenth Street Group by email.";

/**
 * Inquiry form: first name, last name, email, then the given fields and an
 * unchecked "Send me updates" box. Posts to /api/subscribe.
 */
function LiveLeadForm({
  form,
  fields,
  button,
  success,
  error,
  smallPrint,
  tone = "light",
}: LeadFormProps) {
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

    const extra: Record<string, string> = {};
    for (const field of fields) {
      const value = text(field.key);
      if (value) extra[field.key] = value;
    }

    setState("sending");
    setMessage("");

    const result = await submitForm({
      form,
      email: text("email"),
      firstName: text("firstName"),
      lastName: text("lastName"),
      fields: extra,
      consent: data.get("consent") === "on",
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
      <div
        role="status"
        className={`rounded-sm border-l-4 border-brand p-6 ${
          dark ? "bg-neutral-900 text-white" : "bg-brand-light text-black"
        }`}
      >
        <p className="text-lg font-semibold leading-relaxed">{success}</p>
        <button
          type="button"
          onClick={() => setState("idle")}
          className={`mt-4 text-sm font-semibold underline underline-offset-4 ${
            dark ? "text-neutral-200" : "text-brand-dark"
          }`}
        >
          Send another message
        </button>
      </div>
    );
  }

  const inputClass = `w-full rounded-sm border px-4 py-3 text-base outline-none transition-colors focus:border-brand focus:ring-1 focus:ring-brand ${
    dark
      ? "border-neutral-600 bg-neutral-950 text-white placeholder:text-neutral-400"
      : "border-neutral-400 bg-white text-neutral-900 placeholder:text-neutral-500"
  }`;
  const labelClass = `mb-2 block text-sm font-semibold ${dark ? "text-neutral-100" : "text-neutral-900"}`;
  const optional = (
    <span className={`font-normal ${dark ? "text-neutral-300" : "text-neutral-600"}`}> (optional)</span>
  );

  return (
    <form
      onSubmit={handleSubmit}
      onFocus={() => {
        startedAt.current ??= Date.now();
      }}
      className="relative space-y-5"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor={`${id}-first`} className={labelClass}>
            First Name
          </label>
          <input id={`${id}-first`} name="firstName" type="text" required autoComplete="given-name" maxLength={100} className={inputClass} />
        </div>
        <div>
          <label htmlFor={`${id}-last`} className={labelClass}>
            Last Name
          </label>
          <input id={`${id}-last`} name="lastName" type="text" required autoComplete="family-name" maxLength={100} className={inputClass} />
        </div>
      </div>

      <div>
        <label htmlFor={`${id}-email`} className={labelClass}>
          Email
        </label>
        <input id={`${id}-email`} name="email" type="email" required autoComplete="email" maxLength={320} className={inputClass} />
      </div>

      {fields.map((field) => {
        const fieldId = `${id}-${field.key}`;
        return (
          <div key={field.key}>
            <label htmlFor={fieldId} className={labelClass}>
              {field.label}
              {!field.required && optional}
            </label>
            {field.type === "select" ? (
              <select id={fieldId} name={field.key} required={field.required} defaultValue="" className={inputClass}>
                <option value="">Select an option</option>
                {field.options?.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            ) : field.type === "textarea" ? (
              <textarea
                id={fieldId}
                name={field.key}
                required={field.required}
                rows={5}
                maxLength={5000}
                placeholder={field.placeholder}
                className={`${inputClass} resize-y`}
              />
            ) : (
              <input
                id={fieldId}
                name={field.key}
                type={field.type}
                required={field.required}
                maxLength={200}
                placeholder={field.placeholder}
                autoComplete={field.autoComplete}
                className={inputClass}
              />
            )}
          </div>
        );
      })}

      <label className={`flex items-start gap-3 text-base leading-snug ${dark ? "text-neutral-100" : "text-neutral-800"}`}>
        <input type="checkbox" name="consent" className="mt-0.5 h-5 w-5 shrink-0 accent-brand" />
        <span>{CONSENT_LABEL}</span>
      </label>

      <button
        type="submit"
        disabled={state === "sending"}
        className="inline-flex w-full items-center justify-center rounded-sm bg-brand px-8 py-4 text-sm font-semibold uppercase tracking-[0.1em] text-white transition-colors hover:bg-brand-dark disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
      >
        {state === "sending" ? "Sending..." : button}
      </button>

      {message && (
        <p
          role="alert"
          className={`rounded-sm border-l-4 border-red-500 px-4 py-3 text-base font-medium ${
            dark ? "bg-red-950 text-red-100" : "bg-red-50 text-red-800"
          }`}
        >
          {message}
        </p>
      )}

      {smallPrint && (
        <p className={`text-sm leading-relaxed ${dark ? "text-neutral-300" : "text-neutral-600"}`}>
          {smallPrint}
        </p>
      )}

      <HoneypotField />
    </form>
  );
}

/** Shows the form, or an email link while the forms are switched off. */
export default function LeadForm(props: LeadFormProps) {
  return FORMS_ENABLED ? <LiveLeadForm {...props} /> : <EmailInstead form={props.form} tone={props.tone} />;
}
