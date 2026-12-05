"use client";

import { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";
import AnchorLink from "./AnchorLink";

/**
 * Phones and tablets: one "Book a free call" bar at the bottom of the screen. It rises in once the hero has scrolled
 * away, and steps aside while the call form is on screen or a field has focus (the keyboard is up).
 */
export default function MobileCta() {
  const [pastHero, setPastHero] = useState(false);
  const [formInView, setFormInView] = useState(false);
  const [typing, setTyping] = useState(false);

  useEffect(() => {
    const hero = document.getElementById("top");
    const form = document.getElementById("book");
    const ios: IntersectionObserver[] = [];
    if (hero) {
      const io = new IntersectionObserver(([e]) => setPastHero(!e.isIntersecting && e.boundingClientRect.top < 0), { rootMargin: "-40% 0px 0px 0px" });
      io.observe(hero);
      ios.push(io);
    }
    if (form) {
      const io = new IntersectionObserver(([e]) => setFormInView(e.isIntersecting), { threshold: 0.15 });
      io.observe(form);
      ios.push(io);
    }
    const isField = (t: EventTarget | null) => t instanceof HTMLElement && t.matches("input, textarea, select");
    const onFocusIn = (e: FocusEvent) => isField(e.target) && setTyping(true);
    const onFocusOut = (e: FocusEvent) => isField(e.target) && setTyping(false);
    document.addEventListener("focusin", onFocusIn);
    document.addEventListener("focusout", onFocusOut);
    return () => {
      ios.forEach((io) => io.disconnect());
      document.removeEventListener("focusin", onFocusIn);
      document.removeEventListener("focusout", onFocusOut);
    };
  }, []);

  const shown = pastHero && !formInView && !typing;

  return (
    <div
      data-shown={shown}
      aria-hidden={!shown}
      className="mobile-cta fixed inset-x-0 bottom-0 z-40 px-3 pb-[max(12px,env(safe-area-inset-bottom))] lg:hidden"
    >
      <div className="mx-auto flex max-w-md items-center gap-3 rounded-full border border-line bg-paper/85 p-1.5 pl-5 shadow-float backdrop-blur-md">
        <p className="min-w-0 flex-1 truncate text-[14px] text-muted">20 minutes. No cost.</p>
        <AnchorLink href="#book" className="btn btn-primary min-h-11! shrink-0 px-5! text-[14.5px]!">
          Book a free call <ArrowRight size={15} strokeWidth={2} />
        </AnchorLink>
      </div>
    </div>
  );
}
