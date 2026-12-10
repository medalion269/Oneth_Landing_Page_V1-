"use client";

import { ArrowRight, Check, Plus, X } from "lucide-react";
import { JOBS, jobLabel } from "@/lib/home";
import AnchorLink from "./AnchorLink";
import { usePicks } from "./Picks";
import { useReveal } from "./useReveal";

/**
 * "What eats your team's week?": finance work every business has, as chips to tick. Beside them (below on phones) the free
 * call's agenda prints as a slip, a line for each job ticked, ending "Cost AED 0.00" (L50), and the ticks travel to the
 * call form, so the first call starts from the visitor's own list. Examples of finance work, not a list of industries
 * served.
 */
export default function Hours() {
  const root = useReveal<HTMLElement>();
  const { picks, toggle, remove } = usePicks();
  const n = picks.length;

  return (
    <section ref={root} id="hours" aria-labelledby="hours-title" className="relative py-14 sm:py-28">
      <div className="container-x grid grid-cols-[minmax(0,1fr)] items-start gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-16">
        <div>
          <div data-heading>
            <p className="eyebrow">Where the hours go</p>
            <h2 id="hours-title" className="headline mt-3 max-w-[15ch] text-balance">
              What eats your team’s week?
            </h2>
            <p className="mt-4 max-w-[32rem] text-pretty text-[clamp(1rem,1.2vw,1.125rem)] leading-relaxed text-muted">
              Tick the finance work that takes the most time. It becomes the agenda for your call.
            </p>
          </div>

          {/* Phones: a two-column checklist, so eleven jobs take six short rows, not eleven full-width pills (L35) */}
          <ul aria-label="Finance work" className="mt-7 grid grid-cols-2 gap-2 sm:mt-10 sm:flex sm:flex-wrap sm:gap-2.5">
            {JOBS.map((job) => {
              const on = picks.includes(job.id);
              return (
                <li key={job.id} data-stagger className="flex">
                  <button
                    type="button"
                    aria-pressed={on}
                    onClick={() => toggle(job.id)}
                    className={`group/chip flex min-h-12 w-full cursor-pointer items-center gap-2 rounded-[14px] border px-3 py-2 text-left text-[13.5px] font-medium leading-[1.3] transition-[background-color,border-color,color,box-shadow,translate,scale] duration-200 hover:-translate-y-px active:translate-y-0 active:scale-[0.98] sm:inline-flex sm:min-h-11 sm:w-auto sm:rounded-full sm:px-4 sm:py-0 sm:text-[14.5px] sm:leading-normal ${
                      on ? "border-ink bg-ink text-paper shadow-soft hover:bg-[#27272a]" : "border-line bg-paper text-ink hover:border-ink/35 hover:shadow-soft"
                    }`}
                  >
                    {/* Hover (pointer devices only): a pointer, a darker edge, a 1px lift and the + in ink, so the chips read as buttons */}
                    {on ? (
                      <Check size={16} strokeWidth={2.4} className="shrink-0" />
                    ) : (
                      <Plus size={16} strokeWidth={2} className="shrink-0 text-muted transition-[color,rotate] duration-200 group-hover/chip:rotate-90 group-hover/chip:text-ink" />
                    )}
                    {job.label}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        <div data-reveal className="min-w-0 lg:sticky lg:top-28">
          <div className="rounded-[24px] border border-line bg-paper p-5 shadow-lift sm:p-6">
            {/* The printer: a dark bar with the slot the slip comes out of. It gives a short buzz each time a line is added. */}
            <div key={n} className={`relative z-10 rounded-[16px] bg-ink px-4 pb-3 pt-3 ${n ? "printer-buzz" : ""}`}>
              <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.14em] text-paper/60">
                <span>Your free call</span>
                <span className="flex items-center gap-1.5">
                  <span className={`size-1.5 rounded-full ${n ? "bg-ok" : "bg-paper/30"}`} />
                  {n ? `${n} on the list` : "Ready"}
                </span>
              </div>
              <div className="mx-auto mt-3 h-1.5 w-[86%] rounded-full bg-black/70" />
            </div>

            <div className="relative mx-auto -mt-2 w-[84%] drop-shadow-[0_6px_10px_rgb(24_24_27/0.12)]">
            <div className={`slip bg-white px-5 pt-6 font-mono ${n === 0 ? "pb-5 lg:pb-7" : "pb-7"} text-[12px] leading-[17px] text-ink`}>
              <p className="text-center text-[12.5px] font-semibold tracking-[0.18em]">ONETH · FREE CALL</p>
              <p className="text-center text-muted">20 minutes, a day that suits you</p>
              <Rule />
              <p className="text-[11px] uppercase tracking-[0.12em] text-muted">What we’ll look at</p>
              <p aria-live="polite" className="sr-only">
                {n === 0 ? "Your call list is empty." : `Your call list has ${n} ${n === 1 ? "item" : "items"}.`}
              </p>
              {n === 0 ? (
                <p className="py-[3px] text-faint">
                  <span className="lg:hidden">Tick the work above to print your list.</span>
                  <span className="hidden lg:inline">Tick the work on the left to print your list.</span>
                </p>
              ) : (
                <ol className="mt-1.5">
                  {picks.map((id, i) => (
                    <li key={id} className="slip-line grid">
                      <span className="flex min-h-0 items-center gap-2 overflow-hidden py-[3px]">
                        <span className="w-4 shrink-0 tabular-nums text-muted">{i + 1}</span>
                        <span className="min-w-0 flex-1 truncate">{jobLabel(id)}</span>
                        <button
                          type="button"
                          onClick={() => remove(id)}
                          aria-label={`Remove ${jobLabel(id)}`}
                          className="grid size-7 shrink-0 place-items-center rounded-full text-faint transition-colors hover:bg-line-soft hover:text-ink"
                        >
                          <X size={13} strokeWidth={2} />
                        </button>
                      </span>
                    </li>
                  ))}
                </ol>
              )}
              {/* Below 1024px the slip stays short until a job is ticked (the empty list is one line, L35, L52) */}
              <div className={n === 0 ? "max-lg:hidden" : undefined}>
              <Rule />
              <p className="flex justify-between text-muted">
                <span>Items</span>
                <span className="tabular-nums">{n}</span>
              </p>
              <p className="mt-0.5 flex justify-between text-[13.5px] font-semibold">
                <span>Cost</span>
                <span className="tabular-nums">AED 0.00</span>
              </p>
              <Barcode />
              <p className="mt-2 text-center text-muted">No commitment</p>
              </div>
            </div>
            </div>

            <AnchorLink href="#book" className={`btn mt-6 w-full ${n ? "btn-primary" : "btn-ghost"}`}>
              Book a free call <ArrowRight size={16} strokeWidth={2} />
            </AnchorLink>
          </div>
        </div>
      </div>
    </section>
  );
}

/** A dashed rule across the slip. */
function Rule() {
  return <p aria-hidden className="my-2 overflow-hidden whitespace-nowrap text-faint">{"- ".repeat(48)}</p>;
}

/** Bar widths in px, read from the word ONETH (each letter's code, its bits as thin and thick bars). Decoration only. */
const BARS = Array.from("ONETH").flatMap((c) => Array.from(c.charCodeAt(0).toString(2)).map((b) => (b === "1" ? 3 : 1)));

function Barcode() {
  return (
    <div aria-hidden className="mt-4 flex h-8 justify-center gap-[2px]">
      {BARS.map((w, i) => (
        <span key={i} className="bg-ink" style={{ width: w }} />
      ))}
    </div>
  );
}
