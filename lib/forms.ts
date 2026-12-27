/**
 * Shared form definitions. Imported by the browser and by the API route, so
 * this file must never contain secrets or server-only code.
 *
 * Every form posts to /api/subscribe. To add a form: add an entry to FORMS,
 * render <HoneypotField /> inside the <form>, and call submitForm().
 */

export const SITE_TAG = "slybuford.com";

type FormConfig = {
  /** Shown in the Mailchimp tag and the Pipedrive lead title. */
  label: string;
  /**
   * true: the form itself is a signup (newsletter, waitlist), so the visitor
   * is subscribed. false: the visitor is only subscribed if they tick the
   * "Send me updates" box.
   */
  signup: boolean;
  /** Field labels that must be filled in, checked again on the server. */
  required: string[];
  requireName: boolean;
};

export const FORMS = {
  newsletter: {
    label: "Newsletter",
    signup: true,
    required: [],
    requireName: false,
  },
  "book-waitlist": {
    label: "Book Waitlist",
    signup: true,
    required: [],
    requireName: false,
  },
  contact: {
    label: "Contact Form",
    signup: false,
    required: ["How can I help you?", "Message"],
    requireName: true,
  },
  invest: {
    label: "Invest Form",
    signup: false,
    required: ["Accredited investor?"],
    requireName: true,
  },
  media: {
    label: "Media Inquiry",
    signup: false,
    required: ["Message"],
    requireName: true,
  },
  consulting: {
    label: "Consulting Call",
    signup: false,
    required: ["Situation"],
    requireName: true,
  },
  speaking: {
    label: "Speaking Inquiry",
    signup: false,
    required: ["Event details"],
    requireName: true,
  },
} as const satisfies Record<string, FormConfig>;

export type FormId = keyof typeof FORMS;

export function isFormId(value: unknown): value is FormId {
  return typeof value === "string" && Object.hasOwn(FORMS, value);
}

/** e.g. "slybuford.com - Invest Form" */
export function sourceTag(form: FormId) {
  return `${SITE_TAG} - ${FORMS[form].label}`;
}

/** Name of the hidden anti-spam input rendered by <HoneypotField />. */
export const HONEYPOT_FIELD = "fax_number";

export type SubmitInput = {
  form: FormId;
  email: string;
  firstName?: string;
  lastName?: string;
  /** Everything else the visitor entered, keyed by a readable label. */
  fields?: Record<string, string>;
  /** The "Send me updates" box. Ignored for signup forms. */
  consent?: boolean;
  honeypot?: string;
  /** Milliseconds between the form appearing and being sent. */
  elapsedMs?: number;
};

export type SubmitResult = { ok: true } | { ok: false; error?: string };

export async function submitForm(input: SubmitInput): Promise<SubmitResult> {
  try {
    const response = await fetch("/api/subscribe", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...input,
        pageUrl: typeof window !== "undefined" ? window.location.href : undefined,
      }),
    });

    if (response.ok) return { ok: true };

    const data = await response.json().catch(() => null);
    return {
      ok: false,
      error: typeof data?.error === "string" ? data.error : undefined,
    };
  } catch {
    return { ok: false };
  }
}
