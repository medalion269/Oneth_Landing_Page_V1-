"use client";

import { useEffect, useRef } from "react";
import { ArrowRight } from "lucide-react";
import { Wordmark } from "@/components/Brand";
import { navbarAnimation, useGSAP } from "@/lib/animations";
import { NAV_LINKS } from "@/lib/home";
import { onAnchorClick } from "@/lib/scroll";

/**
 * Desktop: the floating top bar of the accounting-firm page (it hides while reading down and returns on scroll up),
 * with one button. Phones and tablets: the wordmark and a "Book a call" link at the top of the page; once the hero's
 * button has scrolled away, the bottom bar (MobileCta) offers the call.
 */
export default function HomeNav() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (!ref.current) return;
      const mm = navbarAnimation(ref.current);
      return () => mm.revert();
    },
    { scope: ref },
  );

  useEffect(() => {
    const el = ref.current;
    const onScroll = () => el?.setAttribute("data-scrolled", String(window.scrollY > 12));
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header ref={ref} data-scrolled="false" data-site-nav className="group/nav absolute inset-x-0 top-0 z-50 px-3 pt-3 lg:fixed">
      <div className="anim-nav">
        <nav
          aria-label="Main"
          className="mx-auto flex h-14 max-w-[1180px] items-center gap-6 rounded-full border border-transparent pl-2 pr-2 transition-[background-color,border-color,box-shadow] duration-300 sm:pl-4 lg:group-data-[scrolled=true]/nav:border-line lg:group-data-[scrolled=true]/nav:bg-paper/85 lg:group-data-[scrolled=true]/nav:shadow-soft lg:group-data-[scrolled=true]/nav:backdrop-blur-md"
        >
          <a href="#top" onClick={onAnchorClick} className="flex items-center gap-2 rounded-lg" aria-label="oneth home">
            <Wordmark className="h-[26px]" />
          </a>

          <ul className="hidden items-center gap-1 lg:flex">
            {NAV_LINKS.map((l) => (
              <li key={l.href}>
                <a href={l.href} onClick={onAnchorClick} className="whitespace-nowrap rounded-full px-3 py-2 text-[14px] text-muted transition-colors hover:text-ink">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>

          <a href="#book" onClick={onAnchorClick} className="ml-auto inline-flex min-h-11 items-center px-2 text-[15px] font-medium text-ink lg:hidden">
            Book a call
          </a>
          <a href="#book" onClick={onAnchorClick} className="btn btn-primary ml-auto hidden min-h-10! whitespace-nowrap px-4! text-[14px]! lg:inline-flex">
            Book a free call
            <ArrowRight size={15} strokeWidth={2} />
          </a>
        </nav>
      </div>
    </header>
  );
}
