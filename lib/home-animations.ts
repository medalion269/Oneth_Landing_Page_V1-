"use client";

/**
 * The home page's scroll choreography (docs/DECISIONS.md, L33, L36). Same conventions as lib/animations.ts: markup is
 * always rendered in its finished state and timelines animate from earlier states, so reduced-motion visitors and
 * anyone without JavaScript see the whole page; only transforms and opacity move.
 *
 * The page is simple on purpose: sections rise in as they arrive, and one scene (a supplier's invoice becoming a bill a
 * person approves) plays as you scroll. It is pinned on large, tall screens and scrubbed in place everywhere else.
 */

import { gsap, ScrollTrigger, MEDIA } from "./animations";

const $$ = <T extends Element = HTMLElement>(root: ParentNode, sel: string) => Array.from(root.querySelectorAll<T>(sel));

/** Large screens tall enough to hold the whole bill scene in one screen while it plays. */
const PIN_MEDIA = "(min-width: 1024px) and (min-height: 700px) and (prefers-reduced-motion: no-preference)";
/** Everywhere else motion is allowed: phones, tablets and short laptop screens. */
const SCRUB_MEDIA =
  "(max-width: 1023.98px) and (prefers-reduced-motion: no-preference), (max-height: 699.98px) and (prefers-reduced-motion: no-preference)";

function revealHeading(root: HTMLElement) {
  const items = $$(root, "[data-heading] > *");
  if (!items.length) return;
  gsap.fromTo(
    items,
    { opacity: 0, y: 28 },
    {
      opacity: 1,
      y: 0,
      duration: 1,
      ease: "expo.out",
      stagger: 0.08,
      scrollTrigger: { trigger: root, start: "top 80%", toggleActions: "play none none reverse" },
    },
  );
}

function revealItems(scope: ParentNode) {
  $$(scope, "[data-reveal]").forEach((el) => {
    gsap.fromTo(
      el,
      { opacity: 0, y: 26 },
      {
        opacity: 1,
        y: 0,
        duration: 0.9,
        ease: "expo.out",
        delay: Number(el.dataset.revealDelay || 0),
        scrollTrigger: { trigger: el, start: "top 90%", toggleActions: "play none none reverse" },
      },
    );
  });
}

/** A list of cards or rows that arrive one after another. */
function revealBatch(scope: ParentNode) {
  const items = $$(scope, "[data-stagger]");
  if (!items.length) return;
  gsap.set(items, { opacity: 0, y: 36 });
  ScrollTrigger.batch(items, {
    start: "top 90%",
    onEnter: (els) => gsap.to(els, { opacity: 1, y: 0, duration: 0.9, stagger: 0.08, ease: "expo.out", overwrite: true }),
    onLeaveBack: (els) => gsap.to(els, { opacity: 0, y: 36, duration: 0.4, overwrite: true }),
  });
}

/** Any plain section: heading, then its items. */
export function revealAnimation(root: HTMLElement) {
  const mm = gsap.matchMedia();
  mm.add(MEDIA.motion, () => {
    revealHeading(root);
    revealItems(root);
    revealBatch(root);
  });
  return mm;
}

/**
 * The hero's desk (components/home/Desk.tsx, large screens): it starts leaning back like a laptop screen and settles
 * flat as it scrolls up the page. Not pinned, so the page scrolls on as normal; the CSS entrance runs on its wrapper,
 * this on the frame itself, and the markup is the flat desk.
 */
export function deskAnimation(root: HTMLElement) {
  const mm = gsap.matchMedia();
  mm.add(MEDIA.desktop, () => {
    const desk = root.querySelector<HTMLElement>("[data-desk]");
    if (!desk) return;
    gsap.fromTo(
      desk,
      { rotationX: 18, scale: 0.9, transformOrigin: "50% 0%" },
      {
        rotationX: 0,
        scale: 1,
        ease: "none",
        scrollTrigger: { trigger: desk, start: "top 95%", end: "top 18%", scrub: 0.6, invalidateOnRefresh: true },
      },
    );
  });
  return mm;
}

/**
 * The bill scene: 1 the supplier's email arrives, 2 its details light up, 3 the bill fills in with its checks,
 * 4 a person approves it. The finished markup shows the approved bill; this builds it up from the email.
 */
function billTimeline(root: HTMLElement) {
  const tl = gsap.timeline({ defaults: { ease: "power2.out" } });
  const steps = (n: number) => $$(root, `[data-step-on="${n}"]`);
  const highlights = $$(root, "[data-mail] [data-hl]");
  const slots = $$(root, "[data-slot]");
  const bars = slots.map((s) => s.querySelector<HTMLElement>("[data-sk]")).filter((el): el is HTMLElement => !!el);
  const values = slots.map((s) => s.querySelector<HTMLElement>("[data-val]")).filter((el): el is HTMLElement => !!el);
  const reading = $$(root, "[data-status='reading']");
  const checks = $$(root, "[data-check]");
  const waiting = $$(root, "[data-status='waiting']");
  const approved = $$(root, "[data-status='approved']");
  const done = $$(root, "[data-done]");
  const approve = $$(root, "[data-approve]");
  const actions = $$(root, "[data-actions]");

  tl.set([...steps(2), ...steps(3), ...steps(4)], { opacity: 0 })
    .set(highlights, { backgroundColor: "rgba(3, 63, 254, 0)", boxShadow: "inset 0 0 0 1.25px rgba(3, 63, 254, 0)" })
    .set(bars, { opacity: 1 })
    .set(values, { opacity: 0 })
    .set(checks, { opacity: 0, scale: 0.6 })
    .set(approved, { opacity: 0 })
    .set(waiting, { opacity: 0 })
    .set(reading, { opacity: 1 })
    .set(done, { opacity: 0, y: 8 })
    .set(actions, { opacity: 0.35 });

  // 2: the details are read
  tl.to(steps(2), { opacity: 1, duration: 0.3 }, 0.2)
    .to(
      highlights,
      { backgroundColor: "rgba(3, 63, 254, 0.09)", boxShadow: "inset 0 0 0 1.25px rgba(3, 63, 254, 0.65)", duration: 0.5, stagger: 0.22 },
      0.3,
    );
  // 3: the bill fills in, each grey bar giving way to its value
  tl.to(steps(3), { opacity: 1, duration: 0.3 }, 1.7)
    .to(bars, { opacity: 0, duration: 0.2, stagger: 0.16 }, 1.8)
    .to(values, { opacity: 1, duration: 0.35, stagger: 0.16 }, 1.85)
    .to(reading, { opacity: 0, duration: 0.2 }, 2.7)
    .to(waiting, { opacity: 1, duration: 0.25 }, 2.75)
    .to(actions, { opacity: 1, duration: 0.3 }, 2.75)
    .to(checks, { opacity: 1, scale: 1, duration: 0.35, stagger: 0.15, ease: "back.out(2)" }, 2.9);
  // 4: a person approves
  tl.to(approve, { scale: 0.94, duration: 0.15 }, 3.7)
    .to(approve, { scale: 1, duration: 0.2 }, 3.85)
    .to(steps(4), { opacity: 1, duration: 0.3 }, 3.85)
    .to(waiting, { opacity: 0, duration: 0.2 }, 3.85)
    .to(actions, { opacity: 0, duration: 0.2 }, 3.95)
    .to(approved, { opacity: 1, duration: 0.25 }, 3.95)
    .to(done, { opacity: 1, y: 0, duration: 0.4 }, 4.05)
    .to({}, { duration: 0.4 });
  return tl;
}

export function workflowAnimation(root: HTMLElement) {
  const mm = gsap.matchMedia();
  const scene = root.querySelector<HTMLElement>("[data-scene]");
  if (!scene) return mm;

  mm.add(PIN_MEDIA, () => {
    revealHeading(root);
    const tl = billTimeline(scene);
    ScrollTrigger.create({
      trigger: root,
      start: "top top",
      end: "+=160%",
      pin: true,
      scrub: 1,
      anticipatePin: 1,
      invalidateOnRefresh: true,
      animation: tl,
    });
  });

  mm.add(SCRUB_MEDIA, () => {
    revealHeading(root);
    const tl = billTimeline(scene);
    ScrollTrigger.create({ trigger: scene, start: "top 75%", end: "bottom 55%", scrub: 1, animation: tl });
  });

  return mm;
}
