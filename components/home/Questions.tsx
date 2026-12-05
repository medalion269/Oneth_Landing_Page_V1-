"use client";

import { Plus } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import { FAQS } from "@/lib/home";
import { useReveal } from "./useReveal";

/** The questions businesses ask before a call. Native <details>, so they open without JavaScript and with a keyboard. */
export default function Questions() {
  const root = useReveal<HTMLElement>();
  return (
    <section ref={root} id="questions" aria-labelledby="questions-title" className="relative py-20 sm:py-28">
      <div className="container-x">
        <SectionHeading id="questions-title" eyebrow="Questions" title="What businesses ask us." />
        <div data-reveal className="card mx-auto mt-10 max-w-3xl divide-y divide-line px-5 sm:mt-14 sm:px-7">
          {FAQS.map((f) => (
            <details key={f.q} className="faq group">
              <summary className="flex min-h-16 cursor-pointer items-center gap-4 py-4 text-[16px] font-semibold tracking-[-0.01em] sm:text-[17px]">
                <span className="flex-1">{f.q}</span>
                <span className="faq-icon grid size-8 shrink-0 place-items-center rounded-full border border-line text-muted group-hover:text-ink">
                  <Plus size={16} strokeWidth={2} />
                </span>
              </summary>
              <p className="faq-answer max-w-[60ch] pb-5 pr-12 text-[15px] leading-relaxed text-muted">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
