"use client";

import { X } from "lucide-react";
import type { Amenity } from "@/lib/types";
import Overlay from "./Overlay";

const GROUPS: { title: string; items: string[] }[] = [
  { title: "Bathroom", items: ["Hairdryer", "Cleaning products", "Shampoo", "Hot water", "Shower gel"] },
  { title: "Bedroom and laundry", items: ["Washing machine", "Hangers", "Bed linen", "Room-darkening blinds", "Iron", "Clothes storage", "Cot"] },
  { title: "Entertainment", items: ["TV"] },
  { title: "Family", items: ["Cot"] },
  { title: "Heating and cooling", items: ["Air conditioning", "Ceiling fan"] },
  { title: "Home safety", items: ["Exterior security cameras on property", "Carbon monoxide alarm", "Smoke alarm"] },
  { title: "Internet and office", items: ["Wifi", "Dedicated workspace"] },
  { title: "Kitchen and dining", items: ["Kitchen", "Fridge", "Freezer", "Microwave", "Cooking basics", "Crockery and cutlery", "Kettle", "Coffee", "Wine glasses", "Toaster", "Blender", "Cooker"] },
  { title: "Location features", items: ["Private entrance"] },
  { title: "Outdoor", items: ["Patio or balcony", "Outdoor dining area"] },
  { title: "Parking and facilities", items: ["Free parking on premises", "Pool", "Hot tub", "Gym"] },
  { title: "Services", items: ["Pets allowed", "Cleaning available during stay", "Long-term stays allowed", "Self check-in"] },
];

// Struck through on the listing — present in the category but not offered.
const UNAVAILABLE = new Set(["Carbon monoxide alarm", "Smoke alarm"]);

function Row({ label, available }: { label: string; available: boolean }) {
  return (
    <li
      className={`flex items-center gap-4 border-b border-border-light py-4 ${
        available ? "" : "text-secondary line-through"
      }`}
    >
      <span>{label}</span>
    </li>
  );
}

export default function AmenitiesModal({
  open,
  onClose,
  total,
}: {
  open: boolean;
  onClose: () => void;
  amenities: Amenity[];
  total: number;
}) {
  return (
    <Overlay
      open={open}
      onClose={onClose}
      label={`What this place offers — all ${total} amenities`}
      backdropClassName="bg-black/40"
      className="flex min-h-screen items-start justify-center p-6"
    >
      <div className="mt-12 w-full max-w-[720px] rounded-card bg-white shadow-card">
        <div className="flex items-center justify-between px-6 py-4">
          <button
            onClick={onClose}
            aria-label="Close"
            className="rounded-full p-2 hover:bg-panel focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
          >
            <X size={20} />
          </button>
        </div>
        <div className="max-h-[70vh] overflow-y-auto px-8 pb-10">
          <h2 className="text-h2 font-semibold">What this place offers</h2>

          {GROUPS.map(({ title, items }) => (
            <div key={title} className="mt-8">
              <h3 className="text-lg font-semibold">{title}</h3>
              <ul>
                {items.map((label) => (
                  <Row key={label} label={label} available={!UNAVAILABLE.has(label)} />
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </Overlay>
  );
}
