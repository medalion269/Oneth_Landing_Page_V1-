"use client";

import { useRef, type ReactNode } from "react";
import { SwipeDots, swipeTo, useSwipeIndex } from "./Swipe";
import { ListChecks, LockKeyhole, UserCheck, type LucideIcon } from "lucide-react";
import { BrandMark } from "@/components/Brand";
import SectionHeading from "@/components/SectionHeading";
import { useGSAP } from "@/lib/animations";
import { promisesAnimation } from "@/lib/home-animations";
import { BILL, PROMISES, money } from "@/lib/home";

const ICONS: Record<(typeof PROMISES)[number]["icon"], LucideIcon> = { approve: UserCheck, record: ListChecks, lock: LockKeyhole };
const PICTURES: Record<(typeof PROMISES)[number]["icon"], () => ReactNode> = { approve: RulesPicture, record: HistoryPicture, lock: DataPicture };

/**
 * How we keep it safe: three promises, each one something we do, not a certification, and each shown by what it looks
 * like in the work (fictional; docs/DECISIONS.md, L34).
 *
 * On large screens the three cards start as one blue oneth panel, split apart and turn over into the promises as you
 * scroll (L49). The markup is the finished cards; the panel's three pieces sit on the cards' backs and are drawn only
 * while that scene runs (home.css).
 */
export default function Promises() {
  const root = useRef<HTMLElement>(null);
  const row = useRef<HTMLUListElement>(null);
  const at = useSwipeIndex(row, PROMISES.length);
  useGSAP(
    () => {
      if (!root.current) return;
      const mm = promisesAnimation(root.current);
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      id="trust"
      aria-labelledby="trust-title"
      className="promises relative overflow-x-clip py-14 sm:py-28 lg:flex lg:min-h-svh lg:flex-col lg:justify-center lg:pb-12 lg:pt-20"
    >
      <div className="container-x">
        {/* Phones (L53): the section is the blue panel itself, the oneth mark at its top */}
        <BrandMark size={44} className="mb-6 rounded-[11px] shadow-float sm:hidden" />
        <SectionHeading id="trust-title" eyebrow="How we keep it safe" title="You stay in charge." pinned startBelowLg>
          AI should take the busywork, not the decisions you care about.
        </SectionHeading>
        <div data-stage className="relative mt-8 sm:mt-14 lg:mt-10">
          {/* Phones (L53): one row to swipe, white cards on the blue, like What we build's row */}
          <ul
            ref={row}
            data-cards
            className="promise-row swipe-row grid gap-3 md:grid-cols-3 md:gap-4 max-sm:-mx-5 max-sm:flex max-sm:snap-x max-sm:snap-mandatory max-sm:scroll-px-5 max-sm:overflow-x-auto max-sm:overflow-y-hidden max-sm:px-5 max-sm:py-2"
          >
            {PROMISES.map((p, i) => {
              const Icon = ICONS[p.icon];
              const Picture = PICTURES[p.icon];
              return (
                <li key={p.title} data-stagger data-card className="promise-card relative flex max-sm:w-[85%] max-sm:max-w-[330px] max-sm:shrink-0 max-sm:snap-start">
                  <div className="promise-face card flex w-full flex-col p-4 max-sm:p-2.5 md:p-2.5">
                    <div
                      aria-hidden
                      className="flex items-center font-app text-ink antialiased max-sm:h-[196px] max-sm:rounded-[18px] max-sm:bg-canvas max-sm:px-4 md:h-[196px] md:rounded-[18px] md:bg-canvas md:px-4"
                    >
                      <Picture />
                    </div>
                    <div className="px-1 pt-4 max-sm:px-3.5 max-sm:pb-3.5 max-sm:pt-5 md:px-3.5 md:pb-3.5 md:pt-5">
                      <div className="flex items-center gap-2.5">
                        <span className="grid size-8 shrink-0 place-items-center rounded-[10px] bg-ink text-paper">
                          <Icon size={16} strokeWidth={1.75} />
                        </span>
                        <h3 className="text-[17px] font-semibold tracking-[-0.015em]">{p.title}</h3>
                      </div>
                      <p className="mt-2.5 text-[14.5px] leading-relaxed text-muted">{p.body}</p>
                    </div>
                  </div>
                  <div aria-hidden data-slice className="promise-slice absolute inset-0 overflow-hidden rounded-2xl text-paper antialiased">
                    <PanelPiece piece={i} />
                  </div>
                </li>
              );
            })}
          </ul>
          <div aria-hidden data-frame className="promise-frame pointer-events-none absolute inset-y-0 left-4 right-4 rounded-2xl" />
        </div>
        <SwipeDots count={PROMISES.length} at={at} onPick={(i) => swipeTo(row.current, i)} label="Promises" light />
      </div>
    </section>
  );
}

/**
 * One piece of the blue panel the cards start as. The panel is drawn for the two cuts: its ruled blue field (home.css)
 * is the same in every piece, so it runs on unbroken, and each piece holds its own whole part: a line at the top of the
 * outer two (on short screens the pieces turn before their lower half is on the screen), the oneth mark in the middle.
 */
function PanelPiece({ piece }: { piece: number }) {
  if (piece === 1) {
    return (
      <div className="grid h-full place-items-center">
        <BrandMark size={112} className="rounded-[25px] shadow-float" />
      </div>
    );
  }
  return (
    <p className={`p-7 text-[14px] font-medium text-paper/75 ${piece === 2 ? "text-right" : ""}`}>
      {piece === 0 ? "AI takes the busywork." : "You make the calls."}
    </p>
  );
}

function Switch({ on }: { on: boolean }) {
  return (
    <span className={`relative inline-flex h-[18px] w-8 shrink-0 rounded-full ${on ? "bg-ink" : "bg-line"}`}>
      <span className={`absolute top-[2px] size-[14px] rounded-full bg-paper shadow-app ${on ? "left-[16px]" : "left-[2px]"}`} />
    </span>
  );
}

/** You set what the AI may do on its own; the rest waits for a person. */
function RulesPicture() {
  const rules = [
    { text: "Bills under AED 5,000 from known suppliers", on: true },
    { text: "Any change of price", on: false },
    { text: "A supplier’s new bank details", on: false },
  ];
  return (
    <div className="w-full rounded-[16px] bg-paper p-3.5 shadow-app">
      <p className="text-[13px] font-semibold">AI may enter on its own</p>
      <ul className="mt-2.5 space-y-2 text-[12px]">
        {rules.map((r) => (
          <li key={r.text} className="flex items-center justify-between gap-3">
            <span className={r.on ? "" : "text-muted"}>{r.text}</span>
            <Switch on={r.on} />
          </li>
        ))}
      </ul>
      <p className="mt-2.5 border-t border-line-soft pt-2 text-[11.5px] text-muted">Everything else waits for a person.</p>
    </div>
  );
}

/** Every result kept with what it was based on, and who approved it. */
function HistoryPicture() {
  const events = [
    { time: "08:43", text: "Read Omar’s email and the invoice", tone: "bg-accent" },
    { time: "08:44", text: `Flagged: box price up from ${money(BILL.lastBoxPrice)}`, tone: "bg-warn" },
    { time: "08:51", text: "Approved by Sara", tone: "bg-ok" },
  ];
  return (
    <div className="w-full rounded-[16px] bg-paper p-3.5 shadow-app">
      <p className="text-[13px] font-semibold">Bill {BILL.number} · history</p>
      <ol className="relative mt-2.5 space-y-2.5 text-[12px] before:absolute before:bottom-1.5 before:left-[3.5px] before:top-1.5 before:w-px before:bg-line">
        {events.map((e) => (
          <li key={e.text} className="relative flex items-start gap-3 pl-0">
            <span className={`relative mt-[5px] size-2 shrink-0 rounded-full ring-2 ring-paper ${e.tone}`} />
            <span className="min-w-0">
              <span className="text-muted tabular-nums">{e.time}</span> <span>{e.text}</span>
            </span>
          </li>
        ))}
      </ol>
    </div>
  );
}

/** Before we build, the plan says where data is kept and which services handle it. */
function DataPicture() {
  return (
    <div className="w-full rounded-[16px] bg-paper p-3.5 shadow-app">
      <p className="flex items-center gap-1.5 text-[13px] font-semibold">
        <LockKeyhole size={13} strokeWidth={1.75} className="text-muted" /> Your plan · data
      </p>
      <dl className="mt-2.5 space-y-2 text-[12px]">
        {[
          ["Used for", "Your work only"],
          ["Stored in", "Named in the plan"],
          ["Services", "Listed before we build"],
        ].map(([k, v]) => (
          <div key={k} className="flex justify-between gap-3 border-b border-line-soft pb-2 last:border-0 last:pb-0">
            <dt className="text-muted">{k}</dt>
            <dd className="font-medium">{v}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
