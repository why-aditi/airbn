# Reference Spec

The confirmed spec for all three views — Listing Page, Photo Tour, Lightbox —
verified against the live reference with devtools numbers, exact SVGs/assets,
and matched-viewport Playwright screenshots. Companion file:
`design-tokens.json`. Treat both as ground truth.

---

## 1. Top Nav (NOT sticky — scrolls away with the page)
- Bar: 88.8px tall, full-width, `0 80px` padding, thin bottom divider.
  Fixed px — deliberately immune to the root scale knob.
- Left: Airbnb wordmark logo (pink), 34px tall.
- Center: pill-shaped search bar, **absolutely centered** in the bar
  (independent of the side clusters), 48px tall: 48×48
  house image + "Anywhere" | "Anytime" | "Add guests" segments (16px
  semibold/secondary) capped by a 32×32 pink circular search button.
- Right: "Become a host" text link + two **equal gray circular buttons**
  (globe, hamburger) — no avatar, no bordered menu pill.

## 2. Title Block
- H1: **"Romantic Jacuzzi 1BHK Candolim | Mirashya UG10"**
- Right-aligned, same row: "Share" (share/upload icon) and "Save" (heart
  outline icon), plain text buttons, no visible border.

## 3. Hero Photo Grid
- 1 large photo (left) + 2×2 grid of 4 photos (right). 8px gaps, 12px radius.
- "Show all photos" pill button (grid icon + label) overlaid bottom-right of
  the bottom-right thumbnail — opens Photo Tour at the top. Clicking any of
  the 5 photos opens the tour **jumped to that photo's room section**.
  The 5 photos are curated via `listing.heroPhotos`:
  LR2 #4 (large), LR2 #1, Bedroom #1, LR2 #2, Exterior #4.

## 4. Sticky Sub-nav (the ONLY pinned bar on the page)
- 66px tall, `position: fixed`, **slides down from the
  top** (pure translate, no fade — "not out of thin air") once the hero
  collage (`#photos`) scrolls fully off; slides back up on return.
- Inner container matches the page's centered `max-w-content` (tabs align
  with the listing content, not the nav's 80px edge).
- Left: tabs **Photos | Amenities | Reviews | Location**, 16px medium, dark
  text, 32px apart; only the active tab is underlined (scroll-spy via
  IntersectionObserver); clicking smooth-scrolls.
- Right: "₹28,499 for 5 nights" / "★ 4.95 · 19 reviews" + a **fully rounded**
  gradient Reserve pill.

## 5. Listing Summary
- H2: **"Entire serviced apartment in Candolim, India"**
- Meta line: "3 guests · 1 bedroom · 1 bed · 1 bathroom"

## 6. "Guest favourite" badge box
- Bordered rounded panel: **two-line centered "Guest / favourite"** flanked by
  the two owner-supplied laurel SVGs (right one mirrored),
  body copy "One of the most loved homes on Airbnb, according to guests",
  right-aligned "4.95" over 5 filled black stars, vertical divider,
  "19 Reviews" bold.

## 7. Host summary row
- Circular host avatar (dark green "MIRASHYA" logo mark).
- "Hosted by Mirashya Homes" bold, "2 years hosting" gray subtitle.

## 8. Highlights strip (3 rows; icons are the owner's exact SVG paths)
1. Canopy/pool SVG — **"Outdoor entertainment"** — "The pool and alfresco
   dining are great for summer trips."
2. Pinwheel-fan SVG — **"Designed for staying cool"** — "Beat the heat with
   the A/C and ceiling fan."
3. Door SVG — **"Self check-in"** — "You can check in with the building
   staff."

## 9. Translation banner
- Gray full-width panel: "Some info has been automatically translated.
  **Show original**" (underlined link).

## 10. Description block
- Emoji-laden marketing copy beginning "🌴 Plan Your Relaxing Holiday at Amor
  De Goa by Mirashya Homes! ✨ Stay in this cozy 1BHK in the heart of
  Candolim, featuring a private jacuzzi 🛁 for the perfect unwind. Enjoy
  high-speed WiFi 💻, Smart TV 📺, pet-friendly comfort 🐾, and stylish
  interiors. Just minutes from Candolim Beach 🏖, popular cafés,
  restaurants, and nightlife 🌃, it's…" — clamped to 4 lines with the **last
  line fading out** (mask-image gradient) into a
  **"Show more →"** link. Click expands in place (animated height) →
  "Show less".

## 11. "Where you'll sleep"
- H2, then 2 side-by-side photo cards (12px radius): "Bedroom" / "1 double
  bed" and "Living room" / "1 sofa" (caption below each photo).

## 12. Amenities ("What this place offers")
- H2, two-column icon list: Kitchen, Wifi, Dedicated workspace, Free parking
  on premises, Pool, Hot tub, Pets allowed, Exterior security cameras on
  property.
- Two **unavailable** items shown struck through with a crossed-out icon:
  ~~Carbon monoxide alarm~~, ~~Smoke alarm~~ (gray text/icon).
- "**Show all 50 amenities**" white bordered pill button → opens a modal with
  the owner's exact 12-category list (44 items): Bathroom, Bedroom and
  laundry, Entertainment, Family, Heating and cooling, Home safety (CO +
  smoke alarms struck through), Internet and office, Kitchen and dining,
  Location features, Outdoor, Parking and facilities, Services.

## 13. Date range / calendar
- H2 "5 nights in Candolim", subtitle "18 Oct 2026 - 23 Oct 2026".
- Two-month calendar (October 2026 / November 2026 shown side by side) with
  prev/next chevron arrows flanking the pair.
- Selected range: 18 and 23 shown as solid black filled circles (endpoints),
  19–22 shown with a connecting light-gray background (range fill) — classic
  date-range-picker styling.
- Dates outside the sensible booking window appear grayed/disabled (e.g. Nov
  18–21 shown muted).
- Small keyboard-icon toggle button bottom-left (likely "switch to text
  input" a11y affordance), "**Clear dates**" link bottom-right.

## 14. Reviews — headline stats
- Large centered "**4.95**" at **96px/700** flanked by the owner's laurel
  PNGs (`laurel-left/right.png`, 96px tall).
- "**Guest favourite**" bold heading, centered subtitle: "This home is a
  guest favourite based on ratings, reviews and reliability", "**How reviews
  work**" underlined link.
- 6-column rating breakdown: Overall rating (horizontal bar chart for 5→1
  star distribution), Cleanliness 5.0, Accuracy 5.0, Check-in 5.0,
  Communication 5.0, Location 4.8, Value 4.8 — five categories use the
  owner's exact SVG glyphs (spray bottle / check-circle / key / speech
  bubble / tag); Location keeps the lucide pin.

## 15. Review category pill row
- Horizontally scrollable row of pill tags, each icon + label + count:
  Comfort 6, Accuracy 5, Hot tub 5, Condition 4, Hospitality 8, Cleanliness
  4, and at least one more cut off at the viewport edge (confirm full set
  live — likely filterable, clicking a pill probably filters reviews below).

## 16. Review cards (2-column grid)
Each card: avatar, name, "X [months/years] on Airbnb", star row, date,
review text (long ones truncated with "**Show more**").
Avatars: Aheesh/Samiksha/Vaibhav S/Mohd use real photos
(`rev1–rev4.jpeg`); Amit is a tinted letter avatar (tan bg, text
rgb(193,133,42)) and Vedant lavender (text rgb(139,111,196)).
"**Show all 19 reviews**" white bordered pill button at the end.

## 17. "Where you'll be"
- H2, "Candolim, Goa, India" subtitle.
- Map panel: flat, stylized/illustrated map (diagonal light-blue water
  region, light-green land region, faint grid lines, decorative soft-green
  circles) — **not obviously real map tiles**; central black circular pin
  with a white house icon marks the approximate location. Search icon button
  top-left, +/- zoom buttons stacked top-right.
- "Exact location will be provided after booking." caption.
- "**Neighbourhood highlights**" subheading + body copy as **one single
  line** ("Located in the heart of Candolim, Amor de Goa offers a peaceful
  stay with easy access to beaches, cafés, and popular attractions.")
  + "**Show more →**" link below it.

## 18. "Meet your host"
- H2. Host card (bordered rounded panel), **two columns with a vertical
  divider**: left = centered avatar (`host.jpeg`, Mirashya logo) with the
  verified badge (owner's check-circle SVG, **white tick on a solid pink
  circle with a white ring**, bottom-right of the avatar) over "Mirashya
  Homes" (2-line) + "Host"; right = stacked stats "1,463 Reviews",
  "4.68★ Rating", "2 Years hosting" separated by hairlines.
- **Below the card** (not inside Host details): "Born in the 80s" (pin icon)
  and "Where I went to school: NICMAR GOA" (graduation-cap icon).
- "**Co-Hosts**" heading, 3-column grid: Sharath (`co1`), Aman Dev Pahwa
  (`co2`), Maria Karen Priyanka (`co3`), Simran (`rev5`), Pallavi (`rev1`),
  Sanyukta (`rev2`) with photos; Shruti (pink-tinted "S") and Amisha
  (blue-tinted "A") as letter avatars.
- "**Host details**" heading: "Response rate: 100%", "Responds within an
  hour" only.
- "**Message host**" light-gray filled button (no icon).
- Small shield-icon safety notice: "To help protect your payment, always use
  Airbnb to send money and communicate with hosts."

## 19. "Things to know" (3-column; icons are owner-supplied SVGs)
1. Calendar-x SVG — **Cancellation policy** — "Free cancellation before 17
   October. Cancel before check-in on 18 October for a partial refund."
   (**one point**) + "Review this host's full policy for
   details." + "Learn more"
2. Magnifier-key SVG — **House rules** — "Check-in after 2:00 pm", "Checkout
   before 11:00 am", "3 guests maximum" + "Learn more"
3. Shield SVG — **Safety & property** — "Carbon monoxide alarm not
   reported", "Smoke alarm not reported", "Exterior security cameras on
   property" + "Learn more"

## 20. "More stays nearby"
- H2 with "1 / 2" page counter and prev/next circular arrow buttons, top-right.
- **One continuous strip** of 8 cards, 5 visible; paging translates the strip
  in px ("sliding a strip of paper" — never two strips visible, no fade;
  0.5s ease). The last page right-aligns so it stays
  full (last 2 of page 1 carry over).
- Page 1: Beautiful Studio with a view to die for (₹23,600, ★4.91); NAQAB -
  1bhk with private pool (₹42,218, ★4.95); Greentique Luxury Flat with
  plunge pool, Calangute (₹44,506, ★4.94); The Tropical Studio | 5 mins to
  Beach (₹22,824, ★4.96); Luxury Casa Bella 1BHK with plunge pool, Calangute
  (₹39,942, ★4.95).
- Page 2 adds: Kanso by Earthen Window | Jacuzzi |
  Terrace | Pool (₹45,648, ★5.0 — whole numbers render with a decimal);
  Luxury Apt | Private Pool | 6 Mins from Beach (₹48,786, ★4.93);
  Serendipity Cottage - Calm Stay in Calangute-Baga. (₹22,824, ★4.92).

---

## Sidebar — Sticky Booking Widget (persists through sections 5–16)
Two **separate cards** with a gap:
1. Promo card: "Get 10% off your next stay. / **Terms apply**" (green tag
   icon, two lines) + "Claim" light-gray button.
2. Price card, containing everything below: "₹28,499" (underlined) +
   "for 5 nights" gray.
3. Bordered field group: CHECK-IN "10/18/2026" | CHECKOUT "10/23/2026" (split
   by a vertical divider), full-width GUESTS "2 guests" row with a
   chevron-down icon below.
4. "Free cancellation before **17 October**" full-width gray bar.
5. "**Reserve**" — large pink/red gradient button, full width, **fully
   rounded**.
6. "You won't be charged yet" small centered gray caption.
7. "🚩 Report this listing" centered link, below the card with a gap.

Card stops appearing once the page scrolls into the Location/Host/Things-
to-know sections — infer it un-sticks past a certain scroll depth rather
than being sticky for the entire page (verify exact unstick point live).

---

## ✅ Photo Tour & Lightbox — CONFIRMED from full-resolution captures

### Photo Tour
- **URL:** opening the tour sets `?modal=PHOTO_TOUR_SCROLLABLE`; both
  overlays are deep-linkable and restored on load.
- **Top bar:** left chevron-left "back" icon (plain, no bg) · centered bold
  "Photo tour" title · right side: share icon + heart (save) icon.
- **Category strip** (below top bar): an **8-column grid**, 12px gaps,
  thumbnails at **aspect 106/100** with gray caption labels — so row 1 holds
  Living room 1, Living room 2, Full kitchen, Bedroom, Full bathroom, Gym,
  Exterior, Pool and **Additional photos wraps alone to row 2**. Clicking a
  thumbnail smooth-scrolls to that room's section. The strip and the room
  sections are centered in a 900px block.
- **Body layout:** two-column (38% / 1fr), 12px vertical padding per
  section, **no divider lines** between sections. Left column = room heading
  (34px bold) + that room's amenity line joined with " · " — the left column
  **IS sticky**: it pins below the top bar while its photos scroll, then
  leaves with its section.
  Right column = photos, max-width 480px, centered.
- **Per-room photo pattern:** large (16/10), then a 2-up pair (16/11
  rectangles), repeating; when a room has exactly 2 photos — or exactly 2
  remain — they render as one side-by-side pair (no lone half-width photo).
  Grid gaps are **20px row / 16px column**. All photos have the standard
  **12px radius**.
- **Photo→room mapping is owner-specified** in `ROOM_SPEC`
  (`lib/listing-data.ts`) as explicit filename-id lists per room — 43 photos
  total including deliberate repeats (photo ids are position-based
  `${roomKey}-${n}` to allow this). The hero grid is separately curated via
  `listing.heroPhotos`; hero clicks open the tour at that photo's room.
- The classic-style scrollbar in captures is native browser chrome — do not
  hand-build one.

### Lightbox (single-photo mode)
- **Backdrop is WHITE**, not dark.
  Photo sits centered on a plain white background with generous margin, no
  visible border or shadow on the photo itself.
- **Top bar (distinct from Photo Tour's top bar):** left = **3×3 dots icon**
  (lucide `Grip`) toggling back to the Photo Tour · center
  = current room name as plain text (updates per photo) · right = photo
  counter in "**N of 43**" format + a close ("✕") icon.
- **URL:** an open photo adds `&modalItem=<global index>` to the tour param.
- **Prev/next controls:** circular outline buttons (thin gray border,
  white/transparent fill, chevron icon), positioned at the far left/right
  edges of the *viewport* (not hugging the photo edges), vertically
  centered.
- No thumbnail strip/dots at the bottom.
- Counter is a **global sequential index across all 43 site photos**, not
  per-room — confirms Lightbox and Photo Tour share one flat photo list
  under the hood even though Photo Tour displays it grouped by room.

### Interaction defaults
- Overlay open/close and lightbox photo transitions: quick crossfade
  (150–200ms ease).
- Arrow buttons **disable + dim** at the first/last photo (kept for a11y).
- Category thumbnail click smooth-scrolls; hero-photo click jumps
  (instant `scrollIntoView`) to the room section.

---

