import Image from "next/image";
import type { Room } from "@/lib/types";

const CARDS = [
  { key: "bedroom", label: "Bedroom", caption: "1 double bed" },
  { key: "living-room-1", label: "Living room", caption: "1 sofa" },
];

export default function WhereYoullSleep({ rooms }: { rooms: Room[] }) {
  return (
    <div>
      <h2 className="text-h2 font-semibold">Where you&rsquo;ll sleep</h2>
      <div className="mt-6 grid grid-cols-2 gap-6">
        {CARDS.map((c) => {
          const room = rooms.find((r) => r.key === c.key);
          const src = room?.photos[0].src ?? "";
          return (
            <div key={c.key}>
              <div className="relative aspect-[4/3] overflow-hidden rounded-card">
                <Image src={src} alt={c.label} fill sizes="540px" className="object-cover" />
              </div>
              <div className="mt-3 text-base font-semibold">{c.label}</div>
              <div className="text-sm text-secondary">{c.caption}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
