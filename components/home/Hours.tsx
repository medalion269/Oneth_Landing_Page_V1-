"use client";

import { ArrowRight, CalendarDays, Check, Plus, X } from "lucide-react";
import { JOBS, jobLabel } from "@/lib/home";
import AnchorLink from "./AnchorLink";
import { usePicks } from "./Picks";
import { useReveal } from "./useReveal";

/**
 * "What eats your team's week?": finance work every business has, as chips to tick. Beside them (below on phones) the free
 * call's agenda fills in as they are ticked, and the ticks travel to the call form, so the first call starts from the
 * visitor's own list. Examples of finance work, not a list of industries served.
 */
export default function Hours() {
  const root = useReveal<HTMLElement>();
  const { picks, toggle, remove } = usePicks();
  const n = picks.length;

  return (
    <section ref={root} id="hours" aria-labelledby="hours-title" className="relative py-14 sm:py-28">
      <div className="container-x grid items-start gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-16">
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

        <div data-reveal className="lg:sticky lg:top-28">
          <div className="rounded-[24px] border border-line bg-paper p-5 shadow-lift sm:p-6">
            <div className="flex items-center gap-3">
              <span className="grid size-10 shrink-0 place-items-center rounded-full bg-accent-soft text-accent-ink">
                <CalendarDays size={18} strokeWidth={1.75} />
              </span>
              <div className="min-w-0">
                <p className="text-[16px] font-semibold leading-6 tracking-[-0.01em]">Your free call</p>
                <p className="text-[13.5px] text-muted">20 minutes, on a day that suits you</p>
              </div>
            </div>

            <p className="mt-5 border-t border-line-soft pt-4 text-[12.5px] font-medium uppercase tracking-[0.06em] text-faint">What we’ll look at</p>
            <p aria-live="polite" className="sr-only">
              {n === 0 ? "Your call list is empty." : `Your call list has ${n} ${n === 1 ? "item" : "items"}.`}
            </p>
            {n === 0 ? (
              <div className="mt-3">
                {/* Below the jobs (phones, tablets) the empty list is one line; beside them, three empty rows to fill */}
                <p className="rounded-[14px] border border-dashed border-line px-3.5 py-3 text-[14px] text-muted lg:hidden">Tick the work above to start your list.</p>
                <ul aria-hidden className="hidden space-y-2 lg:block">
                  {[78, 62, 70].map((w, i) => (
                    <li key={w} className="flex h-11 items-center gap-3 rounded-[14px] border border-dashed border-line px-3">
                      <span className="grid size-6 place-items-center rounded-full bg-line-soft text-[12px] font-semibold text-faint">{i + 1}</span>
                      <span className="h-2 rounded-full bg-line-soft" style={{ width: `${w}%` }} />
                    </li>
                  ))}
                </ul>
                <p className="mt-3 hidden text-[14px] text-muted lg:block">Tick the work on the left to start your list.</p>
              </div>
            ) : (
              <>
                <ol className="mt-3 space-y-2">
                  {picks.map((id, i) => (
                    <li key={id} className="agenda-in flex min-h-11 items-center gap-3 rounded-[14px] bg-line-soft py-1.5 pl-3 pr-1.5 text-[14.5px]">
                      <span className="grid size-6 shrink-0 place-items-center rounded-full bg-ink text-[12px] font-semibold text-paper tabular-nums">{i + 1}</span>
                      <span className="min-w-0 flex-1 font-medium">{jobLabel(id)}</span>
                      <button
                        type="button"
                        onClick={() => remove(id)}
                        aria-label={`Remove ${jobLabel(id)}`}
                        className="grid size-8 shrink-0 place-items-center rounded-full text-muted transition-colors hover:bg-paper hover:text-ink"
                      >
                        <X size={15} strokeWidth={2} />
                      </button>
                    </li>
                  ))}
                </ol>
                <p className="mt-3 text-[14px] text-muted">
                  {n} ticked. We’ll bring ideas for {n === 1 ? "it" : "each one"} to the call.
                </p>
              </>
            )}

            <AnchorLink href="#book" className={`btn mt-5 w-full ${n ? "btn-primary" : "btn-ghost"}`}>
              Book a free call <ArrowRight size={16} strokeWidth={2} />
            </AnchorLink>
          </div>
        </div>
      </div>
    </section>
  );
}
