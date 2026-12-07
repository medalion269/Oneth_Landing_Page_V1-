import type { CSSProperties } from "react";
import { ArrowDown, ArrowRight, Check } from "lucide-react";
import AnchorLink from "./AnchorLink";
import Desk from "./Desk";

// Word-by-word reveal (the accounting-firm hero's CSS): each word gets a global index for its stagger delay.
const lines = [
  { words: ["Grow", "the", "business."], className: "" },
  { words: ["Not", "the", "headcount."], className: "text-muted" },
].map((line, li, all) => {
  const offset = all.slice(0, li).reduce((n, l) => n + l.words.length, 0);
  return { ...line, words: line.words.map((text, wi) => ({ text, i: offset + wi })) };
});

const delay = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

/**
 * The headline, one sentence and one button, then the picture of a business's finance work done by AI and checked by a person
 * (Desk.tsx, fictional). The copy loads in with CSS only, like the accounting-firm hero, so it never waits for the
 * page's JavaScript.
 */
export default function HomeHero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="relative overflow-clip">
      <div
        aria-hidden
        className="grid-bg pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_0%,#000_20%,transparent_80%)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-[-18rem] h-[36rem] w-[60rem] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(3_63_254/0.10),transparent)]"
      />

      <div className="container-x relative z-10 pt-28 sm:pt-36 lg:pt-[clamp(8rem,20svh,11rem)] lg:text-center">
        <div className="mx-auto max-w-xl lg:max-w-none">
          <p className="anim-rise inline-flex h-8 items-center gap-2 rounded-full bg-accent-soft px-3 text-[13px] font-medium text-accent-ink" style={delay(60)}>
            <span aria-hidden className="live-dot size-1.5 rounded-full bg-accent" />
            AI for your finance work
          </p>

          <h1 id="hero-title" className="display mt-5 text-[clamp(2.9rem,13.2vw,4.5rem)] lg:mx-auto lg:mt-6 lg:max-w-5xl lg:text-[clamp(2.6rem,min(7vw,10svh),6rem)]">
            {lines.map((line, li) => (
              <span key={li} className={`block ${line.className}`}>
                {line.words.map((w, wi) => (
                  <span key={w.i}>
                    <span className="word-mask">
                      <span style={{ "--i": w.i } as CSSProperties}>{w.text}</span>
                    </span>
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

          <ul className="anim-rise mt-6 flex flex-wrap gap-x-4 gap-y-2 text-[14px] text-muted lg:hidden" style={delay(780)}>
            {["20 minutes", "No cost", "Any business"].map((t) => (
              <li key={t} className="inline-flex items-center gap-1.5">
                <Check size={15} strokeWidth={2.2} className="text-accent" />
                {t}
              </li>
            ))}
          </ul>
          <p className="anim-rise mt-5 hidden text-[14px] text-muted lg:block" style={delay(780)}>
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
