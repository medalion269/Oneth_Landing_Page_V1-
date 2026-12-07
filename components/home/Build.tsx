"use client";

import { useSyncExternalStore, type ReactNode } from "react";
import { ArrowRight, Cable, ChartColumn, Check, FileText, Landmark, MessageCircle, Search, Sparkles, type LucideIcon } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import { BUILD } from "@/lib/home";
import { useReveal } from "./useReveal";

const ICONS: Record<(typeof BUILD)[number]["icon"], LucideIcon> = {
  doc: FileText,
  bank: Landmark,
  chart: ChartColumn,
  message: MessageCircle,
  search: Search,
  cable: Cable,
};

const VISUALS: Record<(typeof BUILD)[number]["icon"], () => ReactNode> = {
  doc: DocVisual,
  bank: PayVisual,
  chart: ReportVisual,
  message: ChatVisual,
  search: AskVisual,
  cable: ToolsVisual,
};

/** Where each card sits in the bento: documents wide, then four, then the tools across the whole row. */
const SPAN: Record<(typeof BUILD)[number]["icon"], string> = {
  doc: "sm:col-span-2",
  message: "",
  bank: "",
  search: "",
  chart: "",
  cable: "sm:col-span-2 lg:col-span-3",
};
const ORDER: (typeof BUILD)[number]["icon"][] = ["doc", "message", "bank", "search", "chart", "cable"];

/** Below 640px the examples are a row to swipe; only then is the row a keyboard stop (it scrolls), never on larger screens. */
const SWIPE_MEDIA = "(max-width: 639.98px)";
function subscribeSwipe(onChange: () => void) {
  const mq = window.matchMedia(SWIPE_MEDIA);
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
}
const isSwipe = () => window.matchMedia(SWIPE_MEDIA).matches;
const notSwipe = () => false;

/**
 * What we build: six kinds of work, each shown by a small example of the work itself (fictional), the way the
 * accounting-firm page's features are (docs/DECISIONS.md, L34). Described by what changes for the team, not by the
 * technology.
 */
export default function Build() {
  const root = useReveal<HTMLElement>();
  const cards = ORDER.map((icon) => BUILD.find((b) => b.icon === icon)!);
  const swipe = useSyncExternalStore(subscribeSwipe, isSwipe, notSwipe);
  return (
    <section ref={root} id="build" aria-labelledby="build-title" className="relative py-14 sm:py-28">
      <div className="container-x">
        <SectionHeading id="build-title" eyebrow="What we build" title="The busywork, handled.">
          Finance is where we started. The same approach works for any repetitive work in your back office.
        </SectionHeading>

        {/* Phones: one row to swipe, each card most of the screen wide with the next one peeking in, instead of six tall
            cards stacked (L35). The row runs to the screen's edges and keeps its cards' shadows inside its padding. */}
        <ul
          tabIndex={swipe ? 0 : undefined}
          aria-label="Examples of what we build"
          className="swipe-row -mx-5 mt-6 flex snap-x snap-mandatory scroll-px-5 gap-3 overflow-x-auto overflow-y-hidden px-5 py-2 outline-none focus-visible:ring-2 focus-visible:ring-accent/40 sm:mx-0 sm:mt-14 sm:grid sm:snap-none sm:grid-cols-2 sm:gap-4 sm:overflow-visible sm:p-0 lg:grid-cols-3"
        >
          {cards.map((b) => {
            const Icon = ICONS[b.icon];
            const Visual = VISUALS[b.icon];
            const wide = b.icon === "cable";
            return (
              <li
                key={b.title}
                data-stagger
                className={`card group flex w-[85%] max-w-[330px] shrink-0 snap-start flex-col overflow-hidden p-2.5 transition-[translate,box-shadow,border-color] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 hover:border-[#dcdad5] hover:shadow-lift sm:w-auto sm:max-w-none ${SPAN[b.icon]} ${
                  wide ? "lg:grid lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:items-center" : ""
                }`}
              >
                <div aria-hidden className={`relative h-[228px] overflow-hidden rounded-[18px] bg-canvas font-app text-ink antialiased ${wide ? "lg:order-2" : ""}`}>
                  <Visual />
                </div>
                <div className={`px-3.5 pb-3.5 pt-5 sm:px-4 ${wide ? "lg:px-8 lg:py-6" : ""}`}>
                  <div className="flex items-center gap-2.5">
                    <span className="grid size-8 shrink-0 place-items-center rounded-[10px] bg-accent-soft text-accent-ink">
                      <Icon size={16} strokeWidth={1.75} />
                    </span>
                    <h3 className="text-[17px] font-semibold tracking-[-0.015em]">{b.title}</h3>
                  </div>
                  <p className="mt-2.5 text-[14.5px] leading-relaxed text-muted">{b.body}</p>
                </div>
              </li>
            );
          })}
        </ul>
        <p aria-hidden className="mt-3 text-center text-[13px] text-faint sm:hidden">
          Swipe to see all six
        </p>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* The examples. Fictional companies, drawn in the app's look.         */
/* ------------------------------------------------------------------ */

const PAPER_SHADOW = "shadow-[0_0_0_1px_rgb(24_24_27/0.06),0_1px_2px_rgb(0_0_0/0.08),0_14px_30px_-12px_rgb(0_0_0/0.28)]";
const LABEL = "text-[#6b6b72]";

/** A signed delivery note, read: the order it belongs to is updated. */
function DocVisual() {
  return (
    <div className="absolute inset-0 flex items-center justify-center gap-4 px-4 sm:gap-6">
      <article className={`w-full max-w-[252px] shrink-0 -rotate-2 rounded-[3px] bg-white px-4 pb-3 pt-3.5 font-sans text-[9px] leading-[1.45] text-[#1d1d20] ${PAPER_SHADOW}`}>
        <header className="flex items-start gap-2">
          <span className="grid size-6 shrink-0 place-items-center rounded-[4px] bg-[#25425f] text-[8px] font-semibold text-[#dfe8f1]">CT</span>
          <div className="min-w-0 flex-1">
            <p className="text-[10px] font-bold leading-tight">Crescent Trading LLC</p>
            <p className={LABEL}>Ras Al Khor, Dubai</p>
          </div>
          <div className="text-right">
            <p className="text-[9px] font-bold tracking-[0.06em]">DELIVERY NOTE</p>
            <p dir="rtl" lang="ar" className={LABEL}>
              إشعار تسليم
            </p>
          </div>
        </header>
        <div className="mt-1.5 h-[2px] rounded-full bg-[#25425f]" />
        <p className="mt-1.5">
          <span className={LABEL}>No.</span> <span className="mail-hl font-semibold tabular-nums">DN-4471</span>
          <span className={`ml-3 ${LABEL}`}>To</span> <span className="font-semibold">Palm Crest Hospitality</span>
        </p>
        <div className="mt-1.5 border-t border-[#ecebe7]">
          {[
            ["Paper cups, 8 oz", "20 ctn"],
            ["Paper napkins, 2-ply", "30 ctn"],
            ["Takeaway box, 500 ml", "15 ctn"],
          ].map(([item, qty]) => (
            <p key={item} className="flex justify-between border-b border-[#ecebe7] py-[3px] tabular-nums">
              <span>{item}</span>
              <span className="mail-hl">{qty}</span>
            </p>
          ))}
        </div>
        <div className="mt-2 flex items-end justify-between">
          <p className={LABEL}>Received in full</p>
          <div className="text-right">
            <svg viewBox="0 0 80 22" className="mail-hl ml-auto h-[18px] w-[64px] text-[#1f3a8a]" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round">
              <path d="M3 15c6-9 9-11 10-7s-3 9 0 8 6-12 9-11-1 10 2 10 5-7 8-6 1 5 4 4 6-6 9-5 3 3 6 2 7-3 12-3" />
            </svg>
            <p className={`border-t border-[#d6d5d1] pt-0.5 ${LABEL}`}>K. Thomas, 09:14</p>
          </div>
        </div>
      </article>

      <ArrowRight size={18} className="hidden shrink-0 text-faint sm:block" />

      <div className="hidden w-[220px] shrink-0 rounded-[16px] bg-paper p-3.5 shadow-app sm:block">
        <p className="text-[13px] font-semibold">Order SO-1171</p>
        <p className="mt-0.5 inline-flex items-center gap-1 text-[11.5px] text-accent-ink">
          <Sparkles size={12} strokeWidth={1.75} /> Read from DN-4471
        </p>
        <dl className="mt-2.5 space-y-1.5 text-[12px]">
          {[
            ["Items", "3 of 3 delivered"],
            ["Signed", "K. Thomas, 09:14"],
          ].map(([k, v]) => (
            <div key={k} className="flex justify-between gap-2">
              <dt className="text-muted">{k}</dt>
              <dd className="font-medium">{v}</dd>
            </div>
          ))}
        </dl>
        <span className="mt-3 inline-flex items-center gap-1 rounded-full bg-ok-soft px-2 py-0.5 text-[11.5px] font-semibold text-ok">
          <Check size={11} strokeWidth={2.6} /> Marked delivered
        </span>
      </div>
    </div>
  );
}

/** A customer asks on WhatsApp; a reply is drafted from the order's own records. */
function ChatVisual() {
  return (
    <div className="absolute inset-0 flex flex-col justify-center gap-2 bg-[radial-gradient(circle_at_1px_1px,rgb(24_24_27/0.05)_1px,transparent_0)] bg-[length:14px_14px] px-4">
      <div className="max-w-[78%] self-start rounded-[16px] rounded-tl-[4px] bg-paper px-3 py-2 text-[13px] shadow-app">
        Hi, where is my order 7712?
        <span className="ml-2 text-[10.5px] text-faint">10:02</span>
      </div>
      <div className="max-w-[86%] self-end rounded-[16px] rounded-tr-[4px] border border-dashed border-accent/40 bg-accent-soft px-3 py-2 text-[13px]">
        <p className="mb-1 inline-flex items-center gap-1 text-[10.5px] font-semibold text-accent-ink">
          <Sparkles size={11} strokeWidth={1.75} /> Drafted by AI
        </p>
        <p>It left our warehouse at 09:10 and arrives today by 4pm.</p>
      </div>
      <div className="flex gap-1.5 self-end">
        <span className="inline-flex h-7 items-center rounded-full bg-ink px-3 text-[12px] font-semibold text-paper">Send</span>
        <span className="inline-flex h-7 items-center rounded-full bg-paper px-3 text-[12px] font-semibold shadow-app">Edit</span>
      </div>
    </div>
  );
}

/** A bank line matched to the invoice it pays. */
function PayVisual() {
  return (
    <div className="absolute inset-0 flex flex-col justify-center gap-2.5 px-4">
      <div className="rounded-[14px] bg-paper px-3 py-2.5 shadow-app">
        <p className="text-[10.5px] font-medium uppercase tracking-[0.05em] text-faint">Bank · 05 Dec</p>
        <div className="mt-1 flex items-baseline justify-between gap-2">
          <span className="truncate font-mono text-[11.5px]">TRF BLUE REEF EVENTS</span>
          <span className="shrink-0 text-[13px] font-semibold tabular-nums text-ok">+6,250.00</span>
        </div>
      </div>
      <div className="flex items-center gap-2 px-3">
        <span className="h-px flex-1 bg-accent/40" />
        <span className="inline-flex items-center gap-1 rounded-full bg-accent-soft px-2 py-0.5 text-[11px] font-semibold text-accent-ink">
          <Check size={11} strokeWidth={2.6} /> Matched
        </span>
        <span className="h-px flex-1 bg-accent/40" />
      </div>
      <div className="rounded-[14px] bg-paper px-3 py-2.5 shadow-app">
        <p className="text-[10.5px] font-medium uppercase tracking-[0.05em] text-faint">Invoice · paid in full</p>
        <div className="mt-1 flex items-baseline justify-between gap-2">
          <span className="truncate text-[12.5px] font-semibold">INV-3392 · Blue Reef Events</span>
          <span className="shrink-0 text-[13px] font-semibold tabular-nums">6,250.00</span>
        </div>
      </div>
    </div>
  );
}

/** A question in plain words, answered with the records behind it. */
function AskVisual() {
  return (
    <div className="absolute inset-0 flex flex-col justify-center gap-2.5 px-4">
      <div className="flex items-center gap-2 rounded-full bg-paper px-3.5 py-2 text-[12.5px] shadow-app">
        <Search size={14} strokeWidth={1.75} className="shrink-0 text-muted" />
        <span className="truncate">What did we spend on freight in October?</span>
      </div>
      <div className="rounded-[16px] bg-paper p-3.5 shadow-app">
        <p className="inline-flex items-center gap-1 text-[11px] font-semibold text-accent-ink">
          <Sparkles size={11} strokeWidth={1.75} /> From your records
        </p>
        <p className="mt-1 text-[22px] font-semibold leading-7 tracking-[-0.01em] tabular-nums">
          <span className="mr-1 text-[12px] font-normal text-muted">AED</span>18,420.00
        </p>
        <p className="text-[12px] text-muted">across 23 freight bills</p>
        <div className="mt-2 flex flex-wrap gap-1">
          {["Bill 4410", "Bill 4415", "+21 more"].map((c) => (
            <span key={c} className="rounded-full bg-line-soft px-2 py-0.5 text-[11px] font-medium">
              {c}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

/** A report the team built by hand, ready in the morning. */
function ReportVisual() {
  const rows = [
    { branch: "Dubai", amount: 182400 },
    { branch: "Sharjah", amount: 96150 },
    { branch: "Abu Dhabi", amount: 74900 },
  ];
  const max = rows[0].amount;
  return (
    <div className="absolute inset-0 flex items-center px-4">
      <div className="w-full rounded-[16px] bg-paper p-3.5 shadow-app">
        <div className="flex items-center justify-between gap-2">
          <p className="text-[13px] font-semibold">November sales, by branch</p>
          <span className="rounded-full bg-ok-soft px-2 py-0.5 text-[11px] font-semibold text-ok">Ready 11:00</span>
        </div>
        <div className="mt-3 space-y-2.5">
          {rows.map((r) => (
            <div key={r.branch}>
              <div className="flex justify-between text-[11.5px]">
                <span className="text-muted">{r.branch}</span>
                <span className="font-semibold tabular-nums">{r.amount.toLocaleString("en-US")}.00</span>
              </div>
              <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-line-soft">
                <div className="h-full rounded-full bg-accent" style={{ width: `${(r.amount / max) * 100}%` }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/** The tools a business already has, joined up. Names as text: no one else's logos. */
const TOOLS_LEFT = [
  { name: "Excel", y: 16 },
  { name: "Tally", y: 39 },
  { name: "Zoho Books", y: 62 },
  { name: "Xero", y: 85 },
];
const TOOLS_RIGHT = [
  { name: "Your bank", y: 22 },
  { name: "Email", y: 50 },
  { name: "WhatsApp", y: 78 },
];

/** Phones: the names sit against the oneth icon (its half width plus a gap), so the longest still fits the narrow tile;
 *  from 640px they sit at 30% and 70% as drawn. In a tile under 240px wide (320px phones) the icon and the names are a
 *  little smaller. The lines end behind them either way. */
const TOOL_CHIP = "absolute -translate-y-1/2 whitespace-nowrap rounded-full bg-paper px-2.5 py-1 text-[12px] font-semibold shadow-app @max-[240px]:px-2 @max-[240px]:text-[11px] sm:px-3 sm:text-[12.5px]";

function ToolsVisual() {
  return (
    <div className="@container absolute inset-0">
      <svg className="absolute inset-0 size-full" preserveAspectRatio="none" viewBox="0 0 100 100" fill="none">
        {[...TOOLS_LEFT.map((t) => ({ x: 30, y: t.y })), ...TOOLS_RIGHT.map((t) => ({ x: 70, y: t.y }))].map((p, i) => (
          <path
            key={i}
            d={`M50 50 C ${(50 + p.x) / 2} 50, ${(50 + p.x) / 2} ${p.y}, ${p.x} ${p.y}`}
            stroke="var(--color-accent)"
            strokeOpacity="0.35"
            strokeWidth="1.25"
            strokeDasharray="3 3"
            vectorEffect="non-scaling-stroke"
          />
        ))}
      </svg>
      {TOOLS_LEFT.map((t) => (
        <span key={t.name} className={`${TOOL_CHIP} right-[calc(50%+32px)] @max-[240px]:right-[calc(50%+27px)] sm:right-[70%]`} style={{ top: `${t.y}%` }}>
          {t.name}
        </span>
      ))}
      {TOOLS_RIGHT.map((t) => (
        <span key={t.name} className={`${TOOL_CHIP} left-[calc(50%+32px)] @max-[240px]:left-[calc(50%+27px)] sm:left-[70%]`} style={{ top: `${t.y}%` }}>
          {t.name}
        </span>
      ))}
      <span className="absolute left-1/2 top-1/2 grid size-14 -translate-x-1/2 @max-[240px]:size-12 @max-[240px]:rounded-[15px] -translate-y-1/2 place-items-center rounded-[18px] bg-paper shadow-lift">
        {/* eslint-disable-next-line @next/next/no-img-element -- the oneth icon file */}
        <img src="/oneth-icon.svg" alt="" className="size-9 @max-[240px]:size-8" />
      </span>
    </div>
  );
}
