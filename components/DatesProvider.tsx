"use client";

import { createContext, useContext, useState, type ReactNode } from "react";

export type Sel = { start: Date | null; end: Date | null };

// Availability lives here (not in Calendar) so pick() can reject ranges
// that span blocked nights.
const MIN = new Date(2026, 9, 1); // 1 Oct 2026
const UNAVAILABLE = new Set(
  [18, 19, 20, 21].map((d) => new Date(2026, 10, d).toDateString()), // Nov 18–21
);

export function isDisabled(d: Date) {
  return d < MIN || UNAVAILABLE.has(d.toDateString());
}

// Earliest blocked date strictly after `after`, or null.
function nextBlocked(after: Date): Date | null {
  let min: Date | null = null;
  for (const s of UNAVAILABLE) {
    const d = new Date(s);
    if (d > after && (!min || d < min)) min = d;
  }
  return min;
}

type DatesCtx = {
  sel: Sel;
  pick: (d: Date) => void;
  clear: () => void;
  nights: number;
  // While picking a checkout: latest selectable date (the first blocked date
  // after check-in — checkout past it would span blocked nights). Null when
  // not awaiting a checkout or nothing is blocked ahead.
  maxEnd: Date | null;
};

const Ctx = createContext<DatesCtx | null>(null);

export function useDates() {
  const v = useContext(Ctx);
  if (!v) throw new Error("useDates must be used inside DatesProvider");
  return v;
}

const MS_PER_DAY = 24 * 60 * 60 * 1000;
// Calendar-day diff via UTC: exact integer, immune to DST.
const utcDay = (d: Date) => Date.UTC(d.getFullYear(), d.getMonth(), d.getDate());

// Owns the picked date range so Calendar, BookingWidget, and StickySubNav
// all reflect one selection.
export default function DatesProvider({ children }: { children: ReactNode }) {
  const [sel, setSel] = useState<Sel>({
    start: new Date(2026, 9, 18),
    end: new Date(2026, 9, 23),
  });

  const pick = (d: Date) =>
    setSel((s) => {
      if (!s.start || (s.start && s.end)) return { start: d, end: null };
      if (d < s.start) return { start: d, end: null };
      // Backstop (UI already disables these): range spans a blocked date
      // → restart selection at d.
      const blocked = nextBlocked(s.start);
      if (blocked && d > blocked) return { start: d, end: d };
      return { start: s.start, end: d };
    });

  const nights =
    sel.start && sel.end ? (utcDay(sel.end) - utcDay(sel.start)) / MS_PER_DAY : 0;

  const maxEnd = sel.start && !sel.end ? nextBlocked(sel.start) : null;

  return (
    <Ctx.Provider
      value={{ sel, pick, clear: () => setSel({ start: null, end: null }), nights, maxEnd }}
    >
      {children}
    </Ctx.Provider>
  );
}
