# Agent Handoff

## Current state

- **T4 Implementation (`f3fc5cb` `"Initial Stage"` pushed + Hero 3D, Footer Cleanup, & 404 Redesign complete locally):** `backend/` (FastAPI + `uv`), `frontend/` (React 18 + TypeScript + Vite + Tailwind + Framer Motion + Three.js + Lenis), and `deploy/Caddyfile` are implemented and verified locally (`tsc --noEmit`, `vite build`, `uv run pytest -v`, and headless Chromium Playwright QA across `1440×900`, `1280×800`, and `390×844`).
- **Iteration 2 Upgrades Implemented & Verified:**
  - **Initial Stage Baseline Pushed:** Committed pre-edit T4+M1 state as `f3fc5cb` (`"Initial Stage"`) and pushed to `https://github.com/Code-stlr/PersonalWebsite.git` (`main`); `documentation/AI_Exchanges.md` remains excluded via `.gitignore`.
  - **Hero 3D Sculpture, Gaze & Head Tracking (`torsoGeometry.ts`, `HeroTorsoCanvas.tsx`):** Upgraded anatomical sculpting (cranium, ear, jawline, sternocleidomastoid neck, clavicles, pectoral depth, trailing fine edge dispersion) oriented 3/4 left toward the hero typography, with neck-pivot cursor head tracking (`aHeadWeight`), `armGroundMask` keeping the upturned 5-finger palm and `BTC → ETH → SOL` coins grounded, surface-hugging SDF sampling (`< 200ms` geometry build), and Light/Dark + `prefers-reduced-motion` support.
  - **Contact Footer Cleanup (`ContactFooterSection.tsx`, `i18n/{types,en,ru,kk}.ts`):** Removed `"Backend API status: Operational (/api/health)"`, `"Reach out through any of these owner-approved public profiles. Each link opens directly over HTTPS."`, and `"External HTTPS profile"` across `kk`/`ru`/`en`, while keeping `GET /api/health` and `uv run pytest -v` (`3 passed`) intact.
  - **Redesigned 404 Page (`NotFoundView.tsx`, `Header.tsx`, `App.tsx`, `index.css`):** Implemented rectangular architectural grid with 4-point intersection star markers, centered monolithic visor head silhouette spanning cells, spaced `4 0 4` characters, angled `HTTP 404` status badge, compact Row 4 card fitting inside `1280×800` / `1024×768` / `1440×900` across `kk`/`ru`/`en` after `Geologica` loads, Light/Dark adaptation, and keyboard/header return-home recovery.
- **T3 Visual Direction & Base Mechanics Maintained:**
  - OS theme default (`prefers-color-scheme`) with `localStorage` (`eb-theme`) persistence and Light (`#F4F3EF`) / Dark (`#07080C`) View Transitions switch (`>= 7.13:1` WCAG AAA contrast), `.hero-scrim` readability, `SmokeTrailCanvas.tsx` (`z-30`, disabled on touch & `prefers-reduced-motion`), 2-column `01 EnsoPay` layout, `Tab` modal focus traps, `AboutSection` tablist arrow navigation, `scroll-mt-24 sm:scroll-mt-28` + Lenis `-88px` anchor offset, and `Geologica` + `Cormorant Garamond` + `IBM Plex Mono` (`cyrillic-ext`).
- **Pending Content & Assessment Milestones:**
  - Owner review of `kk`, `ru`, `en` copy, EnsoPay release status/simultaneous-orders count if desired, and live verification of external profile destinations.
  - Formal T6 peer manual test, T7 agentic code review (`3 accepted, 1 corrected, 1 rejected`), and T8 VPS + Caddy + DuckDNS deployment.

## Next work

- See the December 3 GitHub milestone in [Repository_and_Code_Review.md](Repository_and_Code_Review.md) for the hero, footer, 404, and local launcher changes.
- Have Ehsan inspect the running site locally, confirm `kk / ru / en` wording, then proceed through T6 (peer test + 14-case execution), T7 (agentic code review), and T8 (VPS + Caddy + DuckDNS HTTPS launch + 400–600 word reflection).

## 2026-12-02 progress review

- Reviewed the assignment deck, T1–T8 files, evidence, UML, and current source. The baseline at `HEAD` and local `origin/main` is `f3fc5cb`. The 3D hero, footer cleanup, and 404 redesign are in the local working tree. T5 and T6 status lines now reflect the recorded local work.
- Fresh checks passed for TypeScript, the production build, and direct API assertions. The pytest rerun was blocked in this Windows sandbox. See [Testing_and_Defects.md](Testing_and_Defects.md) for the checks and the failed attempts.
- Formal T6 results, peer feedback, T7 review decisions, instructor checkpoints, and public launch evidence remain open. The three submission companion files were not found in the workspace. The deck gives December 6, 2026 at 23:59:59 as the deadline and specifies InfinityFree. The owner selected VPS with Caddy and DuckDNS, and instructor approval for that substitution is unrecorded.
- Saved the prior progress review verbatim in the private AI log.
- Double-click `start.bat` for local review. The launcher checks ports, prepares dependencies, starts the API and Vite, opens the website, and releases its processes when the user presses Enter. Node.js and uv are prerequisites.
- The owner resumed this work without delegation. The root AGENTS.md now records solo work as the default.
- The final torso has a continuous surface beneath the particles, with sharper facial contours and more definition through the shoulders and chest. The current production build passed. Preview screenshots are in the ignored `documentation/private/hero-final/` directory.
- The launcher and sculpture turn was interrupted before a final answer. The resumed turn `01a23807-7ee6-7230-80fd-6591408b00c5` completed verification and its final response is in the private AI log.

## 2026-12-03 GLB bust

- Replaced the procedural coin sculpture with the owner's optimized anatomy GLB, local Draco decoding, and a 45,000-point dissolve layer. Light mode uses the requested white background. Previous procedural sources are in the ignored local evidence directory.
- Build and four Chromium configurations passed. See [Testing_and_Defects.md](Testing_and_Defects.md) for the GPU draw, responsive, and reduced-motion checks.
- The bust changes are in the working tree. The implementation and startup exchanges are recorded in the private AI log.
- The launcher reported port 8000 occupied. Confirmed the existing Vite and FastAPI processes were serving this checkout, and opened the site in the default browser. The frontend, `/bust.glb` (62,560 bytes), and FastAPI health request each returned HTTP 200.
- The bust starts angled toward the headline. The shoulders stay anchored as the head and neck turn gently toward the mouse. Mesh and particle shaders share the pose. Chromium verified the stationary torso and the eased return, touch, and reduced-motion behavior.
- Both mouse tracking exchanges are in the private AI log.
- Bitcoin, Ethereum, and Solana now cycle above the bust's screen-right shoulder with charcoal shading and lime highlights. The coin stays still under reduced motion and can be changed directly. The credits link is in the footer. The coin restoration and shoulder refinement exchanges are in the private AI log.

## 2026-12-03 Windows launcher

- Double-click `start.bat` to launch the site. Windows excludes port 5173 on this machine. When either default is unavailable, the launcher selects a free port, points Vite at the backend it started, and opens the correct URL. Enter stops that run's two processes.
- Startup with both defaults unavailable, proxied health, and shutdown passed. See [Testing_and_Defects.md](Testing_and_Defects.md). The launcher exchange is in the private AI log.

## 2026-12-03 GitHub milestone

- The milestone bundles the GLB hero and interactive shoulder coins, trilingual footer and 404 updates, and Windows launcher with automatic fallback ports. TypeScript, the production build, and all three backend tests passed.
- The portfolio source, model attributions, and public assessment notes are part of the milestone. The exact AI transcripts and private evidence stay in the ignored local paths.

## 2026-12-03 visual simplification

- In the working tree, the hero drops the shoulder coins and clock pill. The 404 uses a large error code, localized copy, and a home link. The site's 2D cursor ring and short trace replace the earlier smoke layer.
- See [Testing_and_Defects.md](Testing_and_Defects.md) for the browser checks. The supplied clip frame samples and local screenshots are in the ignored `documentation/private/visual-refinement/` directory.

## 2026-12-03 footer and sitemap

- The current working tree has a brighter, longer cursor trail and a responsive footer with a trilingual navigation sitemap, approved public profiles, and city-level location. Privacy and sculpture credits remain in the footer utility row.
- The production build emits `sitemap.xml` when `SITE_URL` is set to the public HTTPS origin. XML delivery was verified locally with a sample origin. The live origin and deployed check are pending.

## 2026-12-03 spacing and cursor cleanup

- The footer shows the owner's name without the course label. The sculpture attribution link moved to About. The mouse trace keeps its 220 ms lifetime and 180 px path with a brighter center and soft halo. The cursor ring is gone.
- Shared gutters, section spacing, and anchor clearance align the portfolio. The hero and featured project stack their content on tablets. Preview screenshots are under the ignored `documentation/private/spacing-pass/` directory.

## 2026-12-03 case study dialog

- Project details use the browser's modal layer above the header and all sections. The title and Close stay visible while the detail pane scrolls with its scrollbar hidden. The page is locked while the case study is open.
- Desktop wheel and keyboard scrolling, mobile touch, Escape, backdrop and button dismissals, and return focus passed in Chromium. See [Testing_and_Defects.md](Testing_and_Defects.md).

## 2026-12-03 idle screensaver

- After 60 seconds of inactivity, the EB monogram bounces off the viewport edges and changes color. Mouse, touch, keyboard, and wheel activity return to the same page position. The wake hint is localized in all three languages.
- The mode stays off during reduced motion and open dialogs. It dismisses when the page loses focus and pauses the bust animation while shown. See [Testing_and_Defects.md](Testing_and_Defects.md).

## 2026-12-03 header controls

- The header uses a globe dropdown with native names and a selected check for Kazakh, Russian, and English. The theme control uses a blue sun on the left and a gold moon on the right.
- Preference persistence, keyboard focus, and mobile interaction passed in Chromium. The dropdown stays inside the viewport down to 320 px. Both theme previews are under ignored `documentation/private/header-controls/`.

## 2026-12-03 dedicated Contact page

- Header Contact, the hero's Get in Touch action, and the footer sitemap point to `/contact/`. The page uses the portfolio's serif typography and theme, with existing public profiles and LinkedIn and Telegram buttons. The three locales include Contact-specific headings and metadata.
- The contact actions briefly scramble their visible letters on hover or keyboard focus. The accessible labels and control widths stay stable. The animation stays off with reduced motion. Verified direct loads, mobile navigation, home anchors, and history. The sitemap includes the new route when built with `SITE_URL`.
- The letter scramble now runs for about half a second (497 ms). Verified the timing in Chromium.

## 2026-12-03 three-color palette

- The palette now has three bases across both themes: Warm Stone `#F4F3EF`, Obsidian `#07080C`, and Cobalt `#2645B8`. Surfaces, dividers, and muted text derive from these anchors. The switch, hero, cursor trail, and screensaver use the same palette.
- Chromium verified text contrast in both themes and the WebGL and motion effects. Screenshots are in ignored `documentation/private/three-color-palette/`.

## 2026-12-03 portfolio interaction milestone

- This milestone includes the Contact page, updated navigation and sitemap, accessible project dialogs, idle screensaver, and three-color theme. The revised source and assessment notes are included in the repository milestone. Exact AI transcripts and preview files are stored in the ignored local evidence paths.

## 2026-12-03 documentation status audit

- All eight assessment files are present in commit `50c4c4f`. The T3 sitemap and component diagram still show the older coin and smoke-trail design and need to reflect the Contact route and current effects. T4 still cites `8ebcca3` as its latest milestone.
- The private AI log contains 30 sections with both exact-prompt and final-response headings. Select at least six for the exported evidence and obtain the owner's evaluation.
- The T6 plan maps 14 cases and the evidence log includes local browser and API results. The final per-case matrix, peer testing, and public checks remain open. T7 review decisions, T8 release and reflection evidence, and instructor checkpoints are pending. The final report PDF, AI evidence PDF, and demo TXT were not found in the workspace.

## 2026-12-03 coursework update

- About has a Machine Learning track with Introduction to Machine Learning, Statistics, and Linear Algebra. Web & Data includes Cybersecurity. The ML panel explains the relationship between those subjects without naming a project. The visible sculpture credit was removed from About. The author and license notice is still distributed with the bust.
- English, Russian, and Kazakh passed local Chromium checks at 1440 px and 320 px. See [Testing_and_Defects.md](Testing_and_Defects.md). The owner's wording review and public deployment remain pending.

## 2026-12-03 scroll-driven sculpture and coursework milestone

- Scrolling disperses the hero bust into its original particle trail and scrolling back up reassembles it. Reduced motion keeps the bust intact.
- The local build, backend tests, and Chromium checks passed. The milestone includes this effect and the coursework changes. See [Repository_and_Code_Review.md](Repository_and_Code_Review.md) for the commit title. Screenshots and exact exchanges are stored in ignored local evidence paths.
