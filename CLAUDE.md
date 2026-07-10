# Project memory

- Source of truth: `docs/design-tokens.json` + `docs/reference-spec.md`. Don't
  hand-edit color/spacing/timing values elsewhere without updating these first.
- Scope: desktop only, 1440-1920px baseline.
- Tech: Next.js 16 App Router + TypeScript + Tailwind **v4** + Framer Motion +
  one Node.js API route (`app/api/listing/route.ts`) for listing data.
- Tokens live in the `@theme` block of `app/globals.css` (Tailwind v4 has no
  `tailwind.config.js`). No raw hex/px in JSX — use the token utilities.
- The page fetches `/api/listing` over HTTP (real client/server boundary):
  `app/page.tsx` is `force-dynamic` and builds an absolute URL from `headers()`;
  the route is `force-static`. See `lib/fetch-listing.ts`.
- Never copy the reference site's source/assets directly — this repo is built
  from the audit files, not from view-source. (Photos are the listing's own
  images, placed locally by the owner — see README.)
- Shared `<Overlay>` primitive (portal + focus trap + Esc + scroll-lock) backs
  both Photo Tour and Lightbox — don't duplicate that logic. When one overlay
  stacks on another, the covered one gets `active={false}` so only the topmost
  handles Esc/Tab.
- Photo Tour body pattern: large photo, then pairs, repeating every 3 (a
  2-photo room renders as a single pair; exactly 2 remaining also pair up).
  12px radius everywhere, including the Photo Tour body.
- Lightbox backdrop is WHITE, not dark — don't revert it. Counter is a global
  index across all photos ("N of 43"); one flat `listing.photos` list backs both
  Photo Tour and Lightbox. Photo→room mapping is owner-specified in `ROOM_SPEC`
  (explicit id lists; a room may repeat a photo, so photo ids are
  position-based `${roomKey}-${n}`). The hero grid uses `listing.heroPhotos`,
  not the first 5 of the flat list.
- Nav behaviour (owner-specified): TopNav is NOT sticky — it scrolls away; only
  the 66px sub-nav pins (`fixed`, slides down once `#photos` scrolls off).
  Overlay state is mirrored to `?modal=PHOTO_TOUR_SCROLLABLE&modalItem=<i>` and
  restored on load — keep GalleryProvider's URL sync intact.
- Icons: laurels + several category/highlight glyphs are exact owner-supplied
  SVG paths inlined in components — don't swap them back to lucide equivalents.
- Workflow per component: component-builder builds it → pixel-diff-qa checks it →
  a11y-reviewer passes it (`.claude/agents/*.md`).

@AGENTS.md
