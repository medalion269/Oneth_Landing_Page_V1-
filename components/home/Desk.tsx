"use client";

import { useRef } from "react";
import {
  Bell,
  ChartColumn,
  Check,
  Clock,
  FileText,
  Inbox,
  Landmark,
  LayoutGrid,
  Mail,
  MessageCircle,
  ReceiptText,
  Search,
  Settings,
  ShoppingCart,
  Sparkles,
  Undo2,
  type LucideIcon,
} from "lucide-react";
import { AppCard, Chip, ICON, ICON_SM, ListRow } from "@/components/app/ui";
import { Scaled } from "@/components/hero-app/Scaled";
import { useGSAP } from "@/lib/animations";
import { deskAnimation } from "@/lib/home-animations";
import { DESK, money } from "@/lib/home";

/**
 * The hero's picture (docs/DECISIONS.md, L34): one morning in a fictional trading company's back office, run by AI and
 * checked by Sara, drawn in the oneth app's look (components/app/ui.tsx). It is an example of what we build, not a
 * product a customer receives as is, and says so under it. Large screens get the whole desk, drawn at 1280 x 850 and
 * scaled to fit, leaning back and settling flat as the page scrolls (lib/home-animations.ts); phones and tablets get
 * their own layout at full size, not a shrunken desk.
 */
export default function Desk() {
  const root = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      if (!root.current) return;
      const mm = deskAnimation(root.current);
      return () => mm.revert();
    },
    { scope: root },
  );

  const label = `An example morning in a trading company's back office, with fictional data. Done by AI today: ${DESK.doneToday} tasks. Waiting for Sara: ${DESK.waiting
    .map((w) => `${w.title}, ${w.sub}, AED ${money(w.amount)}`)
    .join("; ")}.`;

  return (
    <div ref={root}>
      <div className="hidden lg:block">
        <div className="desk-stage">
          <div data-desk role="img" aria-label={label} className="overflow-hidden rounded-[22px] border border-line bg-canvas shadow-float">
            {/* The box keeps the desk's shape before Scaled measures it, so the page below never moves (the order scene's pin is measured from it) */}
            <Scaled width={1280} height={850} className="aspect-[1280/850]">
              <DeskScreen />
            </Scaled>
          </div>
        </div>
      </div>
      <div className="mx-auto max-w-[440px] lg:hidden" role="img" aria-label={label}>
        <DeskPhone />
      </div>
      <p className="mt-4 text-center text-[13px] text-faint lg:mt-5">An example morning, with fictional data.</p>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Large screens: the whole desk                                       */
/* ------------------------------------------------------------------ */

const RAIL: { label: string; icon: LucideIcon; badge?: number }[] = [
  { label: "Overview", icon: LayoutGrid },
  { label: "Inbox", icon: Inbox, badge: 4 },
  { label: "Orders", icon: ShoppingCart },
  { label: "Payments", icon: Landmark },
  { label: "Documents", icon: FileText },
  { label: "Reports", icon: ChartColumn },
  { label: "Settings", icon: Settings },
];

const WAIT_ICON: Record<(typeof DESK.waiting)[number]["icon"], LucideIcon> = {
  order: ShoppingCart,
  bill: ReceiptText,
  late: Clock,
  refund: Undo2,
};

function DeskScreen() {
  return (
    <div className="flex h-[850px] w-[1280px] bg-canvas font-app text-ink antialiased">
      <div className="flex w-16 shrink-0 flex-col items-center gap-2 py-6">
        {/* eslint-disable-next-line @next/next/no-img-element -- the app's own icon file */}
        <img src="/oneth-icon.svg" alt="" className="mb-3 size-10" />
        {RAIL.map(({ label, icon: Icon, badge }, i) => (
          <span key={label} className={`relative inline-flex size-11 items-center justify-center rounded-full ${i === 0 ? "bg-ink text-white" : "text-muted"}`}>
            <Icon {...ICON} />
            {badge ? (
              <span className="absolute -right-0.5 -top-0.5 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-accent px-1 text-[12px] font-semibold leading-none text-white ring-2 ring-canvas">
                {badge}
              </span>
            ) : null}
          </span>
        ))}
      </div>

      <div className="flex min-w-0 flex-1 flex-col px-6 pb-6">
        <header className="flex items-center justify-between gap-4 py-6">
          <p className="text-[28px] font-semibold leading-[36px] tracking-[-0.01em]">Good morning, {DESK.person}</p>
          <div className="flex items-center gap-2">
            <span className="flex h-10 w-72 items-center gap-2 rounded-full bg-paper px-4 text-[14px] text-faint shadow-app">
              <Search {...ICON} className="shrink-0" />
              Search orders, bills and messages
            </span>
            <span className="inline-flex h-10 items-center gap-2 rounded-full bg-accent-soft px-4 text-[14px] font-semibold text-accent-ink">
              <span className="live-dot size-2 rounded-full bg-accent" />
              AI at work
            </span>
            <span className="inline-flex size-10 items-center justify-center rounded-full bg-paper shadow-app">
              <Bell {...ICON} />
            </span>
            <span className="inline-flex size-10 items-center justify-center rounded-full bg-ink text-[13px] font-semibold text-white">{DESK.initials}</span>
          </div>
        </header>

        <div className="grid grid-cols-[1fr_1.32fr_1fr] gap-4">
          <TodayCard />
          <WaitingCard />
          <BriefingCard />
        </div>
        <div className="mt-4 grid min-h-0 flex-1 grid-cols-[1.32fr_1fr_1fr] gap-4">
          <WeekCard />
          <InboxCard />
          <ToolsCard />
        </div>
      </div>
    </div>
  );
}

function TodayCard() {
  return (
    <AppCard title="Today">
      <div>
        <p className="text-[13px] leading-[18px] text-muted">Done by AI today</p>
        <p className="mt-1 text-[40px] font-semibold leading-[48px] tracking-[-0.02em] tabular-nums">{DESK.doneToday} tasks</p>
        <Chip tone="accent" size="sm" className="mt-1">
          Working on {DESK.working.length} now
        </Chip>
      </div>
      <div className="flex flex-col gap-2">
        {DESK.working.map((w) => (
          <div key={w.title} className="rounded-app-tile bg-line-soft px-4 py-3">
            <div className="flex items-center justify-between gap-3">
              <span className="truncate text-[14px] font-semibold leading-5">{w.title}</span>
              <Chip tone="accent" size="sm">
                {w.pct}%
              </Chip>
            </div>
            <div className="mt-2.5 h-1.5 overflow-hidden rounded-full bg-paper">
              <div className="desk-fill h-full rounded-full bg-accent" style={{ width: `${w.pct}%` }} />
            </div>
          </div>
        ))}
      </div>
      <div className="grid grid-cols-3 gap-2">
        {DESK.counts.map((c) => (
          <div key={c.label} className="rounded-app-tile bg-line-soft px-3 py-2.5">
            <p className="text-[12px] leading-4 text-muted">{c.label}</p>
            <p className="mt-0.5 text-[22px] font-semibold leading-7 tabular-nums">{c.value}</p>
          </div>
        ))}
      </div>
    </AppCard>
  );
}

function WaitingCard() {
  return (
    <AppCard title="Waiting for you" open action={<Chip tone="review" size="sm">{DESK.waiting.length} to approve</Chip>}>
      <div className="flex flex-col gap-2">
        {DESK.waiting.map((w) => (
          <ListRow
            key={w.title}
            icon={WAIT_ICON[w.icon]}
            title={w.title}
            subtitle={w.sub}
            right={<span className="font-semibold">AED {money(w.amount)}</span>}
          />
        ))}
      </div>
    </AppCard>
  );
}

function BriefingCard() {
  return (
    <AppCard title="Morning briefing" wash>
      <p className="-mt-1 inline-flex items-center gap-1.5 text-[13px] font-semibold text-accent-ink">
        <Sparkles {...ICON_SM} /> oneth
      </p>
      <div className="flex flex-col gap-3 text-[14px] leading-[21px]">
        {DESK.briefing.map((line) => (
          <p key={line}>{line}</p>
        ))}
      </div>
    </AppCard>
  );
}

function WeekCard() {
  const max = Math.max(...DESK.week.map((d) => d.ai));
  return (
    <AppCard title="Handled this week" open>
      <div className="flex items-center gap-4 text-[13px] text-muted">
        <span className="inline-flex items-center gap-1.5">
          <span className="size-2 rounded-full bg-accent" /> By AI
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="size-2 rounded-full bg-muted" /> By your team
        </span>
      </div>
      <div className="flex flex-1 items-end justify-between gap-2 px-1">
        {DESK.week.map((d) => (
          <div key={d.day} className="flex flex-1 flex-col items-center gap-2">
            <div className="flex h-[150px] items-end gap-1">
              <span className="desk-bar w-3.5 rounded-t-[5px] bg-accent" style={{ height: `${(d.ai / max) * 100}%` }} />
              <span className="desk-bar w-3.5 rounded-t-[5px] bg-muted/70" style={{ height: `${(d.team / max) * 100}%` }} />
            </div>
            <span className={`text-[12px] ${d.day === "Today" ? "font-semibold text-ink" : "text-muted"}`}>{d.day}</span>
          </div>
        ))}
      </div>
    </AppCard>
  );
}

function InboxCard() {
  return (
    <AppCard title="Inbox, sorted" open>
      <ul className="-mt-1 flex flex-col divide-y divide-line-soft">
        {DESK.inbox.map((m) => {
          const Icon = m.channel === "WhatsApp" ? MessageCircle : Mail;
          return (
            <li key={m.text} className="flex items-center gap-3 py-2.5">
              <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-full bg-line-soft text-ink">
                <Icon {...ICON_SM} />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-[13.5px] font-semibold leading-5">{m.text}</span>
                <span className="block text-[12px] leading-4 text-muted">{m.channel}</span>
              </span>
              <Chip tone={m.result === "Sent to sales" ? "neutral" : "done"} size="sm">
                {m.result}
              </Chip>
            </li>
          );
        })}
      </ul>
    </AppCard>
  );
}

function ToolsCard() {
  return (
    <AppCard title="Connected">
      <ul className="-mt-1 flex flex-col divide-y divide-line-soft">
        {DESK.tools.map((t) => (
          <li key={t} className="flex items-center justify-between gap-3 py-2.5 text-[13.5px]">
            <span className="font-semibold">{t}</span>
            <span className="inline-flex items-center gap-1.5 text-[12px] text-muted">
              <span className="size-1.5 rounded-full bg-ok" />
              Synced 08:40
            </span>
          </li>
        ))}
      </ul>
    </AppCard>
  );
}

/* ------------------------------------------------------------------ */
/* Phones and tablets: the same morning, laid out for a narrow screen  */
/* ------------------------------------------------------------------ */

function DeskPhone() {
  return (
    <div className="rounded-[28px] border border-line bg-canvas p-2.5 font-app text-ink antialiased shadow-float">
      <div className="flex items-center gap-3 px-2.5 pb-3 pt-2">
        {/* eslint-disable-next-line @next/next/no-img-element -- the app's own icon file */}
        <img src="/oneth-icon.svg" alt="" className="size-9" />
        <div className="min-w-0">
          <p className="text-[15px] font-semibold leading-5">Good morning, {DESK.person}</p>
          <p className="text-[12.5px] leading-[18px] text-muted">{DESK.doneToday} tasks done by AI today</p>
        </div>
        <span className="ml-auto inline-flex size-9 shrink-0 items-center justify-center rounded-full bg-ink text-[12px] font-semibold text-white">{DESK.initials}</span>
      </div>

      <div className="rounded-[20px] bg-[linear-gradient(135deg,var(--color-accent-soft),var(--color-paper)_70%)] p-4 shadow-app">
        <p className="inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-accent-ink">
          <Sparkles {...ICON_SM} /> oneth
        </p>
        <p className="mt-2 text-[14px] leading-[21px]">{DESK.briefing[1]}</p>
      </div>

      <div className="mt-2 rounded-[20px] bg-paper p-3 shadow-app">
        <div className="flex items-center justify-between px-1 pb-2.5 pt-1">
          <p className="text-[14px] font-semibold">Waiting for you</p>
          <Chip tone="review" size="sm">
            {DESK.waiting.length} to approve
          </Chip>
        </div>
        <div className="flex flex-col gap-1.5">
          {DESK.waiting.slice(0, 3).map((w) => (
            <ListRow
              key={w.title}
              icon={WAIT_ICON[w.icon]}
              title={w.title}
              subtitle={w.sub}
              stacked
              right={<span className="text-[13px] font-semibold">AED {money(w.amount)}</span>}
              className="px-3"
            />
          ))}
        </div>
      </div>

      <div className="mt-2 rounded-[20px] bg-paper p-4 shadow-app">
        <p className="text-[14px] font-semibold">Done this morning</p>
        <ul className="mt-2 flex flex-col gap-2">
          {DESK.done.map((d) => (
            <li key={d} className="flex items-center gap-2.5 text-[13.5px] leading-5">
              <span className="inline-flex size-6 shrink-0 items-center justify-center rounded-full bg-ok-soft text-ok">
                <Check size={13} strokeWidth={2.6} />
              </span>
              {d}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
