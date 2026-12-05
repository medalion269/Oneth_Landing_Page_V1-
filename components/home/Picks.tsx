"use client";

import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";
import { JOB_IDS, type JobId } from "@/lib/home";

/**
 * The jobs a visitor ticked in "What eats your team's week?" (Hours.tsx). The call form (BookCall.tsx) shows them and
 * sends them with the request, so the first call starts from the visitor's own list.
 */
type PicksState = { picks: JobId[]; toggle: (id: JobId) => void; remove: (id: JobId) => void };

const PicksContext = createContext<PicksState | null>(null);

export function PicksProvider({ children }: { children: ReactNode }) {
  const [picked, setPicked] = useState<ReadonlySet<JobId>>(new Set());
  const toggle = useCallback(
    (id: JobId) =>
      setPicked((s) => {
        const next = new Set(s);
        if (!next.delete(id)) next.add(id);
        return next;
      }),
    [],
  );
  const remove = useCallback(
    (id: JobId) =>
      setPicked((s) => {
        const next = new Set(s);
        next.delete(id);
        return next;
      }),
    [],
  );
  // Always in the list's own order, whatever order they were ticked in
  const value = useMemo(() => ({ picks: JOB_IDS.filter((id) => picked.has(id)), toggle, remove }), [picked, toggle, remove]);
  return <PicksContext.Provider value={value}>{children}</PicksContext.Provider>;
}

export function usePicks(): PicksState {
  const ctx = useContext(PicksContext);
  if (!ctx) throw new Error("usePicks must be used inside <PicksProvider>");
  return ctx;
}
