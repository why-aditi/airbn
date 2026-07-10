"use client";

import Image from "next/image";
import { Grip } from "lucide-react";
import type { Photo } from "@/lib/types";
import { useGallery } from "../GalleryProvider";

// 1 large photo (left) + 2×2 grid (right); any photo or the pill opens Photo Tour.
export default function HeroGrid({ photos }: { photos: Photo[] }) {
  const { openPhotoTour } = useGallery();
  const five = photos.slice(0, 5);

  const tile = (p: Photo, roundClass: string) => (
    <button
      key={p.id}
      // photo ids are `${roomKey}-${n}` — strip the position to get the room section
      onClick={() => openPhotoTour(p.id.replace(/-\d+$/, ""))}
      aria-label={`Open photo tour at ${p.room}`}
      className={`group relative block h-full w-full overflow-hidden ${roundClass} focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary`}
    >
      <Image
        src={p.src}
        alt={p.alt}
        fill
        sizes="(max-width: 1120px) 50vw, 560px"
        className="object-cover transition group-hover:brightness-95"
        priority
      />
    </button>
  );

  return (
    <div className="relative mt-6 grid h-[28.75rem] grid-cols-2 gap-2 overflow-hidden rounded-card">
      <div className="relative">{tile(five[0], "rounded-l-card")}</div>
      <div className="grid grid-cols-2 grid-rows-2 gap-2">
        {tile(five[1], "")}
        {tile(five[2], "rounded-tr-card")}
        {tile(five[3], "")}
        {tile(five[4], "rounded-br-card")}
      </div>

      <button
        onClick={() => openPhotoTour()}
        className="absolute bottom-4 right-4 flex items-center gap-2 rounded-lg border border-primary bg-white px-3 py-1.5 text-sm font-semibold shadow-card transition hover:bg-panel focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
      >
        <Grip size={14} /> Show all photos
      </button>
    </div>
  );
}
