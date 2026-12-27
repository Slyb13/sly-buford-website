import { NextResponse } from "next/server";
import { FORMS, SITE_TAG, isFormId, sourceTag } from "@/lib/forms";
import { planMailchimp, syncToMailchimp } from "@/lib/mailchimp";
import { buildNote, leadTitle, syncToPipedrive } from "@/lib/pipedrive";

/**
 * Single endpoint for every form on the site.
 *
 * POST { form, email, firstName?, lastName?, fields?, consent?, pageUrl?,
 *        honeypot?, elapsedMs? }
 *
 *   1. Spam checks: hidden field, fill time, same-site origin, rate limit.
 *   2. Mailchimp: add or tag the contact (see lib/mailchimp.ts for the rules).
 *   3. Pipedrive: Person + Lead labeled "Websites" + Note with every field.
 *
 * Keys never reach the browser. Set FORMS_DRY_RUN=1 to validate and log what
 * would be sent without contacting Mailchimp or Pipedrive.
 */

export const maxDuration = 30;

const MAX_FIELDS = 20;
const MAX_LABEL_LENGTH = 100;
const MAX_VALUE_LENGTH = 5000;
const MAX_NAME_LENGTH = 100;
const MIN_FILL_MS = 1500;

const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX = 6;
/** Best effort only: memory is per server instance. */
const recentByIp = new Map<string, number[]>();

function rateLimited(ip: string) {
  const now = Date.now();
  const recent = (recentByIp.get(ip) ?? []).filter((t) => now - t < RATE_WINDOW_MS);
  recent.push(now);
  recentByIp.set(ip, recent);
  if (recentByIp.size > 5000) recentByIp.clear();
  return recent.length > RATE_MAX;
}

function isValidEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value);
}

function cleanString(value: unknown, maxLength: number) {
  return typeof value === "string" ? value.trim().slice(0, maxLength) : "";
}

/** Keep only non-empty string fields, with limits on count and size. */
function cleanFields(value: unknown) {
  const fields: Record<string, string> = {};
  if (!value || typeof value !== "object" || Array.isArray(value)) return fields;

  for (const [rawLabel, rawValue] of Object.entries(value).slice(0, MAX_FIELDS)) {
    const label = cleanString(rawLabel, MAX_LABEL_LENGTH);
    const text = cleanString(rawValue, MAX_VALUE_LENGTH);
    if (label && text) fields[label] = text;
  }
  return fields;
}

function fail(status: number, error?: string) {
  return NextResponse.json(error ? { error } : {}, { status });
}

export async function POST(request: Request) {
  // Browsers always send Origin on a POST. Reject other sites posting here.
  const origin = request.headers.get("origin");
  const host = request.headers.get("x-forwarded-host") || request.headers.get("host");
  if (origin && host) {
    try {
      if (new URL(origin).host !== host) return fail(403);
    } catch {
      return fail(403);
    }
  }

  let body: Record<string, unknown>;
  try {
    const parsed = await request.json();
    if (!parsed || typeof parsed !== "object") throw new Error("Invalid body");
    body = parsed as Record<string, unknown>;
  } catch {
    return fail(400);
  }

  // Spam traps: bots fill the hidden field or submit instantly. Pretend it
  // worked and do nothing.
  const elapsedMs = typeof body.elapsedMs === "number" ? body.elapsedMs : 0;
  if (cleanString(body.honeypot, 10) || elapsedMs < MIN_FILL_MS) {
    return NextResponse.json({ ok: true });
  }

  const ip = (request.headers.get("x-forwarded-for") || "unknown").split(",")[0].trim();
  if (rateLimited(ip)) {
    return fail(429, "Too many messages in a short time. Please try again in a few minutes.");
  }

  const form = body.form;
  if (!isFormId(form)) {
    // A form is misconfigured. That is ours to fix, not the visitor's.
    console.error("Form submission with missing or unknown form id:", form);
    return fail(400);
  }
  const config = FORMS[form];

  const email = cleanString(body.email, 320);
  if (!isValidEmail(email)) {
    return fail(400, "Please enter a valid email address.");
  }

  const firstName = cleanString(body.firstName, MAX_NAME_LENGTH);
  const lastName = cleanString(body.lastName, MAX_NAME_LENGTH);
  const fields = cleanFields(body.fields);

  if (config.requireName && (!firstName || !lastName)) {
    return fail(400, "Please enter your first and last name.");
  }
  if (config.required.some((label) => !fields[label])) {
    return fail(400, "Please fill in the required fields.");
  }

  const consent = body.consent === true;
  const wantsEmail = config.signup || consent;
  const name = [firstName, lastName].filter(Boolean).join(" ");
  const source = sourceTag(form);
  const pageUrl =
    cleanString(body.pageUrl, 2000) || cleanString(request.headers.get("referer"), 2000);

  const mailchimpInput = {
    email,
    firstName: firstName || undefined,
    lastName: lastName || undefined,
    wantsEmail,
    tags: [SITE_TAG, source],
  };
  const pipedriveInput = {
    email,
    name: name || undefined,
    phone: fields.Phone,
    source,
    pageUrl: pageUrl || undefined,
    fields: {
      ...fields,
      "Email updates": wantsEmail ? "Yes - opted in" : "No - did not opt in",
    },
  };

  /* ---------- Dry run: nothing leaves the server ---------- */

  if (process.env.FORMS_DRY_RUN === "1") {
    const plan = {
      mailchimp: planMailchimp(mailchimpInput),
      pipedrive: {
        person: { name: name || email, email, phone: fields.Phone ?? null },
        lead: { title: leadTitle(pipedriveInput), label: "Websites" },
        note: buildNote(pipedriveInput),
      },
    };
    console.log("[FORMS_DRY_RUN]", JSON.stringify({ form, ...plan }, null, 2));
    return NextResponse.json({ ok: true, dryRun: true, plan });
  }

  /* ---------- Real run ---------- */

  const mailchimp = await syncToMailchimp(mailchimpInput);

  // Signup forms exist only to join the list, so Mailchimp must succeed.
  if (config.signup && !mailchimp.ok) {
    if (mailchimp.reason === "invalid_email") {
      return fail(400, "That email address was not accepted. Please check it.");
    }
    return fail(502);
  }

  const pipedrive = await syncToPipedrive(pipedriveInput);

  // An inquiry counts as delivered if it reached either system.
  if (!mailchimp.ok && !pipedrive.ok) return fail(502);

  return NextResponse.json({ ok: true });
}
