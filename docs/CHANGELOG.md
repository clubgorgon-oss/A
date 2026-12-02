# Changelog

## 2026-11-25 (9) — pages restored, header/hero polish, copy pass
- Reverted the one-pager: Expertise, Studio, Contact and Privacy are pages again (react-router reinstalled); Privacy is its own page.
- Header: 80px, wordmark 34px; hero now clears the header (92px logo→headline), headline enlarged and fluid on phones.
- Page-grid fix: hero, approach and showcase edges now share the 40/64px container edge (were off by up to 14px at mid widths).
- Inner pages no longer hide their first line under the fixed header; header button no longer wraps on phones.
- Copy: British spelling unified; approach strip reads "Disciplines, one idea"; portfolio email mentioned in Privacy.

## 2026-11-25 (8) — true one-pager, six films
- Whole site is one page: Expertise, Studio (method + conviction), Portfolio, FAQ, Contact (brief form) and Privacy are sections; menu links glide in-page
  and the current section is highlighted. Router removed; old pages deleted. Crimson CTA band folded into Contact.
- Three new films placed (film_A portfolio, film_C identity, hat_contact_loop contact); each film is used once; no images (posters/OG removed).

## 2026-11-25 (7) — cleanup after review
- Removed the red timeline bar under the films, the marquee band and every orange star glyph (footer, menu, contact, expertise).
- Cursor now exists only over the films (normal pointer elsewhere); hidden on scroll until the pointer moves.
- Portfolio shows the whole red film (16:9, scrubbable) instead of the still; form rests on its empty red side. Showreel's facts row removed.

## 2026-11-25 (6) — scrub mapping changed to jog-by-movement
- Owner chose movement-based steering instead of absolute position: no jump on enter, right/down forward, left/up back, stops when still, loops.

## 2026-11-25 (5) — mouse-steered films
- New `project-reel` (master) replaces the paper reel. All films re-encoded all-keyframe.
- `ScrubFrame`: pointer position scrubs the film (right/down forward, left/up back); timeline playhead; cursor shows timecode + direction.
- Removed the cursor's pull toward the film's subject so the cursor sits exactly on the pointer.

## 2026-11-25 (4) — cursor built around the films; alignment
- Cursor now wears each film's own shapes (viewfinder / keyline / ring) and is drawn toward the film's subject. Flashlight and parallax removed.
- Films shown uncropped at 16:9 with nothing over them; glass card and big word removed from the films; showreel meta row on the grid.
- PNG placed in the Portfolio section. Approach section: label, stat card and caption share one left edge.

## 2026-11-25 (3) — the three loops, crimson colour, mouse-reactive visuals
- Only the owner's three films are used; all stills removed. Compressed 87 MB → ~2 MB, originals preserved.
- Accent changed from yellow to crimson (sampled from the films). Closing section is now crimson.
- Added `Cursor` (ring + label discs) and `PointerFrame` (parallax, counter-drift layer, flashlight).

## 2026-11-25 (2) — back to the original design, no projects, portfolio by email
- Restored the original design language (split hero, glass cards, marquee, dark showcase, yellow CTA).
- Removed all client projects, the Work/Project pages, saved-projects feature and style guide.
- Added the Portfolio section with an email form and `POST /api/portfolio-requests` (+ optional webhook).
- Showcase now pages through the three disciplines with films; PhotoStage cycles mood photos.
- Fixed duplicate React keys in MetaRow and `scripts/postbuild.mjs` (paths with spaces).

## 2026-11-25 (1) — first one-page redesign (editorial style) — superseded
- Added optimized media, CLAUDE.md, docs, snapshot. Source `content.ts` previously pointed at ~20 missing images.
