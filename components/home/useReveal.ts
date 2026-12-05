"use client";

import { useRef } from "react";
import { useGSAP } from "@/lib/animations";
import { revealAnimation } from "@/lib/home-animations";

/** A section that rises in as it arrives: its [data-heading], [data-reveal] and [data-stagger] children. */
export function useReveal<T extends HTMLElement = HTMLElement>() {
  const root = useRef<T>(null);
  useGSAP(
    () => {
      if (!root.current) return;
      const mm = revealAnimation(root.current);
      return () => mm.revert();
    },
    { scope: root },
  );
  return root;
}
