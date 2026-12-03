# T4. Vibe-Coded Implementation

Status: Initial Stage pushed (`f3fc5cb`); Hero 3D sculpted torso/gaze/head-tracking, Contact footer cleanup, and redesigned 404 page implemented and verified locally (`frontend/`, `backend/`, `deploy/`).

| Requirement | Implementation and evidence |
|---|---|
| First AI-generated version | Exact initial design/implementation prompts are recorded in the private `AI_Exchanges.md`; planning baseline (`524b5cd`) and pre-edit T4+M1 `"Initial Stage"` (`f3fc5cb`) were committed and pushed to `origin/main`. |
| Website | Built with React 18 + TypeScript + Vite + Tailwind CSS + Framer Motion + Three.js (`HeroTorsoCanvas` sculpted particle bust oriented left toward hero typography with neck-pivot cursor head tracking, fine trailing edge mist, articulated 5-finger palm & grounded `BTC`/`ETH`/`SOL` coins; `SmokeTrailCanvas` low-res FBO cursor trail at `z-30`) + Lenis + clean Contact cards (`ContactFooterSection`) + redesigned architectural grid/visor 404 view (`NotFoundView`) + typed `kk`/`ru`/`en` dictionaries + FastAPI `GET /api/health`. |
| Source | Conventional commits, `README.md` setup/validation commands, and `AGENTS.md` guardrails maintained. |
| Review generated work | Verified anatomical detail & `<200ms` surface-hugging SDF generation, `26%` left-to-right head tracking with grounded palm/coins, removed footer/card status strings across `kk`/`ru`/`en` (`GET /api/health` preserved), and responsive Light/Dark 404 grid/visor/`4 0 4` containment across `320px`–`1440px` via `npm run typecheck; npm run build`, `uv run pytest -v`, and Playwright Chromium screenshots. |

The latest local iteration includes the Windows launcher and replaces the procedural coin sculpture with an optimized anatomical GLB. The hero layers a matte charcoal bust under 45,000 GPU-animated surface particles. See [Implementation.md](../documentation/Implementation.md) for verification and release status.

The floating Bitcoin, Ethereum, and Solana display uses three optimized GLBs. It flips automatically and supports direct switching through the coin button under reduced motion.
