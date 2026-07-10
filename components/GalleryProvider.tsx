"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import type { Listing } from "@/lib/types";
import PhotoTourOverlay from "./overlays/PhotoTourOverlay";
import Lightbox from "./overlays/Lightbox";

type GalleryCtx = {
  openPhotoTour: (roomKey?: string) => void;
  openLightbox: (globalIndex: number) => void;
  photoCount: number;
};

const Ctx = createContext<GalleryCtx | null>(null);

export function useGallery() {
  const v = useContext(Ctx);
  if (!v) throw new Error("useGallery must be used inside GalleryProvider");
  return v;
}

// Owns the single flat photo list + the two overlay states so the Lightbox
// counter is a global index and Photo Tour ↔ Lightbox share one source.
export default function GalleryProvider({
  listing,
  children,
}: {
  listing: Listing;
  children: ReactNode;
}) {
  const [tourOpen, setTourOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  // Reflect overlay state in the URL (Airbnb-style): ?modal=PHOTO_TOUR_SCROLLABLE
  // while the tour is open, plus &modalItem=<index> with a photo open.
  // Restore state from the URL on first load (deep link).
  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    if (q.get("modal") === "PHOTO_TOUR_SCROLLABLE") {
      setTourOpen(true);
      const item = q.get("modalItem");
      if (item !== null && !Number.isNaN(+item)) setLightboxIndex(+item);
    }
  }, []);
  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    if (tourOpen || lightboxIndex !== null) {
      q.set("modal", "PHOTO_TOUR_SCROLLABLE");
      if (lightboxIndex !== null) q.set("modalItem", String(lightboxIndex));
      else q.delete("modalItem");
    } else {
      q.delete("modal");
      q.delete("modalItem");
    }
    const qs = q.toString();
    window.history.replaceState(null, "", qs ? `?${qs}` : window.location.pathname);
  }, [tourOpen, lightboxIndex]);

  const value: GalleryCtx = {
    openPhotoTour: (roomKey) => {
      setTourOpen(true);
      if (roomKey) {
        // wait for the overlay to mount, then jump to the room's section
        setTimeout(() => {
          document.getElementById(`tour-${roomKey}`)?.scrollIntoView({ block: "start" });
        }, 100);
      }
    },
    openLightbox: (i) => setLightboxIndex(i),
    photoCount: listing.photos.length,
  };

  return (
    <Ctx.Provider value={value}>
      {children}
      <PhotoTourOverlay
        open={tourOpen}
        active={lightboxIndex === null}
        rooms={listing.rooms}
        photos={listing.photos}
        onClose={() => setTourOpen(false)}
        onOpenPhoto={(i) => setLightboxIndex(i)}
      />
      <Lightbox
        photos={listing.photos}
        index={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onIndexChange={setLightboxIndex}
        onBackToTour={() => {
          setLightboxIndex(null);
          setTourOpen(true);
        }}
      />
    </Ctx.Provider>
  );
}
