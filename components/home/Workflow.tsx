"use client";

import { useRef, type ReactNode } from "react";
import { ArrowDown, ArrowRight, Check, Paperclip, Sparkles } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import { useGSAP } from "@/lib/animations";
import { workflowAnimation } from "@/lib/home-animations";
import { ORDER, ORDER_EMAIL, ORDER_LINES, money } from "@/lib/home";

const STEPS = ["Arrives", "Read", "Proposed", "Approved"];

/**
 * One workflow, start to finish: a customer's order email becomes a sales order that a person approves. The markup is
 * the finished picture (approved); lib/home-animations.ts builds it up from the email as the visitor scrolls, pinned on
 * large tall screens. Fictional; the amounts and VAT come from lib/home.ts.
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
        <SectionHeading id="workflow-title" eyebrow="One workflow, start to finish" title="It does the work. Your team signs it off." pinned>
          A customer emails an order. This is what happens next.
        </SectionHeading>

        <div
          data-scene
          role="img"
          aria-label={`An example with fictional data. ${ORDER_EMAIL.from} of ${ORDER_EMAIL.company} emails an order with ${ORDER.po} attached. The AI reads the items, the delivery and the purchase order, prepares sales order ${ORDER.number} for AED ${money(ORDER.total)} including VAT, checks the prices and the stock, and a person approves it. The order is created and the customer's confirmation is sent.`}
          className="mx-auto mt-8 max-w-[1080px] font-app text-ink antialiased lg:mt-7"
        >
          <StepRail />

          <div className="mt-5 grid items-start gap-3 lg:mt-6 lg:grid-cols-[minmax(0,1fr)_32px_minmax(0,1.12fr)] lg:gap-4">
            <div data-mail className="flex flex-col">
              <Mail />
              <PurchaseOrder />
            </div>
            <div aria-hidden className="grid place-items-center py-1 text-faint lg:h-full">
              <ArrowDown size={20} className="lg:hidden" />
              <ArrowRight size={22} className="hidden lg:block" />
            </div>
            <Order />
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
  return (
    <div className="relative z-10 rounded-app-card border border-line bg-paper p-4 shadow-lift sm:p-5">
      <div className="flex items-center gap-3">
        <span className="grid size-9 shrink-0 place-items-center rounded-full bg-firm-soft text-[13px] font-semibold text-firm">RH</span>
        <div className="min-w-0">
          <p className="text-[14px] font-semibold leading-5">{ORDER_EMAIL.from}</p>
          <p className="text-[12.5px] text-muted">
            <Hl>{ORDER_EMAIL.company}</Hl>
          </p>
        </div>
        <span className="ml-auto shrink-0 text-[12px] text-faint">08:42</span>
      </div>
      <p className="mt-4 text-[14px] font-semibold">{ORDER_EMAIL.subject}</p>
      <p className="mt-2 text-[14px] leading-[1.75] text-ink/85">
        Hi, please send <Hl>40 cartons of paper napkins</Hl> and <Hl>25 cartons of the 750 ml takeaway boxes</Hl> to our{" "}
        <Hl>Al Quoz kitchen</Hl> by <Hl>Thursday</Hl>. Our PO is attached.
      </p>
      <p className="mt-2 text-[14px] text-ink/85">Thanks, Rania</p>
      <p className="mt-4 inline-flex items-center gap-2 rounded-app-tile border border-line-soft bg-canvas px-3 py-2 text-[12.5px] font-medium">
        <Paperclip size={14} className="text-muted" />
        <Hl>{ORDER_EMAIL.attachment}</Hl>
      </p>
    </div>
  );
}

const PO_BRAND = "bg-[#6d2a36]";
const PO_LABEL = "text-[#6b6b72]";

/** The PDF attached to the email, printed: it peeks out under the email on large screens. */
function PurchaseOrder() {
  return (
    <article
      aria-hidden
      className="relative z-0 mx-5 -mt-4 hidden rotate-[-1.4deg] rounded-[3px] bg-white px-5 pb-4 pt-7 font-sans text-[10px] leading-[1.45] text-[#1d1d20] shadow-[0_0_0_1px_rgb(24_24_27/0.06),0_1px_2px_rgb(0_0_0/0.08),0_14px_30px_-12px_rgb(0_0_0/0.28)] lg:block"
    >
      <header className="flex items-start gap-2.5">
        <span className={`grid size-8 shrink-0 place-items-center rounded-[5px] ${PO_BRAND} text-[10px] font-semibold tracking-wide text-[#f3dfe2]`}>PC</span>
        <div className="min-w-0 flex-1">
          <p className="text-[12px] font-bold leading-tight tracking-[-0.01em]">Palm Crest Hospitality LLC</p>
          <p className={PO_LABEL}>Al Quoz Industrial Area 3, Dubai, UAE</p>
        </div>
        <div className="shrink-0 text-right">
          <p className="text-[12px] font-bold tracking-[0.06em]">PURCHASE ORDER</p>
          <p dir="rtl" lang="ar" className={`${PO_LABEL} text-[11px]`}>
            أمر شراء
          </p>
        </div>
      </header>
      <div className={`mt-2 h-[3px] rounded-full ${PO_BRAND}`} />
      <div className="mt-2 flex gap-5">
        <p>
          <span className={PO_LABEL}>PO no.</span>{" "}
          <span data-hl className="mail-hl font-semibold tabular-nums">
            {ORDER.po}
          </span>
        </p>
        <p>
          <span className={PO_LABEL}>Deliver to</span> <span className="font-semibold">{ORDER.deliverTo}</span>
        </p>
      </div>
      <div className="mt-2.5">
        <div className={`grid grid-cols-[minmax(0,1fr)_48px_48px] gap-x-2 rounded-[2px] ${PO_BRAND} px-1.5 py-1 text-[8.5px] font-semibold text-white`}>
          <span>Description</span>
          <span className="text-right">Qty</span>
          <span className="text-right">Unit price</span>
        </div>
        {ORDER_LINES.map((l) => (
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
 * A value in the sales order. While the AI reads the email it is a grey bar (like the accounting-firm page's
 * Document card); the timeline swaps the bar for the value. The markup shows the value.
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

function Order() {
  return (
    <div data-order className="rounded-app-card border border-line bg-paper p-4 shadow-lift sm:p-5">
      <div className="flex items-start gap-3">
        <div className="min-w-0">
          <p className="text-[15px] font-semibold leading-5">Sales order {ORDER.number}</p>
          <p className="mt-1 inline-flex items-center gap-1.5 text-[12.5px] text-accent-ink">
            <Sparkles size={13} className="shrink-0" /> <span className="sm:hidden">Prepared by AI</span>
            <span className="hidden sm:inline">Prepared by AI from Rania&apos;s email</span>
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
        <dt className="text-muted">Customer</dt>
        <dd>
          <Slot w="78%">
            {ORDER_EMAIL.company} <span className="hidden text-muted sm:inline">· existing customer</span>
          </Slot>
        </dd>
        <dt className="text-muted">Deliver to</dt>
        <dd>
          <Slot w="56%">
            {ORDER.deliverTo}, by {ORDER.deliverBy}
          </Slot>
        </dd>
        <dt className="text-muted">Customer PO</dt>
        <dd className="tabular-nums">
          <Slot w="30%">{ORDER.po}</Slot>
        </dd>
      </dl>

      <div className="mt-3 rounded-app-tile bg-line-soft px-3 py-1 text-[13px]">
        {ORDER_LINES.map((l) => (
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
            Subtotal <span className="text-ink">{money(ORDER.subtotal)}</span>
          </span>
          <span className="text-muted">
            VAT 5% <span className="text-ink">{money(ORDER.vat)}</span>
          </span>
        </span>
      </Slot>
      <Slot w="28%" end className="mt-1 px-3">
        <span className="text-[15px] font-semibold tabular-nums">
          <span className="mr-1.5 text-[12px] font-normal text-muted">AED</span>
          {money(ORDER.total)}
        </span>
      </Slot>

      <div className="mt-3 flex flex-wrap gap-1.5">
        {["Prices from their price list", "Both in stock for Thursday"].map((c) => (
          <span key={c} data-check className={`${chip} bg-accent-soft text-accent-ink`}>
            <Check size={12} strokeWidth={2.6} /> {c}
          </span>
        ))}
      </div>

      <div className="stack mt-4 w-full border-t border-line-soft pt-4">
        <div data-actions className="flex items-center gap-2 opacity-0">
          <span data-approve className="inline-flex h-9 items-center rounded-full bg-ink px-4 text-[13.5px] font-semibold text-paper">
            Approve
          </span>
          <span className="inline-flex h-9 items-center rounded-full border border-line px-4 text-[13.5px] font-semibold">Edit</span>
        </div>
        <p data-done className="flex items-center gap-2 self-center text-[13.5px]">
          <span className="grid size-6 shrink-0 place-items-center rounded-full bg-ok-soft text-ok">
            <Check size={13} strokeWidth={2.6} />
          </span>
          <span>
            <span className="font-semibold">Approved by Sara.</span> <span className="text-muted">Order created, confirmation sent to Rania.</span>
          </span>
        </p>
      </div>
    </div>
  );
}
