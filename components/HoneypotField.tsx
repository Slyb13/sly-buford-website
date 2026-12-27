import { HONEYPOT_FIELD } from "@/lib/forms";

/**
 * Hidden anti-spam field. Real visitors never see or fill it; bots that fill
 * every input do, and /api/subscribe silently drops those submissions.
 */
export default function HoneypotField() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute left-[-9999px] top-auto h-px w-px overflow-hidden opacity-0"
    >
      <label>
        Fax number (leave this field empty)
        <input type="text" name={HONEYPOT_FIELD} tabIndex={-1} autoComplete="off" defaultValue="" />
      </label>
    </div>
  );
}
