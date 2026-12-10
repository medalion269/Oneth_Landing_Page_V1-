import type { CSSProperties } from "react";
import { ArrowDown, ArrowRight } from "lucide-react";
import AnchorLink from "./AnchorLink";
import Desk from "./Desk";

// Word-by-word reveal (the accounting-firm hero's CSS): each word gets a global index for its stagger delay.
const lines = [
  { words: ["Grow", "the", "business."], className: "" },
  { words: ["Not", "the", "headcount."], className: "" },
].map((line, li, all) => {
  const offset = all.slice(0, li).reduce((n, l) => n + l.words.length, 0);
  return { ...line, words: line.words.map((text, wi) => ({ text, i: offset + wi })) };
});

const delay = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

/** The word drawn under by hand once the headline has risen in (L50). */
const UNDERLINED = "headcount.";

/**
 * A hand-drawn blue line under "headcount." (the user's pick, L50; a touch of blue back in the one-colour headline of
 * L43). Drawn by CSS (home.css, .hero-underline: uncovered left to right) after the words rise in, so it never waits for
 * the page's JavaScript;
 * the markup is the drawn line, so reduced motion shows it still. It stops short of the full stop.
 */
function Underline() {
  return (
    <svg aria-hidden viewBox="0 0 300 16" preserveAspectRatio="none" className="hero-underline pointer-events-none absolute left-0 top-[calc(100%-0.04em)] h-[0.2em] w-[calc(100%-0.32em)] overflow-visible text-accent">
      <path d="M3 10.5 C 50 6, 106 4.8, 162 6 S 262 9.6, 297 5.2" fill="none" stroke="currentColor" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

/**
 * The headline, one sentence and one button, then the picture of a business's finance work done by AI and checked by a person
 * (Desk.tsx, fictional). The copy loads in with CSS only, like the accounting-firm hero, so it never waits for the
 * page's JavaScript. The page is plain behind it, the headline is one colour and one plain line sits under the button
 * on every screen (docs/DECISIONS.md, L43: the grid, the glow, the grey second line and the ticks read as a template).
 */
export default function HomeHero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="relative overflow-clip">
      <div className="container-x relative z-10 pt-28 sm:pt-36 lg:pt-[clamp(8rem,20svh,11rem)] lg:text-center">
        <div className="mx-auto max-w-xl lg:max-w-none">
          <h1 id="hero-title" className="display text-[clamp(2.9rem,13.2vw,4.5rem)] lg:mx-auto lg:max-w-5xl lg:text-[clamp(2.6rem,min(7vw,10svh),6rem)]">
            {lines.map((line, li) => (
              <span key={li} className={`block ${line.className}`}>
                {line.words.map((w, wi) => (
                  <span key={w.i} className={w.text === UNDERLINED ? "relative inline-block" : undefined}>
                    <span className="word-mask">
                      <span style={{ "--i": w.i } as CSSProperties}>{w.text}</span>
                    </span>
                    {w.text === UNDERLINED && <Underline />}
                    {wi < line.words.length - 1 ? " " : ""}
                  </span>
                ))}
              </span>
            ))}
          </h1>

          <p
            className="anim-rise mt-5 max-w-[34rem] text-pretty text-[17px] leading-relaxed text-muted lg:mx-auto lg:mt-6 lg:max-w-[44rem] lg:text-[clamp(1.05rem,1.35vw,1.25rem)]"
            style={delay(520)}
          >
            We build AI that does your repetitive finance work, from bills and payments to the month-end, and keep a person in charge of what matters.
          </p>

          <div className="anim-rise mt-7 flex flex-col items-start gap-1 sm:flex-row sm:items-center sm:gap-5 lg:mt-8 lg:justify-center lg:gap-3" style={delay(660)}>
            <AnchorLink href="#book" className="btn btn-primary w-full sm:w-auto">
              Book a free call <ArrowRight size={16} strokeWidth={2} />
            </AnchorLink>
            <AnchorLink href="#how-we-work" className="inline-flex min-h-11 items-center gap-1.5 text-[15px] font-medium text-ink lg:hidden">
              See how we work <ArrowDown size={15} strokeWidth={2} />
            </AnchorLink>
            <AnchorLink href="#how-we-work" className="btn btn-ghost hidden lg:inline-flex">
              See how we work
            </AnchorLink>
          </div>

          <p className="anim-rise mt-5 text-[14px] text-muted" style={delay(780)}>
            A 20-minute call. No cost, no commitment.
          </p>
        </div>
      </div>

      <div className="container-x relative pb-12 pt-12 sm:pb-24 lg:pt-16">
        <div className="hero-dash-enter mx-auto max-w-[1240px]">
          <Desk />
        </div>
      </div>
    </section>
  );
}
