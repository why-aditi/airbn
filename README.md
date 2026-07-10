# Airbnb Listing Page Clone

A desktop-only, behaviour-faithful clone of a reference Airbnb listing page,
built from a visual/content audit (not from the reference site's source). Three
views: **Listing Page**, **Photo Tour** (full-screen gallery), and **Lightbox**
(single-photo viewer with keyboard ←/→).

## Stack
- **Next.js 16** (App Router) + **TypeScript**
- **Tailwind CSS v4** — design tokens encoded in the `@theme` block of
  `app/globals.css` (Tailwind v4 has no `tailwind.config.js`)
- **Framer Motion** — overlay transitions, description expand, lightbox
  crossfade, "More stays nearby" strip carousel
- **lucide-react** + exact SVG glyphs supplied by the owner (laurels,
  highlights, rating categories, things-to-know)
- **Montserrat** via `next/font/google` (self-hosted, zero runtime fetches)
- **Node.js API route** (`app/api/listing/route.ts`) serving the listing JSON,
  fetched by the page over HTTP for a real client/server boundary

## Run
```bash
npm install
npm run dev        # http://localhost:3000
# API:  http://localhost:3000/api/listing
npm run build      # production build
```

Verification / QA scripts (dev server must be running):
```bash
node scripts/shoot.mjs <out-dir>   # 1440px screenshots of all 3 views
node scripts/a11y.mjs              # axe-core scan of all 3 views
node scripts/keyboard.mjs         # keyboard/focus walkthrough (mouse-free)
node scripts/diagram.mjs          # render architecture.html → architecture.png
```

## Architecture
- `lib/listing-data.ts` — the static dataset + `getListing()`. `ROOM_SPEC`
  pins each Photo-Tour room to an exact owner-supplied photo list (a room may
  repeat a photo); the flat `photos` array is derived from it and backs the
  Lightbox's global "N of 43" counter. `heroPhotos` curates the 5-photo hero
  grid independently of tour order.
- `app/api/listing/route.ts` — `GET` returning the JSON (`force-static`).
- `app/page.tsx` — Server Component (`force-dynamic`) that fetches `/api/listing`
  via an absolute URL built from `headers()` (`lib/fetch-listing.ts`), then
  renders the 20 sections. Interactive pieces are `"use client"` children.
- `components/overlays/Overlay.tsx` — shared portal + focus-trap + Esc +
  scroll-lock primitive backing Photo Tour, Lightbox, and the Amenities modal.
  Stacked overlays: the covered one gets `active={false}` so only the topmost
  handles Esc/Tab.
- `components/GalleryProvider.tsx` — owns overlay state + the flat photo list so
  Photo Tour ↔ Lightbox stay in sync on a single global index. Mirrors overlay
  state into the URL Airbnb-style (`?modal=PHOTO_TOUR_SCROLLABLE&modalItem=<i>`)
  and restores it on load, so tour/photo views are deep-linkable. Hero-grid
  clicks open the tour jumped to that photo's room section.

See `architecture.png` for the production-scale marketplace diagram (source:
`architecture.html`).

## Accessibility (Phase 5)
`@axe-core/playwright`, WCAG 2.1 A/AA, across all three views:

| | Listing | Photo Tour | Lightbox | Total |
|--|--|--|--|--|
| **Before** | 2 | 2 | 2 | **6** |
| **After** | 0 | 0 | 0 | **0** |

All six were `color-contrast` on the struck-through unavailable amenities
(#B0B0B0, 2.16:1) — darkened to #6A6A6A (5.4:1); line-through still conveys
"unavailable". Keyboard walkthrough (`scripts/keyboard.mjs`): **8/8 PASS**
(open-from-keyboard, Esc-close + focus-restore on both overlays, ←/→ counter,
prev disabled at first photo). `prefers-reduced-motion` respected in
`globals.css`.