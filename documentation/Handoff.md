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
