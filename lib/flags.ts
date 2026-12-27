/**
 * Launch switches. Flip one to true and redeploy to turn that feature back on.
 *
 * FORMS_ENABLED: the on-site forms that post to /api/subscribe (Mailchimp,
 * then Pipedrive). Needs MAILCHIMP_API_KEY and PIPEDRIVE_API_TOKEN set in
 * Vercel for Production and Preview. While false, each form is replaced by
 * an email link, and the newsletter posts straight to Mailchimp's own hosted
 * signup form, as the old site did.
 *
 * SHOW_TARGETS: the $1B / $500M / 1,000+ targets on Home and Invest.
 */
export const FORMS_ENABLED = false;
export const SHOW_TARGETS = false;
