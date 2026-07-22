"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, Keyboard } from "lucide-react";
import { useDates, isDisabled, type Sel } from "@/components/DatesProvider";

// ponytail: hand-rolled two-month range picker on native Date — no date lib.
const WEEKDAYS = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];
const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

function sameDay(a: Date, b: Date) {
  return a.toDateString() === b.toDateString();
}

function Month({
  year,
  month,
  sel,
  maxEnd,
  onPick,
}: {
  year: number;
  month: number;
  sel: Sel;
  maxEnd: Date | null;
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
          // While picking a checkout, dates past the next blocked date are
          // unreachable (the range would span blocked nights).
          const disabled = isDisabled(d) || (maxEnd !== null && d > maxEnd);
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

const fmt = (d: Date) =>
  `${d.getDate()} ${MONTHS[d.getMonth()].slice(0, 3)} ${d.getFullYear()}`;

export default function Calendar({ city }: { city: string }) {
  const [offset, setOffset] = useState(0);
  const { sel, pick, clear, nights: n, maxEnd } = useDates();

  const base = new Date(2026, 9 + offset, 1);
  const leftY = base.getFullYear();
  const leftM = base.getMonth();
  const right = new Date(leftY, leftM + 1, 1);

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
        <Month year={leftY} month={leftM} sel={sel} maxEnd={maxEnd} onPick={pick} />
        <Month year={right.getFullYear()} month={right.getMonth()} sel={sel} maxEnd={maxEnd} onPick={pick} />
      </div>

      <div className="mt-4 flex items-center justify-between">
        <button aria-label="Switch to text date input" className="rounded-lg border border-border p-2 hover:bg-panel">
          <Keyboard size={16} />
        </button>
        <button
          onClick={clear}
          className="font-semibold underline"
        >
          Clear dates
        </button>
      </div>
    </div>
  );
}
