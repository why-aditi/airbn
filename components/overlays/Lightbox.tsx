"use client";

import Image from "next/image";
import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Grip, X, ChevronLeft, ChevronRight } from "lucide-react";
import type { Photo } from "@/lib/types";
import Overlay from "./Overlay";

export default function Lightbox({
  photos,
  index,
  onClose,
  onIndexChange,
  onBackToTour,
}: {
  photos: Photo[];
  index: number | null;
  onClose: () => void;
  onIndexChange: (i: number) => void;
  onBackToTour: () => void;
}) {
  const open = index !== null;
  const atStart = index === 0;
  const atEnd = index === photos.length - 1;

  // Keyboard ← / → navigation (disable at ends per spec default).
  useEffect(() => {
    if (!open || index === null) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === "ArrowLeft" && !atStart) onIndexChange(index! - 1);
      if (e.key === "ArrowRight" && !atEnd) onIndexChange(index! + 1);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, index, atStart, atEnd, onIndexChange]);

  if (index === null) {
    return (
      <Overlay open={false} onClose={onClose} label="Photo viewer">
        <div />
      </Overlay>
    );
  }

  const photo = photos[index];
  // Preload adjacent photos so navigation feels instant.
  const preload = [photos[index - 1], photos[index + 1]].filter(Boolean);

  return (
    <Overlay open={open} onClose={onClose} label="Photo viewer" backdropClassName="bg-white">
      <div className="flex min-h-screen flex-col">
        {/* top bar — distinct from Photo Tour */}
        <header className="flex items-center justify-between px-6 py-4">
          <button
            onClick={onBackToTour}
            aria-label="Back to photo tour"
            className="rounded-full p-2 hover:bg-panel focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
          >
            <Grip size={20} />
          </button>
          <span className="text-sm font-medium">{photo.room}</span>
          <div className="flex items-center gap-4">
            <span className="text-sm text-secondary">
              {index + 1} of {photos.length}
            </span>
            <button
              onClick={onClose}
              aria-label="Close"
              className="rounded-full p-2 hover:bg-panel focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
            >
              <X size={20} />
            </button>
          </div>
        </header>

        {/* stage */}
        <div className="relative flex flex-1 items-center justify-center px-20 py-6">
          <button
            onClick={() => !atStart && onIndexChange(index - 1)}
            disabled={atStart}
            aria-label="Previous photo"
            className="absolute left-4 top-1/2 -translate-y-1/2 rounded-full border border-border bg-white p-3 transition hover:scale-105 disabled:opacity-30 disabled:hover:scale-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
          >
            <ChevronLeft size={22} />
          </button>

          <AnimatePresence mode="wait">
            <motion.div
              key={photo.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18, ease: "easeOut" }}
              className="relative h-[78vh] w-full max-w-[1100px]"
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                sizes="1100px"
                className="object-contain"
                priority
              />
            </motion.div>
          </AnimatePresence>

          <button
            onClick={() => !atEnd && onIndexChange(index + 1)}
            disabled={atEnd}
            aria-label="Next photo"
            className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full border border-border bg-white p-3 transition hover:scale-105 disabled:opacity-30 disabled:hover:scale-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
          >
            <ChevronRight size={22} />
          </button>
        </div>
      </div>

      {/* hidden preloads */}
      <div className="hidden">
        {preload.map((p) => (
          <Image key={p.id} src={p.src} alt="" width={1} height={1} />
        ))}
      </div>
    </Overlay>
  );
}
