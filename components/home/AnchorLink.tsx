"use client";

import type { ReactNode } from "react";
import { onAnchorClick } from "@/lib/scroll";

/** An in-page link that scrolls smoothly to its section (and lands right past pinned scenes). */
export default function AnchorLink({ href, className, children }: { href: `#${string}`; className?: string; children: ReactNode }) {
  return (
    <a href={href} onClick={onAnchorClick} className={className}>
      {children}
    </a>
  );
}
