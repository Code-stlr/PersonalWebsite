# Implementation Evidence

| Date | Milestone | Commit or artifact | Files or dependencies reviewed | Verification |
|---|---|---|---|---|
| 2026-11-30 | Planning & T3 Kinetic Design baseline pushed | `524b5cd` (pushed to `origin/main`) | `docs/01`–`08`, `diagrams/`, `README.md`, `documentation/` | `git check-ignore` confirmed private `AI_Exchanges.md` excluded |
| 2026-11-30 | First usable T4 implementation (`backend/`, `frontend/`, `deploy/`) | Pending commit (working tree) | `backend/app/main.py`, `backend/tests/test_health.py`, `deploy/Caddyfile`, `frontend/src/i18n/{types,en,ru,kk,index}.ts`, `frontend/src/webgl/{torsoGeometry,HeroTorsoCanvas,SmokeTrailCanvas}.tsx`, `frontend/src/components/*` | `uv run pytest -v` (`3 passed`), `npm run typecheck`, `npm run build`, and live browser QA on `127.0.0.1:5173` + `127.0.0.1:8000` |
| 2026-11-30 | Milestone M1 Refinement (Full-bleed 3D hero, articulated 5-finger hand, parametric BTC/ETH/SOL coins without selector bar, site-wide polish) | Pending commit (working tree) | `frontend/src/components/{HeroSection,ProjectsSection,ProjectModal,PrivacyModal,AboutSection,InterestsSection,ContactFooterSection}.tsx`, `frontend/src/webgl/{torsoGeometry.ts,HeroTorsoCanvas.tsx,SmokeTrailCanvas.tsx}`, `frontend/src/i18n/{types,en,ru,kk}.ts`, `frontend/src/{App.tsx,index.css}` | `cd frontend; npm run typecheck` (exit 0), `npm run build` (`vite build` 7.14s, exit 0), `cd backend; uv run pytest -v` (`3 passed`), Playwright headless Chromium (`1440×900` & `390×844`, Light & Dark, `kk`/`ru`/`en`, reduced motion) with zero console/page/WebGL errors |

| 2026-12-01 | Final Usability & Awwwards 8+ Polish Pass (`Header`, `HeroSection`, `App`, `HeroTorsoCanvas`, `torsoGeometry`, section offsets/contrast) | `f3fc5cb` (`"Initial Stage"`, pushed to `origin/main`) | `frontend/src/{App.tsx,components/{Header,HeroSection,ProjectsSection,AboutSection,InterestsSection,ContactFooterSection}.tsx,webgl/{HeroTorsoCanvas.tsx,torsoGeometry.ts}}`, `docs/03_Software_Design_and_UML.md` | `cd frontend; npm run typecheck; npm run build` (`vite build` 25.35s, exit 0), `cd backend; uv run pytest -v` (`3 passed`), Final Chromium QA (`1440×900`, `390×844`, `320×680`) |
| 2026-12-01 | Hero 3D Sculpted Bust/Gaze/Head-Tracking, Contact Footer Cleanup, & Redesigned Architectural Grid/Visor 404 Page | Pending commit (working tree) | `frontend/src/{App.tsx,index.css}`, `frontend/src/webgl/{torsoGeometry.ts,HeroTorsoCanvas.tsx}`, `frontend/src/components/{ContactFooterSection.tsx,NotFoundView.tsx,Header.tsx}`, `frontend/src/i18n/{types,en,ru,kk}.ts` | `cd frontend; npm run typecheck; npm run build` (`vite build` 9.08s, exit 0), `cd backend; uv run pytest -v` (`3 passed`), live Chromium QA (`1440×900`, `1280×800`, `390×844`, Light/Dark, `kk`/`ru`/`en`) |

## Windows launcher and sculpture refinement

- `start.bat` uses `scripts/start-local.ps1` to prepare dependencies, check ports, start Vite and FastAPI, open the browser, and stop its child processes on Enter.
- The torso has a sharper jaw and neck, broader shoulders, and more defined chest muscles. The first particle-only pass left visible holes. The final sculpture adds a continuous mesh derived from the same geometry as the particles and uses the same motion uniforms for the surface and particle layers.
- The current `npm.cmd run build` passed TypeScript and the Vite production build. The changes are in the local working tree.

## December 3 GLB particle bust

- Ran `npx @gltf-transform/cli optimize <supplied GLB> public/bust.glb --compress draco --simplify true --simplify-ratio 0.06 --simplify-error 0.01` from `frontend/`. glTF Transform 4.5.1 merged three source meshes, retained the upright node transform, and produced an 18,252-triangle, 62,560-byte asset from 7,901,296 bytes.
- The hero uses local Draco decoder files, a matte `MeshStandardMaterial`, and 45,000 area-weighted samples with world-space position and normal transforms. A GPU shader drives the rightward particle drift. Model attribution and the decoder license ship with the asset.
- The white studio background applies in light mode. Dark mode uses the existing dark palette, and reduced motion stops the bust's animation loop. Kazakh, Russian, and English describe the new bust.
- The previous procedural torso sources are preserved in the ignored `documentation/private/pre-glb-hero/` directory.

## December 3 blockchain coin restoration

- Extracted one coin from each supplied GLB. glTF Transform applied Draco compression to all three, a 0.12 simplification target to Ethereum, and WebP texture conversion with a 512 px size limit. Bitcoin is 47,556 bytes, Ethereum is 89,140 bytes, and Solana is 170,732 bytes.
- The hero displays one coin at a time beside the bust. The display flips automatically and can be advanced by tapping, clicking, or pressing Enter on the coin. Reduced motion uses a still coin with direct manual switching.
- The footer links to creator and license credits in all three site languages. The supplied Bitcoin model is CC BY-NC 4.0. The other two are CC BY 4.0.
- The shoulder refinement anchors the coin above the bust's screen-right shoulder and projects the click target with it. The material uses a charcoal and lime palette while retaining the supplied model relief and texture contrast.

## Defects Caught & Resolved During T4 / M1 Build
1. **`@types/react-dom@^18.3.18` not found on npm:** Updated `@types/react` and `@types/react-dom` to `^18.3.0`; `npm install` completed with `0 vulnerabilities`.
2. **Vite chunk-split warning on `HeroTorsoCanvas.tsx`:** `COINS` was imported statically from `HeroTorsoCanvas.tsx` in `HeroSection.tsx`, preventing lazy chunk splitting. Moved `COINS` to `src/i18n/index.ts`; Vite cleanly emitted `HeroTorsoCanvas` (`16.39 kB`) and `vendor-three` (`463.26 kB`) as separate lazy chunks.
3. **M1 Full-Bleed Hero & Anatomical/Coin Refinements (`1440×900`, `390×844`, `320×680`):**
   - Moved `HeroTorsoCanvas` from the boxed `md:col-span-6` side container to a full-bleed `absolute inset-0 z-0` stage with `.hero-scrim` (`color-mix`) directional contrast scrims for Light (`#F4F3EF`) and Dark (`#07080C`) modes.
   - Replaced the single-capsule SDF hand with a dedicated anatomical sampler (`sampleArticulatedHand`: wrist cuff, cupped palm, 4 distinct 3-segment fingers, opposable thumb, `2,600` desktop / `1,600` mobile points) and tightened shader particle splats (`1.15–4.4 px`, `smoothstep(0.5, 0.24, d)`), later tuning wrist/palm density balance (`wristBudget = 0.075`, `palmBudget = 0.21`) and idle coin yaw (`0.09` rad) for maximum legibility.
   - Removed the `[BTC | ETH | SOL]` coin selection pill bar (`HeroSection.tsx`) and dead `i18n` keys; replaced `160×160` canvas text rasterization with deterministic 3D milled-edge vector/parametric `BTC`, `ETH`, and `SOL` relief sharing the exact sculptural palette and per-coin `localCoin.z` bevel relief, managed by single-source cycling inside `HeroTorsoCanvas.tsx`.
   - Eliminated scroll-frame React re-renders (`scrollProgressRef` + direct DOM style/text updates), raised `SmokeTrailCanvas` to `z-30`, wired Lenis smooth anchor scrolling (`App.tsx` with `-88px` offset) + `scroll-mt-24 sm:scroll-mt-28` section clearance, upgraded `01 EnsoPay` to a 2-column internal editorial card layout, improved inactive filter/tab contrast (`text-ink/80`), tightened `<340px` mobile header sizing, centered `390×844` mobile torso/coin camera framing (`camX = 0.28, camY = 1.02, camZ >= 5.9, points.y = -0.52`), and added `Tab`/`Shift+Tab` modal focus traps + `AboutSection` tablist arrow-key navigation.
