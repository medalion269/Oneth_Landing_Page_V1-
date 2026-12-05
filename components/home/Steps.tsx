"use client";

import { ArrowRight } from "lucide-react";
import { STEPS } from "@/lib/home";
import AnchorLink from "./AnchorLink";
import { useReveal } from "./useReveal";

/** How we work: four steps, one workflow at a time. On large screens the heading stays beside the steps. */
export default function Steps() {
  const root = useReveal<HTMLElement>();
  return (
    <section ref={root} id="how-we-work" aria-labelledby="how-title" className="relative py-20 sm:py-28">
      <div className="container-x grid gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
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

        <ol className="space-y-3">
          {STEPS.map((s, i) => (
            <li key={s.title} data-stagger className="card flex gap-5 p-6 sm:p-7">
              <span className="grid size-9 shrink-0 place-items-center rounded-full border border-line bg-canvas text-[14px] font-semibold tabular-nums">
                {i + 1}
              </span>
              <div>
                <h3 className="text-[17px] font-semibold tracking-[-0.015em]">{s.title}</h3>
                <p className="mt-1.5 text-[15px] leading-relaxed text-muted">{s.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
