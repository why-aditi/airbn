"use client";

import { useState } from "react";
import Avatar from "../ui/Avatar";
import Stars from "../ui/Stars";
import Pill from "../ui/Pill";
import ReviewPills from "./ReviewPills";
import type { Review, ReviewPill } from "@/lib/types";

function Card({ review }: { review: Review }) {
  const [open, setOpen] = useState(false);
  const long = review.text.length > 180;
  return (
    <div>
      <div className="flex items-center gap-3">
        <Avatar name={review.name} src={review.avatar} color={review.avatarColor} textColor={review.avatarTextColor} size={40} />
        <div>
          <div className="text-base font-semibold">{review.name}</div>
          <div className="text-xs text-secondary">{review.tenure}</div>
        </div>
      </div>
      <div className="mt-2 flex items-center gap-2 text-xs text-secondary">
        <Stars count={review.rating} size={11} />
        <span>·</span>
        <span>{review.date}</span>
      </div>
      <p className={`mt-2 text-sm leading-relaxed ${!open && long ? "line-clamp-3" : ""}`}>
        {review.text}
      </p>
      {long && (
        <button onClick={() => setOpen((o) => !o)} className="mt-1 text-sm font-semibold underline">
          {open ? "Show less" : "Show more"}
        </button>
      )}
    </div>
  );
}

export default function ReviewCards({
  reviews,
  pills,
  total,
}: {
  reviews: Review[];
  pills: ReviewPill[];
  total: number;
}) {
  const [active, setActive] = useState<string | null>(null);

  // Best-effort filter (reference logic unconfirmed): match pill label against
  // review text; empty result falls back to all.
  const filtered = active
    ? reviews.filter((r) => r.text.toLowerCase().includes(active.toLowerCase()))
    : reviews;
  const shown = filtered.length ? filtered : reviews;

  return (
    <div id="reviews" className="scroll-mt-20">
      <ReviewPills pills={pills} active={active} onSelect={setActive} />
      <div className="mt-8 grid grid-cols-2 gap-x-16 gap-y-8">
        {shown.map((r) => (
          <Card key={r.id} review={r} />
        ))}
      </div>
      <Pill className="mt-8">Show all {total} reviews</Pill>
    </div>
  );
}
