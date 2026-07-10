"use client";

import { useState } from "react";
import Icon from "../ui/Icon";
import Pill from "../ui/Pill";
import AmenitiesModal from "../overlays/AmenitiesModal";
import type { Amenity } from "@/lib/types";

export default function Amenities({
  amenities,
  total,
}: {
  amenities: Amenity[];
  total: number;
}) {
  const [open, setOpen] = useState(false);

  return (
    <div>
      <h2 className="text-h2 font-semibold">What this place offers</h2>
      <ul className="mt-6 grid grid-cols-2 gap-x-8 gap-y-4">
        {amenities.map((a) => (
          <li
            key={a.label}
            className={`flex items-center gap-4 text-base ${
              a.available ? "" : "text-secondary line-through"
            }`}
          >
            <Icon name={a.icon} size={24} className="shrink-0" />
            <span>{a.label}</span>
          </li>
        ))}
      </ul>
      <Pill className="mt-8" onClick={() => setOpen(true)}>
        Show all {total} amenities
      </Pill>
      <AmenitiesModal
        open={open}
        onClose={() => setOpen(false)}
        amenities={amenities}
        total={total}
      />
    </div>
  );
}
