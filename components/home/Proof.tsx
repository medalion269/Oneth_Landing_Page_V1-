"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Check, Play, X } from "lucide-react";
import Brand from "@/components/Brand";
import { FIRMS_PATH } from "@/lib/site";
import { useReveal } from "./useReveal";

/**
 * Proof without testimonials: our own product (docs/DECISIONS.md, L34, L37, L38, L39, L50). A silent film of oneth for
 * accounting firms at work (fictional data): on phones the accounting-firm page's own film (public/hero-film.mp4), and
 * from 1024px a 16:10 cut of it (public/proof-film-large.mp4, landing/proof-film/, kept local). Since L50 the page shows
 * its first frame with a "Watch it work" button, and the film opens over the page with its controls, so nothing plays
 * or downloads until asked. Then a link to that page.
 */
export default function Proof() {
  const root = useReveal<HTMLElement>();
  return (
    <section ref={root} id="proof" aria-labelledby="proof-title" className="relative py-14 sm:py-28">
      <div className="container-x">
        {/* On large screens the heading and the link on the left, the words on the right; on phones one column in order */}
        <div data-heading className="relative z-10 grid lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:grid-rows-[auto_1fr] lg:gap-x-14">
          <div className="lg:col-start-1 lg:row-start-1">
            <p className="eyebrow">Our own product</p>
            <h2 id="proof-title" className="headline mt-3 max-w-[14ch] text-balance">
              We build our own, too.
            </h2>
          </div>
          <div className="lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:pt-1">
            <p className="mt-5 max-w-md text-pretty text-[clamp(1rem,1.2vw,1.125rem)] leading-relaxed text-muted lg:mt-0 lg:max-w-lg">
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
          </div>
          <div className="lg:col-start-1 lg:row-start-2">
            <Link href={FIRMS_PATH} className="btn btn-ghost mt-8">
              <span>
                See <Brand /> for accounting firms
              </span>
              <ArrowUpRight size={16} strokeWidth={2} />
            </Link>
          </div>
        </div>

        {/* Phones: a card under the words. From 1024px: the content width, 16:10, but never taller than the screen
            below the top bar, so the whole film and its captions fit on screen (L39) */}
        <div data-reveal className="mx-auto mt-10 w-full max-w-[440px] lg:mt-14 lg:w-[min(100%,calc((100svh_-_8rem)_*_1.6))] lg:max-w-none">
          <ProofFilm />
        </div>
      </div>
    </section>
  );
}

/**
 * Which film and still, by width. Phones (L35): the accounting-firm page's film starts at 2.5 s, its first close-up (its
 * first two seconds are the whole dashboard, too small to read at that size), cropped to 8:9 like that page's (L20),
 * and loops from the beginning. From 1024px (L38, L39): the 16:10 cut, whose first and last frame is the whole
 * Overview. Each still is that film's first frame shown, so nothing jumps when it plays.
 */
const LARGE = "(min-width: 1024px)";
const FILMS = {
  phone: { src: "/hero-film.mp4#t=2.5", poster: "/proof-film-poster.jpg" },
  large: { src: "/proof-film-large.mp4", poster: "/proof-film-large-poster.jpg" },
};

/**
 * The film's first frame, as large as the content width and whole on the screen, with a "Watch it work" button; the
 * film opens over the page in a native <dialog> (the top layer, so above the top bar and the phone's bottom bar; Esc
 * closes it and the browser returns focus to the button), with its controls, and stops when it closes. Phones get the
 * portrait film, sized to the screen's height.
 */
function ProofFilm() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [film, setFilm] = useState<(typeof FILMS)[keyof typeof FILMS] | null>(null);

  const open = () => {
    setFilm(window.matchMedia(LARGE).matches ? FILMS.large : FILMS.phone);
    dialog.current?.showModal();
  };
  const close = () => dialog.current?.close();

  return (
    <>
      <button
        type="button"
        onClick={open}
        aria-haspopup="dialog"
        aria-label="Watch a 40-second silent film of oneth for accounting firms at work, with fictional data"
        className="group relative block w-full overflow-hidden rounded-app-card border border-line bg-canvas text-left shadow-lift lg:rounded-[22px] lg:shadow-float"
      >
        <span className="relative block aspect-[8/9] lg:aspect-[16/10]">
          <picture>
            <source media={LARGE} srcSet={FILMS.large.poster} />
            <img
              src={FILMS.phone.poster}
              alt=""
              decoding="async"
              loading="lazy"
              className="absolute inset-0 size-full object-cover object-[50%_81.5%] transition-[filter] duration-300 group-hover:brightness-[0.94] lg:object-center"
            />
          </picture>
          <span className="absolute inset-0 grid place-items-center">
            <span className="flex items-center gap-3 rounded-full bg-ink py-2 pl-2 pr-5 text-paper shadow-float transition-transform duration-300 group-hover:scale-[1.04] group-active:scale-[0.98]">
              <span className="grid size-11 place-items-center rounded-full bg-paper text-ink">
                <Play size={18} strokeWidth={0} className="ml-0.5 fill-current" />
              </span>
              <span className="text-[15px] font-semibold">
                Watch it work <span className="font-normal text-paper/60">· 40 s, no sound</span>
              </span>
            </span>
          </span>
        </span>
      </button>

      <dialog
        ref={dialog}
        aria-label="oneth for accounting firms at work"
        onClose={() => setFilm(null)}
        onClick={(e) => e.target === e.currentTarget && close()}
        className="film-dialog m-auto max-h-none max-w-none overflow-visible bg-transparent p-0 backdrop:bg-ink/60 backdrop:backdrop-blur-sm"
      >
        <div className="relative">
          <button
            type="button"
            onClick={close}
            aria-label="Close the film"
            className="absolute -top-14 right-0 grid size-11 place-items-center rounded-full bg-paper text-ink shadow-float transition-colors hover:bg-line-soft"
          >
            <X size={18} strokeWidth={2} />
          </button>
          {film && (
            <video
              key={film.src}
              src={film.src}
              poster={film.poster}
              controls
              autoPlay
              muted
              playsInline
              disablePictureInPicture
              className="block h-auto max-h-[calc(100svh-7rem)] w-[min(92vw,1100px,calc((100svh-7rem)*1.6))] rounded-[18px] bg-ink shadow-float max-lg:w-auto max-lg:max-w-[92vw]"
            />
          )}
        </div>
      </dialog>
    </>
  );
}
