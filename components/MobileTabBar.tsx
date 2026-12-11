"use client";

import { useEffect, useRef, useState, type ComponentType } from "react";
import Link from "next/link";
import { BrandMark } from "./Brand";
import { IconArrowUpRight, IconFlow, IconGrid, IconPercent } from "./icons";
import { ScrollTrigger } from "@/lib/animations";
import { requestFormMode, type FormMode } from "@/lib/form-mode";
import { scrollToId } from "@/lib/scroll";

export type Tab = {
  label: string;
  icon: ComponentType<{ size?: number }>;
  /** The section of this page the tab scrolls to. */
  target?: string;
  /** Or another page the tab goes to (L56); such a tab never lights up. */
  href?: string;
  /** A shorter label for phones under 380px wide, where a tab is narrower than about 66px (L57). */
  short?: string;
  mode?: FormMode;
  /** First section this tab lights up for; it stays lit until the next tab's section (page order). */
  section?: string;
};

/** oneth's own mark as a tab's icon: the way to oneth.ai's home page. */
function OnethMark({ size = 20 }: { size?: number }) {
  return <BrandMark size={size} className="rounded-[5px]" />;
}

/** The round button beside the tabs: the page's one ask. */
export type TabBarCta = { target: string; label: string; ariaLabel: string; icon: ComponentType<{ size?: number }>; mode?: FormMode };

/**
 * The accounting-firm page's tabs and button (the defaults). Its first tab goes to oneth.ai's home page (L56): "Home"
 * only scrolled to this page's top, and the page had no way back to the main site on a phone.
 */
const FIRM_TABS: Tab[] = [
  { label: "oneth.ai", href: "/", icon: OnethMark },
  { label: "How it works", short: "Process", target: "how-it-works", icon: IconFlow, section: "how-it-works" },
  { label: "Features", target: "features", icon: IconGrid, section: "features" },
  { label: "Calculator", target: "capacity", icon: IconPercent, section: "capacity" },
];
const FIRM_CTA: TabBarCta = { target: "demo", label: "Demo", ariaLabel: "Book a demo", icon: IconArrowUpRight, mode: "pilot" };

/**
 * Phones and tablets: an app-style bottom bar instead of a top menu.
 * A glass tab bar follows the section you are reading, and a round button
 * beside it books a demo from anywhere on the page. The home page passes its own tabs and button (L54).
 */
export default function MobileTabBar({ tabs = FIRM_TABS, cta = FIRM_CTA }: { tabs?: Tab[]; cta?: TabBarCta }) {
  const ref = useRef<HTMLElement>(null);
  // No tab lit (-1) where the first tab is a link to another page and no section has been reached yet
  const [active, setActive] = useState(() => (tabs[0]?.section ? 0 : -1));

  // Light up the tab for the section at the middle of the screen. Measured on
  // every scroll frame (not with toggles), so big jumps past pinned scenes land right.
  useEffect(() => {
    let raf = 0;
    const measure = () => {
      const line = window.innerHeight * 0.55;
      let idx = -1;
      tabs.forEach((tab, i) => {
        if (!tab.section) return;
        const el = document.getElementById(tab.section);
        // A pinned section sits inside a GSAP pin-spacer; that wrapper holds its real place in the page
        const anchor = el?.parentElement?.classList.contains("pin-spacer") ? el.parentElement : el;
        if (anchor && anchor.getBoundingClientRect().top <= line) idx = i;
      });
      setActive(idx);
    };
    const schedule = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(measure);
    };
    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    ScrollTrigger.addEventListener("refresh", schedule);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      ScrollTrigger.removeEventListener("refresh", schedule);
    };
  }, [tabs]);

  // Step aside while someone is typing in the form, so the keyboard has room
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const isField = (t: EventTarget | null) => t instanceof HTMLElement && t.matches("input, select, textarea");
    const onIn = (e: FocusEvent) => isField(e.target) && (el.dataset.hide = "true");
    const onOut = (e: FocusEvent) => isField(e.target) && (el.dataset.hide = "false");
    document.addEventListener("focusin", onIn);
    document.addEventListener("focusout", onOut);
    return () => {
      document.removeEventListener("focusin", onIn);
      document.removeEventListener("focusout", onOut);
    };
  }, []);

  const go = (e: React.MouseEvent<HTMLAnchorElement>, target: string, mode?: FormMode) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey) return;
    if (mode) requestFormMode(mode);
    if (scrollToId(target)) e.preventDefault();
  };

  return (
    <nav
      ref={ref}
      aria-label="Sections"
      data-hide="false"
      className="fixed inset-x-0 bottom-0 z-50 flex items-center justify-center gap-2.5 px-3 pb-[max(14px,env(safe-area-inset-bottom))] transition-[translate,opacity] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] data-[hide=true]:pointer-events-none data-[hide=true]:translate-y-[140%] data-[hide=true]:opacity-0 lg:hidden"
    >
      <div className="anim-rise relative flex h-[66px] min-w-0 max-w-[360px] flex-1 items-stretch rounded-full border border-white/80 bg-paper/75 p-1.5 shadow-[0_14px_36px_-12px_rgb(24_24_27/0.28),0_2px_6px_rgb(24_24_27/0.06),inset_0_1px_0_rgb(255_255_255/0.9)] backdrop-blur-xl backdrop-saturate-150">
        {/* Sliding highlight behind the active tab */}
        <span
          aria-hidden
          className="absolute inset-y-1.5 left-1.5 rounded-full bg-accent-soft transition-[transform,opacity] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
          style={{ width: `calc((100% - 12px) / ${tabs.length})`, transform: `translateX(${Math.max(active, 0) * 100}%)`, opacity: active < 0 ? 0 : 1 }}
        />
        {tabs.map((t, i) => {
          const cls = `relative z-10 flex min-w-0 flex-1 flex-col items-center justify-center gap-[3px] rounded-full text-[10.5px] font-medium tracking-[-0.01em] transition-colors duration-300 ${
            active === i ? "text-accent-ink" : "text-muted"
          }`;
          const inner = (
            <>
              <t.icon size={20} />
              {/* Under 380px the label loses its side padding, and a long one gives way to its short form (L57) */}
              <span className={`max-w-full truncate px-0.5 max-[379.98px]:px-0 ${t.short ? "max-[379.98px]:hidden" : ""}`}>{t.label}</span>
              {t.short && <span className="max-w-full truncate min-[380px]:hidden">{t.short}</span>}
            </>
          );
          return t.href ? (
            <Link key={t.label} href={t.href} className={cls}>
              {inner}
            </Link>
          ) : (
            <a
              key={t.label}
              href={`#${t.target}`}
              onClick={(e) => go(e, t.target ?? "top", t.mode)}
              aria-current={active === i ? "location" : undefined}
              className={cls}
            >
              {inner}
            </a>
          );
        })}
      </div>

      <a
        href={`#${cta.target}`}
        onClick={(e) => go(e, cta.target, cta.mode)}
        aria-label={cta.ariaLabel}
        className="anim-rise grid h-[66px] w-[66px] shrink-0 place-items-center rounded-full bg-accent text-white shadow-[0_14px_30px_-10px_rgb(3_63_254/0.75),inset_0_1px_0_rgb(255_255_255/0.25)] transition-transform active:scale-95"
        style={{ "--d": "120ms" } as React.CSSProperties}
      >
        <span className="flex flex-col items-center gap-[3px]">
          <cta.icon size={20} />
          <span className="text-[10.5px] font-semibold">{cta.label}</span>
        </span>
      </a>
    </nav>
  );
}
