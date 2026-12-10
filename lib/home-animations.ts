"use client";

/**
 * The home page's scroll choreography (docs/DECISIONS.md, L33, L36). Same conventions as lib/animations.ts: markup is
 * always rendered in its finished state and timelines animate from earlier states, so reduced-motion visitors and
 * anyone without JavaScript see the whole page; only transforms and opacity move.
 *
 * The page is simple on purpose: sections rise in as they arrive, and two scenes play as you scroll: a supplier's
 * invoice becoming a bill a person approves, and the promises turning over (L49). Each is pinned on large, tall screens
 * and scrubbed in place on shorter ones; on phones the bill scene scrubs in place and the promises rise in.
 */

import { gsap, ScrollTrigger, MEDIA } from "./animations";

const $$ = <T extends Element = HTMLElement>(root: ParentNode, sel: string) => Array.from(root.querySelectorAll<T>(sel));

/** Large screens tall enough to hold the whole bill scene in one screen while it plays. */
const PIN_MEDIA = "(min-width: 1024px) and (min-height: 700px) and (prefers-reduced-motion: no-preference)";
/** Everywhere else motion is allowed: phones, tablets and short laptop screens. */
const SCRUB_MEDIA =
  "(max-width: 1023.98px) and (prefers-reduced-motion: no-preference), (max-height: 699.98px) and (prefers-reduced-motion: no-preference)";

/** Phones and tablets (L52): reveals play once, so nothing fades out and back in as the visitor scrolls back up. */
const playOnce = () => window.matchMedia("(max-width: 1023.98px)").matches;
const toggles = () => (playOnce() ? "play none none none" : "play none none reverse");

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
      scrollTrigger: { trigger: root, start: "top 80%", toggleActions: toggles() },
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
        scrollTrigger: { trigger: el, start: "top 90%", toggleActions: toggles() },
      },
    );
  });
}

/** A list of cards or rows that arrive one after another. */
function revealBatch(scope: ParentNode) {
  const items = $$(scope, "[data-stagger]");
  if (!items.length) return;
  gsap.set(items, { opacity: 0, y: 36 });
  const once = playOnce();
  ScrollTrigger.batch(items, {
    start: "top 90%",
    once,
    onEnter: (els) => gsap.to(els, { opacity: 1, y: 0, duration: 0.9, stagger: 0.08, ease: "expo.out", overwrite: true }),
    ...(once ? {} : { onLeaveBack: (els: Element[]) => gsap.to(els, { opacity: 0, y: 36, duration: 0.4, overwrite: true }) }),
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
 * 4 a person approves it and signs it (L50). The finished markup shows the approved, signed bill; this builds it up from
 * the email.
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
  const sign = $$<SVGPathElement>(root, "[data-sign]");

  tl.set([...steps(2), ...steps(3), ...steps(4)], { opacity: 0 })
    .set(highlights, { backgroundColor: "rgba(3, 63, 254, 0)", boxShadow: "inset 0 0 0 1.25px rgba(3, 63, 254, 0)" })
    .set(bars, { opacity: 1 })
    .set(values, { opacity: 0 })
    .set(checks, { opacity: 0, scale: 0.6 })
    .set(approved, { opacity: 0 })
    .set(waiting, { opacity: 0 })
    .set(reading, { opacity: 1 })
    .set(done, { opacity: 0, y: 8 })
    .set(actions, { opacity: 0.35 })
    .set(sign, { strokeDashoffset: 1 });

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
    // and signs it, letter by letter (L50)
    .to(sign, { strokeDashoffset: 0, duration: 0.45, stagger: 0.12, ease: "none" }, 4.3)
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

/**
 * How we work (components/home/Steps.tsx, L50, L52): the line between the step numbers fills as the steps scroll past,
 * its tip held at 60% of the screen: each stretch fills from one number reaching that height to the next one reaching
 * it, so the line stops at the last number. Each number turns dark as the tip reaches it. The markup is the full line
 * with every number dark; this starts them empty. From 640px with motion allowed (phones swipe a row instead, L53).
 */
export function stepsAnimation(rail: HTMLElement) {
  const mm = gsap.matchMedia();
  mm.add("(min-width: 640px) and (prefers-reduced-motion: no-preference)", () => {
    const steps = $$(rail, "[data-rail-step]");
    $$(rail, "[data-rail-fill]").forEach((fill, i) => {
      if (!steps[i + 1]) return;
      gsap.fromTo(
        fill,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: { trigger: steps[i], start: "center 60%", endTrigger: steps[i + 1], end: "center 60%", scrub: 0.4, invalidateOnRefresh: true },
        },
      );
    });
    steps.forEach((step) => {
      gsap.fromTo(
        step,
        { backgroundColor: "#f8f7f4", borderColor: "#e8e7e4", color: "#71717a" },
        {
          backgroundColor: "#18181b",
          borderColor: "#18181b",
          color: "#ffffff",
          duration: 0.25,
          ease: "power1.out",
          scrollTrigger: { trigger: step, start: "center 60%", toggleActions: "play none none reverse" },
        },
      );
    });
  });
  return mm;
}

/** Large screens too short to pin a whole section: the scene plays in place as it scrolls through. */
const SHORT_DESKTOP_MEDIA = "(min-width: 1024px) and (max-height: 699.98px) and (prefers-reduced-motion: no-preference)";

/** The cards' corner radius (the .card class) */
const CARD_RADIUS = 16;
// The shadow starts with no size as well as no colour: a blurred one, even unseen, lightens each cut in Edge while the
// slices are joined
const SLICE_SHADOW_OFF = "0px 0px 0px 0px rgba(24, 24, 27, 0), 0px 0px 0px 0px rgba(24, 24, 27, 0)";
const SLICE_SHADOW_ON = "0px 0px 0px 1px rgba(24, 24, 27, 0.08), 0px 18px 36px -20px rgba(24, 24, 27, 0.4)";

/**
 * How we keep it safe (components/home/Promises.tsx, L49): the three cards start as one blue oneth panel (each
 * card's back holds a third of it), split apart, then turn over one after another into the promises, leaning a
 * little as they turn and landing flat at full size. The finished markup is the three cards, face up.
 */
function promisesTimeline(root: HTMLElement) {
  const tl = gsap.timeline();
  const stage = root.querySelector<HTMLElement>("[data-stage]");
  const row = root.querySelector<HTMLElement>("[data-cards]");
  const frame = root.querySelector<HTMLElement>("[data-frame]");
  const cards = $$(root, "[data-card]");
  const slices = $$(root, "[data-slice]");
  if (!stage || !row || !frame || cards.length !== 3 || slices.length !== 3) return tl;
  const [left, , right] = cards;
  // The gap between the cards (16px on large screens), read once: values recomputed on refresh would become the
  // "before" state that tearing the scene down restores
  const gap = parseFloat(getComputedStyle(row).columnGap) || 0;
  // How far the outer cards move out: 28px, or half the side margin where it is narrow (1024px), so that leaning and
  // turning in perspective they stay on the screen
  const spread = Math.min(28, Math.round(row.getBoundingClientRect().left / 2));
  const r = `${CARD_RADIUS}px`;
  // Flush, the slices' inner corners are square, so the three read as one picture
  const flush = [`${r} 0px 0px ${r}`, "0px 0px 0px 0px", `0px ${r} ${r} 0px`];

  // fromTo draws each starting state as soon as the scene is set up, so the picture is whole before it scrolls in
  // 1 the picture splits into three (the outer slices start pulled in over the gaps, and 2px further, so they overlap:
  //   edges that only meet, or overlap by less, let the page through at a fraction of a pixel, a pale line down the cut)
  tl.fromTo(frame, { opacity: 1 }, { opacity: 0, duration: 0.15, ease: "none" }, 0.3)
    .fromTo(stage, { scale: 1.04, transformOrigin: "50% 50%" }, { scale: 0.95, duration: 0.8, ease: "power2.inOut" }, 0.3)
    .fromTo(left, { x: gap + 2 }, { x: -spread, duration: 0.8, ease: "power2.inOut" }, 0.3)
    .fromTo(right, { x: -gap - 2 }, { x: spread, duration: 0.8, ease: "power2.inOut" }, 0.3)
    .fromTo(
      slices,
      { borderRadius: (i: number) => flush[i], boxShadow: SLICE_SHADOW_OFF },
      { borderRadius: `${r} ${r} ${r} ${r}`, boxShadow: SLICE_SHADOW_ON, duration: 0.4, ease: "power1.out" },
      0.3,
    );
  // 2 each slice turns over into its promise, leaning out a little on the way and landing flat
  // (one tween per card, not a stagger, so all three draw their starting side at once)
  cards.forEach((card, i) => {
    tl.fromTo(card, { rotationY: -180 }, { rotationY: 0, duration: 1, ease: "power2.inOut" }, 1.15 + i * 0.1);
  });
  // (the picture shrinks a little as it splits, and the cards grow back to size as they land)
  tl.to(stage, { scale: 1, duration: 1.2, ease: "power2.inOut" }, 1.15)
    .to(left, { x: 0, duration: 1, ease: "power2.inOut" }, 1.15)
    .to(right, { x: 0, duration: 1, ease: "power2.inOut" }, 1.35)
    .to(left, { rotation: -4, duration: 0.5, ease: "sine.out", yoyo: true, repeat: 1 }, 1.15)
    .to(right, { rotation: 4, duration: 0.5, ease: "sine.out", yoyo: true, repeat: 1 }, 1.35)
    .to({}, { duration: 0.35 });
  return tl;
}

export function promisesAnimation(root: HTMLElement) {
  const mm = gsap.matchMedia();
  const row = root.querySelector<HTMLElement>("[data-cards]");
  if (!row) return mm;
  // The slices and the picture's frame are drawn only while the scene runs (home.css)
  const flipOn = () => {
    root.setAttribute("data-flip", "");
    return () => root.removeAttribute("data-flip");
  };

  mm.add(PIN_MEDIA, () => {
    const off = flipOn();
    revealHeading(root);
    const tl = promisesTimeline(root);
    ScrollTrigger.create({
      trigger: root,
      start: "top top",
      end: "+=140%",
      pin: true,
      scrub: 1,
      anticipatePin: 1,
      animation: tl,
    });
    return off;
  });

  mm.add(SHORT_DESKTOP_MEDIA, () => {
    const off = flipOn();
    revealHeading(root);
    const tl = promisesTimeline(root);
    ScrollTrigger.create({ trigger: row, start: "top 95%", end: "bottom 70%", scrub: 1, animation: tl });
    return off;
  });

  // Phones and tablets: the heading and the cards rise in, as before
  mm.add(MEDIA.mobile, () => {
    revealHeading(root);
    revealItems(root);
    revealBatch(root);
  });

  return mm;
}
