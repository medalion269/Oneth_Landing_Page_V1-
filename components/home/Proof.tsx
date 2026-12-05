"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Brand from "@/components/Brand";
import { FIRMS_PATH } from "@/lib/site";
import { useReveal } from "./useReveal";

/**
 * Proof without testimonials: our own product. oneth for accounting firms, shown by the film the accounting-firm page
 * plays on phones (public/hero-film.mp4), and a link to that page.
 */
export default function Proof() {
  const root = useReveal<HTMLElement>();
  return (
    <section ref={root} id="proof" aria-labelledby="proof-title" className="relative py-20 sm:py-28">
      <div className="container-x">
        <div className="card grid items-center gap-8 overflow-hidden rounded-[28px]! p-6 sm:p-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)] lg:gap-14 lg:p-14">
          <div data-heading>
            <p className="eyebrow">Our own product</p>
            <h2 id="proof-title" className="headline mt-3 max-w-[14ch] text-balance">
              We build our own, too.
            </h2>
            <p className="mt-5 max-w-lg text-pretty text-[clamp(1rem,1.2vw,1.125rem)] leading-relaxed text-muted">
              <Brand className="font-medium text-ink" /> for accounting firms reads invoices, reconciles bank statements and prepares VAT returns, and
              accountants approve every decision. It&apos;s the same way of working we bring to your business.
            </p>
            <Link href={FIRMS_PATH} className="btn btn-ghost mt-8">
              <span>
                See <Brand /> for accounting firms
              </span>
              <ArrowUpRight size={16} strokeWidth={2} />
            </Link>
          </div>
          <div data-reveal className="mx-auto w-full max-w-[440px] overflow-hidden rounded-app-card border border-line bg-canvas">
            <ProofFilm />
          </div>
        </div>
      </div>
    </section>
  );
}

const SRC = "/hero-film.mp4";
const POSTER = "/hero-film-poster.jpg";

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
