# Phase 6 — QA Spec-Diff Pass

Section-by-section comparison of the clone against `docs/reference-spec.md`.
Checked visually at 1440px (see `scripts/shoot.mjs` output) and behaviourally
(`scripts/keyboard.mjs`). "Match" = layout + content + behaviour align with the
spec bullet.

| # | Section | Match | Delta / Notes | Fixed |
|---|---------|:-----:|---------------|:-----:|
| 1 | Top nav | Y | Logo, 3-segment search pill, Become a host, globe, menu, bottom divider. | — |
| 2 | Title block | Y | H1 + Share/Save icon buttons, right-aligned. | — |
| 3 | Hero photo grid | Y | 1 large + 2×2, 8px gaps, 12px radius, "Show all photos" pill bottom-right; any photo opens Photo Tour. | — |
| 4 | Sticky sub-nav | Y | Appears past hero; scroll-spy underline via IntersectionObserver; condensed price/rating + Reserve. | — |
| 5 | Listing summary | Y | H2 + guests·bedrooms·beds·bathrooms meta. | — |
| 6 | Guest favourite badge | Y | Laurel/award icon, blurb, rating + 5 stars, divider, review count. | — |
| 7 | Host summary row | Y | Avatar (initial), "Hosted by …", "2 years hosting". | — |
| 8 | Highlights strip | Y | 3 icon+title+body rows (Outdoor entertainment / Staying cool / Self check-in). | — |
| 9 | Translation banner | Y | Gray panel + "Show original". | — |
| 10 | Description | Y | Emoji copy, clamped to 4 lines, "Show more" animates open in place → "Show less". | — |
| 11 | Where you'll sleep | Y | 2 cards (Bedroom / Living room) with captions. | — |
| 12 | Amenities | Y | 2-col list; CO + smoke alarm struck through; "Show all 50 amenities" → modal. | — |
| 13 | Calendar | Y | Two-month Oct/Nov 2026, prev/next, filled endpoints + gray range fill, Nov 18–21 muted, Clear dates. | — |
| 14 | Reviews headline | Y | Big 4.95 flanked by laurels, Guest favourite, How reviews work, overall histogram + 6 categories. | — |
| 15 | Review pill row | Y | Scrollable filter pills (icon+label+count). | — |
| 16 | Review cards | Y | 2-col grid, initial avatars, tenure, stars, date, long-text "Show more", "Show all 19 reviews" pill. | — |
| 17 | Where you'll be | Y | Inline-SVG stylized map (water/land/grid/circles/house pin, search + zoom), "Exact location…", Neighbourhood highlights. | — |
| 18 | Meet your host | Y | Host card + verified badge, 3 stats, Co-Hosts grid, Host details, Message host, safety notice. | — |
| 19 | Things to know | Y | 3 columns (Cancellation / House rules / Safety) each + Learn more. | — |
| 20 | More stays nearby | Y | "1 / 2" counter + prev/next arrows, row of 5 cards (photo, title, price + rating). | — |
| S | Sticky booking widget | Y | Promo + Claim, price + nights, check-in/out/guests group, free-cancellation bar, gradient Reserve, "won't be charged", Report listing. | — |
| PT | Photo Tour | Y | Top bar, category strip (8 + Additional), two-col non-sticky body, large/pair pattern, square corners, thumb smooth-scroll, photo→Lightbox. | — |
| LB | Lightbox | Y | White backdrop, grid icon + room name + "N of 41" + close, viewport-edge outline arrows, ←/→ (disable+dim at ends), Esc restores focus, focus trap. | — |

## Deliberate deviations (justified, not defects)

| Area | Reference | Clone | Why |
|------|-----------|-------|-----|
| Photo count | 43 real photos | 41 photos | Only 41 asset files were provided; Lightbox counter reads "N of 41" consistently. Intentional. |
| Per-room amenity lists (Photo Tour left column) | Real per-room lists | Composed from the listing's amenities | The audit noted these lists exist but didn't capture each room's exact text. Best-effort, flagged in README. |
| "50 amenities" modal contents | Full 50-item modal | 10 captured inline + grouped plausible extras to reach ~50 | Audit only captured the 10 inline amenities. |
| Review count | 19 reviews | 6 review cards shown; "Show all 19 reviews" | Audit captured 6 reviewer names; header count kept at 19 per spec. |
| Review-pill filter logic | Unconfirmed | Best-effort text-match filter, falls back to all | Reference filter behaviour not captured. |
| Booking-widget un-stick point | "near the footer" | Un-sticks when the content+sidebar grid ends (before Reviews/Location) | Exact pixel point not captured; approximated at the natural grid boundary. |
| Unavailable-amenity colour | Light gray (#B0B0B0) | Darkened to #6A6A6A + line-through | #B0B0B0 fails WCAG AA (2.16:1); line-through still conveys "unavailable". a11y fix. |
| Open/close + crossfade timing | Not captured | 150–200ms crossfade default | No motion capture; spec's stated default. |
| Map | Flat illustration | Hand-drawn inline SVG | Matches the spec's "not real map tiles". |

## Re-run after fixes
- axe-core: **6 → 0** violation nodes across all three views (`scripts/a11y.mjs`).
- Keyboard walkthrough: **8/8 PASS** (`scripts/keyboard.mjs`) — open from keyboard, Esc close + focus restore on both overlays, ←/→ counter, prev disabled at first photo.
- `npm run build`: clean; `/` dynamic, `/api/listing` static.
