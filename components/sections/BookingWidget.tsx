"use client";

import { Tag, ChevronDown, Flag } from "lucide-react";
import type { Listing } from "@/lib/types";
import { useDates } from "@/components/DatesProvider";

const fmt = (d: Date | null) => (d ? d.toLocaleDateString("en-US") : "Add date");

export default function BookingWidget({ listing }: { listing: Listing }) {
  const { sel, nights } = useDates();
  return (
    <div id="booking" className="flex flex-col gap-6">
      {/* promo — its own card above the booking card */}
      <div className="flex items-center justify-between gap-3 rounded-card border border-border-light p-4 shadow-card">
        <span className="flex items-center gap-3 text-sm">
          <Tag size={20} className="shrink-0 text-success" />
          <span>
            Get 10% off your next stay.
            <br />
            <span className="font-semibold underline">Terms apply</span>
          </span>
        </span>
        <button className="rounded-lg bg-panel px-4 py-2 text-sm font-semibold hover:bg-border-light">Claim</button>
      </div>

      <div className="rounded-card border border-border-light p-6 shadow-card">
        {/* price */}
        <div className="mb-4">
          <span className="text-price font-semibold underline">{listing.price}</span>
          {nights > 0 && <span className="text-secondary"> for {nights} nights</span>}
        </div>

        {/* field group */}
        <div className="rounded-input border border-border">
          <div className="grid grid-cols-2">
            <div className="border-r border-border px-3 py-2">
              <div className="text-[10px] font-semibold uppercase">Check-in</div>
              <div className="text-sm">{fmt(sel.start)}</div>
            </div>
            <div className="px-3 py-2">
              <div className="text-[10px] font-semibold uppercase">Checkout</div>
              <div className="text-sm">{fmt(sel.end)}</div>
            </div>
          </div>
          <div className="flex items-center justify-between border-t border-border px-3 py-2">
            <div>
              <div className="text-[10px] font-semibold uppercase">Guests</div>
              <div className="text-sm">{listing.guests}</div>
            </div>
            <ChevronDown size={16} />
          </div>
        </div>

        {/* free cancellation */}
        <div className="my-4 rounded-lg bg-panel px-3 py-2 text-center text-sm text-secondary">
          Free cancellation before <span className="font-semibold text-primary">17 October</span>
        </div>

        <button className="cta-gradient w-full rounded-full py-3.5 text-base font-semibold text-white transition hover:brightness-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary">
          Reserve
        </button>
        <p className="mt-3 text-center text-sm text-secondary">You won&rsquo;t be charged yet</p>
      </div>

      <div className="text-center">
        <button className="inline-flex items-center gap-2 text-sm text-secondary underline">
          <Flag size={14} /> Report this listing
        </button>
      </div>
    </div>
  );
}
