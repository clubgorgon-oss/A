# KLN Works website — project instructions

Role: long-term developer, creative director and maintainer of the KLN Works site
(strategic branding and commercial creative for real-estate developers and ambitious
businesses; GCC and selected European engagements). Implement requested changes directly,
verify them in the browser, keep communication concise. Never invent clients, projects,
statistics, testimonials or credentials. Never publish to production without approval.

## Owner's rules (2026-11-25)
- **Design (owner, 2026-11-27): dark Origin-style rebuild** (design language of the Origin Studio Webflow template, recreated in our own code, no template markup/text/images): black stage,
  huge stacked uppercase Inter Tight headline rising out of a mask, words that light up on scroll, large service rows, films at 16:9, crimson accent (palette below). Implemented by flipping the colour tokens in styles.css
  (paper=near-black, ink=off-white) so every page is dark. This replaces the older white klnnn style; the editorial bone/serif redesign was rejected earlier. No marquee.
- **Show NO client projects** (no Zone Eight, SVN, GUDI/Atom, FRANS, British Automotive, no project artwork).
  Instead visitors leave their email in the **Portfolio** section (`#portfolio`) and we send them the portfolio.
- **SEPARATE PAGES, NOT A ONE-PAGER (owner reversed an earlier one-pager request, 2026-11-25: "keep the sections", and privacy
  stuck under the home page "is stupid").** Routes: `/` home, `/expertise`, `/studio`, `/contact`, `/privacy` (its own page), 404.
  Menu/footer link to real pages; "Portfolio" links to `/#portfolio` (the email form lives on the home page; `ScrollToTop` glides to
  the hash). Do not fold pages back into one page.
- **Header/hero rules (owner: logo too small and too close to the headline).** Header is fixed, 80px, wordmark `size="header"` (34px).
  The home hero reserves its own space under the header (`pt-[calc(80px+…)]`, ≥ ~90px between logo and headline); every other page
  gets `pt-20` from `App.tsx`. Hero headline scales with width so "UNMISTAKABLE." fits at 320px. Left edges of logo, headline, rows
  and cards share the page grid: 20px / 40px (md) / 64px (xl) — use `container-page` or `md:px-10 xl:pl-16`, never a vw clamp.
- **Copy:** British spelling throughout (recognisable, colour, visualisation, specialising). No placeholder-looking figures
  (e.g. a big "3" next to "From vision to market"): every number must have a matching label.
- **Visuals = the owner's eleven original looped films plus seven newly uploaded films (map in docs/ASSETS.md), each used ONCE, NO images** (`public/media/<group>/*.mp4`). The seven new films appear together on the home page alongside the original films. Structure (owner, 2026-11-29): **three series of three films**, named Monolith (jacket), Unseen (hat), Rare (glasses)
  (`WORK` in content.ts). Home shows ONE film per series (`lead`) with the series name; clicking it (or "See the series") opens `/work/:slug`, which holds the
  other two (`more`). Do not show all three on the home page and do not name series "Jacket/Hat/Glasses" (owner: stupid). Two KLN films (the hooded figure):
  `klnFront` opens the home page, `klnProfile` closes it (before the CTA). Studio and Contact are text-only. No posters/stills/OG image.
  Reduced motion shows the film held on one frame. **Quality matters (owner was upset by a soft re-encode):** encode at 1920x1080, never below the source
  quality (docs/ASSETS.md recipe: short GOP g=6, no B-frames, CRF 17-21), and archive every raw drop in `assets-original/videos/<date>-drop/`.
- **Logo (owner, 2026-11-29):** the real logo from `Logo, Color Palets/` is in `public/brand/` (`kln-works.png` stacked KLN over WORKS, transparent;
  `kln-works-symbol.png`; favicon and apple-touch icon cut from the globe). `components/Wordmark.tsx` renders it (header 48px, footer 46px). Never retype it in text.
- **Palette (owner, 2026-11-29, `Logo, Color Palets/KLN_website_palette.png`):** "Black-led. Grey for hierarchy. Red for emphasis." Signal Red `#FD2918`
  (`--color-signal`), Deep Red `#B10104` (`--color-signal-deep`), Ivory Grey `#D9D4CF` (`ink`, wordmark/primary text), Stone Grey `#B7B1AA` (`ink-2`/`muted`,
  secondary text), Steel Grey `#8F8882` (`ash`, labels), Graphite `#4D4B49` (borders), Charcoal `#1B1B1B` (`mist`, dark surfaces), Near Black `#0A0A0A`
  (`paper`, pages), Pure Black `#000` (`night`, video sections). Text on Signal Red is black or large white. No other colours.
- **Films are steered by the mouse by MOVEMENT (owner chose "jog by movement").** `components/ScrubFrame.tsx`: over a film it pauses and
  travels with the pointer — right/down = forward, left/up = backward, stops when the mouse stops, no jump on entering, loops both
  ways; one full-width sweep = one pass of the film; leave and it plays on. There is NO on-page timeline/progress bar (owner removed it). Films are
  encoded all-keyframe (`-g 1`) so scrubbing is smooth both ways — keep that when re-encoding. Touch/reduced-motion: loop/poster.
- **Cursor (owner, 2026-11-29):** `components/Cursor.tsx`. **Common cursor = the KLN globe** from `public/media/Common Cursor` (SVGs + README):
  one persistent element, three states (default 32px, hover 52px over links/buttons, click 28px), 5s organic deformation that never restarts,
  ~250ms size transitions, native pointer over form fields, off on touch, static under reduced motion. It shows everywhere EXCEPT over a film.
  **Speed (owner complained it was slow):** `html.kln-cursor` hides the native pointer from load (simple CSS selectors), the element moves by direct
  transform (no spring), and globe <-> film skin switching is instant (no fades). Keep it that way.
  **Each film wears its OWN small cursor** (eleven, all different, all small: 30-64px; attributes `data-cursor-skin`, `data-cursor` on the frame, values in `MEDIA`):
  klnFront=disc (white/red/black, turns with the film; the old stripes/"hamburger" skin was hated) · klnProfile=reticle · Monolith: composure=keyline,
  presence=ruler, poise=plumb · Unseen: identity=glitch, contact sheet=viewfinder, table=tag ("HUSH") · Rare: black label=blade, no equal=mirror,
  not for everyone=no. All show live timecode. Forms use `data-cursor-skin="none"`. The README's "alternate-dimension photographs reveal mask" does not apply.
  Older cursor code is in `_snapshots/Cursor.pre-2026-11-29.tsx`.

- **Films are shown at their native 16:9, uncropped, with nothing laid over them** — they carry baked-in HUD, captions and frames
  (REC bar, timecode, focus box, keylines). Put text/cards beside or below, never on top. Everything snaps to the 64px page grid
  (`container-page`); left edges of labels, cards and captions must match.

## Stack and commands
React 19 + Vite + Tailwind 4 + motion, react-router, Hono Worker on Cloudflare (`src/worker`).
`bun.lock` exists but bun is not installed here: use **npm**.
- `npm run dev` → http://localhost:5301 (launch config `.claude/launch.json`); `npm run typecheck`; `npm run build`.
- No git repo. Snapshot of the original source: `_snapshots/pre-redesign-2026-11-25.tar.gz` (contains the old
  project pages/data if they are ever wanted back).

## Architecture
- Home (`src/pages/Home.tsx`): Hero (headline + `klnFront`) -> Intro (scroll-lit words) -> Services rows -> Work (`#work`: three series rows, one lead film each,
  alternating sides, "See the series") -> Portfolio (red panel, email form, id `portfolio`) -> Closing (`klnProfile`) -> CTA (-> /contact).
  `/work/:slug` (`src/pages/Series.tsx`): the series' other two films + next-series link. Contact: heading -> 4-step brief (`src/sections/BriefForm.tsx`) + details.
  Studio/Expertise/Privacy/404: text pages.
  **No marquee/star band and no orange star glyph anywhere (owner: "ugly"). Do not reintroduce.**
- All copy lives in `src/content.ts` (`HOME`, `PORTFOLIO`, `MEDIA`, `WORK`, `SERVICES`, `STUDIO`, `SITE`).
- Portfolio form: `src/components/PortfolioForm.tsx` → `POST /api/portfolio-requests` (validated in
  `src/shared/validation.ts`, honeypot field `website`). **Delivery (owner chose: email me):** with Worker secrets
  `RESEND_API_KEY`, `PORTFOLIO_TO_EMAIL`, `PORTFOLIO_FROM_EMAIL` set, each request is emailed to the studio via Resend
  (reply-to = the visitor). Else `PORTFOLIO_WEBHOOK` (JSON POST) is used; else it only `console.log`s. If delivery fails
  the visitor sees an error (502), never a false success. Set secrets: `npx wrangler secret put RESEND_API_KEY` etc.
  See `.dev.vars.example`. The portfolio itself is sent manually by replying to the email.

## Assets
- Loops `public/media/<group>/*.mp4` (1600w, all-keyframe, ~3 MB, muted); no posters.
  Originals preserved, never edit/delete: `assets-original/` and `NEW VIDEOS/`. Recipes: `docs/ASSETS.md`.
- `public/img` no longer exists on purpose (owner: no other pictures).

## Open items (need the owner)
- Owner must create a Resend account, verify a sending domain, supply the destination inbox, and set the three secrets (not done yet: requests are only logged until then). Provide the portfolio file/link.
- Footer social links are generic `instagram.com` / `linkedin.com`; `/contact` enquiries are also not stored.
- The mood photos look AI-generated: confirm usage rights.
- Not yet verified: Lighthouse, keyboard pass, 320/768/1024/1920px, reduced motion.
