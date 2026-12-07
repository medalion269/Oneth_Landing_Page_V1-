/**
 * The site's public address and the words search engines show (docs/DECISIONS.md, L29, L33).
 *
 * oneth.ai redirects (308) to www.oneth.ai, so www is the canonical host: the canonical tag, Open Graph URLs,
 * robots.txt, the sitemap and the structured data all use it. The project's *.vercel.app address serves the same
 * pages; the canonical tag points search engines back here.
 *
 * Two pages (L33, L36): the home page sells AI for the finance work of any business; the page for UAE accounting firms
 * (the oneth product, as it was the home page until 5 Dec 2026) lives at /accounting-firms, unchanged.
 */
export const SITE_URL = "https://www.oneth.ai";

/** The organisation's id in the structured data (app/layout.tsx); pages that describe a product point to it. */
export const ORG_ID = `${SITE_URL}/#organization`;

/* ---------------------------------- Home ---------------------------------- */

/** The search result's title: what it is and "UAE" first, the name last. */
export const SEARCH_TITLE = "AI for the finance work of UAE businesses · oneth";

/** The page's own line, kept for link previews (WhatsApp, LinkedIn, X). */
export const SHARE_TITLE = "oneth · Grow the business. Not the headcount.";

/** About 155 characters, so search results show all of it. */
export const DESCRIPTION =
  "oneth builds and runs AI that takes repetitive finance work off your team: bills, payments, the bank and month-end reports. A person approves what matters.";

/**
 * The intro call on Calendly (20 minutes). Until a separate intro event exists, the pilot call's link is used; set
 * NEXT_PUBLIC_CALENDLY_INTRO_URL (in Vercel, then redeploy) to point the home page at the new event.
 */
export const INTRO_CALL_URL = process.env.NEXT_PUBLIC_CALENDLY_INTRO_URL?.trim() || "https://calendly.com/oneth/oneth-pilot-call";

/* ----------------------- oneth for accounting firms ----------------------- */

export const FIRMS_PATH = "/accounting-firms";

/** The search result's title: the category and "UAE" first, the name last. */
export const FIRMS_SEARCH_TITLE = "AI bookkeeping for UAE accounting firms · oneth";

/** The page's own line, kept for link previews, where the picture already says what oneth is. */
export const FIRMS_SHARE_TITLE = "oneth · Grow your client base. Not your payroll.";

/** About 155 characters, so search results show all of it. */
export const FIRMS_DESCRIPTION =
  "oneth prepares the bookkeeping for accounting firms in the UAE: invoices, bank reconciliation and VAT. Your team approves every entry. Apply for a free pilot.";

/** The six features, as the Features section names them. Keep in step with `features` in components/Features.tsx (a
 *  client module, so the server can't import its array). */
export const FEATURES = [
  "Invoice and receipt processing",
  "Transaction categorisation",
  "Bank reconciliation",
  "UAE VAT preparation",
  "Missing document requests",
  "Month-end close",
];
