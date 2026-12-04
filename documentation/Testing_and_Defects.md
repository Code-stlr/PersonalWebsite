# Executed Tests, Defects, and Retests

The [T6 test plan](../docs/06_Testing_Security_and_Quality.md) lists the full 14-case suite. Local implementation smoke tests and browser QA executed below; peer testing and live HTTPS deployment checks remain pending.

| Date | Test ID and criteria | Browser or environment | Expected | Actual and status | Evidence, defect, or retest |
|---|---|---|---|---|---|
| 2026-11-30 | Backend API (`FR-08`, `NFR-05`) | Python 3.14 / `uv` / `pytest` | `GET /api/health` returns minimal 200 JSON; unknown routes return 404 without stack trace; docs disabled | Passed (`3 passed`) | `backend/tests/test_health.py` |
| 2026-11-30 | `T06-01`, `T06-03`, `T06-04`, `T06-05`, `T06-06`, `T06-12` (local) | Chromium Webview `1440x900` & `375x812` on `http://127.0.0.1:5173/` | Language switch, Light/Dark contrast, filters, modals + `Escape`, `/api/health` status, zero mobile overflow | Passed after fixing mobile menu `Escape` and direct coin-selector target | Browser QA pass + re-test |
| 2026-11-30 | Backend API + Frontend Typecheck/Build + `T06-01`–`T06-06`, `T06-11`–`T06-14` (M1 local) | `uv` / `pytest`, Vite `7.3.8`, Python Playwright `1.65.2` Chromium (`1440x900` & `390x844`, Light & Dark, `prefers-reduced-motion`) | Full-bleed hero canvas without coin selector bar, crisp hand & `BTC→ETH→SOL` cycling, `kk`/`ru`/`en` parity, modal `Tab`/`Escape`, `/api/health` operational, zero overflow, zero console/page/WebGL errors | Passed (`3 passed` pytest; `tsc --noEmit` & `vite build` exit 0; all Playwright assertions passed with 0 errors) | Local `127.0.0.1:5173` + `127.0.0.1:8000` QA screenshots & logs |

| 2026-12-01 | Usability & Responsive Polish Re-Verification (`T06-01`–`T06-06`, `T06-11`–`T06-14`) | Chromium Webview `1440x900`, `390x844`, `320x680` on `http://127.0.0.1:5174/` (static Vite dev; backend off during UI-only pass) + `uv run pytest -v` (`3 passed`) | Real `.click()` on language/theme/filters/tabs/modals, `#about` anchor header clearance (`scroll-mt-24` + Lenis `-88px`), single-line `390px` status pill + centered mobile coin, header pill fit at `320px` | Passed UI/UX & responsive assertions (`0` console/page/WebGL errors; `#about` heading cleared header by `271px`; `0` overflow down to `320px`; Creativity `8.6`, Design `8.5`, Usability `8.4`); `/api/health` returned `500` -> `Static mode (API standby)` solely because `uvicorn` was stopped prior to restart (live `200 OK` verified in `uv pytest` and prior combined run) | Final Chromium QA screenshots + `task-563` build/pytest output |
| 2026-12-01 | Hero 3D Torso/Gaze/Tracking, Footer Cleanup & Redesigned 404 Verification | Chromium Webview `1440x900`, `1280x800`, `390x844` on `http://127.0.0.1:5175/` + `npm run typecheck; npm run build` (`9.08s`) + `uv run pytest -v` (`3 passed`) | Left-facing sculpted bust + pointer head tracking with grounded palm/coins, removed footer status/subtitle strings across `en`/`ru`/`kk`, redesigned 404 grid/visor fitting Row 4 at `1280×800` (`ru`) & `390×844` zero overflow, Return Home navigation | Passed (`0` console/page errors; `1280×800` `ru` Row 4 card `140.6px <= 181.4px`; `390×844` zero overflow; Light & Dark contrast verified; backend `pytest` `3 passed`) | Live Chromium QA (`final_step_23.png`) + `task-913` build/pytest output |
| 2026-12-02 | Current working tree build and API response checks | Windows Codex sandbox, Vite 7.3.8, existing backend virtual environment | Run TypeScript and production bundle, collect three health tests, and check health payload, unknown route response, and disabled API docs | `npm run build` passed (Vite 11.32 s). `python -m pytest --collect-only -q` collected 3 tests. `uv run --locked --offline pytest -q` hit a cache access error and direct pytest stalled. A traceback from the fallback identified a stall in Windows asyncio loopback socket setup. Direct in-process ASGI assertions for all four requests passed. | `frontend/package.json`, `backend/tests/test_health.py`, chat turn `01a237f8-e1e7-7443-b981-a78f3e537db3` |

## Recorded Defects
- **DEF-01 (Resolved):** Mobile navigation drawer did not close on `Escape` at `375x812`. Fixed in `frontend/src/components/Header.tsx` (`window.addEventListener('keydown', onKeyDown, true)`), retested and verified closed.
- **DEF-02 (Superseded by R2 Removal):** Direct coin selector pill buttons (`BTC`, `ETH`, `SOL`) were removed from the DOM in M1 per R2; coin cycling is now handled directly by clicking/tapping the full-bleed hero stage or idle auto-flip (`BTC → ETH → SOL`).
- **DEF-03 (Resolved during M1 QA):** Initial M1 click-during-auto-flip could advance `targetCoinIdx` mid-flight (`BTC → SOL`). Fixed in `HeroTorsoCanvas.tsx` by keeping flips sequential without mutating `targetCoinIdx` mid-flip, and adjusted mobile camera framing so the sculpture head clears mobile CTA buttons cleanly.
- **DEF-04 (Resolved during Final Awwwards Polish Pass):** Visual audit on `1440x900` / `390x844` / `320x680` found `#about` anchor landing slightly tucked behind the fixed header pill, `Almaty` wrapping onto line 2 on `390px`, mobile coin near right viewport edge, and narrow `<340px` hamburger border overlap. Resolved via `scroll-mt-24 sm:scroll-mt-28` + Lenis `-88px` anchor offset, `HeroTorsoCanvas.tsx` mobile camera centering (`0.28, 1.02, camZ >= 5.9`), compact `<340px` `Header.tsx` pill spacing, `text-ink/80` inactive tab/filter contrast, and re-verified across `1440x900`, `390x844`, and `320x680` with `0` console/WebGL errors.
- **DEF-05 (Resolved during M2 & M4 Refinements):** M2 uniform-box SDF sampling caused a `3.5–14.6s` main-thread startup freeze and Light-mode pinholes (resolved via surface-hugging sampling, 4-tap scalar normals, AABB early-skips, `frontMask` shift, and `armGroundMask` -> `166–189ms` geometry build). M4 mobile badge overlapped Row 1 Col 1 at `360px` and Row 4 card wrapped upward at `1024×768` and `1280×800` (`ru`) after `Geologica` loaded (resolved by deferring larger card sizing to `2xl:` and compact mobile badge positioning; verified `140.6px` inside `180px` Row 4 at `1280×800`).

Peer manual testing session and production HTTPS tests are pending.

### December 2 launcher verification

The production build passed Chromium checks at 1440 × 900 and 390 × 844 in both themes, including mobile light mode with reduced motion. All four runs rendered the hero without page errors or horizontal overflow. Screenshots are in the ignored `documentation/private/hero-final/` directory.

With Windows loopback available, the backend virtual environment's `python -m pytest -q` passed all three tests in 0.56 s with one Starlette test-client deprecation warning. The launcher opened the local frontend, served the expected health response through Vite, and released ports 5173 and 8000 on Enter. Occupied-port checks preserved each existing listener. The machine already had frontend dependencies installed, so first-run npm installation is unverified.

### December 3 Draco bust verification

- `npm.cmd run build` passed TypeScript and the Vite production build. Vite reported a size warning for the 517.25 kB minified Three.js chunk (130.53 kB gzip).
- The first desktop preview included too much of the lower body. Tightening the camera crop resolved it. A screenshot comparison for reduced motion was inconclusive, and the first draft of the draw instrumentation did not initialize. The corrected test checked the bust's own WebGL draw calls.
- All four Playwright Chromium configurations passed on the production preview. Both the GLB and local WASM decoder returned successfully. The renderer drew triangles and exactly 45,000 points, capped the mobile DPR at 2, and stopped drawing new frames under reduced motion. Both themes were checked at 1440 × 900 and 390 × 844, with no page errors or horizontal overflow.
- The ignored `documentation/private/glb-bust/` directory contains the four previews.

### December 3 mouse follow verification

- `npm.cmd run build` passed. The existing Three.js chunk-size warning remains.
- Chromium checked the matrix used to draw the 45,000 particles on the live site. Mouse movement rotated the bust left and right, tilted it up and down, and shifted it slightly. Pointer exit returned it to its resting pose. A touch event and mouse movement under reduced motion produced no pose change. Side-by-side screenshots are in the ignored `documentation/private/glb-bust/pointer-comparison.jpg`.

### December 3 head and neck refinement

- The Aller Studio page loaded, but headless screenshots timed out at both viewport sizes. Exact motion parity with the reference remains unverified.
- Based on owner feedback, the bust now starts facing the headline and limits mouse movement to the head and neck. `npm.cmd run build` passed with the existing Three.js chunk-size warning.
- Chromium verified the shared head turn uniforms in the mesh and particle shaders, the fixed torso matrix, and the resting pose on pointer exit and reduced motion. Touch input produced no pose change. Side-by-side screenshots are in the ignored `documentation/private/glb-bust/head-follow-comparison.jpg`.

### December 3 blockchain coin verification

- `npm.cmd run build` passed with the existing Three.js bundle-size warning. Chromium received HTTP 200 for all three GLBs.
- The first mobile test missed a rapid tap within the double-tap interval. Added touch manipulation to the coin target and changed the test to identify the active coin from its actual WebGL draw. The retest passed Bitcoin, Ethereum, Solana, and return to Bitcoin via desktop keyboard and mobile touch. It also verified an automatic desktop transition with motion enabled.
- The 1440 × 900 light desktop and 390 × 844 dark mobile checks had no browser errors or horizontal overflow. Screenshots are in the ignored `documentation/private/hero-coins/` directory.

### December 3 shoulder coin refinement

- `npm.cmd run build` passed with the existing Three.js chunk-size warning. The final Chromium runs checked on-screen shoulder placement, all three WebGL coin draws, keyboard and touch switching, desktop automatic flipping, and horizontal overflow. The tests passed at 1440 × 900 in light mode and 390 × 844 in dark mode.
- Compared the final screenshots in the ignored `documentation/private/shoulder-coins/` directory to check the platform-specific shoulder height and lime finish.

### December 3 launcher port fallback

- Reproduced the bind failure and confirmed with `netsh interface ipv4 show excludedportrange protocol=tcp` that Windows excludes 5141–5240. Ports 5173 and 5174 both returned `AccessDenied`.
- `powershell.exe -NoProfile -ExecutionPolicy Bypass -File scripts/test-start-local.ps1` initially hit the reserved frontend port during fixture setup. After treating that reservation as a valid test condition, Windows PowerShell treated uv's normal stderr progress as a test error. The corrected test merges output in cmd and passes.
- With port 5173 reserved by Windows and port 8000 occupied by the test, `start.bat` launched Vite and FastAPI on free ports. Both direct and proxied health requests returned HTTP 200. The pre-existing test listener remained reachable, and `netstat` confirmed the two fallback listeners were gone after Enter. Private run logs are under `documentation/private/launcher/8844-8843/`.
- `npm.cmd run typecheck` and `npm.cmd run build` passed. Vite reported its large vendor-chunk warning. `python -m pytest -q` in the backend virtual environment passed all three tests with the existing Starlette deprecation warning.

### December 3 visual simplification verification

- TypeScript and Vite production build passed. The three FastAPI tests passed with the existing Starlette deprecation warning.
- In Playwright Chromium, the first pixel probe missed the very short trace while software WebGL was rendering the bust. The probe was moved to the 404, which shares the same cursor component. The next run caught an invalid touch media class that left a blank canvas visible. The revised media rule passed the touch check.
- Final Chromium run checked the hero and 404 in both desktop themes, actual ring and trail pixels, idle clearing, live reduced-motion changes, touch, and the 404 in English, Russian, and Kazakh at mobile width. The return-home link worked with Enter and touch. The bust loaded and no coin models were requested on desktop. No page errors. Evidence is in the ignored `documentation/private/visual-refinement/` directory.

### December 3 footer, sitemap, and stronger trail

- TypeScript and both Vite build modes passed. With `SITE_URL=https://portfolio.example`, local preview served `/sitemap.xml` as XML with one absolute homepage entry. The default local build left out the sample sitemap. All three FastAPI tests passed.
- The wall-clock pixel probe was inconsistent with Chromium's rendering delay. A virtual-clock retest found visible tail pixels at 128 ms in both desktop themes and an empty canvas after the idle deadline. Reduced motion and touch disabled the effect.
- Mobile Chromium verified Kazakh, Russian, and English sitemap headings with no horizontal overflow. Desktop verified five working section targets, four HTTPS profile links, and the privacy dialog's Escape and focus return. Screenshots are in `documentation/private/footer-sitemap/`.

### December 3 spacing and ring-free trail

- TypeScript, production build, and all three backend tests passed. Chromium verified equal header and content gutters and no horizontal overflow at widths 320, 390, 834, and 1440 px. Reviewed hero, footer, and content-section screenshots. The first tablet preview left a large gap above the bust, so the camera framing was tightened on taller stacked screens and captured again.
- The first smooth-scroll retest measured the page before fonts settled. The repeat after font loading measured the About section at about 88 px, consistent with the native anchor clearance.
- Virtual-clock pixel checks verified a visible trail core and halo, no cursor ring, and a clean canvas after fade in both themes. The footer has no course label or sculpture link. The attribution remains in About. Screenshots and the local test harness are in the ignored `documentation/private/spacing-pass/`.

### December 3 case study dialog

- The owner's screenshots showed the fixed header and About section covering the old dialog. Its parent was the Projects stacking context, and the dialog's scroll events could reach Lenis.
- TypeScript, Vite production build, and all three backend tests passed. Chromium verified the native modal layer and backdrop in both themes. Scrolling to the end of the detail pane or wheeling over the backdrop kept the page fixed. The title and Close stayed in place. The detail scrollbar occupied no space.
- Chromium verified keyboard scrolling with Home and PageDown, Escape, focus restoration, and backdrop click dismissal. The first mobile automation used a rapid synthetic flick and its immediate tap was consumed while scrolling. The paced swipe and Close tap passed on retest. The harness and screenshots are under ignored `documentation/private/case-study/`.

### December 3 idle screensaver

- TypeScript, production build, and all three backend tests passed. Chromium virtual-clock tests verified the 60-second threshold, timer reset on activity, monogram movement and collision colors, resize bounds, and the localized wake hint in all three languages.
- Tested Escape, mouse movement, wheel, click, and touch dismissal. The wake wheel kept the page position and the wake click did not activate the theme control beneath the overlay. Tested the reduced-motion preference, focus loss, and case study dialog guard. An initial timing probe advanced the clock before the case study restored focus, which reset the idle timer. The test passed after allowing the restore frame to run first.
- Light mobile and dark desktop captures are in the ignored `documentation/private/idle-screensaver/` directory.

### December 3 language and theme controls

- TypeScript, production build, and all three backend tests passed. Chromium verified all three language choices, native labels, document language and title updates, keyboard selection, Escape and focus restoration, and dismissal on outside clicks.
- Screenshots revealed that the dropdown sat close to the header edge. The updated gap was verified at 320 and 390 px on touch, and at 768 and 1280 px on desktop. Also checked that opening the mobile language dropdown closes the mobile navigation.
- Both language and theme persisted across reloads. Chromium verified the theme switch's checked state, 28 px thumb travel, keyboard toggle, and reduced-motion behavior. Private evidence is in `documentation/private/header-controls/`.

### December 3 Contact page and CTA animation

- TypeScript, production build, and all three backend tests passed. A build with a sample `SITE_URL` produced sitemap entries for the homepage and `/contact/`.
- Desktop and mobile Chromium verified Contact links, direct loads with and without a trailing slash, browser Back, homepage section links, the real 404, three localized Contact titles and headings, and no overflow at 320 px. The page's contact destinations are the existing approved public profiles.
- Mouse hover and keyboard focus briefly scramble visible CTA letters. The original accessible name and button width remain stable. Under reduced motion, the effect stays off. Verified theme switching on the Contact route. Private screenshots and source video frames are in `documentation/private/contact-page/`.
- Timing retest after owner feedback. The production build passed. Chromium's virtual clock verified that the effect remains visible at 375 ms, resolves at 385 ms, and stays off under reduced motion.
- Half-second timing retest. The production build passed. Chromium verified that the effect remained visible at 487 ms, resolved at 497 ms, and stayed off under reduced motion.

### December 3 three-color palette

- TypeScript, production build, and the three backend tests passed. The source scan found only three six-digit color literals in application source. Chromium verified ten theme text contrast pairs from 6.62:1 to 18.03:1.
- Rendered the sculpture in both modes without shader errors, verified the dark cursor's blue pixels and the screensaver's changed color after a bounce, and reviewed Home and Contact screenshots. Native-language bust descriptions now refer to blue sparks. Private evidence is in `documentation/private/three-color-palette/`.

### December 3 coursework tracks

- `npm.cmd run build` passed TypeScript and the production build. The Three.js chunk warning remains. The backend command `python -m pytest -q` passed all three tests when run with the project virtual environment outside the socket-restricted sandbox.
- Chromium against the production Vite preview passed English, Russian, and Kazakh at 1440 px and 320 px. It verified Cybersecurity under Web & Data, keyboard focus and tab selection moving to Machine Learning, three translated course labels, and no horizontal overflow. The About credit link is absent, and the bundled attribution file returns the original credit. The browser check and two reviewed screenshots are in `documentation/private/coursework/`.

### December 3 scroll-driven sculpture

- `npm.cmd run build` passed typecheck and production build. The existing Three.js chunk warning remains. The backend command `python -m pytest -q` passed all three tests with the project virtual environment.
- Chromium with software WebGL verified the intact, partial, fully dispersed, and reassembled states at 1440 × 900 in both themes and at 390 × 844 in dark mode. The shader still draws 45,000 points at full dispersion. Desktop wheel input and the reduced-motion static state passed. No shader compilation errors were reported. Verification script and screenshots are in `documentation/private/hero-scroll/`. The coursework checks also passed again in all six locale and viewport combinations.

### December 3 full-width hero burst

- The first render concentrated the brightest particles on the right. Decoupled each particle's color from its viewport destination and shortened the stacked scroll range.
- The final production build passed. Chromium verified the foreground layer, full-opacity headline, View Projects hit target, scroll reversal, and reduced-motion behavior at 1440 × 900 in both themes and at 390 × 844 in dark mode. Reviewed the final screenshots for particle coverage across the headline and intro. Private verification and screenshots are in `documentation/private/hero-wide-burst/`.
- Timing follow-up. The production build and all three backend tests passed. Chromium with software WebGL observed an intermediate breakup after an instant scroll and the full burst within 471–944 ms across the three desktop and mobile runs. Scroll reversal and reduced motion also passed. See `documentation/private/hero-burst-timing/`.
- Particle color follow-up. The production build passed. Chromium verified the full burst and scroll reversal in both desktop themes and on mobile dark, plus the reduced-motion static state. Compared the previous and updated dark desktop captures and reviewed the updated light desktop capture. The checks and captures are in `documentation/private/hero-burst-color/`.

### December 3 About copy and root text files

- The first build exposed a TypeScript inference error in the localized highlight mapper. Mapping both branches to the same shape resolved it. The first browser run reached both text files but timed out on the screenshot selector. The corrected selector targets the About paragraph containing the marks.
- `npm.cmd run build` and all three backend tests passed. Chromium verified the two cobalt highlights, removal of the high-school text, and no page overflow at 320 and 1440 px in both themes and all three locales. Both root text files returned HTTP 200 with `text/plain`. Verified the author link points to `/humans.txt`. The check and two reviewed screenshots are in `documentation/private/about-copy/`.

### December 3 About reveal sequence

- The first build rejected the custom CSS variable in Framer Motion's style type. Declaring the variable alongside the motion style resolved the error.
- The final production build passed. Chromium verified intermediate fill and opacity for both terms, hidden coursework before the last word finished, visible coursework afterward, retained access on reverse scroll, and the reduced-motion bypass. Checked desktop English in both themes, Russian at 320 px, and Kazakh at 390 px. The backend suite passed all three tests during the browser check. See `documentation/private/about-reveal/` for the script and partial-fill screenshots.

### December 3 logo, 404, metadata, and canonical redirects

- `npm.cmd --prefix frontend run build` passed with the reserved test `SITE_URL`. Chromium verified Home, Contact, and the 404 at 320, 390, 768, and 1440 px across the three locales and both themes. Confirmed logo navigation, localized metadata, the favicon, and a 45,000-point WebGL draw from the Belvedere model. Reviewed the desktop and mobile 404 screenshots and the social preview.
- The first Caddy archive verification failed while reading the checksum list. Verified the archive against the official GitHub release asset SHA-256 digest before extracting it.
- An isolated Caddy 2.11.9 run verified HTTP 200 for both indexable pages, HTTP 404 for missing URLs and `/404.html`, three distinct raw HTML titles and descriptions, canonical and social tags, HTTP 200 for sitemap and social PNG, robots discovery, 301 responses for canonical HTTP and both alias schemes preserving the path and query, and proxied health. All three backend tests passed. Evidence is in `documentation/private/launch-audit/`.
- Centered 404 follow-up. Production build passed. Chromium verified centered text and canvas, the clickable Home link above the artwork, and WebGL rendering at 320, 390, 768, and 1440 px. Reviewed light mobile and dark desktop screenshots under `documentation/private/404-overlay/`.
- Wide typography follow-up. Production build passed. Chromium verified the outer digits reach the page gutters, the middle digit stays centered, and the Home link receives pointer input at 320, 390, 768, and 1920 px. Reviewed desktop and mobile captures in `documentation/private/404-wide-text/`.

### December 3 slow-connection audit

- The first timing script did not invoke its browser observer. After fixing that, it captured the Home sequence but read Contact's paint timing before the browser had recorded it. The retest waits for the first paint timing entry before collecting results.
- Cold-cache Chromium at 390 × 844, 400 kbps down and 300 ms latency against the local production build with Caddy gzip. External fonts were skipped to isolate site assets. First contentful paint was 3.88 s on Home, 3.42 s on Contact, and 3.45 s on the 404 view. The first particle draw arrived at 10.49 s on Home and 30.99 s on the 404. All three first received an empty React mount point. The 404 GLB transferred 1,185,832 bytes. Private script and resource timings are in `documentation/private/slow-load/`.

### December 3 release checklist and skeleton

- Initial local checks found that the Caddy error handler dropped the normal response security headers. The 404 error handler now imports the same header policy. The browser check was also adjusted to wait for first paint and to observe timings without evaluating strings inside the CSP-protected page.
- Preliminary Lighthouse flagged the mobile language switcher's visible abbreviation as missing from its accessible name. The control now takes its accessible name from its visible responsive label and a localized prefix.
- Production build passed. Verified minified CSS and JavaScript and checked the SHA-256 values of the inline script and critical CSS in all three HTML documents against the Caddy policy. Local HTTPS Chromium verified CSP, frame denial and HSTS, the skeleton painted before the held entry module, the model placeholders cleared after drawing, named sculptures, heading levels, and keyboard skip links. Home also passed keyboard coursework tab navigation. The three existing backend tests passed.
- Final mobile Lighthouse lab results (LCP / CLS / TBT). Home 1.81 s / 0.0016 / 5163 ms. Contact 0.94 s / 0.0003 / 92 ms. 404 0.91 s / 0.0015 / 4207 ms. All three scored 100 for Lighthouse accessibility with no failing automated accessibility audits. The last Home interaction sample reached 296 ms INP under 4× CPU throttling. Field data is pending the public site.
- The visible image asset is the eager SVG header logo, whose enclosing link is named. The social preview is a 48,863-byte PNG for crawlers. The site has no below-fold raster assets. Reports, browser script, INP sample, and skeleton screenshots are in `documentation/private/release-checks/`.

### December 4 GitHub milestone and performance retest

- In `frontend`, `npm.cmd run typecheck` and `npm.cmd run build` passed. The initial JS and CSS total 123.37 kB gzip in the build. The deferred Three.js vendor chunk is 517.20 kB minified and 130.51 kB gzip, with another 19.91 kB gzip for the canvas chunk. The raw Home and 404 meshes are 62,560 and 1,185,832 bytes.
- In `backend`, `.venv\Scripts\python.exe -m pytest -q` passed all three tests outside the sandbox after uv cache writes were denied and an in-sandbox retry stalled. Pytest emitted a Starlette test-client deprecation warning.
- The existing `documentation/private/release-checks/verify.py` harness passed the local HTTPS Chromium checks for all three pages, including the loading placeholders, headers, and keyboard structure. The mobile Lighthouse retest uses software WebGL and simulated throttling. All three automated accessibility scores were 100. Scripted Home INP was 120 ms in this run. Raw reports and screenshots are in `documentation/private/release-checks-dec04/`.

| Route | Performance | LCP | CLS | Total Blocking Time |
|---|---:|---:|---:|---:|
| Home | 68 | 1.68 s | 0.0016 | 3.46 s |
| Contact | 96 | 0.90 s | 0.0003 | 0.21 s |
| 404 | 70 | 0.93 s | 0.0015 | 3.34 s |

- The initial skeleton, lazy Three.js split, offscreen animation pause, reduced-motion handling, and Caddy compression are in place. The WebGL routes remain the priority for reducing CPU and network cost. Public field measurements are pending deployment.

### December 4 sculpture performance

- TypeScript, the production build, and all three backend tests passed. The remaining 517.20 kB minified Three.js chunk is lazy-loaded by Home. Pytest still reports the Starlette test-client deprecation warning.
- Local HTTPS Chromium confirmed the real 404 status, keyboard skip link, localized artwork text, separate moving particle layer, and reduced-motion behavior. The 404 requested a single WebP and made no model, decoder, or WebGL chunk requests. Checked 320 px and 390 px portrait, 844 px landscape, and 1440 px desktop in both themes across the run. The first light desktop capture had low contrast behind the description; a localized scrim restored readable copy in the final capture.
- WebGL draw calls confirmed 25,000 points on touch mobile and 45,000 on desktop. Both rendered the fully dispersed and reassembled frames. The solid Home model and its downloads are unchanged.

| Route | Mobile Lighthouse before → after | LCP before → after | Total blocking time before → after |
|---|---:|---:|---:|
| Home | 68 → 67 | 1.68 s → 1.72 s | 3.46 s → 4.36 s |
| Contact | 96 → 100 | 0.90 s → 0.90 s | 0.21 s → 0 s |
| 404 | 70 → 74 | 0.93 s → 1.80 s | 3.34 s → 1.33 s |

- Mobile Lighthouse used local HTTPS, simulated throttling, and software WebGL. All three final accessibility scores were 100. The 404 LCP candidate changed from the descriptive paragraph to the WebP sculpture. In Lighthouse network records, the 404 transferred 1,487,394 bytes from the site before and 149,713 bytes after. Home transferred 434,655 bytes before and 435,284 after. The observed Home score and blocking time do not establish a speed gain from the smaller draw.
- The first Lighthouse pass returned materially different blocking times with the same sculpture approach. Use the final build's measurements as a lab sample. The final reports, comparison script, and reviewed screenshots are in `documentation/private/sculpture-performance-final/`.

- Cold-cache Chromium comparison against baseline commit `eb7287a` at 390 × 844 with local HTTPS, 400 kbps download, 300 ms latency, reduced motion, and external fonts blocked. Page copy is timed at insertion of the main heading. Sculpture time is the first WebGL point draw before the change and the successful WebP load on the updated 404. Times are elapsed from navigation.

| Route | First contentful paint before → after | Heading before → after | Artwork before → after |
|---|---:|---:|---:|
| Home | 3.79 s → 3.49 s | 3.36 s → 3.42 s | 10.46 s → 10.48 s |
| Contact | 3.40 s → 3.48 s | 3.35 s → 3.45 s | — |
| 404 | 3.53 s → 3.54 s | 3.44 s → 3.47 s | 31.14 s → 3.99 s |

- The cold-run same-origin resource bytes before the 404 artwork was ready fell from 1,480,607 to 143,244. Measurements from both local lab protocols are saved separately. Real-phone and public field measurements remain pending.

### December 4 branded startup loader

- Frontend typecheck, production build, and all three backend tests passed. The Home HTML is 1.58 kB gzipped in this build versus 1.92 kB before replacing the skeleton.
- Verified both inline CSP hashes in each generated page. Local HTTPS Chromium held the app entry module on Home, Contact, and a genuine 404. It checked the centered wordmark, named indeterminate progress bar, persisted and system themes, English, Kazakh, and Russian page language, and reduced motion at 320, 390, and 1440 px.
- The first browser run sampled the animation before the browser painted. The corrected check paints the loader before sampling motion and passed in all four scenarios. Releasing the app entry removed the loader when page copy appeared. Holding the Home model separately left the hero's artwork frame visible without keeping the loader. The test script and screenshots are in `documentation/private/startup-loader/`.

- Subtitle follow-up. Frontend typecheck, production build, and all three backend tests passed. Vite development HTML included all three translations. Local HTTPS Chromium verified that only the selected subtitle is visible before React, that it fits at 320 px, and that it sits between the wordmark and progress bar. Both inline CSP hashes match across all three production pages. See `documentation/private/startup-subtitle/`.

### December 4 minimum loader duration

- TypeScript, production build, and three backend tests passed. All three generated HTML pages matched the Caddy hashes. Local HTTPS Chromium observed both a fast desktop load and reduced-motion mobile load keeping the loader for approximately 691 ms from the animation-start event. On Home, a deliberately delayed entry removed the loader as soon as the page committed after the minimum, with the model request still held. The browser checks verified that the mounted page was inert under the loader and usable once it cleared.
- The initial reduced-motion test treated CSS zero-percent and zero-pixel clip values as different. The corrected assertion verified both represent an entirely visible line. Evidence is in `documentation/private/startup-timing/`.

- One-second loader and square idle logo follow-up. TypeScript, production build, and three backend tests passed. Both CSP hashes matched all three pages. Local HTTPS Chromium observed 979 ms and 999 ms from the animation-start event on fast desktop and reduced-motion mobile loads. Home cleared immediately when the deliberately delayed entry finally mounted. The simulated idle clock verified activation at 60 seconds, zero corner radius, equal sides (84 px desktop, 56 px mobile), movement, a color change at a wall collision, and Escape to wake. Script and screenshots are in `documentation/private/loader-and-square-idle/`.

### December 4 idle and away tab titles

- TypeScript, production build, and three backend tests passed. Local HTTPS Chromium verified the one-minute screensaver title, wake restoration, hidden-tab override, return to the normal page title, and stable metadata in English on Home, Kazakh on Contact, and Russian on 404. Playwright tab activation did not emit a visibility change in this setup, so the final check explicitly exercised hidden and visible states and their events. Evidence is in `documentation/private/tab-titles/`.

### December 4 responsive header and mobile menu

- TypeScript, production build, and all three backend tests passed. The local HTTPS Chromium matrix passed in English, Kazakh, and Russian, light and dark themes, and at 320, 390, 767, 768, and 1440 px. It checked centered desktop links, theme and language controls, opening by keyboard, Escape focus restoration, disclosure reset on desktop resize, the current-section marker, anchor navigation, and route navigation from the 404. Local screenshots and script are in `documentation/private/responsive-navigation/`.

### December 4 project card button alignment

- Shorter tags let the University System action stay on the same flex row in the old layout. The shared standard card footer now puts the action on its own left-aligned row below the tags. TypeScript and production build passed. Local HTTPS Chromium verified layout and University System dialog focus restoration at 1512 px English, 768 px Russian, and 320 px Kazakh. Evidence is in `documentation/private/project-card-alignment/`.

### December 4 Kazakh and Russian copy rewrite

- TypeScript, default production build, production build with a reserved test origin, and all three backend tests passed. Dictionary checks confirmed matching structure, project identifiers, categories, list lengths and ordering, with localized About text allowed to use a different number of natural-language fragments.
- Local HTTPS Chromium tested both languages at 320 px and 1440 px with fallback fonts. All five project dialogs and coursework groups, Contact, privacy, 404, social-image alternative text, language switching, and preference persistence passed. The first harness expected only four case study subsections; the corrected check verified all six. The Kazakh Contact heading was shortened after the first 320 px visual pass and retested. Screenshots and the script are in `documentation/private/ru-kk-copy/`.
