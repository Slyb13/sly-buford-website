/**
 * Server-only Pipedrive sync used by /api/subscribe. Never import this from a
 * client component: it reads PIPEDRIVE_API_TOKEN.
 *
 * Flow: find or create the Person by email, look up the "Websites" lead label
 * by name, reuse the Person's open Lead or create a new one, then attach a
 * Note with everything the visitor entered.
 */

const V1 = "https://api.pipedrive.com/v1";
const V2 = "https://api.pipedrive.com/api/v2";
const LEAD_LABEL_NAME = "Websites";
/** Total time allowed for all Pipedrive calls in one submission. */
const TIMEOUT_MS = 8000;

export type PipedriveInput = {
  email: string;
  name?: string;
  phone?: string;
  /** e.g. "slybuford.com - Invest Form" */
  source: string;
  pageUrl?: string;
  fields: Record<string, string>;
};

export type PipedriveResult =
  | { ok: true; leadId: string; reusedLead: boolean }
  | { ok: false; reason: "not_configured" | "error" };

type Context = { token: string; signal: AbortSignal };

async function pipedrive<T>(
  context: Context,
  url: string,
  body?: Record<string, unknown>,
): Promise<T> {
  const method = body ? "POST" : "GET";
  const response = await fetch(url, {
    method,
    signal: context.signal,
    cache: "no-store",
    headers: {
      "x-api-token": context.token,
      Accept: "application/json",
      ...(body ? { "Content-Type": "application/json" } : {}),
    },
    body: body ? JSON.stringify(body) : undefined,
  });

  const json = await response.json().catch(() => null);

  if (!response.ok || !json?.success) {
    // Log the path without its query string so emails stay out of the logs.
    const detail = typeof json?.error === "string" ? json.error : "";
    throw new Error(
      `Pipedrive ${method} ${url.split("?")[0]} failed: ${response.status} ${detail}`.trim(),
    );
  }

  return json.data as T;
}

async function findPersonId(context: Context, email: string) {
  const query = new URLSearchParams({
    term: email,
    fields: "email",
    exact_match: "true",
    limit: "1",
  });
  const data = await pipedrive<{
    items?: { item?: { id?: number; emails?: string[] } }[];
  } | null>(context, `${V2}/persons/search?${query}`);

  const person = data?.items?.[0]?.item;
  if (!person?.id) return null;

  // Only accept the hit if the email really matches.
  const emails = (person.emails ?? []).map((value) => value.toLowerCase());
  if (emails.length > 0 && !emails.includes(email.toLowerCase())) return null;

  return person.id;
}

async function createPerson(context: Context, input: PipedriveInput) {
  const data = await pipedrive<{ id: number }>(context, `${V2}/persons`, {
    name: input.name || input.email,
    emails: [{ value: input.email, primary: true, label: "work" }],
    ...(input.phone
      ? { phones: [{ value: input.phone, primary: true, label: "work" }] }
      : {}),
  });
  return data.id;
}

/** Returns the "Websites" label id, or null (with a warning) if unavailable. */
async function findLeadLabelId(context: Context) {
  try {
    const labels = await pipedrive<{ id: string; name: string }[] | null>(
      context,
      `${V1}/leadLabels`,
    );
    const match = (labels ?? []).find(
      (label) => label.name.trim().toLowerCase() === LEAD_LABEL_NAME.toLowerCase(),
    );
    if (!match) {
      console.warn(
        `Pipedrive lead label "${LEAD_LABEL_NAME}" was not found. Creating the lead without a label.`,
      );
      return null;
    }
    return match.id;
  } catch (error) {
    console.warn("Pipedrive lead label lookup failed.", error);
    return null;
  }
}

async function findOpenLeadId(context: Context, personId: number) {
  const query = new URLSearchParams({
    person_id: String(personId),
    archived_status: "not_archived",
    limit: "1",
  });
  const leads = await pipedrive<{ id: string }[] | null>(
    context,
    `${V1}/leads?${query}`,
  );
  return leads?.[0]?.id ?? null;
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export function leadTitle(input: PipedriveInput) {
  return `${input.source} - ${input.name || input.email}`;
}

/** Pipedrive notes are HTML, so every visitor value is escaped. */
export function buildNote(input: PipedriveInput) {
  const submittedAt = new Date().toLocaleString("en-US", {
    timeZone: "America/New_York",
    dateStyle: "long",
    timeStyle: "short",
  });

  const rows: [string, string][] = [
    ["Source", input.source],
    ["Submitted", `${submittedAt} ET`],
  ];
  if (input.pageUrl) rows.push(["Page", input.pageUrl]);
  if (input.name) rows.push(["Name", input.name]);
  rows.push(["Email", input.email]);
  for (const [label, value] of Object.entries(input.fields)) {
    rows.push([label, value]);
  }

  return rows
    .map(
      ([label, value]) =>
        `<b>${escapeHtml(label)}:</b> ${escapeHtml(value).replace(/\r?\n/g, "<br>")}`,
    )
    .join("<br>");
}

export async function syncToPipedrive(
  input: PipedriveInput,
): Promise<PipedriveResult> {
  const token = process.env.PIPEDRIVE_API_TOKEN;
  if (!token) {
    console.error("PIPEDRIVE_API_TOKEN is not set.");
    return { ok: false, reason: "not_configured" };
  }

  try {
    const context: Context = { token, signal: AbortSignal.timeout(TIMEOUT_MS) };

    const [existingPersonId, labelId] = await Promise.all([
      findPersonId(context, input.email),
      findLeadLabelId(context),
    ]);

    const personId = existingPersonId ?? (await createPerson(context, input));

    // A brand new Person cannot have a lead yet, so only look when they existed.
    let leadId = existingPersonId ? await findOpenLeadId(context, personId) : null;
    const reusedLead = Boolean(leadId);

    if (!leadId) {
      const lead = await pipedrive<{ id: string }>(context, `${V1}/leads`, {
        title: leadTitle(input),
        person_id: personId,
        ...(labelId ? { label_ids: [labelId] } : {}),
      });
      leadId = lead.id;
    }

    await pipedrive(context, `${V1}/notes`, {
      content: buildNote(input),
      lead_id: leadId,
    });

    return { ok: true, leadId, reusedLead };
  } catch (error) {
    console.error("Pipedrive sync failed:", error);
    return { ok: false, reason: "error" };
  }
}
