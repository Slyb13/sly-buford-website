/**
 * Server-only Mailchimp sync used by /api/subscribe. Never import this from a
 * client component: it reads MAILCHIMP_API_KEY.
 *
 * Rules:
 *   - New contact + wants email  -> added as "subscribed".
 *   - New contact + no consent   -> added as "transactional" (Mailchimp shows
 *                                   this as "Non-subscribed").
 *   - Existing contact           -> status is left alone. The one exception:
 *                                   a non-subscribed contact who now asks for
 *                                   email is moved to "subscribed".
 *   - Every submission adds the site tag and the form tag.
 */
import { createHash } from "crypto";

const DEFAULT_AUDIENCE_ID = "8ed099e30e";
const DEFAULT_DATACENTER = "us14";
const TIMEOUT_MS = 10000;

export type MailchimpInput = {
  email: string;
  firstName?: string;
  lastName?: string;
  wantsEmail: boolean;
  tags: string[];
};

export type MailchimpPlan = {
  audienceId: string;
  ifNew: { status: "subscribed" | "transactional"; merge_fields: Record<string, string> };
  ifExisting: string;
  tags: string[];
};

export type MailchimpResult =
  | { ok: true; created: boolean; status: string }
  | { ok: false; reason: "not_configured" | "invalid_email" | "error" };

function audienceId() {
  return process.env.MAILCHIMP_AUDIENCE_ID || DEFAULT_AUDIENCE_ID;
}

function mergeFields(input: MailchimpInput) {
  return {
    ...(input.firstName ? { FNAME: input.firstName } : {}),
    ...(input.lastName ? { LNAME: input.lastName } : {}),
  };
}

/** What would be sent. Used by the dry run; makes no network calls. */
export function planMailchimp(input: MailchimpInput): MailchimpPlan {
  return {
    audienceId: audienceId(),
    ifNew: {
      status: input.wantsEmail ? "subscribed" : "transactional",
      merge_fields: mergeFields(input),
    },
    ifExisting: input.wantsEmail
      ? "keep status (non-subscribed is moved to subscribed)"
      : "keep status",
    tags: input.tags,
  };
}

export async function syncToMailchimp(
  input: MailchimpInput,
): Promise<MailchimpResult> {
  const apiKey = process.env.MAILCHIMP_API_KEY;
  if (!apiKey) {
    console.error("MAILCHIMP_API_KEY is not set.");
    return { ok: false, reason: "not_configured" };
  }

  // Mailchimp keys end with their datacenter, e.g. "...-us14".
  const datacenter = apiKey.split("-")[1] || DEFAULT_DATACENTER;
  const hash = createHash("md5").update(input.email.toLowerCase()).digest("hex");
  const memberUrl = `https://${datacenter}.api.mailchimp.com/3.0/lists/${audienceId()}/members/${hash}`;
  const headers = {
    "Content-Type": "application/json",
    Authorization: `Basic ${Buffer.from(`anystring:${apiKey}`).toString("base64")}`,
  };
  const call = (url: string, method: string, body?: unknown) =>
    fetch(url, {
      method,
      headers,
      cache: "no-store",
      body: body ? JSON.stringify(body) : undefined,
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });

  try {
    // 1. Does this contact already exist, and with what status?
    const lookup = await call(`${memberUrl}?fields=status`, "GET");
    let existingStatus: string | null = null;
    if (lookup.ok) {
      existingStatus = ((await lookup.json()) as { status?: string }).status ?? null;
    } else if (lookup.status !== 404) {
      console.error("Mailchimp lookup failed:", lookup.status);
      return { ok: false, reason: "error" };
    }

    const isNew = existingStatus === null || existingStatus === "archived";
    let status = existingStatus ?? "";

    // 2. Create the contact, or upgrade a non-subscribed one who opted in.
    if (isNew) {
      status = input.wantsEmail ? "subscribed" : "transactional";
      const created = await call(memberUrl, "PUT", {
        email_address: input.email,
        status_if_new: status,
        status,
        merge_fields: mergeFields(input),
      });
      if (!created.ok) {
        const detail = (await created.json().catch(() => null)) as {
          title?: string;
        } | null;
        console.error("Mailchimp create failed:", created.status, detail?.title);
        return {
          ok: false,
          reason: detail?.title === "Invalid Resource" ? "invalid_email" : "error",
        };
      }
    } else if (input.wantsEmail && existingStatus === "transactional") {
      const upgraded = await call(memberUrl, "PATCH", { status: "subscribed" });
      if (upgraded.ok) status = "subscribed";
      else console.error("Mailchimp opt-in upgrade failed:", upgraded.status);
    }

    // 3. Tags (added, never removed).
    const tagged = await call(`${memberUrl}/tags`, "POST", {
      tags: input.tags.map((name) => ({ name, status: "active" })),
    });
    if (!tagged.ok) console.error("Mailchimp tag update failed:", tagged.status);

    return { ok: true, created: isNew, status };
  } catch (error) {
    console.error("Mailchimp request error:", error);
    return { ok: false, reason: "error" };
  }
}
