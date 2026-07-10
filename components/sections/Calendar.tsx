"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, Keyboard } from "lucide-react";

// ponytail: hand-rolled two-month range picker on native Date — no date lib.
const WEEKDAYS = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];
const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

// Anchor to the spec's window; unavailable dates shown muted.
const MIN = new Date(2026, 9, 1); // 1 Oct 2026
const UNAVAILABLE = new Set(
  [18, 19, 20, 21].map((d) => new Date(2026, 10, d).toDateString()), // Nov 18–21
);

type Sel = { start: Date | null; end: Date | null };

function sameDay(a: Date, b: Date) {
  return a.toDateString() === b.toDateString();
}
function isDisabled(d: Date) {
  return d < MIN || UNAVAILABLE.has(d.toDateString());
}

function Month({
  year,
  month,
  sel,
  onPick,
}: {
  year: number;
  month: number;
  sel: Sel;
  onPick: (d: Date) => void;
}) {
  const first = new Date(year, month, 1);
  const lead = first.getDay();
  const days = new Date(year, month + 1, 0).getDate();
  const cells: (Date | null)[] = [
    ...Array(lead).fill(null),
    ...Array.from({ length: days }, (_, i) => new Date(year, month, i + 1)),
  ];

  return (
    <div className="w-[300px]">
      <div className="mb-4 text-center text-base font-semibold">
        {MONTHS[month]} {year}
      </div>
      <div className="grid grid-cols-7 text-center text-xs text-secondary">
        {WEEKDAYS.map((w) => (
          <div key={w} className="pb-2">{w}</div>
        ))}
      </div>
      <div className="grid grid-cols-7">
        {cells.map((d, i) => {
          if (!d) return <div key={i} />;
          const disabled = isDisabled(d);
          const isStart = sel.start && sameDay(d, sel.start);
          const isEnd = sel.end && sameDay(d, sel.end);
          const inRange =
            sel.start && sel.end && d > sel.start && d < sel.end;
          // Connect endpoint circle to the range fill via a half-background.
          let cellBg = "";
          if (inRange) cellBg = "bg-panel";
          else if (isStart && sel.end)
            cellBg = "bg-gradient-to-r from-transparent from-50% to-panel to-50%";
          else if (isEnd && sel.start)
            cellBg = "bg-gradient-to-l from-transparent from-50% to-panel to-50%";
          return (
            <div key={i} className={`flex h-10 items-center justify-center ${cellBg}`}>
              <button
                onClick={() => !disabled && onPick(d)}
                disabled={disabled}
                aria-label={d.toDateString()}
                aria-pressed={!!(isStart || isEnd)}
                className={`flex h-10 w-10 items-center justify-center rounded-full text-sm transition ${
                  isStart || isEnd
                    ? "bg-primary font-semibold text-white"
                    : disabled
                      ? "text-muted line-through"
                      : "hover:border hover:border-primary"
                }`}
              >
                {d.getDate()}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function nights(sel: Sel) {
  if (!sel.start || !sel.end) return 0;
  return Math.round((+sel.end - +sel.start) / 86400000);
}

const fmt = (d: Date) =>
  `${d.getDate()} ${MONTHS[d.getMonth()].slice(0, 3)} ${d.getFullYear()}`;

export default function Calendar({ city }: { city: string }) {
  const [offset, setOffset] = useState(0);
  const [sel, setSel] = useState<Sel>({
    start: new Date(2026, 9, 18),
    end: new Date(2026, 9, 23),
  });

  const base = new Date(2026, 9 + offset, 1);
  const leftY = base.getFullYear();
  const leftM = base.getMonth();
  const right = new Date(leftY, leftM + 1, 1);

  function pick(d: Date) {
    setSel((s) => {
      if (!s.start || (s.start && s.end)) return { start: d, end: null };
      if (d < s.start) return { start: d, end: null };
      return { start: s.start, end: d };
    });
  }

  const n = nights(sel);

  return (
    <div>
      <h2 className="text-h2 font-semibold">
        {n > 0 ? `${n} nights in ${city}` : `Select dates`}
      </h2>
      <p className="mt-1 text-sm text-secondary">
        {sel.start && sel.end
          ? `${fmt(sel.start)} - ${fmt(sel.end)}`
          : "Add your travel dates for exact pricing"}
      </p>

      <div className="relative mt-6 flex gap-12">
        <button
          onClick={() => setOffset((o) => o - 1)}
          aria-label="Previous month"
          className="absolute -top-1 left-0 rounded-full p-2 hover:bg-panel focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
        >
          <ChevronLeft size={18} />
        </button>
        <button
          onClick={() => setOffset((o) => o + 1)}
          aria-label="Next month"
          className="absolute -top-1 right-0 rounded-full p-2 hover:bg-panel focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
        >
          <ChevronRight size={18} />
        </button>
        <Month year={leftY} month={leftM} sel={sel} onPick={pick} />
        <Month year={right.getFullYear()} month={right.getMonth()} sel={sel} onPick={pick} />
      </div>

      <div className="mt-4 flex items-center justify-between">
        <button aria-label="Switch to text date input" className="rounded-lg border border-border p-2 hover:bg-panel">
          <Keyboard size={16} />
        </button>
        <button
          onClick={() => setSel({ start: null, end: null })}
          className="font-semibold underline"
        >
          Clear dates
        </button>
      </div>
    </div>
  );
}
