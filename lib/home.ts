/**
 * The home page's words and its one worked example (docs/DECISIONS.md, L33, L36). Plain data, so the form's validation
 * (lib/validation.ts, on the server too) and the page read the same list of jobs.
 *
 * Copy rules (HANDOFF.md): no em or en dashes, no hype, no testimonials or statistics, fictional companies only.
 * The page is about the finance side of a business, whatever the business sells: the jobs are finance work every
 * business has, not a list of industries served.
 */

/** The top bar's and the footer's links, to the page's sections. */
export const NAV_LINKS = [
  { href: "#how-we-work", label: "How we work" },
  { href: "#build", label: "What we build" },
  { href: "#proof", label: "Our product" },
  { href: "#questions", label: "Questions" },
] as const;

/**
 * "What eats your team's week?": the visitor ticks these, and the ticks travel with the call request. An even number,
 * so the phone's two-column checklist ends on a full row.
 */
export const JOBS = [
  { id: "bills", label: "Keying in supplier bills" },
  { id: "bank", label: "Matching payments to the bank" },
  { id: "chasing", label: "Chasing customers who owe you" },
  { id: "invoicing", label: "Sending sales invoices" },
  { id: "reports", label: "Month-end reports" },
  { id: "paying", label: "Preparing supplier payments" },
  { id: "expenses", label: "Receipts and petty cash" },
  { id: "claims", label: "Staff expense claims" },
  { id: "vat", label: "VAT records" },
  { id: "statements", label: "Checking supplier statements" },
  { id: "copying", label: "Copying figures into your books" },
  { id: "questions", label: "Questions about payments" },
] as const;

export type JobId = (typeof JOBS)[number]["id"];
export const JOB_IDS = JOBS.map((j) => j.id) as readonly JobId[];
export const jobLabel = (id: JobId) => JOBS.find((j) => j.id === id)?.label ?? id;

export const money = (n: number) => n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

/* ------------------------------------------------------------------ */
/* One workflow, start to finish: a supplier emails a tax invoice and  */
/* it becomes a bill that a person approves. Fictional; the amounts    */
/* and VAT (5%) are worked out here once, and the hero, the scene and  */
/* the promises all read them.                                         */
/* ------------------------------------------------------------------ */

const fils = (aed: number) => Math.round(aed * 100);

/** Crescent Trading LLC (Sara's company) buys packaging from Gulf Packaging, who raised the box price from 52.00. */
export const BILL_EMAIL = {
  from: "Omar Saleh",
  company: "Gulf Packaging",
  subject: "Invoice GP-7731",
  attachment: "GP-7731.pdf",
};

export const BILL_LINES = [
  { item: "Takeaway box, 750 ml", qty: 50, unit: "ctn", price: 55.5 },
  { item: "Paper napkins, 2-ply", qty: 20, unit: "ctn", price: 38 },
].map((l) => ({ ...l, total: (l.qty * fils(l.price)) / 100 }));

const subtotalFils = BILL_LINES.reduce((s, l) => s + fils(l.total), 0);
const vatFils = Math.round(subtotalFils * 0.05);

export const BILL = {
  number: "GP-7731",
  supplier: "Gulf Packaging Trading LLC",
  supplierTrn: "100 4821 7730 0003",
  buyer: "Crescent Trading LLC",
  invoiceDate: "3 Dec 2026",
  due: "2 Jan",
  account: "5010 Packaging",
  /** The box price on their last bill; the new one is BILL_LINES[0].price. */
  lastBoxPrice: 52,
  subtotal: subtotalFils / 100,
  vat: vatFils / 100,
  total: (subtotalFils + vatFils) / 100,
};

/* ------------------------------------------------------------------ */
/* The hero's picture: one morning of a fictional trading company's    */
/* finance work, done by AI and checked by Sara (components/home/Desk).*/
/* ------------------------------------------------------------------ */

export const DESK = {
  person: "Sara",
  initials: "SM",
  doneToday: 47,
  /** Today so far: waiting for a person, checked by the team, sent back to the AI with a change. */
  counts: [
    { label: "Waiting", value: 4 },
    { label: "Checked", value: 12 },
    { label: "Changed", value: 1 },
  ],
  working: [
    { title: "Matching bank lines", pct: 68 },
    { title: "November accounts", pct: 40 },
  ],
  /** Waiting for a person. The first is the bill the scene further down follows. Payments are prepared, not made. */
  waiting: [
    { icon: "bill", title: "Supplier bill, price changed", sub: "Gulf Packaging · box price up", amount: BILL.total },
    { icon: "late", title: "Reminder to a late customer", sub: "Blue Reef Events · 14 days late", amount: 6250 },
    { icon: "pay", title: "Supplier payments to approve", sub: "6 bills due this week", amount: 24860.5 },
    { icon: "receipt", title: "Card payment, no receipt", sub: "Card ending 4021 · 3 Dec", amount: 1149 },
  ],
  briefing: [
    "Overnight I read 23 supplier invoices, 9 receipts and 52 new bank lines.",
    "4 things need you. Start with Gulf Packaging: their box price went up.",
    `Blue Reef Events is 14 days late on AED ${money(6250)}, so I drafted a reminder.`,
    "November’s management accounts will be ready by 11:00.",
  ],
  /** Handled this week, by day: by AI and by the team. */
  week: [
    { day: "Mon", ai: 41, team: 9 },
    { day: "Tue", ai: 52, team: 11 },
    { day: "Wed", ai: 38, team: 7 },
    { day: "Thu", ai: 57, team: 12 },
    { day: "Fri", ai: 44, team: 8 },
    { day: "Sat", ai: 14, team: 2 },
    { day: "Today", ai: 47, team: 6 },
  ],
  inbox: [
    { channel: "WhatsApp", text: "Payment received?", result: "Answered" },
    { channel: "Email", text: "Invoice INV-5521", result: "Keyed in" },
    { channel: "Email", text: "Remittance, Palm Crest", result: "Matched" },
    { channel: "WhatsApp", text: "Taxi receipt, 3 Dec", result: "Keyed in" },
  ],
  tools: ["Tally", "Bank feed", "Email", "WhatsApp", "Budget.xlsx"],
} as const;

export const BUILD = [
  {
    icon: "doc",
    title: "Bills and receipts, read and entered",
    body: "Supplier invoices, receipts and credit notes read, checked for VAT and entered where they belong. Anything unclear goes to a person.",
  },
  {
    icon: "bank",
    title: "Payments, matched and chased",
    body: "Bank lines matched to what they pay for, and polite reminders drafted for customers who are late.",
  },
  {
    icon: "chart",
    title: "Reports, ready when you need them",
    body: "Month-end figures, management accounts and the reports your team builds by hand today, pulled together from your own books.",
  },
  {
    icon: "message",
    title: "Payment questions, answered",
    body: "Customers and suppliers asking whether you've paid or been paid get an answer from your own records, drafted for a person to send.",
  },
  {
    icon: "search",
    title: "Answers from your own records",
    body: "Ask in plain words, like what you spent on freight in October, and get the answer with the records behind it.",
  },
  {
    icon: "cable",
    title: "Your tools, talking to each other",
    body: "Excel, Tally, Zoho Books, Xero, your bank and your inbox connected, so nobody copies figures by hand.",
  },
] as const;

export const STEPS = [
  {
    title: "A free 20-minute call",
    body: "Tell us which finance work takes the hours. We tell you plainly what AI can take on, and what it can't.",
  },
  {
    title: "We map one workflow",
    body: "We sit with the people who do the work. You get a short plan: what AI takes, what stays with your team, and a fixed price in AED.",
  },
  {
    title: "We build it next to your team",
    body: "It runs alongside the people who do the work today. A person checks every result until you trust it.",
  },
  {
    title: "We run it, then take on the next one",
    body: "We keep it running for a monthly fee, show you what it got right, and move to the next workflow when you're ready.",
  },
] as const;

export const PROMISES = [
  {
    icon: "approve",
    title: "A person approves what matters",
    body: "You decide what the AI may do on its own and what waits for someone on your team.",
  },
  {
    icon: "record",
    title: "You see what it gets right",
    body: "Every result is kept with the reason behind it, so you can check the work before you rely on it.",
  },
  {
    icon: "lock",
    title: "Your data stays yours",
    body: "It's used only for your work. Before we build, the plan says where it's stored and which services handle it.",
  },
] as const;

export const FAQS = [
  {
    q: "What does it cost?",
    a: "The call is free. Once we've mapped a workflow, you get a fixed price in AED to build it and a monthly fee to keep it running. You know both before you decide.",
  },
  {
    q: "Which businesses do you work with?",
    a: "Any business, whatever it sells. We take on the finance side: bills, invoices, payments, the bank, VAT records and the month-end. Finance is all we do; we also built oneth for accounting firms.",
  },
  {
    q: "Do you replace our accountant?",
    a: "No. We take the repetitive work off whoever does your accounts today, your own team or your accountant. Filing your VAT returns stays with you or your tax agent.",
  },
  {
    q: "How long until something is running?",
    a: "It depends on the workflow, so the plan tells you before you commit. We start with one workflow, so you see it working before you take on more.",
  },
  {
    q: "Do we need technical people?",
    a: "No. We build it and look after it. Your team shows us how the work is done today and checks the results.",
  },
  {
    q: "Our books live in Excel, email and WhatsApp. Is that a problem?",
    a: "No. That's where a lot of finance work lives. We work with what you have: Excel, email, WhatsApp, Tally, Zoho Books, Xero or your own software.",
  },
  {
    q: "What if the AI gets something wrong?",
    a: "It will sometimes, like anyone new to the job. That's why it starts alongside your team, a person approves what matters, and you see what it got right before it does more.",
  },
] as const;
