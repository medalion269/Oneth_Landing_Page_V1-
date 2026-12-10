"use client";

import MobileTabBar, { type Tab, type TabBarCta } from "@/components/MobileTabBar";
import { IconCalendarCheck, IconFlow, IconGrid, IconHome, IconMessage } from "@/components/icons";

/**
 * Phones and tablets (docs/DECISIONS.md, L54): the accounting-firm page's app-style bottom bar on the home page, in place
 * of the old "20 minutes. No cost." strip. Four tabs follow the section being read (in page order: everything before
 * What we build lights Home, Our product and You stay in charge light Process, the form lights Questions), and the round
 * blue button books the free call from anywhere. Short labels (Services, Process) so each reads whole at 320px.
 */
const TABS: Tab[] = [
  { label: "Home", target: "top", icon: IconHome, section: "top" },
  { label: "Services", target: "build", icon: IconGrid, section: "build" },
  { label: "Process", target: "how-we-work", icon: IconFlow, section: "how-we-work" },
  { label: "Questions", target: "questions", icon: IconMessage, section: "questions" },
];
const CTA: TabBarCta = { target: "book", label: "Call", ariaLabel: "Book a free call", icon: IconCalendarCheck };

export default function HomeTabBar() {
  return <MobileTabBar tabs={TABS} cta={CTA} />;
}
