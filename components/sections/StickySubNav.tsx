"use client";

import { useEffect, useState } from "react";
import { Star } from "lucide-react";
import { useDates } from "@/components/DatesProvider";

const TABS = [
  { id: "photos", label: "Photos" },
  { id: "amenities", label: "Amenities" },
  { id: "reviews", label: "Reviews" },
  { id: "location", label: "Location" },
];

export default function StickySubNav({
  price,
  rating,
  reviewCount,
}: {
  price: string;
  rating: number;
  reviewCount: number;
}) {
  const { nights } = useDates();
  const [visible, setVisible] = useState(false);
  const [active, setActive] = useState("photos");

  // Appear once the hero photo collage has scrolled off the top.
  useEffect(() => {
    const hero = document.getElementById("photos");
    const onScroll = () => setVisible(!!hero && hero.getBoundingClientRect().bottom <= 0);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Scroll-spy: active tab follows the section actually in view.
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActive(e.target.id);
        }
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 },
    );
    TABS.forEach((t) => {
      const el = document.getElementById(t.id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);

  return (
    <nav
      className={`fixed inset-x-0 top-0 z-20 h-[66px] border-b border-border-light bg-white transition-transform duration-300 ${
        visible ? "translate-y-0" : "pointer-events-none -translate-y-full"
      }`}
    >
      <div className="mx-auto flex h-full max-w-content items-center justify-between px-6">
        <ul className="flex h-full gap-8">
          {TABS.map((t) => (
            <li key={t.id} className="flex">
              <a
                href={`#${t.id}`}
                className={`inline-flex h-full items-center border-b-2 text-base font-medium text-primary transition ${
                  active === t.id ? "border-primary" : "border-transparent"
                }`}
              >
                {t.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-4">
          <div className="text-right text-sm">
            <div className="font-semibold">
              {price}
              {nights > 0 && <span className="font-normal text-secondary"> for {nights} nights</span>}
            </div>
            <div className="flex items-center justify-end gap-1 text-secondary">
              <Star size={12} className="fill-primary text-primary" /> {rating} · {reviewCount} reviews
            </div>
          </div>
          <a
            href="#booking"
            className="cta-gradient rounded-full px-5 py-2.5 text-sm font-semibold text-white"
          >
            Reserve
          </a>
        </div>
      </div>
    </nav>
  );
}
