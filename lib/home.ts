/**
 * The home page's words and its one worked example (docs/DECISIONS.md, L33). Plain data, so the form's validation
 * (lib/validation.ts, on the server too) and the page read the same list of jobs.
 *
 * Copy rules (HANDOFF.md): no em or en dashes, no hype, no testimonials or statistics, fictional companies only.
 * The jobs are examples of work every business has, not a list of industries served.
 */

/** The top bar's and the footer's links, to the page's sections. */
export const NAV_LINKS = [
  { href: "#how-we-work", label: "How we work" },
  { href: "#build", label: "What we build" },
  { href: "#proof", label: "Our product" },
  { href: "#questions", label: "Questions" },
] as const;

/** "What eats your team's week?": the visitor ticks these, and the ticks travel with the call request. */
export const JOBS = [
  { id: "invoices", label: "Keying in invoices and bills" },
  { id: "bank", label: "Matching payments to the bank" },
  { id: "chasing", label: "Chasing customers who owe you" },
  { id: "copying", label: "Copying data between systems" },
  { id: "reports", label: "Month-end reports" },
  { id: "questions", label: "Answering the same questions" },
  { id: "orders", label: "Quotes and orders" },
  { id: "shipping", label: "Delivery and shipping papers" },
  { id: "expenses", label: "Receipts and petty cash" },
  { id: "vat", label: "VAT records" },
  { id: "inbox", label: "Sorting email and WhatsApp" },
  { id: "staff", label: "Timesheets and staff requests" },
] as const;

export type JobId = (typeof JOBS)[number]["id"];
export const JOB_IDS = JOBS.map((j) => j.id) as readonly JobId[];
export const jobLabel = (id: JobId) => JOBS.find((j) => j.id === id)?.label ?? id;

/* ------------------------------------------------------------------ */
/* The hero's picture: one morning in a fictional trading company's    */
/* back office, run by AI and checked by Sara (components/home/Desk).  */
/* ------------------------------------------------------------------ */

/** Gulf Packaging raised the box price from 52.00 to 55.50: 50 cartons plus 5% VAT. */
const boxBill = { qty: 50, now: 55.5 };
const boxBillNet = boxBill.qty * boxBill.now * 100;
const boxBillTotal = (boxBillNet + Math.round(boxBillNet * 0.05)) / 100;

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
    { title: "November sales report", pct: 40 },
  ],
  /** Waiting for a person. The first is the order the scene further down follows. */
  waiting: [
    { icon: "order", title: "Sales order SO-1184", sub: "Palm Crest Hospitality", amount: 3276 },
    {
      icon: "bill",
      title: "Supplier bill, price changed",
      sub: "Gulf Packaging · box price up",
      amount: boxBillTotal,
    },
    { icon: "late", title: "Reminder to a late customer", sub: "Blue Reef Events · 14 days late", amount: 6250 },
    { icon: "refund", title: "Refund asked on WhatsApp", sub: "Order 7712 · arrived damaged", amount: 189 },
  ],
  briefing: [
    "Overnight I read 31 emails, 12 WhatsApp messages and 9 delivery notes.",
    "4 things need you. Start with SO-1184: Palm Crest wants it by Thursday.",
    "Gulf Packaging raised the box price, so I held their bill for you.",
    "November’s sales report will be ready by 11:00.",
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
    { channel: "WhatsApp", text: "Where is my order 7712?", result: "Answered" },
    { channel: "Email", text: "Invoice INV-5521", result: "Keyed in" },
    { channel: "Email", text: "DN-4471 signed", result: "Order updated" },
    { channel: "WhatsApp", text: "Add 10 cartons?", result: "Sent to sales" },
  ],
  tools: ["Tally", "Bank feed", "Email", "WhatsApp", "Price list.xlsx"],
  done: ["Keyed in 14 supplier invoices", "Matched 52 bank lines", "Answered 9 “where is my order?” messages"],
} as const;

export const BUILD = [
  {
    icon: "doc",
    title: "Documents, read and keyed in",
    body: "Invoices, receipts, delivery notes and orders, read and entered where they belong. Anything unclear goes to a person.",
  },
  {
    icon: "bank",
    title: "Payments, matched and chased",
    body: "Bank lines matched to what they pay for, and polite reminders drafted for customers who are late.",
  },
  {
    icon: "chart",
    title: "Reports, ready when you need them",
    body: "Month-end figures and the reports your team builds by hand today, pulled together from your own systems.",
  },
  {
    icon: "message",
    title: "Messages, sorted and answered",
    body: "Email and WhatsApp read and sent to the right person, with replies drafted for the routine ones.",
  },
  {
    icon: "search",
    title: "Answers from your own records",
    body: "Ask in plain words, like what you spent on freight in October, and get the answer with the records behind it.",
  },
  {
    icon: "cable",
    title: "Your tools, talking to each other",
    body: "Excel, Tally, Zoho Books, Xero, your bank and your inbox connected, so nobody copies data by hand.",
  },
] as const;

export const STEPS = [
  {
    title: "A free 20-minute call",
    body: "Tell us where the hours go. We tell you plainly what AI can take on, and what it can't.",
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
    q: "How long until something is running?",
    a: "It depends on the workflow, so the plan tells you before you commit. We start with one workflow, so you see it working before you take on more.",
  },
  {
    q: "Do we need technical people?",
    a: "No. We build it and look after it. Your team shows us how the work is done today and checks the results.",
  },
  {
    q: "Our work lives in Excel, email and WhatsApp. Is that a problem?",
    a: "No. That's where most back-office work lives. We work with what you have: Excel, email, WhatsApp, Tally, Zoho Books, Xero or your own software.",
  },
  {
    q: "What if the AI gets something wrong?",
    a: "It will sometimes, like anyone new to the job. That's why it starts alongside your team, a person approves what matters, and you see what it got right before it does more.",
  },
  {
    q: "Which businesses do you work with?",
    a: "Any business where people spend hours on repetitive back-office work, whatever the industry. Finance work is where we started: we built oneth for accounting firms.",
  },
] as const;

/* ------------------------------------------------------------------ */
/* One workflow, start to finish: a customer's order email becomes a   */
/* sales order. Fictional; amounts and VAT (5%) are worked out here.   */
/* ------------------------------------------------------------------ */

const fils = (aed: number) => Math.round(aed * 100);

export const ORDER_EMAIL = {
  from: "Rania Haddad",
  company: "Palm Crest Hospitality",
  subject: "Order for Thursday",
  attachment: "PO-2291.pdf",
};

export const ORDER_LINES = [
  { item: "Paper napkins, 2-ply", qty: 40, unit: "ctn", price: 38 },
  { item: "Takeaway box, 750 ml", qty: 25, unit: "ctn", price: 64 },
].map((l) => ({ ...l, total: (l.qty * fils(l.price)) / 100 }));

const subtotalFils = ORDER_LINES.reduce((s, l) => s + fils(l.total), 0);
const vatFils = Math.round(subtotalFils * 0.05);

export const ORDER = {
  number: "SO-1184",
  po: "PO-2291",
  deliverTo: "Al Quoz kitchen",
  deliverBy: "Thursday",
  subtotal: subtotalFils / 100,
  vat: vatFils / 100,
  total: (subtotalFils + vatFils) / 100,
};

export const money = (n: number) => n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
