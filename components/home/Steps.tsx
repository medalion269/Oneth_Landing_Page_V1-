"use client";

import { useRef, type ReactNode } from "react";
import { ArrowRight, Check, FileText } from "lucide-react";
import { useGSAP } from "@/lib/animations";
import { stepsAnimation } from "@/lib/home-animations";
import { STEPS } from "@/lib/home";
import AnchorLink from "./AnchorLink";
import { swipeTo, useSwipeIndex } from "./Swipe";
import { useReveal } from "./useReveal";

/**
 * How we work: four steps, one workflow at a time, each beside a small picture of what you get at that step
 * (fictional; docs/DECISIONS.md, L34). On large screens the heading stays beside the steps. The numbers sit on a line
 * that fills as the steps scroll past, each turning dark when the line reaches it (L50, lib/home-animations.ts); it runs
 * from number to number and stops at the last (L52). The markup is the full line with every number dark. On phones
 * (L53) the steps are one row to swipe, under a line of their numbers that fills as the row moves.
 */
export default function Steps() {
  const root = useReveal<HTMLElement>();
  const rail = useRef<HTMLOListElement>(null);
  useGSAP(
    () => {
      if (!rail.current) return;
      const mm = stepsAnimation(rail.current);
      return () => mm.revert();
    },
    { scope: rail },
  );
  const phoneRow = useRef<HTMLOListElement>(null);
  const at = useSwipeIndex(phoneRow, STEPS.length);
  const pictures = [<CallPicture key="call" />, <PlanPicture key="plan" />, <AlongsidePicture key="along" />, <RunPicture key="run" />];
  return (
    <section ref={root} id="how-we-work" aria-labelledby="how-title" className="relative py-14 sm:py-28">
      <div className="container-x grid grid-cols-[minmax(0,1fr)] gap-10 lg:grid-cols-[minmax(0,0.78fr)_minmax(0,1.22fr)] lg:gap-16">
        <div data-heading className="lg:sticky lg:top-28 lg:self-start">
          <p className="eyebrow">How we work</p>
          <h2 id="how-title" className="headline mt-3 max-w-[14ch] text-balance">
            One workflow at a time.
          </h2>
          <p className="mt-5 max-w-md text-pretty text-[clamp(1rem,1.2vw,1.125rem)] leading-relaxed text-muted">
            We start where the hours go, and prove it works before we do more.
          </p>
          <AnchorLink href="#book" className="btn btn-primary mt-8 hidden lg:inline-flex">
            Book a free call <ArrowRight size={16} strokeWidth={2} />
          </AnchorLink>
        </div>

        {/* Phones: the four steps as one row to swipe, a card at a time, under a line of their numbers that fills as the
            row moves (a number takes you to its step). From 640px: the cards down a line, below. */}
        <div data-reveal className="sm:hidden">
          <div className="relative flex items-center justify-between">
            <span aria-hidden className="absolute inset-x-[18px] top-1/2 h-[2px] -translate-y-1/2 rounded-full bg-line" />
            <span
              aria-hidden
              className="absolute left-[18px] top-1/2 h-[2px] -translate-y-1/2 rounded-full bg-ink transition-[width] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
              style={{ width: `calc((100% - 36px) * ${at / (STEPS.length - 1)})` }}
            />
            {STEPS.map((s, i) => (
              <button
                key={s.title}
                type="button"
                onClick={() => swipeTo(phoneRow.current, i)}
                aria-label={`Step ${i + 1}: ${s.title}`}
                aria-current={i === at ? "step" : undefined}
                className={`relative z-10 grid size-10 place-items-center rounded-full border text-[14px] font-semibold tabular-nums transition-colors duration-300 ${
                  i <= at ? "border-ink bg-ink text-paper" : "border-line bg-canvas text-muted"
                }`}
              >
                {i + 1}
              </button>
            ))}
          </div>
          <ol ref={phoneRow} aria-label="How we work, step by step" className="swipe-row -mx-5 mt-5 flex snap-x snap-mandatory scroll-px-5 gap-3 overflow-x-auto overflow-y-hidden px-5 py-2">
            {STEPS.map((s, i) => (
              <li key={s.title} className="card flex w-[85%] max-w-[330px] shrink-0 snap-start flex-col p-2.5">
                <div aria-hidden className="grid h-[150px] place-items-center rounded-[18px] bg-canvas px-4 font-app text-ink antialiased">
                  <div className="w-full max-w-[250px]">{pictures[i]}</div>
                </div>
                <div className="px-3.5 pb-3.5 pt-5">
                  <p className="text-[12.5px] font-medium tabular-nums text-muted">
                    Step {i + 1} of {STEPS.length}
                  </p>
                  <h3 className="mt-1 text-[17px] font-semibold tracking-[-0.015em]">{s.title}</h3>
                  <p className="mt-2 text-[14.5px] leading-relaxed text-muted">{s.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <ol ref={rail} className="relative space-y-3 max-sm:hidden">
          {STEPS.map((s, i) => (
            <li key={s.title} data-stagger className="relative grid grid-cols-[36px_minmax(0,1fr)] items-start gap-3 sm:grid-cols-[40px_minmax(0,1fr)] sm:gap-4">
              {/* The line from this number to the next (none after the last), and its dark fill */}
              {i < STEPS.length - 1 && (
                <>
                  <span aria-hidden className="rail-seg absolute w-[2px] rounded-full bg-line" />
                  <span aria-hidden data-rail-fill className="rail-seg absolute w-[2px] origin-top rounded-full bg-ink" />
                </>
              )}
              <span
                data-rail-step
                className="relative z-10 mt-6 grid size-9 place-items-center rounded-full border border-ink bg-ink text-[14px] font-semibold tabular-nums text-paper sm:size-10"
              >
                {i + 1}
              </span>
              <div className="card grid items-center gap-4 p-5 sm:grid-cols-[minmax(0,1fr)_232px] sm:gap-5 sm:p-6">
                <div>
                  <h3 className="text-[17px] font-semibold tracking-[-0.015em]">{s.title}</h3>
                  <p className="mt-1.5 text-[15px] leading-relaxed text-muted">{s.body}</p>
                </div>
                <div aria-hidden className="font-app text-ink antialiased sm:rounded-[18px] sm:bg-canvas sm:p-3">
                  {pictures[i]}
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Tile({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`rounded-[14px] bg-paper p-3 shadow-app ${className}`}>{children}</div>;
}

/** 1: the call, in the calendar. */
function CallPicture() {
  return (
    <Tile className="flex items-center gap-3">
      <div className="w-12 shrink-0 overflow-hidden rounded-[10px] border border-line text-center">
        <p className="bg-accent py-0.5 text-[10px] font-semibold uppercase tracking-[0.06em] text-white">Tue</p>
        <p className="py-1 text-[18px] font-semibold leading-6 tabular-nums">8</p>
      </div>
      <div className="min-w-0">
        <p className="truncate text-[13px] font-semibold">Free call with oneth</p>
        <p className="text-[12px] text-muted">10:00, 20 minutes</p>
      </div>
    </Tile>
  );
}

/** 2: the plan for one workflow, with its fixed price. */
function PlanPicture() {
  return (
    <Tile>
      <p className="flex items-center gap-1.5 text-[13px] font-semibold">
        <FileText size={14} strokeWidth={1.75} className="text-muted" /> Plan: supplier bills
      </p>
      <dl className="mt-2 space-y-1 text-[11.5px]">
        {[
          ["AI", "reads each bill"],
          ["Your team", "approves it"],
          ["Price", "fixed, in AED"],
        ].map(([k, v]) => (
          <div key={k} className="flex justify-between gap-2">
            <dt className="whitespace-nowrap text-muted">{k}</dt>
            <dd className="truncate font-medium">{v}</dd>
          </div>
        ))}
      </dl>
    </Tile>
  );
}

/** 3: running next to the team, every result checked. */
function AlongsidePicture() {
  return (
    <Tile>
      <p className="text-[13px] font-semibold">This week</p>
      <div className="mt-2 space-y-1.5 text-[11.5px]">
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1 text-accent-ink">
            {/* eslint-disable-next-line @next/next/no-img-element -- the app's own icon file */}
            <img src="/oneth-icon.svg" alt="" className="size-3.5 shrink-0" /> Prepared by AI
          </span>
          <span className="font-semibold tabular-nums">38</span>
        </div>
        <div className="flex items-center justify-between gap-2">
          <span className="text-muted">Checked by Sara</span>
          <span className="font-semibold tabular-nums">38</span>
        </div>
        <div className="h-1.5 overflow-hidden rounded-full bg-line-soft">
          <div className="h-full w-full rounded-full bg-ok" />
        </div>
      </div>
    </Tile>
  );
}

/** 4: it runs, and the next workflow is lined up. */
function RunPicture() {
  return (
    <Tile>
      <div className="flex items-center justify-between gap-2">
        <p className="text-[13px] font-semibold">Supplier bills</p>
        <span className="inline-flex items-center gap-1 rounded-full bg-ok-soft px-2 py-0.5 text-[11px] font-semibold text-ok">
          <Check size={11} strokeWidth={2.6} /> Running
        </span>
      </div>
      <p className="mt-2 flex items-center justify-between gap-2 rounded-[10px] border border-dashed border-line px-2.5 py-1.5 text-[11.5px]">
        <span className="text-muted">Next</span>
        <span className="font-medium">Bank matching</span>
      </p>
    </Tile>
  );
}
