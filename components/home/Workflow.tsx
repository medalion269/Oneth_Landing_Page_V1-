"use client";

import { useId, useRef, type ReactNode } from "react";
import { ArrowDown, ArrowRight, Check, Paperclip, TriangleAlert } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import { useGSAP } from "@/lib/animations";
import { workflowAnimation } from "@/lib/home-animations";
import { BILL, BILL_EMAIL, BILL_LINES, money } from "@/lib/home";

const STEPS = ["Arrives", "Read", "Proposed", "Approved"];

/**
 * One workflow, start to finish: a supplier emails a tax invoice, and it becomes a bill that a person approves; the AI
 * flags that a price went up (docs/DECISIONS.md, L36); since L50 she signs it. The markup is the finished picture (approved);
 * lib/home-animations.ts builds it up from the email as the visitor scrolls, pinned on large tall screens. Fictional;
 * the amounts and VAT come from lib/home.ts, which the hero's desk reads too.
 */
export default function Workflow() {
  const root = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      if (!root.current) return;
      const mm = workflowAnimation(root.current);
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      id="workflow"
      aria-labelledby="workflow-title"
      className="relative overflow-clip py-14 sm:py-28 lg:flex lg:min-h-svh lg:flex-col lg:justify-center lg:py-12"
    >
      <div className="container-x">
        <SectionHeading id="workflow-title" eyebrow="One workflow, start to finish" title="It does the work. Your team signs it off." pinned startBelowLg>
          A supplier emails an invoice. This is what happens next.
        </SectionHeading>

        <div
          data-scene
          role="img"
          aria-label={`An example with fictional data. ${BILL_EMAIL.from} of ${BILL.supplier} emails tax invoice ${BILL.number}. The AI reads the supplier, the items and the payment terms, prepares a bill for AED ${money(BILL.total)} including VAT, checks it against the delivery note and flags that the box price went up from ${money(BILL.lastBoxPrice)}, and a person approves it. The bill is entered, due ${BILL.due}.`}
          className="mx-auto mt-8 max-w-[1080px] font-app text-ink antialiased lg:mt-7"
        >
          <StepRail />

          <div className="mt-5 grid items-start gap-3 lg:mt-6 lg:grid-cols-[minmax(0,1fr)_32px_minmax(0,1.12fr)] lg:gap-4">
            <div data-mail className="flex flex-col">
              <Mail />
              <InvoicePaper />
            </div>
            <div aria-hidden className="grid place-items-center py-1 text-faint lg:h-full">
              <ArrowDown size={20} className="lg:hidden" />
              <ArrowRight size={22} className="hidden lg:block" />
            </div>
            <Bill />
          </div>
        </div>
      </div>
    </section>
  );
}

function StepRail() {
  return (
    <ol className="mx-auto grid max-w-[640px] grid-cols-4 gap-2">
      {STEPS.map((label, i) => {
        const n = i + 1;
        const person = n === 4;
        return (
          <li key={label} className="relative flex flex-col items-center gap-1.5 text-center sm:flex-row sm:justify-center sm:gap-2">
            <span className="stack">
              <span className="grid size-7 place-items-center rounded-full border border-line bg-paper text-[12.5px] font-semibold text-muted">{n}</span>
              <span
                data-step-on={n}
                className={`grid size-7 place-items-center rounded-full text-[12.5px] font-semibold ${person ? "bg-ink text-paper" : "bg-accent text-white"}`}
              >
                {person ? <Check size={14} strokeWidth={2.6} /> : n}
              </span>
            </span>
            <span className="text-[12.5px] font-medium text-ink sm:text-[13.5px]">{label}</span>
          </li>
        );
      })}
    </ol>
  );
}

/** A highlighted detail in the email, lit as the AI reads it. Drawn on the text itself (`.mail-hl` in home.css), so a
 *  detail that wraps onto the next line is boxed on both lines. */
function Hl({ children }: { children: ReactNode }) {
  return (
    <span data-hl className="mail-hl">
      {children}
    </span>
  );
}

function Mail() {
  const [boxes, napkins] = BILL_LINES;
  return (
    <div className="relative z-10 rounded-app-card border border-line bg-paper p-4 shadow-lift sm:p-5">
      <div className="flex items-center gap-3">
        <span className="grid size-9 shrink-0 place-items-center rounded-full bg-firm-soft text-[13px] font-semibold text-firm">OS</span>
        <div className="min-w-0">
          <p className="text-[14px] font-semibold leading-5">{BILL_EMAIL.from}</p>
          <p className="text-[12.5px] text-muted">
            <Hl>{BILL_EMAIL.company}</Hl>
          </p>
        </div>
        <span className="ml-auto shrink-0 text-[12px] text-faint">08:42</span>
      </div>
      <p className="mt-4 text-[14px] font-semibold">{BILL_EMAIL.subject}</p>
      <p className="mt-2 text-[14px] leading-[1.75] text-ink/85">
        Hi Sara, attached is our invoice <Hl>{BILL.number}</Hl> for <Hl>{boxes.qty} cartons of the 750 ml takeaway boxes</Hl> and{" "}
        <Hl>{napkins.qty} cartons of paper napkins</Hl> delivered on 2 Dec, <Hl>due in 30 days</Hl>.
      </p>
      <p className="mt-2 text-[14px] text-ink/85">Regards, Omar</p>
      <p className="mt-4 inline-flex items-center gap-2 rounded-app-tile border border-line-soft bg-canvas px-3 py-2 text-[12.5px] font-medium">
        <Paperclip size={14} className="text-muted" />
        <Hl>{BILL_EMAIL.attachment}</Hl>
      </p>
    </div>
  );
}

const PAPER_BRAND = "bg-[#1f5e4a]";
const PAPER_LABEL = "text-[#6b6b72]";

/** The PDF attached to the email, printed: the supplier's tax invoice peeks out under the email on large screens. */
function InvoicePaper() {
  return (
    <article
      aria-hidden
      className="relative z-0 mx-5 -mt-4 hidden rotate-[-1.4deg] rounded-[3px] bg-white px-5 pb-4 pt-7 font-sans text-[10px] leading-[1.45] text-[#1d1d20] shadow-[0_0_0_1px_rgb(24_24_27/0.06),0_1px_2px_rgb(0_0_0/0.08),0_14px_30px_-12px_rgb(0_0_0/0.28)] lg:block"
    >
      <header className="flex items-start gap-2.5">
        <span className={`grid size-8 shrink-0 place-items-center rounded-[5px] ${PAPER_BRAND} text-[10px] font-semibold tracking-wide text-[#dcefe7]`}>GP</span>
        <div className="min-w-0 flex-1">
          <p className="text-[12px] font-bold leading-tight tracking-[-0.01em]">{BILL.supplier}</p>
          <p className={PAPER_LABEL}>Jebel Ali Industrial Area 1, Dubai, UAE</p>
        </div>
        <div className="shrink-0 text-right">
          <p className="text-[12px] font-bold tracking-[0.06em]">TAX INVOICE</p>
          <p dir="rtl" lang="ar" className={`${PAPER_LABEL} text-[11px]`}>
            فاتورة ضريبية
          </p>
        </div>
      </header>
      <div className={`mt-2 h-[3px] rounded-full ${PAPER_BRAND}`} />
      <div className="mt-2 flex gap-5">
        <p>
          <span className={PAPER_LABEL}>TRN</span>{" "}
          <span data-hl className="mail-hl font-semibold tabular-nums">
            {BILL.supplierTrn}
          </span>
        </p>
        <p>
          <span className={PAPER_LABEL}>Bill to</span> <span className="font-semibold">{BILL.buyer}</span>
        </p>
      </div>
      <div className="mt-2.5">
        <div className={`grid grid-cols-[minmax(0,1fr)_48px_48px] gap-x-2 rounded-[2px] ${PAPER_BRAND} px-1.5 py-1 text-[8.5px] font-semibold text-white`}>
          <span>Description</span>
          <span className="text-right">Qty</span>
          <span className="text-right">Unit price</span>
        </div>
        {BILL_LINES.map((l) => (
          <div key={l.item} className="grid grid-cols-[minmax(0,1fr)_48px_48px] gap-x-2 border-b border-[#ecebe7] px-1.5 py-1 tabular-nums">
            <span>{l.item}</span>
            <span className="text-right">
              {l.qty} {l.unit}
            </span>
            <span className="text-right">{money(l.price)}</span>
          </div>
        ))}
      </div>
    </article>
  );
}

const chip = "inline-flex h-6 items-center gap-1 rounded-full px-2.5 text-[12px] font-semibold";

/**
 * A value in the bill. While the AI reads the email it is a grey bar (like the accounting-firm page's Document card);
 * the timeline swaps the bar for the value. The markup shows the value.
 */
function Slot({ children, w = "70%", end = false, className = "" }: { children: ReactNode; w?: string; end?: boolean; className?: string }) {
  return (
    <span data-slot className={`stack w-full ${className}`}>
      <span data-sk aria-hidden className={`h-2.5 self-center rounded-full bg-line opacity-0 ${end ? "justify-self-end" : ""}`} style={{ width: w }} />
      <span data-val className={end ? "justify-self-end" : ""}>
        {children}
      </span>
    </span>
  );
}

function Bill() {
  return (
    <div className="rounded-app-card border border-line bg-paper p-4 shadow-lift sm:p-5">
      <div className="flex items-start gap-3">
        <div className="min-w-0">
          <p className="text-[15px] font-semibold leading-5">Bill {BILL.number}</p>
          <p className="mt-1 inline-flex items-center gap-1.5 text-[12.5px] text-accent-ink">
            {/* eslint-disable-next-line @next/next/no-img-element -- the app's own icon file */}
            <img src="/oneth-icon.svg" alt="" className="size-4 shrink-0" /> <span className="sm:hidden">Prepared by AI</span>
            <span className="hidden sm:inline">Prepared by AI from Omar&apos;s email</span>
          </p>
        </div>
        <span className="stack ml-auto shrink-0">
          <span data-status="reading" className={`${chip} justify-self-end bg-accent-soft text-accent-ink opacity-0`}>
            <span className="live-dot size-1.5 rounded-full bg-accent" /> Reading
          </span>
          <span data-status="waiting" className={`${chip} justify-self-end bg-warn-soft text-warn opacity-0`}>
            Waiting for you
          </span>
          <span data-status="approved" className={`${chip} justify-self-end bg-ok-soft text-ok`}>
            <Check size={12} strokeWidth={2.6} /> Approved
          </span>
        </span>
      </div>

      <dl className="mt-4 grid grid-cols-[auto_1fr] gap-x-4 gap-y-2 text-[13.5px]">
        <dt className="text-muted">Supplier</dt>
        <dd>
          <Slot w="78%">
            {BILL.supplier} <span className="hidden text-muted sm:inline">· known supplier</span>
          </Slot>
        </dd>
        <dt className="text-muted">Due</dt>
        <dd>
          <Slot w="40%">{BILL.due}, 30 days</Slot>
        </dd>
        <dt className="text-muted">Account</dt>
        <dd className="tabular-nums">
          <Slot w="44%">{BILL.account}</Slot>
        </dd>
      </dl>

      <div className="mt-3 rounded-app-tile bg-line-soft px-3 py-1 text-[13px]">
        {BILL_LINES.map((l) => (
          <Slot key={l.item} w="100%" className="border-t border-line first:border-t-0">
            <span className="flex items-baseline gap-3 py-2">
              <span className="min-w-0 flex-1 truncate">{l.item}</span>
              <span className="shrink-0 tabular-nums text-muted">
                {l.qty} {l.unit}
                <span className="hidden sm:inline"> × {money(l.price)}</span>
              </span>
              <span className="w-[72px] shrink-0 text-right font-semibold tabular-nums">{money(l.total)}</span>
            </span>
          </Slot>
        ))}
      </div>

      <Slot w="52%" end className="mt-2 px-3">
        <span className="flex justify-end gap-6 text-[13px] tabular-nums">
          <span className="text-muted">
            Subtotal <span className="text-ink">{money(BILL.subtotal)}</span>
          </span>
          <span className="text-muted">
            VAT 5% <span className="text-ink">{money(BILL.vat)}</span>
          </span>
        </span>
      </Slot>
      <Slot w="28%" end className="mt-1 px-3">
        <span className="text-[15px] font-semibold tabular-nums">
          <span className="mr-1.5 text-[12px] font-normal text-muted">AED</span>
          {money(BILL.total)}
        </span>
      </Slot>

      {/* What the AI checked: one match, and one change it holds for a person to decide */}
      <div className="mt-3 flex flex-wrap gap-1.5">
        <span data-check className={`${chip} bg-accent-soft text-accent-ink`}>
          <Check size={12} strokeWidth={2.6} /> Matches the delivery note
        </span>
        <span data-check className={`${chip} bg-warn-soft text-warn`}>
          <TriangleAlert size={12} strokeWidth={2.4} /> Box price up from {money(BILL.lastBoxPrice)}
        </span>
      </div>

      <div className="stack mt-4 w-full border-t border-line-soft pt-4">
        <div data-actions className="flex items-center gap-2 opacity-0">
          <span data-approve className="inline-flex h-9 items-center rounded-full bg-ink px-4 text-[13.5px] font-semibold text-paper">
            Approve
          </span>
          <span className="inline-flex h-9 items-center rounded-full border border-line px-4 text-[13.5px] font-semibold">Edit</span>
        </div>
        <div data-done className="self-center text-[13.5px]">
          <p className="flex items-center gap-2">
            <span className="grid size-6 shrink-0 place-items-center rounded-full bg-ok-soft text-ok">
              <Check size={13} strokeWidth={2.6} />
            </span>
            <span>
              <span className="font-semibold">Approved by Sara.</span>{" "}
              <span className="text-muted">
                Bill entered with the new box price, <span className="whitespace-nowrap">due {BILL.due}.</span>
              </span>
            </span>
          </p>
          {/* Her signature over a line (tablets and up; on phones the line under the bill is too narrow for it) */}
          <div aria-hidden className="relative ml-auto mt-1 hidden h-[52px] w-[220px] sm:block">
            <Signature className="absolute bottom-3 right-3 h-[46px] w-auto text-ink" />
            <span className="absolute bottom-0 right-0 w-[150px] border-t border-line pt-1 text-right text-[11px] text-faint">Sara · 08:51</span>
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * "Sara", written in Mrs Saint Delafield (an open-licence script, SIL OFL 1.1), as fixed outlines so the page needs no
 * font file. The bill scene draws it as Sara approves (lib/home-animations.ts): a thick stroke along each letter's
 * outline uncovers the letter. The markup is the whole signature.
 */
const SIGNATURE = [
  "M18.3 41.6Q17.2 40.2 15.6 37.7Q4 36.6 4 32.9Q4 32.1 4.9 31.5Q5.7 31 7.5 31Q11.9 31 16.2 36.6Q20.6 37 26.2 37L26.7 37Q32.3 33.6 37.2 30.2Q39.2 26.6 40.6 24.2Q42.1 21.9 44.1 19.3Q48.2 14.1 52.8 14.1Q53.9 14.1 53.9 15.2Q53.9 17.8 49.7 21.9Q45.5 26 38.5 30.8Q36.4 34.8 35.3 36.7Q41.5 36.2 44.2 35.2L44.3 35.2Q44.5 35.2 44.5 35.4Q44.5 35.7 44.2 36.1Q40.9 37.1 34.7 37.7Q32.3 41.8 30.1 44Q27.9 46.3 25.6 46.3Q22 46.3 18.8 42.3Q12.5 45.5 7.7 47.1Q7 47.4 6.2 47.4Q5.3 47.4 5.3 46.7Q5.3 46.4 5.7 46.1Q6 45.8 6.6 45.8Q10.1 45.8 18.3 41.6M26.7 38.1Q23.4 40 20.1 41.7Q23.1 45.3 25.5 45.3Q27.3 45.3 29.1 43.4Q30.8 41.5 33 37.8Q30.3 38 26.7 38.1M51.5 15.2Q48.5 15.2 45.4 19.2Q42.9 22.7 39.8 28.3Q45.4 24.2 48.7 20.9Q52 17.5 52 15.6Q52 15.2 51.5 15.2M6.1 32.7Q6.1 35.2 14.6 36.4Q11.2 31.8 7.7 31.8Q6.1 31.8 6.1 32.7M19.6 41Q22.3 39.6 24.8 38.1L24.6 38.1Q20.8 38.1 17.2 37.9Q18.9 40.2 19.6 41M36 32.4Q33.6 34 28.6 37Q32 36.9 33.6 36.8Q34.4 35.4 36 32.4",
  "M48.3 40.7Q48 40.7 48 40.5Q48 40.3 48.3 40.1Q49.8 38.9 49.8 37.9Q49.8 37.3 48.7 37.2Q46.7 37.2 43.9 40.1Q41.2 42.9 41.2 44.3Q41.2 44.8 41.7 44.8Q42.3 44.8 43.2 44Q44 43.5 46.3 41.4Q46.9 40.9 47.3 40.9Q48 40.9 48 41.4Q48 41.6 47.8 41.8Q47.7 41.9 47.3 42.3Q47 42.7 46.7 43.1Q45.9 44.2 45.9 44.6Q45.9 45.5 46.6 45.5Q47.6 45.5 50.1 43.8Q52.7 42.1 54.8 40.4L56.9 38.7Q57.2 38.5 57.5 38.5Q57.7 38.5 57.7 38.8L57.7 38.9Q54.3 41.7 50.6 44.2Q46.8 46.7 45.6 46.7Q44.2 46.7 44.2 45.3Q44.2 44.9 44.3 44.6Q44.5 44.3 44.5 44.2Q44.5 44 44.4 44Q44.3 44 42.7 45.2Q41.1 46.4 40 46.4Q38.8 46.4 38.8 45.1Q38.8 43.9 40.5 41.8Q42.1 39.7 44.9 38Q47.6 36.3 50.3 36.3Q50.9 36.3 51.3 36.6Q51.7 36.9 51.7 37.5Q51.7 38.2 50.5 39.4Q49.2 40.7 48.3 40.7",
  "M65.7 39.4L66.7 38.7Q67 38.5 67.2 38.5Q67.5 38.5 67.5 38.8L67.5 38.9Q64.2 41.5 61 43.8Q57.8 46.1 56.3 46.1Q55.2 46.1 55.2 44.9Q55.2 43.8 56.2 42.6Q57.3 41.4 58.3 40.5Q59.4 39.6 59.4 39.3Q59.4 39 59 38.7Q58.7 38.3 58.5 38.2Q57.7 38.9 55.2 40.9L55 40.2Q57.8 38 58.3 37.3L58.3 36.9Q58.3 35.8 58.5 35.4Q58.7 35 59.5 34.3Q60.4 33.6 60.7 33.6Q61 33.6 61.2 33.8Q61.5 34 61.5 34.3Q61.5 34.5 61.3 34.8Q61.2 35 61 35.2Q60.8 35.4 60.6 35.7Q60.3 36 60.3 36.1Q60.2 36.2 60.1 36.5Q60.1 36.8 59.8 36.9Q59.6 37.1 59.6 37.4Q59.6 37.6 60 38.5Q60.3 39.4 60.3 39.9Q60.3 40.3 58.7 41.8Q57.1 43.4 57.1 44.4Q57.1 44.9 57.5 44.9Q58.2 44.9 59.8 43.8L60.4 43.4Q63.2 41.5 65.7 39.4",
  "M71.2 40.7Q70.9 40.7 70.9 40.5Q70.9 40.3 71.2 40.1Q72.7 38.9 72.7 37.9Q72.7 37.3 71.6 37.2Q69.6 37.2 66.9 40.1Q64.1 42.9 64.1 44.3Q64.1 44.8 64.7 44.8Q65.2 44.8 66.1 44Q67 43.5 69.3 41.4Q69.8 40.9 70.3 40.9Q70.9 40.9 70.9 41.4Q70.9 41.6 70.7 41.8Q70.6 41.9 70.3 42.3Q69.9 42.7 69.6 43.1Q68.9 44.2 68.9 44.6Q68.9 45.5 69.6 45.5Q70.5 45.5 73 43.8Q75.6 42.1 77.7 40.4L79.8 38.7Q80.1 38.5 80.4 38.5Q80.6 38.5 80.6 38.8L80.6 38.9Q77.3 41.7 73.5 44.2Q69.7 46.7 68.5 46.7Q67.1 46.7 67.1 45.3Q67.1 44.9 67.3 44.6Q67.4 44.3 67.4 44.2Q67.4 44 67.3 44Q67.2 44 65.6 45.2Q64.1 46.4 62.9 46.4Q61.7 46.4 61.7 45.1Q61.7 43.9 63.4 41.8Q65 39.7 67.8 38Q70.6 36.3 73.2 36.3Q73.8 36.3 74.2 36.6Q74.7 36.9 74.7 37.5Q74.7 38.2 73.4 39.4Q72.1 40.7 71.2 40.7",
];

function Signature({ className = "" }: { className?: string }) {
  const mask = "sign-" + useId().replace(/[^a-zA-Z0-9_-]/g, "");
  return (
    <svg viewBox="2 12 81 38" className={"overflow-visible " + className}>
      <defs>
        <mask id={mask} maskUnits="userSpaceOnUse" x="0" y="0" width="90" height="60">
          {SIGNATURE.map((d, i) => (
            <path key={i} data-sign d={d} pathLength={1} fill="none" stroke="#fff" strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" strokeDasharray="1" />
          ))}
        </mask>
      </defs>
      <g mask={"url(#" + mask + ")"}>
        {SIGNATURE.map((d, i) => (
          <path key={i} d={d} fill="currentColor" />
        ))}
      </g>
    </svg>
  );
}
