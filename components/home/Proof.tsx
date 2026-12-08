"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import Brand from "@/components/Brand";
import { FIRMS_PATH } from "@/lib/site";
import { useReveal } from "./useReveal";

/**
 * Proof without testimonials: our own product (docs/DECISIONS.md, L34, L37, L38). A silent film of oneth for accounting
 * firms at work (fictional data): on phones the accounting-firm page's own film (public/hero-film.mp4), and from 1024px
 * a 16:10 cut of it made for this frame (public/proof-film-wide.mp4, landing/proof-film/, kept local), as large as the
 * Overview picture it replaced and running off the right edge of the page the same way. Then a link to that page.
 */
export default function Proof() {
  const root = useReveal<HTMLElement>();
  return (
    <section ref={root} id="proof" aria-labelledby="proof-title" className="@container relative overflow-x-clip py-14 sm:py-28">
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

        {/* Phones: a card in the column. From 1024px: the frame the Overview picture had (L34), --fw wide and 16:10,
            running off the right edge; the column takes its height, so the next section starts below it. The film keeps
            everything that matters in its left 66%, so --fw never grows past what shows that much on screen: below
            1240px the space from the column to the page's edge is 64cqw - 44.8px (container-x, this grid). */}
        <div
          data-reveal
          className="relative mx-auto w-full max-w-[440px] [--fw:min(clamp(1060px,86vw,1240px),calc((64cqw_-_44.8px)_/_0.66))] lg:mx-0 lg:h-[calc(var(--fw)*0.625+2px)] lg:max-w-none"
        >
          <div className="overflow-hidden rounded-app-card border border-line bg-canvas shadow-lift lg:absolute lg:left-0 lg:top-0 lg:w-[var(--fw)] lg:rounded-[22px] lg:shadow-float">
            <ProofFilm />
          </div>
        </div>
      </div>
    </section>
  );
}

/**
 * Which film and still, by width. Phones (L35): the accounting-firm page's film starts at 2.5 s, its first close-up (its
 * first two seconds are the whole dashboard, too small to read at that size), cropped to 8:9 like that page's (L20),
 * and loops from the beginning. From 1024px (L38): the 16:10 cut, whose first and last frame is the whole Overview, as
 * the picture was. Each still is that film's first frame shown, so nothing jumps when it plays.
 */
const LARGE = "(min-width: 1024px)";
const FILMS = {
  phone: { src: "/hero-film.mp4#t=2.5", poster: "/proof-film-poster.jpg" },
  large: { src: "/proof-film-wide.mp4", poster: "/proof-film-wide-poster.jpg" },
};

/**
 * The film loads only when it comes near the screen, plays while on it and pauses off it; a window resized across
 * 1024px swaps to the other film. With reduced motion it is never fetched and the still stays. The stills are a
 * <picture>, so each screen downloads only its own (a poster in the HTML would be fetched on both); when the film
 * is about to load, the video also gets that same still as its poster, so a browser that blocks autoplay (as iPhones
 * can) or paints the video before its first frame shows the still, not an empty box.
 */
function ProofFilm() {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const large = window.matchMedia(LARGE);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    video.muted = true; // iOS checks the property before it allows autoplay
    let visible = false;

    const update = () => {
      if (reduced.matches) {
        video.pause();
        return;
      }
      if (!visible) {
        video.pause();
        return;
      }
      const film = large.matches ? FILMS.large : FILMS.phone;
      if (video.getAttribute("poster") !== film.poster) video.poster = film.poster;
      const want = film.src;
      if (video.dataset.film !== want) {
        video.dataset.film = want;
        video.src = want;
        video.load();
      }
      video.play().catch(() => {});
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        update();
      },
      { rootMargin: "200px 0px", threshold: 0.2 },
    );
    io.observe(video);
    large.addEventListener("change", update);
    reduced.addEventListener("change", update);
    return () => {
      io.disconnect();
      large.removeEventListener("change", update);
      reduced.removeEventListener("change", update);
    };
  }, []);

  return (
    <div className="relative aspect-[8/9] lg:aspect-[16/10]">
      <picture>
        <source media={LARGE} srcSet={FILMS.large.poster} />
        <img
          src={FILMS.phone.poster}
          alt=""
          decoding="async"
          loading="lazy"
          className="absolute inset-0 size-full object-cover object-[50%_81.5%] lg:object-center"
        />
      </picture>
      <video
        ref={ref}
        muted
        loop
        playsInline
        preload="none"
        disablePictureInPicture
        aria-label="A short silent film of the oneth app for accounting firms, with fictional data: oneth reads a supplier invoice and a person approves it, a client answers a question from their phone, a payment is matched to its bill and the month's checklist clears."
        className="absolute inset-0 size-full object-cover object-[50%_81.5%] lg:object-center"
      />
    </div>
  );
}
