# Prompt Playbook — cloning a listing page with AI, fast

The reusable prompt sequence distilled from this build (see `PROMPT_LOG.md`
for the historical record). Following this order avoids the rework we hit:
scale guesses, icon lookalikes, stale-cache confusion, and animation
back-and-forth.

## Phase A — one-time setup (per project)

1. **Brief + stack reality check**
   > Build a pixel/behaviour-faithful desktop clone of <URL/screenshots>:
   > Listing page, Photo Tour, Lightbox. Next.js + TS + Tailwind + Framer
   > Motion + one API route. Before coding, list where the installed stack
   > differs from your training data and how you'll adapt.
2. **Tokens + types + data first**
   > Encode all colors/type/radii/shadows as design tokens; build
   > `lib/types.ts` and `lib/listing-data.ts` with the real copy. Components
   > read data only — no hardcoded content.
3. **Agents + memory**
   > Write `.claude/agents/` (builder / pixel-QA / a11y) and `CLAUDE.md` with
   > the project's non-negotiables. Add every owner decision to `CLAUDE.md`
   > as it happens — that's what stops regressions across sessions.

## Phase B — sections (repeat per section, in page order)

4. > Build <section> from the spec. Screenshot it at 1440px with Playwright,
   > look at the image, iterate until it matches, then show me.

## Phase C — the refinement pass (where fidelity actually happens)

Order matters — each step supersedes guesses the previous one forced.

5. **Calibrate scale before styling anything.** Give the reference
   screenshot **with its viewport width**, or better, exact numbers:
   > Navbar height 88.8px, search pill 48px, page padding 0 80px, container
   > 1216px, font Montserrat, ink rgb(34,34,34).

   One reference screenshot at unknown width cost us a full scale-up/down
   round trip. Numbers from devtools are gold; "it looks smaller" is not.
6. **Ship exact assets in bulk, mapped by name.** Paste the real SVG paths
   (right-click → Inspect → copy `<svg>`) and drop image files in `assets/`
   with a mapping list:
   > laurel-left/right.png flank the 4.95 above reviews; host.jpeg is the
   > host avatar; co1–co3 are Sharath / Aman / Maria; rev1–rev5 are …

   Never let the AI pick a "close" icon — lookalikes all got replaced later.
   Expect it to flag duplicates/ambiguities back instead of guessing.
7. **Pin content verbatim.** Paste exact text lists (the 50-amenity modal,
   per-room amenity captions, review copy, nearby-stays cards) — one message
   per block, "this is one single line" style corrections welcome.
8. **Pin media mapping verbatim.** Photo→room lists as filename IDs, one
   room per message. Repeats are fine if ids are position-based:
   > Bedroom: 67c61c6f…, 1c827136…, 0622ab42…, 67c61c6f…, 48a8ffbc…
9. **Describe behaviour with a physical metaphor + trigger + measurement.**
   The carousel converged only on "think of it as sliding a strip of paper";
   the nav on "scrollable till 'Entire serviced apartment', sticky after";
   the sub-nav on "height 66, comes from top, not out of thin air".
   Include what you *don't* want ("no fade", "don't replace all at once").
10. **URL/state parity last.** Deep-linkable overlays
    (`?modal=…&modalItem=…`), pointer cursors, keyboard/a11y sweep, README/
    PROMPT_LOG/zip refresh.

## Process rules (both sides)

- **Every visual change is screenshot-verified before acceptance** — the AI
  screenshots at a matched viewport, looks, then reports. No "should work".
- **Change not appearing? Suspect the dev-server cache first**: grep the
  served CSS/HTML for the new value; if absent, clear `.next/dev/cache` and
  restart. This bit us twice (font, cursor).
- **One concern per message.** The fastest iterations here were single-line
  prompts against a single screenshot.
- **Interrupt early.** Cancelling a wrong direction mid-tool-call is cheaper
  than reviewing a finished wrong implementation.
