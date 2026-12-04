# Repository Milestones and Code Review

| Date | Commit or tag | Milestone | Verification |
|---|---|---|---|
| 2026-11-28 | `6db7028` | Initial T1–T3 baseline, privacy review, and UML diagrams | Baseline repository check |
| 2026-11-30 | `524b5cd` | Full T1–T8 docs, T3 "Kinetic Sculpture & Ink" spec, and evidence records pushed to `origin/main` | `git check-ignore` verified `AI_Exchanges.md` excluded |
| 2026-12-03 | `feat: refresh portfolio hero, footer, and 404 and add Windows launcher` | GLB bust and shoulder coins, trilingual footer and 404 updates, and Windows launcher with port fallback | `npm.cmd run typecheck`, `npm.cmd run build`, and backend `python -m pytest -q` passed. `git check-ignore` confirmed private evidence paths are excluded. |
| 2026-12-03 | `feat: add contact page and refine portfolio interactions` | Dedicated Contact route, trilingual controls, simplified hero and 404, three-color palette, and modal and motion refinements | Frontend typecheck and production build passed. All three backend tests passed. The private transcript and captures are Git-ignored. |
| 2026-12-03 | `feat: scatter the hero bust on scroll and expand coursework` | Scroll-driven hero particles, trilingual Machine Learning and Cybersecurity coursework, and removal of the visible sculpture credit link | Production build and three backend tests passed. Chromium verified the hero and coursework. Private transcripts and browser evidence are Git-ignored. |
| 2026-12-04 | `feat: prepare portfolio for launch` | Current hero and About refinements, EB branding, sculptural 404, loading placeholders, launch metadata, and Caddy changes | TypeScript, production build, three backend tests, and local HTTPS Chromium checks passed. See the mobile Lighthouse results in [Testing_and_Defects.md](Testing_and_Defects.md). |
| 2026-12-04 | `feat: refine startup and reduce sculpture rendering cost` | Trilingual one-second startup loader, lighter 404 artwork, fewer Home particles on mobile, and square idle EB mark | See the timing, responsive, deployment-config, and browser evidence in [Testing_and_Defects.md](Testing_and_Defects.md). |
| 2026-12-04 | `7917ffc`, `launch-2026-12-04` (`c031258`) | Updated navigation and locale copy, then published the Azure release | Typecheck, production build, backend tests, and public HTTPS and browser checks passed. See [Deployment_and_Launch.md](Deployment_and_Launch.md). |

| Review finding and reference | Accepted, corrected, or rejected | Reason and verification | Fix or evidence |
|---|---|---|---|

Formal T7 agentic code review (3 accepted, 1 corrected, 1 rejected) is pending after T4 commit.
