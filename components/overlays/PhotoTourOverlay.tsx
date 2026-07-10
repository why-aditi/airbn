"use client";

import Image from "next/image";
import { ChevronLeft, Share, Heart } from "lucide-react";
import type { Photo, Room } from "@/lib/types";
import Overlay from "./Overlay";

// Global index of a photo within the flat list (rooms flatMap === photos).
function globalIndex(photos: Photo[], id: string) {
  return photos.findIndex((p) => p.id === id);
}

// Render one room's photos in the confirmed pattern: large, pair, large, pair…
// (groups of 3), square-cornered.
function RoomPhotos({
  room,
  photos,
  onOpenPhoto,
}: {
  room: Room;
  photos: Photo[];
  onOpenPhoto: (i: number) => void;
}) {
  const blocks: React.ReactNode[] = [];
  const items = room.photos;
  let i = 0;
  let k = 0;
  const tile = (p: Photo, big: boolean) => (
    <button
      key={p.id}
      onClick={() => onOpenPhoto(globalIndex(photos, p.id))}
      className="group relative block w-full overflow-hidden rounded-card focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
      style={{ aspectRatio: big ? "16 / 10" : "16 / 11" }}
      aria-label={`Open ${p.alt}`}
    >
      <Image
        src={p.src}
        alt={p.alt}
        fill
        sizes="(max-width: 1440px) 60vw, 700px"
        className="object-cover transition group-hover:brightness-95"
      />
    </button>
  );
  // A 2-photo room renders as a single side-by-side pair (no lead photo).
  if (items.length === 2) {
    return <div className="grid grid-cols-2 gap-y-5 gap-x-4">{items.map((p) => tile(p, false))}</div>;
  }
  while (i < items.length) {
    // Exactly 2 left → render them side by side instead of large + lone half.
    if (items.length - i === 2) {
      blocks.push(
        <div key={`p${k}`} className="grid grid-cols-2 gap-y-5 gap-x-4">
          {items.slice(i).map((p) => tile(p, false))}
        </div>,
      );
      break;
    }
    blocks.push(<div key={`l${k}`}>{tile(items[i], true)}</div>);
    i++;
    if (i < items.length) {
      const pair = items.slice(i, i + 2);
      blocks.push(
        <div key={`p${k}`} className="grid grid-cols-2 gap-y-5 gap-x-4">
          {pair.map((p) => tile(p, false))}
        </div>,
      );
      i += 2;
    }
    k++;
  }
  return <div className="flex flex-col gap-5">{blocks}</div>;
}

export default function PhotoTourOverlay({
  open,
  rooms,
  photos,
  onClose,
  onOpenPhoto,
  active = true,
}: {
  open: boolean;
  rooms: Room[];
  photos: Photo[];
  onClose: () => void;
  onOpenPhoto: (i: number) => void;
  active?: boolean;
}) {
  function scrollTo(key: string) {
    document
      .getElementById(`tour-${key}`)
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <Overlay open={open} onClose={onClose} label="Photo tour" active={active}>
      {/* top bar */}
      <header className="sticky top-0 z-10 flex items-center justify-between border-b border-border-light bg-white/95 px-6 py-4 backdrop-blur">
        <button
          onClick={onClose}
          aria-label="Close photo tour"
          className="rounded-full p-2 hover:bg-panel focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
        >
          <ChevronLeft size={22} />
        </button>
        <h2 className="text-lg font-semibold">Photo tour</h2>
        <div className="flex items-center gap-2">
          <button aria-label="Share" className="rounded-full p-2 hover:bg-panel focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary">
            <Share size={18} />
          </button>
          <button aria-label="Save" className="rounded-full p-2 hover:bg-panel focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary">
            <Heart size={18} />
          </button>
        </div>
      </header>

      <div className="mx-auto max-w-content px-6 pb-24">
        {/* category strip */}
        {/* 8 columns: every room on row 1, "Additional photos" wraps to row 2 */}
        <div className="mx-auto grid max-w-[900px] grid-cols-8 gap-3 py-6">
          {rooms.map((r) => (
            <button
              key={r.key}
              onClick={() => scrollTo(r.key)}
              className="group w-full text-left focus-visible:outline-none"
            >
              <span className="relative block aspect-[106/100] w-full overflow-hidden rounded-thumb ring-1 ring-border-light group-hover:ring-primary group-focus-visible:ring-2 group-focus-visible:ring-primary">
                <Image src={r.photos[0].src} alt="" fill sizes="140px" className="object-cover" />
              </span>
              <span className="mt-1.5 block text-sm font-medium text-secondary">{r.name}</span>
            </button>
          ))}
        </div>

        {/* room-by-room body: two columns, non-sticky normal flow */}
        {rooms.map((r) => (
          <section
            key={r.key}
            id={`tour-${r.key}`}
            className="mx-auto grid max-w-[900px] scroll-mt-24 grid-cols-[38%_1fr] gap-10 py-3"
          >
            {/* self-start makes sticky work inside the stretched grid column:
                heading pins below the top bar while its photos scroll, then
                leaves with its section */}
            <div className="sticky top-24 self-start">
              <h3 className="text-room font-bold leading-tight">{r.name}</h3>
              <p className="mt-4 text-base leading-relaxed text-secondary">
                {r.amenities.join(" · ")}
              </p>
            </div>
            <div className="mx-auto w-full max-w-[480px]">
              <RoomPhotos room={r} photos={photos} onOpenPhoto={onOpenPhoto} />
            </div>
          </section>
        ))}
      </div>
    </Overlay>
  );
}
