# CLAUDE.md — Kora Fi El Out (`كورة في الأوت`)

Static Arabic (`dir="rtl"`) football-analytics & comic-book show hub deployed on **Cloudflare Pages** with **Cloudflare Pages Functions** and **KV**. Zero build step, zero npm dependencies — pure HTML, CSS, and Vanilla JS.

- **Live URL:** https://korafielout.pages.dev/
- **Repository:** https://github.com/korafielout/korafielout.github.io
- **Local preview:** `python -m http.server 8765 --bind 127.0.0.1`

---

## Project Structure

- `index.html` — Main RTL page:
  - Compact Hero header, dynamic breaking-news ticker (`#sports-ticker-track`), sticky Quick-Jump nav (`.quick-nav`), 4-tile Stats Bar (`#program-stats-bar` with `🏆 نادي المليون` milestone chip).
  - Dual Spotlights (`#flagship-spotlight-section`): Ep 12 long-form (`16:9`) + Ep 13 latest short (`9:16`).
  - Official Platforms (`#platforms-section`).
  - Episodes Archive (`#archive-section`): search/sort/view toolbar (`#archive-toolbar`) + `#episodes-grid` (Tactical Pitch or Grid mode + dedicated `16:9` long-form shelf).
  - Hall of Fame (`#hall-of-fame-section`), Footer, Modals (`#watch-modal`, `#sources-modal`, `#suggest-modal`), and compact round Theme Player (`#theme-player`).
- `data.js` — Single source of truth (`window.SHOW_DATA`):
  - `brand`, `themeAudio`, `upcomingTrailer`, `platforms`, `spotlights` (`longId`, `shortId`), `episodes`, `hallOfFame`.
  - `shortName` (optional, about 12 characters) is the lineup name under each card on phones; without it the full title is cut with an ellipsis.
  - `featuredEpisode` is intentionally `null` and `featuredEpisodes` is `[]` (legacy featured section was removed; `ep11-amr-zaki` lives strictly in the archive).
- `app.js` — Vanilla JS controller:
  - Dynamically populates the sports ticker from `data.js` + live views.
  - Archive toolbar decouples **sort** (`views` / `newest`) from **view mode** (`pitch` / `grid`). Searching switches to Grid mode cleanly.
  - **Pure `9:16` Tactical Pitch** (`4-4-2`, `4-3-3`, `3-5-2`) & **9:16 Grid** display `format !== 'long'` episodes only.
  - **Dedicated `16:9` Long-Form Shelf** (`.long-archive-section`) displays `format === 'long'` episodes below the pitch/sideline (and below the 9:16 grid in Grid/Search mode).
  - Shows `🆕 جديد` / `🆕 نازلة حالا` badges for `0`-view episodes instead of a bronze `64` OVR rating.
  - Pins up to 2 `pinnedInXI: true` short episodes inside the Starting XI (slots `0..10`) under default `views` sort.
  - `openWatchModal` clears `thumbEl.removeAttribute('src')` before setting the new episode cover and includes a working `"مصادر الأرقام"` button.
  - `openSourcesModal` converts URLs in source strings into clickable `<a class="source-link" target="_blank" rel="noopener noreferrer">`.
  - Theme player is a single 54px round button with a progress ring; the seek bar + time appear only while `.is-playing`, and on phones only a 44px ball with the ring stays. Phones are locked to vertical panning (viewport `maximum-scale=1` + `touch-action: pan-y` on `body`). Uses `dir="ltr"` on `#theme-progress-track`.
  - Skips `/api/polls` and `/api/config` fetches when `#opinion-section` and `#next-episode-vote-section` are absent.
- `styles.css` — Mobile-first RTL **Comic-Book Sports** design system:
  - Palette: `--bg-deep: #0b0914`, `--bg-mid: #171024`, `--bg-card: #1d152e`, `--crimson: #d91e36`, `--gold-bright: #ffbe0b`, `--gold: #f5a623`, `--cream: #f7efe2`, `--ink: #000000`.
  - Font: Google Fonts `Cairo` (700, 800, 900).
  - Desktop container expands to `max-width: 1140px` at `>= 1200px`.
  - Mobile (`< 760px`) shows the real formation: every pitch line stays on one row (up to 5 across), cards shrink to cover + `shortName` + views, and the Bench is a single swipeable row. Full titles and actions are in the watch modal.
- `fx.js` + `fx.css` — Motion layer (loaded by `index.html` only; `fx.js` must load before `app.js`):
  - Intro kick (`#kfx-overlay`, once per session via `sessionStorage`; waits for a tap so its sound is allowed, kicks itself after 5s, a second tap skips), pitch line-up drop-in + formation-change run, cover-flip into `#watch-modal`, and the `نادي المليون` count-up + confetti.
  - Theme show: while `#theme-audio` plays, a silhouette crowd (pre-painted rows that only move), light beams (in front of the content on phones), edge glow, dancing cards, logo/button bounce and drum syllables follow the 99 BPM beat grid and real drum hits in `assets/theme-beat.json` (precomputed from `assets/theme.mp3`; regenerate it if the song changes, under a new file name because `/assets/*` is cached as immutable).
  - `app.js` only calls it through `window.KFX`, which is `undefined` under `prefers-reduced-motion`; always guard calls so the page works without it.
- `sfx.js` — Sound effects for the motion layer (`window.KSFX`, must load before `fx.js`): synthesized with Web Audio, no files. Silent before the first tap (browser rule), while the theme plays, and when the pitch 🔊 button is muted (`korafielout_whistle_muted`, shared with the referee whistle). Loudness: `VOLUME` at the top.
- `assets/share-logo.jpg` — Link preview image (`og:image` / `twitter:image`, 1200×630, logo centered). It is the show logo on purpose, not an episode cover; use a new file name when it changes, because apps cache previews.
- `admin.html` — Admin dashboard for updating KV view counts, site config, and viewing viewer suggestions (uses `styles.css` + `data.js`).
- `functions/api/` — Cloudflare Pages Functions:
  - `views.js` — Aggregates KV / optional Sheet CSV / optional YouTube API v3 view counts (`GET`) and updates KV (`POST`, requires `ADMIN_PASSWORD`).
  - `config.js`, `polls.js`, `suggest.js` — KV-backed dynamic endpoints.
- `_headers` — Cache and security headers for Cloudflare Pages.

---

## Important Rules & Invariants

1. **Preserve `data.js` structure (Views Sync Automation):**
   - A scheduled automation (`korafielout-views-sync`) runs twice daily (`00:00` and `12:00` `Africa/Cairo`) to scrape public views from YouTube (`/videos` + `/shorts`), TikTok, Instagram Reels, and Facebook Reels.
   - It updates **only** `views` and `stats` on matching entries in `episodes`, strictly increasing values only, and bumps `?v=` on `data.js` in `index.html`.
   - Do **not** remove, rename, or break structural fields: `id`, `slug`, `format`, `wideCover`, `pinnedInXI`, `duration`, `pills`, `cover`, `links`, `sources`, `badge`, `spotlights`.
   - Keep `featuredEpisode: null` and `featuredEpisodes: []` unless explicitly asked.
2. **Aspect Ratios:**
   - Short-form episodes (`format !== 'long'`) use `9:16` posters (including `ep11-amr-zaki.webp`, which is `1080×1920`).
   - Long-form episodes (`format: 'long'`, e.g., `ep12-mentality`) use `16:9` thumbnails (`assets/thumb_a_yt.jpg`, `1280×720`) and belong in `.long-archive-section` — never mixed into the `9:16` Tactical Pitch or `9:16` grid.
3. **RTL Bidi Safety:**
   - Wrap numeric formation strings (`4-4-2`, `4-3-3`, `3-5-2`) in `<bdi dir="ltr">...</bdi>` inside Arabic labels so digits are never reversed.
   - Keep `#theme-progress-track` with `dir="ltr"`.
4. **Cache Busting:**
   - Whenever you edit `styles.css`, `data.js`, `app.js`, `fx.css`, `fx.js`, or `sfx.js`, bump its `?v=` query parameter in `index.html`.
5. **Responsive & Visual Checks:**
   - Verify both Desktop (`1440×900`) and Mobile (`390×844`) have zero horizontal overflow (`scrollWidth <= innerWidth`), zero JS console errors, and no overlap between `.sports-ticker`, `.quick-nav`, and the `🏆 نادي المليون` `.milestone-chip`.
6. **Git Hygiene:**
   - `assets/ep13_cover.jpg` is intentionally untracked — do not stage, commit, or delete it.
   - Syntax-check JS after edits: `node --check data.js && node --check app.js && node --check fx.js && node --check sfx.js`.
