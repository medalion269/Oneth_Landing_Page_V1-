"use client";

import { useEffect, useState, type RefObject } from "react";

/**
 * The phone's swipe rows (What we build, How we work, You stay in charge; L35, L53): which card the row shows, read
 * from its scroll position, and a jump to a card. The rows snap one card at a time.
 */
export function useSwipeIndex(ref: RefObject<HTMLElement | null>, count: number) {
  const [at, setAt] = useState(0);
  useEffect(() => {
    const row = ref.current;
    if (!row) return;
    const read = () => {
      const first = row.firstElementChild as HTMLElement | null;
      if (!first) return;
      const step = first.getBoundingClientRect().width + parseFloat(getComputedStyle(row).columnGap || "0");
      const end = row.scrollWidth - row.clientWidth;
      const i = row.scrollLeft >= end - 4 && end > 0 ? count - 1 : Math.round(row.scrollLeft / Math.max(step, 1));
      setAt(Math.max(0, Math.min(count - 1, i)));
    };
    const raf = requestAnimationFrame(read);
    row.addEventListener("scroll", read, { passive: true });
    window.addEventListener("resize", read);
    return () => {
      cancelAnimationFrame(raf);
      row.removeEventListener("scroll", read);
      window.removeEventListener("resize", read);
    };
  }, [ref, count]);
  return at;
}

/** Scrolls a swipe row so card `i` sits at its start. */
export function swipeTo(row: HTMLElement | null, i: number) {
  const card = row?.children[i] as HTMLElement | undefined;
  if (!row || !card) return;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  row.scrollTo({ left: card.offsetLeft - parseFloat(getComputedStyle(row).paddingLeft || "0"), behavior: reduce ? "auto" : "smooth" });
}

/** One dot per card, the shown one drawn long; a tap goes to that card. Phones only. */
export function SwipeDots({
  count,
  at,
  onPick,
  label,
  light = false,
}: {
  count: number;
  at: number;
  onPick: (i: number) => void;
  label: string;
  light?: boolean;
}) {
  return (
    <div role="group" aria-label={label} className="mt-4 flex items-center gap-1 sm:hidden">
      {Array.from({ length: count }, (_, i) => (
        <button
          key={i}
          type="button"
          aria-label={`${i + 1} of ${count}`}
          aria-current={i === at ? "true" : undefined}
          onClick={() => onPick(i)}
          className="grid h-8 place-items-center px-0.5"
        >
          <span
            className={`block h-1.5 rounded-full transition-[width,background-color] duration-300 ${i === at ? "w-6" : "w-1.5"} ${
              light ? (i === at ? "bg-paper" : "bg-paper/40") : i === at ? "bg-ink" : "bg-line"
            }`}
          />
        </button>
      ))}
    </div>
  );
}
