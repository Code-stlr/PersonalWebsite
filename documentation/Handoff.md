# Agent Handoff

## Current state

- **T4 Implementation (Iteration 1 + Milestone M1 Visual Refinement) complete locally:** `backend/` (FastAPI + `uv`), `frontend/` (React 18 + TypeScript + Vite + Tailwind + Framer Motion + Three.js + Lenis), and `deploy/Caddyfile` are implemented and verified locally (`tsc --noEmit`, `vite build`, `uv run pytest -v`, and headless Chromium Playwright QA at `1440×900` & `390×844` on `127.0.0.1:5173` + `127.0.0.1:8000`).
- **T3 Visual Direction & M1 Refinements Implemented:**
  - OS theme default (`prefers-color-scheme`) with `localStorage` (`eb-theme`) persistence and Light (`#F4F3EF`) / Dark (`#07080C`) View Transitions switch (`>= 7.13:1` WCAG AAA contrast).
  - Full-bleed `inset-0` hero background 3D particle-dust human torso + articulated 5-finger upturned palm (`HeroTorsoCanvas.tsx`, `torsoGeometry.ts`) positioned toward the right behind/beside left-aligned hero typography with `.hero-scrim` directional contrast scrims and clean mobile lower-stage framing.
  - Removed the `[BTC | ETH | SOL]` coin selector pill bar (`HeroSection.tsx`, unused `i18n` keys pruned); clicking/tapping the hero stage or idle auto-flip (`3.8s`) cycles **Bitcoin (`BTC`) → Ethereum (`ETH`) → Solana (`SOL`)** rendered via parametric 3D milled-edge coin geometry in the exact same sculptural particle theme as the torso.
  - Low-resolution (`0.4×`) 2-pass WebGL FBO smoky ink cursor trail (`SmokeTrailCanvas.tsx` at `z-30`, disabled on touch and `prefers-reduced-motion`).
  - Site-wide polish: ref-driven scroll updates in `HeroSection.tsx` (zero per-frame React re-renders), 2-column internal editorial layout for `01 EnsoPay` (`ProjectsSection.tsx`), `Tab`/`Shift+Tab` focus traps and focus restoration on `ProjectModal.tsx` and `PrivacyModal.tsx`, `ArrowLeft`/`ArrowRight`/`Home`/`End` keyboard navigation on `AboutSection.tsx` coursework tabs, `scroll-mt-24 sm:scroll-mt-28` + Lenis `-88px` anchor offset for clear fixed-header clearance, compact `<340px` mobile header spacing and centered `390×844` mobile sculpture framing, and `Geologica` + `Cormorant Garamond` + `IBM Plex Mono` (`cyrillic-ext` verified).
- **Planning Baseline Pushed:** Commit `524b5cd` pushed to `https://github.com/Code-stlr/PersonalWebsite.git` (`main`). Current T4 code changes are ready to commit & push.
- **Pending Content & Assessment Milestones:**
  - Owner review of `kk`, `ru`, `en` copy, EnsoPay release status/simultaneous-orders count if desired, and live verification of external profile destinations.
  - Formal T6 peer manual test, T7 agentic code review (`3 accepted, 1 corrected, 1 rejected`), and T8 VPS + Caddy + DuckDNS deployment.

## Next work

- Commit and push T4 implementation (`frontend/`, `backend/`, `deploy/`, `.gitignore`, `docs/03`, `docs/04`, `documentation/`).
- Have Ehsan inspect the running site locally, confirm `kk / ru / en` wording, then proceed through T6 (peer test + 14-case execution), T7 (agentic code review), and T8 (VPS + Caddy + DuckDNS HTTPS launch + 400–600 word reflection).
