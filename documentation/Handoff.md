# Agent Handoff

## Current state

- Planning & Design stage. The eight assessment files are in [docs](../docs/). Website implementation and deployment are pending.
- Content comes first. T2 has a trilingual coursework shortlist from the private transcript and the three additional courses Ehsan named. Grades and the transcript stay private.
- **T3 Visual Direction Locked ("Kinetic Sculpture & Ink"):** Updated [03_Software_Design_and_UML.md](../docs/03_Software_Design_and_UML.md), [component_architecture.mmd](../diagrams/component_architecture.mmd), and [README.md](../README.md):
  - **Theme:** Follows visitor OS preference (`prefers-color-scheme`) on first visit with `localStorage` persistence and Light (`#F4F3EF` warm stone) / Dark (`#07080C` deep obsidian) toggle. All light/dark text & accent pairs verified at ≥ 7.13:1 contrast (WCAG AAA).
  - **Hero Signature:** Fine 3D particle-dust human torso + upturned hand (`THREE.Points` + custom GLSL shader) flipping a coin in the **same sculptural particle theme** (never a mismatched coin theme), morphing across **Bitcoin (`BTC`) → Ethereum (`ETH`) → Solana (`SOL`)** on flip.
  - **Cursor Trail:** Low-res (`0.4×`) 2-pass WebGL FBO ping-pong smoky ink trail (`adrienquechon.com`-inspired), disabled on touch (`(hover: none)`) and `prefers-reduced-motion: reduce`.
  - **Scroll & Performance:** Anthracite-inspired pinned hero release, scroll-lit About narrative, and directional `clip-path` reveals via Lenis + Framer Motion, budgeted for 60 fps (DPR ≤ 1.5, off-screen WebGL rAF pause, zero layout reads in scroll ticks).
  - **Typography:** `Geologica`, `Cormorant Garamond`, and `IBM Plex Mono` (all verified via Google Fonts CSS2 API for `cyrillic-ext` Kazakh glyph coverage `ә, ғ, қ, ң, ө, ұ, ү, һ, і`).
- Owner selected VPS, Caddy, and DuckDNS and chose approved public profiles for contact. The FastAPI health route stays in the plan.
- GitHub, LinkedIn, Telegram, and Instagram are recorded in T2. The email address stays private under AGENTS.md. Live profile destination checks are pending.
- Project order is EnsoPay, Pharmacy IS, SweetSaver, University System (Java), and Job Matching Bot. All five case studies are drafted in three languages; EnsoPay's release status, any approved visual, and the simultaneous-orders count and test conditions remain pending.
- Interests include swimming and furniture design (hobby via family business). Future plans cover learning Rust, exploring Solana, and building on Solana, including a DeFi project.
- Raw planning & design exchanges are saved in the private local [AI_Exchanges.md](AI_Exchanges.md). Pending reconciliation: save the verbatim final assistant reply for chat `2fc30b7e-9b10-4c0a-aa9b-823b0ddca142` (step 129+ turn) on the next turn.

## Next work

- Confirm Ehsan's go-ahead to begin **T4 Implementation** (`frontend/`, `backend/`, `deploy/`), and reconcile the latest assistant reply in [AI_Exchanges.md](AI_Exchanges.md) first.
- Review the five case studies, learning examples, and personal copy in all three languages; verify the approved profile URLs before launch.
- Confirm any instructor feedback for Checkpoints #01 and #02 and record it in [Checkpoints.md](Checkpoints.md).
- When implementation starts, record the exact initial coding prompt and first usable output in `AI_Exchanges.md` and [Implementation.md](Implementation.md).
