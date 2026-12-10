"use client";

import { ArrowRight, Plus } from "lucide-react";
import { FAQS } from "@/lib/home";
import AnchorLink from "./AnchorLink";
import { useReveal } from "./useReveal";

/**
 * The questions businesses ask before a call (docs/DECISIONS.md, L50). On large screens the heading and a call button
 * stay beside the questions as they are read, as How we work does; the questions are a plain list between hairlines.
 * Native <details>, so they open without JavaScript and with a keyboard.
 */
export default function Questions() {
  const root = useReveal<HTMLElement>();
  return (
    <section ref={root} id="questions" aria-labelledby="questions-title" className="relative py-14 sm:py-28">
      <div className="container-x grid gap-8 lg:grid-cols-[minmax(0,0.78fr)_minmax(0,1.22fr)] lg:gap-16">
        <div data-heading className="lg:sticky lg:top-28 lg:self-start">
          <p className="eyebrow">Questions</p>
          <h2 id="questions-title" className="headline mt-3 max-w-[12ch] text-balance">
            What businesses ask us.
          </h2>
          <p className="mt-5 max-w-sm text-pretty text-[clamp(1rem,1.2vw,1.125rem)] leading-relaxed text-muted">Something else on your mind? Ask it on the call.</p>
          <AnchorLink href="#book" className="btn btn-primary mt-8 hidden lg:inline-flex">
            Book a free call <ArrowRight size={16} strokeWidth={2} />
          </AnchorLink>
        </div>
        <div data-reveal className="divide-y divide-line border-y border-line">
          {FAQS.map((f) => (
            <details key={f.q} className="faq group">
              <summary className="flex min-h-16 cursor-pointer items-center gap-4 py-5 text-[16px] font-semibold tracking-[-0.01em] sm:text-[18px]">
                <span className="flex-1">{f.q}</span>
                <span className="faq-icon grid size-8 shrink-0 place-items-center rounded-full border border-line bg-paper text-muted group-hover:text-ink">
                  <Plus size={16} strokeWidth={2} />
                </span>
              </summary>
              <p className="faq-answer max-w-[62ch] pb-6 pr-12 text-[15.5px] leading-relaxed text-muted">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
