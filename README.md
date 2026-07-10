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

## Refinement pass (2026-07)
After the phased build, the owner drove a screenshot-by-screenshot matching
session against the live reference. Every change below was verified with
Playwright screenshots at matched viewports before being accepted:
- Real assets wired in: owner laurel SVGs + exact Airbnb icon paths
  (highlights, rating categories, things-to-know, lightbox grid), host/co-host/
  reviewer photos, Montserrat type, `#222` ink.
- Owner-specified photo→room mapping for all 9 tour sections (43 photos incl.
  deliberate repeats), curated hero grid, per-room amenity captions, and the
  exact 12-category amenities modal (44 items, CO/smoke alarms struck through).
- Behaviour tuned to reference: non-sticky top nav with a slide-down 66px
  sub-nav keyed to the hero's bottom edge, sticky per-room tour headings,
  single-strip nearby-stays carousel, URL-synced overlays, pointer cursors
  (a Tailwind v4 preflight regression), fade-out description clamp.

## Deviations from the reference (intentional)
- **Photos:** uses the listing's **own photos** (placed locally in
  `public/photos/`, not fetched/scraped at runtime) rather than generated
  placeholders; rooms follow the owner's exact per-room lists (43 photos,
  duplicates included by request). The Phase-1 placeholder-image generator was
  therefore skipped.
- **6 review cards** shown (audit captured 6 names); header keeps the spec's
  "19 reviews".
- **Review-pill filter** is a best-effort text match (reference logic unconfirmed).
- **Booking-widget un-stick point:** un-sticks where the content+sidebar grid
  ends (before Reviews/Location) — the natural boundary; exact pixel not captured.
- **Lightbox crossfade** 150–200ms and **open/close transitions** use the spec's
  stated defaults (no motion capture available).
- **Tokens in `@theme`** (Tailwind v4) instead of `tailwind.config.js` (the
  brief assumed Tailwind v3); page uses Next 16 `force-dynamic` + absolute-URL
  self-fetch instead of the v14 pattern.

## Repo deliverables
- `docs/design-tokens.json`, `docs/reference-spec.md` — the confirmed spec (ground truth)
- `docs/prompt-playbook.md` — the reusable prompt sequence for the next clone
- `QA-DIFF.md` — Phase 6 spec-diff table
- `.claude/agents/*.md` + `CLAUDE.md`
- `architecture.png` (+ `architecture.html` source)
- `PROMPT_LOG.md`
