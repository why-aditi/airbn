"use client";

import Icon from "../ui/Icon";
import type { ReviewPill } from "@/lib/types";

// Horizontally scrollable filter pills. Controlled by the parent.
export default function ReviewPills({
  pills,
  active,
  onSelect,
}: {
  pills: ReviewPill[];
  active: string | null;
  onSelect: (label: string | null) => void;
}) {
  return (
    <div className="flex gap-3 overflow-x-auto pb-2">
      {pills.map((p) => {
        const on = active === p.label;
        return (
          <button
            key={p.label}
            onClick={() => onSelect(on ? null : p.label)}
            aria-pressed={on}
            className={`flex shrink-0 items-center gap-2 rounded-full border px-4 py-2 text-sm transition ${
              on ? "border-primary bg-panel font-semibold" : "border-border hover:border-primary"
            }`}
          >
            <Icon name={p.icon} size={16} />
            {p.label}
            <span className="text-secondary">{p.count}</span>
          </button>
        );
      })}
    </div>
  );
}
