"use client";

import { Cable, ChartColumn, FileText, Landmark, MessageCircle, Search, type LucideIcon } from "lucide-react";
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

/** What we build: six kinds of work, described by what changes for the team, not by the technology. */
export default function Build() {
  const root = useReveal<HTMLElement>();
  return (
    <section ref={root} id="build" aria-labelledby="build-title" className="relative py-20 sm:py-28">
      <div className="container-x">
        <SectionHeading id="build-title" eyebrow="What we build" title="The busywork, handled.">
          Finance is where we started. The same approach works for any repetitive work in your back office.
        </SectionHeading>

        <ul className="mt-10 grid gap-3 sm:mt-14 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
          {BUILD.map((b) => {
            const Icon = ICONS[b.icon];
            return (
              <li
                key={b.title}
                data-stagger
                className="card p-6 transition-[translate,box-shadow,border-color] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 hover:border-[#dcdad5] hover:shadow-lift"
              >
                <span className="grid size-10 place-items-center rounded-xl bg-accent-soft text-accent-ink">
                  <Icon size={19} strokeWidth={1.75} />
                </span>
                <h3 className="mt-5 text-[17px] font-semibold tracking-[-0.015em]">{b.title}</h3>
                <p className="mt-2 text-[14.5px] leading-relaxed text-muted">{b.body}</p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
