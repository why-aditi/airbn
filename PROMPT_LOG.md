# PROMPT_LOG

Phase-by-phase record of the build (Phases 0–9, then the refinement pass);
this log summarises the prompt for each phase and what the agent produced.
Two stack realities were surfaced
before building: the scaffold is **Next.js 16 + Tailwind v4** (the brief assumed
Next 14 + Tailwind v3), and 41 real listing photos were already present in
`assets/`.

---

## Phase 0 — Project Brief
**Prompt:** Build a pixel/behaviour-faithful desktop clone (Listing Page, Photo
Tour, Lightbox) with Next.js + TS + Tailwind + Framer Motion + lucide-react + a
Node API route; build from the audit, don't scrape source/assets.
**Response:** Confirmed scope. Flagged two spec-vs-stack mismatches: tokens must
live in Tailwind v4 `@theme` (no `tailwind.config.js`), and Next 16 changes the
data-fetch pattern (async request APIs, uncached fetch, absolute-URL self-fetch).

## Phase 1 — Confirm & Scaffold
**Prompt:** Restate the Photo-Tour grouping rule + Lightbox header, then scaffold
tokens, `lib/types.ts`, `lib/listing-data.ts` (real copy), the API route, and a
placeholder-image generator; show a component inventory.
**Response:**
- Photo-Tour rule: per room, first photo full-width ("large"), next two as a
  2-up pair, repeating in groups of 3; square corners. Lightbox header: grid
  icon (left) · current room name (center) · "N of 41" + close (right).
- Encoded all tokens in `app/globals.css @theme` + keyframes
  (fadeIn/fadeInUp/crossfade/scaleIn).
- `lib/types.ts` (Listing/Room/Photo/Review/NearbyListing/Host/…),
  `lib/listing-data.ts` with the captured copy and 41 photos mapped across 9
  Photo-Tour rooms; flat `photos` + grouped `rooms`.
- `app/api/listing/route.ts` (`GET`, `force-static`); `app/page.tsx`
  (`force-dynamic`) fetches it via absolute URL from `headers()`.
- **Skipped** the placeholder-image generator — the 41 real photos replace it.
- Component inventory: one file per section + `Overlay`, `PhotoTourOverlay`,
  `Lightbox`, `AmenitiesModal`, `GalleryProvider`, and `ui/*` primitives.
- Verified: dev server boots, `/api/listing` returns JSON, page SSRs the title.

## Phase 2 — Listing Page (section by section)
**Prompt:** Build the 20 sections in order; get behaviours right (scroll-spy
sub-nav, un-sticking booking widget, animated Show-more, amenities modal,
two-month range calendar, review-pill filter).
**Response:** Built all 20 sections + sticky booking widget. Scroll-spy via
`IntersectionObserver`; booking widget sticky within the content grid, un-sticks
at the grid boundary; Description height-animates; Amenities opens a modal;
hand-rolled two-month range calendar (native `Date`, filled endpoints + gray
range fill + muted dates + Clear); review pills filter cards. 1440px screenshot
confirmed the full page matches the spec order. Fixed one SSR bug (`Overlay`
referenced `document` during render → guarded with a mounted flag). `tsc` clean.

## Phase 3 — Photo Tour
**Prompt:** Build `PhotoTourOverlay` on the shared `Overlay`; top bar, category
strip, two-column non-sticky body with the large/pair pattern, square corners,
thumb→smooth-scroll, photo→Lightbox at global index, Esc restores focus.
**Response:** Implemented as specified. Screenshot confirmed the top bar,
8-thumb + "Additional photos" strip, and two-column body.

## Phase 4 — Lightbox
**Prompt:** White backdrop, distinct top bar, viewport-edge outline arrows,
←/→ (disable+dim at ends), Esc restores focus, focus trap, preload adjacent,
crossfade.
**Response:** Implemented; screenshot shows white backdrop, grid icon, "Living
room 1", "1 of 41", dimmed prev arrow at the first photo. Adjacent photos
preloaded; 180ms crossfade.

## Phase 5 — Motion, Interaction & Accessibility
**Prompt:** Token animations, `prefers-reduced-motion`, full keyboard
walkthrough, ARIA roles/labels/alt, run axe-core and record before/after.
**Response:** axe-core (`scripts/a11y.mjs`) **6 → 0** violation nodes (all
color-contrast on struck-through amenities → darkened to AA-passing gray).
Keyboard walkthrough (`scripts/keyboard.mjs`) **8/8 PASS**. Found + fixed a real
stacking bug: both overlays listened for Esc, so Esc closed both — added an
`active` flag so the covered overlay goes inert.

## Phase 6 — QA Spec-Diff
**Prompt:** Re-read the spec section by section; produce a Match/Delta/Fixed
table; fix or justify every miss.
**Response:** `QA-DIFF.md` — all 20 sections + Photo Tour + Lightbox Match=Y;
deviations enumerated and justified (41 vs 43 photos, composed amenity lists,
un-stick approximation, etc.).

## Phase 7 — Sub-agents & Skill Config
**Prompt:** Ship `.claude/agents/{component-builder,a11y-reviewer,pixel-diff-qa}.md`
and `CLAUDE.md`.
**Response:** All four written (agent files verbatim from the brief; `CLAUDE.md`
adapted to the real stack — Tailwind v4 `@theme`, the force-dynamic fetch, the
overlay `active` rule — and keeps the `@AGENTS.md` Next-16 warning).

## Phase 8 — Architecture Diagram
**Prompt:** Production-scale marketplace diagram (edge/CDN, SOA services, storage,
search via CDC, async, multi-region CI/CD) with labeled flows for view/search/book.
**Response:** `architecture.html` (self-contained) rendered to `architecture.png`
via Playwright (`scripts/diagram.mjs`), with the three labeled data-flow callouts.

## Phase 9 — Packaging
**Prompt:** README with deviations + axe counts; confirm deliverables committed;
PROMPT_LOG; zip excluding node_modules/.next.
**Response:** `README.md`, this `PROMPT_LOG.md`, and a zip of the repo (built via
PowerShell `Compress-Archive`, excluding `node_modules`/`.next`).

## Phase 10 — Owner-Driven Refinement Pass (2026-07)
**Prompt(s):** ~50 rapid iterations against the deployed reference
(screenshots + pasted SVGs/assets as ground truth): "the sizing and spacing is
different", "make navbar exactly like img 2", nav/sub-nav stickiness rules,
exact amenity/category/things-to-know icon SVGs, real host/co-host/reviewer
photos, per-room photo mapping for all 9 tour sections, carousel + tour
behaviours, URL sync.
**Response (each verified with a Playwright screenshot before acceptance):**
- **Layout:** one root `font-size` knob for global scale; `--container-content`
  widened; nav fixed at 88.8px/`0 80px` with a 48px centered search pill;
  top nav scrolls away while a 66px sub-nav slides down once the hero collage
  exits; sticky booking sidebar with the promo split into its own card.
- **Assets:** owner laurels, five exact Airbnb category glyphs, three
  highlight glyphs, things-to-know + lightbox icons; Montserrat via
  `next/font`; host/co-host/reviewer photos with tinted-initial fallbacks.
- **Data:** exact 12-category amenities modal (44 items, alarms struck
  through), owner photo lists for every tour room (43 photos incl. repeats —
  ids became position-based to allow this), curated `heroPhotos`, page-2
  nearby stays, single-line neighbourhood copy.
- **Behaviour:** single-strip carousel (one track translated in px — no
  double-strip overlap), sticky per-room tour headings, hero click → room
  section jump, Airbnb-style `?modal=…&modalItem=…` URL sync with deep-link
  restore, global pointer-cursor fix for Tailwind v4's preflight.
- **Process notes:** two stale-Turbopack incidents (font + cursor changes not
  served) were diagnosed by grepping the served CSS and fixed with a cache
  clear + restart; duplicate/ambiguous owner SVGs were flagged back instead of
  guessed at (Location category, original House-rules glyph).
