"use client";

import { ArrowRight, Check, Plus } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import { JOBS } from "@/lib/home";
import AnchorLink from "./AnchorLink";
import { usePicks } from "./Picks";
import { useReveal } from "./useReveal";

/**
 * "What eats your team's week?": work every business has, as chips to tick. The ticks travel to the call form, so the
 * first call starts from the visitor's own list. Examples of work, not a list of industries served.
 */
export default function Hours() {
  const root = useReveal<HTMLElement>();
  const { picks, toggle } = usePicks();
  const n = picks.length;

  return (
    <section ref={root} id="hours" aria-labelledby="hours-title" className="relative py-20 sm:py-28 lg:pb-12">
      <div className="container-x">
        <SectionHeading id="hours-title" eyebrow="Where the hours go" title="What eats your team’s week?">
          Tick the work that takes the most time. We’ll start the call with your list.
        </SectionHeading>

        <ul aria-label="Back-office work" className="mx-auto mt-10 flex max-w-4xl flex-wrap justify-center gap-2 sm:mt-12 sm:gap-2.5">
          {JOBS.map((job) => {
            const on = picks.includes(job.id);
            return (
              <li key={job.id} data-stagger>
                <button
                  type="button"
                  aria-pressed={on}
                  onClick={() => toggle(job.id)}
                  className={`inline-flex min-h-11 items-center gap-2 rounded-full border px-4 text-[14.5px] font-medium transition-[background-color,border-color,color,box-shadow,transform] duration-200 active:scale-[0.98] ${
                    on ? "border-ink bg-ink text-paper shadow-soft" : "border-line bg-paper text-ink hover:border-[#d4d3cf] hover:shadow-soft"
                  }`}
                >
                  {on ? <Check size={16} strokeWidth={2.4} /> : <Plus size={16} strokeWidth={2} className="text-muted" />}
                  {job.label}
                </button>
              </li>
            );
          })}
        </ul>

        <div data-reveal className="mt-9 flex flex-col items-center gap-4 text-center">
          <p aria-live="polite" className="min-h-6 text-[15px] text-muted">
            {n === 0 ? "Nothing ticked yet." : `${n} ticked. We’ll bring ideas for ${n === 1 ? "it" : "them"} to the call.`}
          </p>
          <AnchorLink href="#book" className={`btn ${n ? "btn-primary" : "btn-ghost"}`}>
            Book a free call <ArrowRight size={16} strokeWidth={2} />
          </AnchorLink>
        </div>
      </div>
    </section>
  );
}
