"use client";

import { useEffect, useId, useRef, useState, type FormEvent, type ReactNode } from "react";
import { AlertCircle, ArrowRight, Check, X } from "lucide-react";
import { Wordmark } from "@/components/Brand";
import { CalendlyModal } from "@/components/CalendlyBooking";
import { jobLabel } from "@/lib/home";
import { INTRO_CALL_URL } from "@/lib/site";
import { validateSubmission, type FieldErrors, type SubmitResponse } from "@/lib/validation";
import type { Slot, SlotsResponse } from "@/app/api/slots/route";
import AnchorLink from "./AnchorLink";
import { usePicks } from "./Picks";
import { useReveal } from "./useReveal";

type Status = "idle" | "submitting" | "success" | "error";

const NEXT = [
  { title: "Send this form", body: "It takes a minute. Your calendar opens straight after." },
  { title: "Pick a time", body: "A 20-minute call, on a day that suits you." },
  { title: "Get a plan", body: "If AI is a good fit, you get a short written plan for one workflow, with a fixed price." },
];

/** What happens next when the form offers a time first (L51). */
const NEXT_WITH_TIMES = [
  { title: "Pick a time", body: "A 20-minute call, at a time that suits you." },
  { title: "Send this form", body: "It takes a minute. Then confirm the time with one click." },
  NEXT[2],
];

/* The call's times in the visitor's own time zone, as Calendly shows them once the window opens. Only ever formatted in
   the browser: the times arrive after the page loads. */
const dayKey = new Intl.DateTimeFormat("en-CA", { year: "numeric", month: "2-digit", day: "2-digit" });
const weekday = new Intl.DateTimeFormat("en-GB", { weekday: "short" });
const dayMonth = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short" });
const clock = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", hourCycle: "h23" });
const slotLabel = (s: Slot) => `${weekday.format(new Date(s.start))} ${dayMonth.format(new Date(s.start))}, ${clock.format(new Date(s.start))}`;
/** "Gulf time" in the UAE and Oman, otherwise "your time" (browsers name some zones by old names, so no city). */
function zoneLabel() {
  const tz = Intl.DateTimeFormat().resolvedOptions().timeZone ?? "";
  return /^Asia\/(Dubai|Muscat)$/.test(tz) ? "Gulf time" : "your time";
}

const inputCls =
  "h-12 w-full rounded-xl border border-line bg-paper px-3.5 text-[16px] text-ink outline-none transition-[border-color,box-shadow] placeholder:text-faint focus:border-accent focus:ring-4 focus:ring-accent/15 aria-[invalid=true]:border-[#dc2626] aria-[invalid=true]:focus:ring-[#dc2626]/15";

function Field({ id, label, error, children }: { id: string; label: string; error?: string; children: ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-[13.5px] font-medium text-ink">
        {label}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-1.5 flex items-center gap-1.5 text-[13px] text-[#b91c1c]">
          <AlertCircle size={14} /> {error}
        </p>
      )}
    </div>
  );
}

/**
 * Book a free call: the one ask on the page. The request (with the jobs ticked in Hours.tsx) goes to /api/apply as an
 * `enquiry`; then Calendly's scheduler opens prefilled, the pilot form's flow (L32). Visitors who would rather pick a
 * time first can open the calendar straight away. When the server has Calendly's key (/api/slots, L51), the form starts
 * with the week's open times: a picked time opens the scheduler straight at that slot, prefilled, to confirm.
 */
export default function BookCall() {
  const root = useReveal<HTMLElement>();
  const formRef = useRef<HTMLFormElement>(null);
  const uid = useId();
  const { picks, remove } = usePicks();
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [message, setMessage] = useState("");
  const [result, setResult] = useState<{ saved: boolean; email: string; name: string } | null>(null);
  const [booking, setBooking] = useState<"after-form" | "direct" | null>(null);
  const bookAgain = useRef<HTMLButtonElement>(null);
  // Calendly's open times (L51); null until they arrive, and they never do without the server's Calendly key
  const [slots, setSlots] = useState<Slot[] | null>(null);
  const [slot, setSlot] = useState<Slot | null>(null);

  useEffect(() => {
    let live = true;
    fetch("/api/slots")
      .then((r) => (r.ok ? (r.json() as Promise<SlotsResponse>) : null))
      .then((d) => {
        // The list can be a few minutes old (cached on the server): only times at least 10 minutes away
        const soon = Date.now() + 10 * 60_000;
        const open = d?.enabled ? d.slots.filter((t) => Date.parse(t.start) > soon) : [];
        if (live && open.length) setSlots(open);
      })
      .catch(() => {});
    return () => {
      live = false;
    };
  }, []);
  const next = slots ? NEXT_WITH_TIMES : NEXT;

  const id = (name: string) => `${uid}-${name}`;
  const describedBy = (name: keyof FieldErrors) => (errors[name] ? `${id(name)}-error` : undefined);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "submitting") return;
    const fd = new FormData(e.currentTarget);
    const payload = { ...Object.fromEntries(fd.entries()), jobs: picks, type: "enquiry" };

    const check = validateSubmission(payload);
    if (!check.ok || check.data.type !== "enquiry") {
      const errs = check.ok ? { form: "Please try again." } : check.errors;
      setErrors(errs);
      setStatus("idle");
      const first = Object.keys(errs)[0];
      formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }

    setErrors({});
    setMessage("");
    setStatus("submitting");
    try {
      const res = await fetch("/api/apply", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...check.data, website: fd.get("website") ?? "" }),
      });
      const data = (await res.json().catch(() => ({ ok: false }))) as SubmitResponse;
      if (data.ok) {
        setResult({ saved: data.saved, email: check.data.email, name: check.data.fullName });
        setStatus("success");
        formRef.current?.reset();
        setBooking("after-form");
        return;
      }
      if (data.errors) setErrors(data.errors);
      setMessage(data.message || "Please check the highlighted fields.");
      setStatus("error");
    } catch {
      setMessage("We could not reach the server. Check your connection and try again.");
      setStatus("error");
    }
  }

  const firstName = result?.name.split(/\s+/)[0];

  return (
    <section ref={root} id="book" aria-labelledby="book-title" className="relative overflow-clip py-16 sm:py-32">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-[38rem] bg-[radial-gradient(ellipse_60%_50%_at_30%_45%,rgb(3_63_254/0.08),transparent_70%)]"
      />
      <div className="container-x relative grid items-start gap-10 lg:grid-cols-[1fr_minmax(0,520px)] lg:gap-x-16 lg:gap-y-10">
        <div data-heading className="lg:col-start-1 lg:row-start-1">
          <p className="eyebrow">Free 20-minute call</p>
          <h2 id="book-title" className="headline mt-3 max-w-xl text-balance">
            Tell us where the hours go.
          </h2>
          <p className="mt-5 max-w-lg text-pretty text-[clamp(1rem,1.2vw,1.125rem)] leading-relaxed text-muted">
            Bring the finance work that eats your team&apos;s week. We&apos;ll tell you plainly what AI can take on, and what it can&apos;t.
          </p>
        </div>

        <div data-reveal className="lg:col-start-1 lg:row-start-2">
          <p className="text-[13px] font-medium text-muted lg:sr-only">What happens next</p>
          <ol className="mt-4 space-y-5 border-l border-line pl-6 lg:mt-0">
            {next.map((s, i) => (
              <li key={s.title} className="relative">
                <span className="absolute -left-[37px] grid h-6 w-6 place-items-center rounded-full border border-line bg-paper text-[12px] font-semibold">
                  {i + 1}
                </span>
                <p className="font-semibold">{s.title}</p>
                <p className="mt-0.5 text-[14.5px] leading-relaxed text-muted">{s.body}</p>
              </li>
            ))}
          </ol>
        </div>

        <div data-reveal className="card rounded-3xl! p-5 shadow-lift! sm:p-7 max-lg:row-start-2 lg:col-start-2 lg:row-span-2 lg:row-start-1">
          {status === "success" && result ? (
            <div className="py-4" aria-live="polite">
              <span className="grid h-12 w-12 place-items-center rounded-full bg-accent-soft text-accent-ink">
                <Check size={22} strokeWidth={2.4} />
              </span>
              <p className="mt-5 text-[22px] font-semibold tracking-[-0.02em]">Thanks{firstName ? `, ${firstName}` : ""}</p>
              <p className="mt-2 text-[15px] leading-relaxed text-muted">
                {slot ? `Confirm ${slotLabel(slot)} (${zoneLabel()}) in the window, ` : "Pick a time for your 20-minute call, "}or we&apos;ll be in touch at{" "}
                {result.email}.
              </p>
              {!result.saved && (
                <div className="mt-5 flex gap-3 rounded-xl border border-[#fcd34d] bg-warn-soft p-3.5 text-[13.5px] leading-relaxed text-[#92400e]">
                  <AlertCircle size={18} className="mt-0.5 shrink-0" />
                  <p>
                    <strong className="font-semibold">Development mode.</strong> This request was validated but not saved, because no backend is
                    configured. Add the Resend, Supabase or <code className="font-mono text-[12.5px]">SUBMISSION_ENDPOINT</code> settings to receive them.
                  </p>
                </div>
              )}
              <div className="mt-6 flex flex-wrap gap-3">
                <button ref={bookAgain} type="button" onClick={() => setBooking("after-form")} className="btn btn-accent">
                  {slot ? "Confirm the time" : "Pick a time"} <ArrowRight size={16} strokeWidth={2} />
                </button>
                <button type="button" onClick={() => setStatus("idle")} className="btn btn-ghost">
                  Send another
                </button>
              </div>
            </div>
          ) : (
            <form ref={formRef} noValidate onSubmit={onSubmit} className="space-y-4">
              {slots && <SlotPicker slots={slots} value={slot} onChange={setSlot} />}
              <div className="grid gap-4 sm:grid-cols-2">
                <Field id={id("fullName")} label="Your name" error={errors.fullName}>
                  <input
                    id={id("fullName")}
                    name="fullName"
                    autoComplete="name"
                    className={inputCls}
                    placeholder="Aisha Rahman"
                    aria-invalid={!!errors.fullName}
                    aria-describedby={describedBy("fullName")}
                  />
                </Field>
                <Field id={id("company")} label="Company" error={errors.company}>
                  <input
                    id={id("company")}
                    name="company"
                    autoComplete="organization"
                    className={inputCls}
                    placeholder="Your company"
                    aria-invalid={!!errors.company}
                    aria-describedby={describedBy("company")}
                  />
                </Field>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <Field id={id("email")} label="Work email" error={errors.email}>
                  <input
                    id={id("email")}
                    name="email"
                    type="email"
                    inputMode="email"
                    autoComplete="email"
                    className={inputCls}
                    placeholder="aisha@company.ae"
                    aria-invalid={!!errors.email}
                    aria-describedby={describedBy("email")}
                  />
                </Field>
                <Field id={id("phone")} label="Phone (optional)" error={errors.phone}>
                  <input
                    id={id("phone")}
                    name="phone"
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    className={inputCls}
                    placeholder="+971 50 123 4567"
                    aria-invalid={!!errors.phone}
                    aria-describedby={describedBy("phone")}
                  />
                </Field>
              </div>

              <div>
                <label htmlFor={id("work")} className="mb-1.5 block text-[13.5px] font-medium text-ink">
                  What takes your team the most time? <span className="font-normal text-muted">(optional)</span>
                </label>
                {picks.length > 0 && (
                  <ul aria-label="Work you ticked" className="mb-2 flex flex-wrap gap-1.5">
                    {picks.map((p) => (
                      <li key={p} className="inline-flex items-center gap-1 rounded-full bg-ink py-1 pl-3 pr-1 text-[13px] font-medium text-paper">
                        {jobLabel(p)}
                        <button
                          type="button"
                          onClick={() => remove(p)}
                          aria-label={`Remove ${jobLabel(p)}`}
                          className="grid size-6 place-items-center rounded-full text-paper/70 hover:bg-paper/15 hover:text-paper"
                        >
                          <X size={13} strokeWidth={2.4} />
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
                <textarea
                  id={id("work")}
                  name="work"
                  rows={3}
                  maxLength={1000}
                  className={`${inputCls} h-auto min-h-24 resize-y py-3 leading-relaxed`}
                  placeholder={picks.length ? "Anything to add?" : "For example: we type every supplier invoice into Tally by hand."}
                />
                {picks.length === 0 && (
                  <p className="mt-1.5 text-[12.5px] text-muted">
                    Or{" "}
                    <AnchorLink href="#hours" className="font-medium text-ink underline decoration-line underline-offset-4 hover:decoration-ink">
                      tick from the list
                    </AnchorLink>
                    .
                  </p>
                )}
              </div>

              {/* Honeypot for bots. Hidden from people and assistive tech. */}
              <div aria-hidden className="absolute left-[-9999px] h-px w-px overflow-hidden">
                <label>
                  Website
                  <input name="website" tabIndex={-1} autoComplete="off" />
                </label>
              </div>

              {message && status === "error" && (
                <p role="alert" className="flex items-center gap-2 rounded-xl bg-[#fef2f2] px-3.5 py-3 text-[13.5px] text-[#b91c1c]">
                  <AlertCircle size={16} /> {message}
                </p>
              )}

              <button type="submit" disabled={status === "submitting"} className="btn btn-accent mt-2 w-full disabled:opacity-70">
                {status === "submitting" ? (
                  <>
                    <span aria-hidden className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                    Sending
                  </>
                ) : (
                  <>
                    {slot ? `Book ${slotLabel(slot)}` : "Book a free call"} <ArrowRight size={16} strokeWidth={2} />
                  </>
                )}
              </button>
              <p className="text-center text-[12.5px] text-muted">We use these details only to arrange the call.</p>
            </form>
          )}
        </div>

        {status !== "success" && (
          <p data-reveal className="text-[14px] text-muted max-lg:row-start-3 lg:col-start-2 lg:row-start-3 lg:-mt-4 lg:text-center">
            Rather pick a time first?{" "}
            <button
              type="button"
              onClick={() => setBooking("direct")}
              className="font-medium text-ink underline decoration-line underline-offset-4 hover:decoration-ink"
            >
              Open the calendar
            </button>
          </p>
        )}
      </div>
      <CalendlyModal
        open={booking !== null}
        onClose={() => {
          const after = booking === "after-form";
          setBooking(null);
          // Opened by the submit button, which the success state replaced: send focus to the button that reopens it.
          if (after) requestAnimationFrame(() => bookAgain.current?.focus({ preventScroll: true }));
        }}
        prefill={booking === "after-form" && result ? { name: result.name, email: result.email } : undefined}
        brand={<Wordmark />}
        // After the form, a picked time opens Calendly straight at that slot's details step
        url={booking === "after-form" && slot ? slot.url : INTRO_CALL_URL}
        title="Book your free call"
        bookedTitle="Your call is booked"
      />
    </section>
  );
}

/**
 * The week's open times (L51): the days that have any, then that day's times, in the visitor's time zone. Buttons inside the form,
 * so they never submit it. Picking a time again clears it.
 */
function SlotPicker({ slots, value, onChange }: { slots: Slot[]; value: Slot | null; onChange: (s: Slot | null) => void }) {
  const days: { key: string; slots: Slot[] }[] = [];
  for (const s of slots) {
    const key = dayKey.format(new Date(s.start));
    const day = days.find((d) => d.key === key);
    if (day) day.slots.push(s);
    else if (days.length < 5) days.push({ key, slots: [s] });
  }
  const [dayAt, setDayAt] = useState(0);
  const day = days[Math.min(dayAt, days.length - 1)];
  return (
    <div className="border-b border-line-soft pb-5">
      <div className="flex items-baseline justify-between gap-3">
        <p className="text-[15px] font-semibold tracking-[-0.01em]">1. Pick a time</p>
        <p className="text-[12.5px] text-muted first-letter:uppercase">{zoneLabel()} · 20 min</p>
      </div>
      <div role="radiogroup" aria-label="Day" className="mt-3 grid grid-cols-5 gap-1.5 sm:gap-2">
        {days.map((d, i) => {
          const first = new Date(d.slots[0].start);
          const on = d === day;
          return (
            <button
              key={d.key}
              type="button"
              role="radio"
              aria-checked={on}
              aria-label={`${weekday.format(first)} ${dayMonth.format(first)}, ${d.slots.length} open`}
              onClick={() => {
                setDayAt(i);
                if (value && dayKey.format(new Date(value.start)) !== d.key) onChange(null);
              }}
              className={`rounded-[14px] border px-1 py-2 text-center transition-colors ${on ? "border-ink bg-ink text-paper" : "border-line bg-paper hover:border-ink/35"}`}
            >
              <span className="block text-[14px] font-semibold">{weekday.format(first)}</span>
              <span className={`block text-[11.5px] tabular-nums ${on ? "text-paper/65" : "text-muted"}`}>{dayMonth.format(first)}</span>
            </button>
          );
        })}
      </div>
      <div role="radiogroup" aria-label="Time" className="mt-3 grid grid-cols-4 gap-1.5 sm:gap-2">
        {day.slots.map((s) => {
          const on = value?.start === s.start;
          return (
            <button
              key={s.start}
              type="button"
              role="radio"
              aria-checked={on}
              onClick={() => onChange(on ? null : s)}
              className={`h-10 rounded-full border text-[14px] font-medium tabular-nums transition-colors ${on ? "border-accent bg-accent-soft text-accent-ink" : "border-line bg-paper hover:border-ink/35"}`}
            >
              {clock.format(new Date(s.start))}
            </button>
          );
        })}
      </div>
      <p className="mt-5 text-[15px] font-semibold tracking-[-0.01em]">2. Your details</p>
    </div>
  );
}
