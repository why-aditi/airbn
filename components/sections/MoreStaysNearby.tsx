"use client";

import { useLayoutEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import type { NearbyListing } from "@/lib/types";

const PER_PAGE = 5;
const GAP = 20; // gap-5 = 1.25rem @16px

export default function MoreStaysNearby({ items }: { items: NearbyListing[] }) {
  const [page, setPage] = useState(0);
  const [width, setWidth] = useState(0);
  const wrapRef = useRef<HTMLDivElement>(null);

  // Measure the viewport width so cards size to exactly 5-across and the strip
  // translates in real pixels.
  useLayoutEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setWidth(el.clientWidth));
    ro.observe(el);
    setWidth(el.clientWidth);
    return () => ro.disconnect();
  }, []);

  const totalPages = Math.max(1, Math.ceil(items.length / PER_PAGE));
  // Right-align the last page so it stays full; the strip just slides fewer cards.
  const start = Math.min(page * PER_PAGE, Math.max(0, items.length - PER_PAGE));

  const cardW = width ? (width - (PER_PAGE - 1) * GAP) / PER_PAGE : 0;
  const step = cardW + GAP;

  return (
    <section className="border-t border-border-light pt-12">
      <div className="flex items-center justify-between">
        <h2 className="text-h2 font-semibold">More stays nearby</h2>
        <div className="flex items-center gap-3">
          <span className="text-sm text-secondary">
            {page + 1} / {totalPages}
          </span>
          <button
            onClick={() => setPage((p) => Math.max(0, p - 1))}
            disabled={page === 0}
            aria-label="Previous stays"
            className="rounded-full border border-border p-2 disabled:opacity-30 hover:bg-panel"
          >
            <ChevronLeft size={16} />
          </button>
          <button
            onClick={() => setPage((p) => Math.min(totalPages - 1, p + 1))}
            disabled={page >= totalPages - 1}
            aria-label="Next stays"
            className="rounded-full border border-border p-2 disabled:opacity-30 hover:bg-panel"
          >
            <ChevronRight size={16} />
          </button>
        </div>
      </div>

      {/* One continuous strip of all cards; changing page translates it left/right. */}
      <div ref={wrapRef} className="mt-6 overflow-hidden">
        <motion.div
          className="flex gap-5"
          animate={{ x: -start * step }}
          transition={{ duration: 0.5, ease: [0.32, 0, 0.24, 1] }}
        >
          {items.map((n) => (
            <a key={n.id} href="#" style={{ width: cardW }} className="group block shrink-0">
              <div className="relative aspect-square overflow-hidden rounded-card">
                <Image src={n.src} alt={n.title} fill sizes="220px" className="object-cover transition group-hover:scale-105" />
              </div>
              <div className="mt-2 flex items-start justify-between gap-2">
                <p className="line-clamp-2 text-sm font-medium">{n.title}</p>
              </div>
              <div className="mt-1 flex items-center justify-between text-sm">
                <span className="font-semibold">{n.price}</span>
                <span className="flex items-center gap-1 text-secondary">
                  <Star size={12} className="fill-primary text-primary" /> {Number.isInteger(n.rating) ? n.rating.toFixed(1) : n.rating}
                </span>
              </div>
            </a>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
