"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { OverviewGrid } from "@/components/AccountingDashboard";
import Brand from "@/components/Brand";
import { AppFrame } from "@/components/app/ui";
import { Scaled } from "@/components/hero-app/Scaled";
import { FIRMS_PATH } from "@/lib/site";
import { useReveal } from "./useReveal";

/**
 * Proof without testimonials: our own product (docs/DECISIONS.md, L34). Large screens show oneth for accounting
 * firms itself, its Overview as the accounting-firm page draws it (AppFrame and OverviewGrid, fictional data), large
 * and running off the right edge of the page; phones play the film the accounting-firm page plays (public/hero-film.mp4).
 * Then a link to that page.
 */
export default function Proof() {
  const root = useReveal<HTMLElement>();
  return (
    <section ref={root} id="proof" aria-labelledby="proof-title" className="relative overflow-x-clip py-14 sm:py-28">
      <div className="container-x grid items-center gap-10 lg:grid-cols-[minmax(0,0.72fr)_minmax(0,1.28fr)] lg:gap-14">
        <div data-heading className="relative z-10">
          <p className="eyebrow">Our own product</p>
          <h2 id="proof-title" className="headline mt-3 max-w-[14ch] text-balance">
            We build our own, too.
          </h2>
          <p className="mt-5 max-w-md text-pretty text-[clamp(1rem,1.2vw,1.125rem)] leading-relaxed text-muted">
            <Brand className="font-medium text-ink" /> for accounting firms reads invoices, reconciles bank statements and prepares VAT returns, and
            accountants approve every decision. It&apos;s the same way of working we bring to your finance work.
          </p>
          <ul className="mt-6 space-y-2.5 text-[15px]">
            {["Reads the documents, proposes every entry", "A person approves or changes each one", "Every decision kept with its reason"].map((t) => (
              <li key={t} className="flex items-center gap-2.5">
                <span className="grid size-5 shrink-0 place-items-center rounded-full bg-accent-soft text-accent-ink">
                  <Check size={12} strokeWidth={2.6} />
                </span>
                {t}
              </li>
            ))}
          </ul>
          <Link href={FIRMS_PATH} className="btn btn-ghost mt-8">
            <span>
              See <Brand /> for accounting firms
            </span>
            <ArrowUpRight size={16} strokeWidth={2} />
          </Link>
        </div>

        {/* The frame is as wide as the clamp below, 1440 x 900 in shape (plus its border); the column takes its height, so the
            next section always starts below it */}
        <div data-reveal className="relative hidden h-[calc(clamp(1060px,86vw,1240px)*0.625+2px)] lg:block">
          <div
            role="img"
            aria-label="The Overview of oneth for accounting firms, with fictional data: today's tasks, the decisions that need a person, the daily briefing, decisions this week, periods ready for sign-off and VAT deadlines."
            className="absolute left-0 top-0 w-[clamp(1060px,86vw,1240px)] overflow-hidden rounded-[22px] border border-line bg-canvas shadow-float"
          >
            <Scaled width={1440} height={900} className="aspect-[1440/900]">
              <div className="h-[900px] w-[1440px]">
                <AppFrame section="overview" title="Overview" badge={14}>
                  <OverviewGrid />
                </AppFrame>
              </div>
            </Scaled>
          </div>
        </div>

        <div data-reveal className="mx-auto w-full max-w-[440px] overflow-hidden rounded-app-card border border-line bg-canvas shadow-lift lg:hidden">
          <ProofFilm />
        </div>
      </div>
    </section>
  );
}

/**
 * Phones (L35): the film's first two seconds are the whole dashboard, too small to read at this size, so it starts at
 * 2.5 s, the first close-up; it loops from the beginning. Its still is that same frame, so nothing jumps when it starts
 * playing, and it is what a phone that blocks autoplay shows.
 */
const SRC = "/hero-film.mp4#t=2.5";
const POSTER = "/proof-film-poster.jpg";

/**
 * The film of the oneth app (fictional data), cropped like the accounting-firm hero's (HeroFilm.tsx, L20). It loads
 * only when it comes near the screen and plays while on it; with reduced motion it stays the still.
 */
function ProofFilm() {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const video = ref.current;
    if (!video || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    video.muted = true; // iOS checks the property before it allows autoplay
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          if (!video.currentSrc) {
            video.src = SRC;
            video.load();
          }
          video.play().catch(() => {});
        } else video.pause();
      },
      { rootMargin: "200px 0px", threshold: 0.2 },
    );
    io.observe(video);
    return () => io.disconnect();
  }, []);

  return (
    <video
      ref={ref}
      poster={POSTER}
      muted
      loop
      playsInline
      preload="none"
      disablePictureInPicture
      aria-label="A short silent film of the oneth app for accounting firms, with fictional data: oneth reads a supplier invoice and a person approves it, a client answers a question from their phone, a payment is matched to its bill and the month's checklist clears."
      className="block aspect-[8/9] w-full object-cover object-[50%_81.5%]"
    />
  );
}
