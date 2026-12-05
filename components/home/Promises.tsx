"use client";

import { ListChecks, LockKeyhole, UserCheck, type LucideIcon } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import { PROMISES } from "@/lib/home";
import { useReveal } from "./useReveal";

const ICONS: Record<(typeof PROMISES)[number]["icon"], LucideIcon> = { approve: UserCheck, record: ListChecks, lock: LockKeyhole };

/** How we keep it safe: three promises, each one something we do, not a certification. */
export default function Promises() {
  const root = useReveal<HTMLElement>();
  return (
    <section ref={root} id="trust" aria-labelledby="trust-title" className="relative py-20 sm:py-28">
      <div className="container-x">
        <SectionHeading id="trust-title" eyebrow="How we keep it safe" title="You stay in charge.">
          AI should take the busywork, not the decisions you care about.
        </SectionHeading>
        <ul className="mt-10 grid gap-3 sm:mt-14 md:grid-cols-3 md:gap-4">
          {PROMISES.map((p) => {
            const Icon = ICONS[p.icon];
            return (
              <li key={p.title} data-stagger className="card p-6">
                <span className="grid size-10 place-items-center rounded-xl bg-ink text-paper">
                  <Icon size={18} strokeWidth={1.75} />
                </span>
                <h3 className="mt-5 text-[17px] font-semibold tracking-[-0.015em]">{p.title}</h3>
                <p className="mt-2 text-[14.5px] leading-relaxed text-muted">{p.body}</p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
