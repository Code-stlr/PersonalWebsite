# T3. Software Design, Wireframes & UML Models

Record instructor feedback and resulting design revisions in [Checkpoints.md](../documentation/Checkpoints.md).

## 1. Sitemap
Because the site prioritizes speed, storytelling, and zero-reload language switching, it uses a **structured single-page application (SPA)** with clear anchor-navigable sections and a fallback 404 view:

```text
/ (Home)
├── #hero          — Pinned interactive 3D particle torso + coin-flip stage (BTC → ETH → SOL), intro, CTAs, Language (KK/RU/EN) & Theme Toggle
├── #projects      — Five filterable projects, with EnsoPay leading and accessible case-study dialogs
├── #about         — KBTU, secondary education in Aktau, scroll-lit bio, and interactive Selected Learning explorer
├── #interests     — Swimming, Furniture Design (hobby), and Future Plans (Rust, Solana, DeFi)
├── #contact       — Approved public social and professional profile links
└── #privacy       — Privacy statement modal/section linked from the footer
```

---

## 2. Approved Visual Direction: "Kinetic Sculpture & Ink"

The visual direction synthesizes three owner-selected architectural & WebGL references into an original portfolio tailored to Ehsan Bali's profile (Information Systems, Systems/Blockchain engineering, swimming, and furniture design):
- **Hero Centerpiece:** A **3D particle-dust human torso + upturned hand** (dark obsidian silhouette with fine edge dust in Dark Mode; charcoal-ink silhouette with stone dust in Light Mode) **flipping a particle-sculpted coin**. The coin uses the **exact same sculptural particle theme and shader material as the torso**—never a mismatched gold/cartoon coin—and morphs smoothly between **Bitcoin (`BTC`)**, **Ethereum (`ETH`)**, and **Solana (`SOL`)** at each flip apex.
- **Cursor Trail:** A lightweight **2-pass WebGL FBO ping-pong smoky ink trail** (charcoal ink on Light stone; deep obsidian + subtle electric-cobalt/indigo edge shimmer on Dark obsidian), active only on fine pointers (`(hover: hover) and (pointer: fine)`) and disabled under `prefers-reduced-motion: reduce`.
- **Theme Behavior:** Follows the visitor's OS preference (`prefers-color-scheme`) on first visit, persists explicit overrides in `localStorage`, and supports smooth transitions (CSS View Transitions API where available).
- **Scroll Behavior:** Anthracite-inspired **scroll-driven deepening** with a pinned hero release/disperse transition, scroll-lit About narrative, and directional `clip-path` reveals—engineered for 60 fps without scroll lag (see Section 3).

### Design Tokens & Verified Contrast

| Token / Axis | Light Mode (`#F4F3EF` Warm Stone) | Dark Mode (`#07080C` Deep Obsidian) | Verification / Rationale |
|---|---|---|---|
| **Page Background (`--bg`)** | `#F4F3EF` | `#07080C` | Warm architectural stone vs. obsidian canvas |
| **Card / Surface (`--surface`)** | `#FFFFFF` (`--surface-2: #EAE8E1`) | `#10121A` (`--surface-2: #171A26`) | Clear surface hierarchy in both modes |
| **Primary Text (`--fg`)** | `#121318` | `#F1F2F6` | `16.71:1` light / `17.89:1` dark (WCAG AAA) |
| **Muted Text (`--muted`)** | `#4B5162` | `#9BA3B8` | `7.13:1` light / `7.94:1` dark (WCAG AAA) |
| **Primary Accent (`--accent`)** | `#2645B8` (on-accent `#FFFFFF`) | `#7C9BFF` (on-accent `#07080C`) | `7.20:1` light / `7.62:1` dark; used for links, focus rings, active filters, and subtle particle highlights |
| **Borders (`--border`)** | `#D6D3C9` | `#242938` | Crisp 1 px structural grid lines |

### Typography (100% Kazakh Cyrillic, Russian & English Parity)
All selected Google Fonts include full `latin` + `cyrillic` + `cyrillic-ext` coverage (verified against Google Fonts CSS2 API for Kazakh characters `ә, ғ, қ, ң, ө, ұ, ү, һ, і`):
- **Primary Display & UI Sans:** `Geologica` (`300`, `400`, `500`, `600`, `700`; geometric-humanist architectural forms with tight `-0.03em` display tracking, `clamp(38px, 5.2vw, 76px)` hero H1, `16–18px` body at `1.55–1.65` line-height).
- **Editorial Italic Serif Accent:** `Cormorant Garamond` (`500`, italic `400`/`600` — expressive high-contrast editorial serif accents and pull phrases).
- **Technical HUD / Labels / Indices:** `IBM Plex Mono` (`400`, `500` — crisp engineered monospace for project indices `01 / 05`, live Almaty clock, coin indicator `BTC / ETH / SOL`, stack tags, and coordinates).

### Layout, Media & Interaction Rules
- **Layout:** Centered `max-w-[1200px]` architectural container (`24px` desktop gutters, `16px` mobile gutters) with crisp hairline structural dividers. Projects appear directly after the hero, led by a full-width **EnsoPay** flagship band followed by a 2-column supporting grid (`Pharmacy IS`, `SweetSaver`, `University System (Java)`, `Job Matching Bot`).
- **Interactive Controls:** Persistent floating header bar keeping navigation, `ҚАЗ | РУС | ENG` switcher, and Light/Dark theme toggle reachable in ≤1 click at all viewport widths (`360px`–`1440px+`).
- **Accessibility & Motion:** Explicit `View Case Study` triggers (never card-only hidden gestures), `Escape` + focus-trap + focus-return on dialogs, visible `2px` focus rings (`outline-offset: 2px`), and full `prefers-reduced-motion: reduce` branches rendering static final states cleanly.

### Desktop Wireframe

~~~text
┌──────────────────────────────────────────────────────────────────────────────┐
│ [EB]   Projects   About   Interests   Contact    [ҚАЗ | РУС | ENG]  [Theme] │
└──────────────────────────────────────────────────────────────────────────────┘

  • KBTU · Information Systems · Almaty         [ Full-bleed background stage: ]
  Ehsan Bali                                    [ Sculptural 3D Particle Torso  ]
  Engineering resilient systems                 [ + Articulated 5-Finger Palm   ]
  in motion.                                    [ flipping particle coin:       ]
                                                [ BTC ↻ ETH ↻ SOL (stage click) ]
  [ View Projects ]   [ Get in Touch ]          [ (same sculptural theme)       ]
  ────────── (Scroll-pinned release: figure disperses as Projects rise) ────────

  01 / 05  Projects                      [All]  [Web]  [Bots]  [Systems]
  ┌────────────────────────────────────────────────────────────────────────────┐
  │ 01  EnsoPay (Lead Showcase)                                                │
  │ Cross-border transfer platform · Built solo end-to-end                     │
  │ APIs · Web Scraping · Synchronization · Slippage Handling  [View Study →]  │
  └────────────────────────────────────────────────────────────────────────────┘
  ┌────────────────────────────────────┐  ┌────────────────────────────────────┐
  │ 02  Pharmacy IS (Team)             │  │ 03  SweetSaver (Course Team)       │
  │ Multi-branch UI, auth & DB sync    │  │ Django marketplace, API & admin    │
  └────────────────────────────────────┘  └────────────────────────────────────┘
  ┌────────────────────────────────────┐  ┌────────────────────────────────────┐
  │ 04  University System (Java OOP)   │  │ 05  Job Matching Bot (Solo)        │
  │ Java system, use cases & UML       │  │ OpenAI API, context & vector DB    │
  └────────────────────────────────────┘  └────────────────────────────────────┘

  About & Selected Learning
  [ Scroll-lit narrative: KBTU IS (3rd year) · Secondary education in Aktau ]
  Interactive Topic Filter: [Software Eng] [Web & Data] [Systems] [Blockchain]

  Interests & Future Plans
  [ Swimming · Furniture Design (Hobby) ]   [ Next: Rust · Solana · DeFi ]

  Contact & Privacy
  [ GitHub ]   [ LinkedIn ]   [ Telegram ]   [ Instagram ]         [ Privacy ]
~~~

### Mobile Wireframe (`360px`–`430px`)

~~~text
[EB]                  [ҚАЗ | РУС | ENG] [Theme] [Menu]

• KBTU · Information Systems
Ehsan Bali
Building resilient systems...
[ View Projects ]
[ 3D Torso + Coin Canvas (lightweight mobile budget / static fallback) ]

Projects            [All ▾]
[ 01 EnsoPay ]      [View Case Study]
[ 02 Pharmacy IS ]
[ 03 SweetSaver ]
[ 04 University System (Java) ]
[ 05 Job Matching Bot ]

About               KBTU · Aktau · Coursework chips
Interests & Plans   Swimming · Furniture Design · Rust/Solana/DeFi
Contact             GitHub · LinkedIn · Telegram · Instagram
Footer              [ Privacy ]
~~~

---

## 3. Architecture & Lag-Free Performance Engineering

- **Frontend (`frontend/`):** React 18 + TypeScript + Vite + Tailwind CSS + Framer Motion + **Three.js** (lazy-loaded WebGL modules) + **Lenis** (lightweight smooth scroll, disabled on touch & `prefers-reduced-motion`).
  - **Language Switching (`i18n`):** A React Context (`LanguageProvider`) holds the active locale (`"en" | "ru" | "kk"`), reads/writes `localStorage`, updates `document.documentElement.lang` and `document.title`, and resolves strongly typed translation objects from `src/i18n/{en,ru,kk}.ts`.
  - **Theme Engine (`ThemeProvider`):** Initializes from `localStorage` or `window.matchMedia('(prefers-color-scheme: dark)')`, toggles `.dark` on `<html>`, and passes the active theme uniform (`uTheme: 0.0 | 1.0`) directly to the WebGL shaders so the torso, coin, and smoky ink trail adapt instantly with zero page reload.
  - **3D Torso + Coin Flip Pipeline (`HeroTorsoCanvas.tsx` & `torsoGeometry.ts`):**
    - Renders a single full-bleed (`inset-0 z-0`) Three.js `Points` system (`~10,800` sculpted torso particles + `~2,600` articulated wrist/palm/5-finger particles + `~3,000` milled coin particles on desktop; `~5,000 + 1,600 + 1,900` on mobile) with one custom `ShaderMaterial` so the coin shares the exact obsidian/graphite grain, rim glow, and accent dust of the sculpture, protected behind hero copy by `.hero-scrim`.
    - **Coin Switching (`BTC → ETH → SOL`):** Deterministic parametric 2D signed-distance emblems (`coinEmblemSdf`) with milled 3D rims and depth relief populate 3 attribute buffers (`aPosBtc`, `aPosEth`, `aPosSol`) without separate coin selector buttons. Every `3.8s` (or on hero stage click/keyboard activation), the coin rises, spins `360°`, briefly bursts outward at the apex, and settles into the next emblem (`BTC → ETH → SOL → BTC`).
  - **WebGL Smoky Ink Cursor Trail (`SmokeTrailCanvas.tsx`):**
    - Separate low-resolution (`0.4×` viewport) 2-pass `HalfFloatType` FBO ping-pong simulation (`LinearFilter` upscales smoothly so the smoke stays soft while cutting fragment fill-rate by ~84%).
    - Automatically bypassed on `(hover: none)`, coarse pointers, and `prefers-reduced-motion: reduce`.
  - **Lag-Free Scroll Budget:**
    - `DPR` capped at `1.5` for WebGL canvases (`1.0` on low-core mobile).
    - `IntersectionObserver` pauses the hero `requestAnimationFrame` loop completely once scrolled past the hero runway (`progress >= 1.0`) or when `document.hidden === true`.
    - Zero synchronous layout reads (`getBoundingClientRect`) inside scroll loops; all section animations use GPU-composited `transform`, `opacity`, and `clip-path`, with lazy-loaded modals and dynamic code splitting for Three.js so initial text paints immediately.
- **Backend (`backend/`):** Python FastAPI managed with `uv`.
  - Exposes `GET /api/health` for deployment checks, with a minimal response.
  - Contact uses owner-approved public HTTPS URLs stored separately from presentation; the browser follows each link directly.
- **Deployment (`deploy/`):** VPS running Caddy as the edge reverse proxy with a DuckDNS domain (`*.duckdns.org`). Caddy provisions Let's Encrypt TLS certificates (HTTPS), serves static `frontend/dist` with Zstd/Gzip compression, and proxies `/api/health` to FastAPI on `127.0.0.1:8000`.

---

## 4. Editable UML Diagrams
- **Sequence Diagram:** [diagrams/sequence_language_and_contact.mmd](../diagrams/sequence_language_and_contact.mmd) (Language switching and opening an approved public profile)
- **Component Diagram:** [diagrams/component_architecture.mmd](../diagrams/component_architecture.mmd) (Browser, WebGL Hero/Trail, DuckDNS, Caddy HTTPS, Static React SPA, FastAPI `uv` service)

---

## 5. Design Decisions & Trade-offs
1. **React + Vite SPA + FastAPI (`uv`) vs. Next.js Monolith**
   - *Decision:* Separate Vite React frontend + FastAPI (`uv`) backend behind Caddy.
   - *Trade-off:* Slightly more initial setup (2 processes/folders), but gains ultra-fast static edge serving from Caddy, clean separation of concerns, smaller client JS overhead, and alignment with the owner's `uv` + Caddy VPS workflow.
2. **Unified `THREE.Points` Particle Sculpture + Low-Res FBO Smoke vs. Heavy High-Poly PBR + Native-Res Shaders**
   - *Decision:* Render both the torso/hand and flipping coin inside one `THREE.Points` particle system and run the smoky ink FBO simulation at `0.4×` screen resolution with off-screen rAF pausing.
   - *Trade-off:* Requires careful shader authoring for crisp coin emblem readability (`BTC`/`ETH`/`SOL`), but guarantees unified sculptural aesthetics across Light/Dark themes and eliminates scroll lag across mid-range laptops and phones.
3. **Cyrillic-Extended Architectural Fonts (`Geologica` + `Cormorant Garamond` + `IBM Plex Mono`) vs. Latin-Only Display Fonts**
   - *Decision:* Select distinctive geometric-editorial fonts with verified `cyrillic-ext` glyph tables rather than Latin-only studio fonts (`Instrument Serif`, `PP Editorial Old`) or generic system defaults (`Inter`).
   - *Trade-off:* Slightly larger variable font payload (~3 subsets), mitigated with `display=swap` and weight pruning, while preventing broken system-font fallbacks on Kazakh (`ә, ғ, қ, ң, ө, ұ, ү, һ, і`) and Russian copy.
4. **Typed TypeScript i18n Dictionaries vs. Separate Static HTML Files per Language**
   - *Decision:* Single React codebase with strongly typed `en.ts`, `ru.ts`, and `kk.ts` dictionaries.
   - *Trade-off:* Relies on client-side JS for runtime switching, but guarantees 100% structural and key parity at compile time and eliminates layout drift across 3 languages.
5. **Caddy Reverse Proxy vs. Manual Nginx + Certbot**
   - *Decision:* Caddy with DuckDNS.
   - *Trade-off:* Less granular legacy module ecosystem than Nginx, but provides zero-config automatic HTTPS, TLS 1.3, HTTP/2–3, and clean 10-line configuration.

---

## 6. Reused Components & Licenses
| Component / Library | Purpose | License |
|---|---|---|
| React & React DOM | UI rendering | MIT |
| Vite & TypeScript | Build tool & static typing | MIT / Apache-2.0 |
| Tailwind CSS | Utility-first styling & Dark mode | MIT |
| Framer Motion | Accessible UI transitions & scroll progress | MIT |
| Three.js (`three`) | WebGL particle torso + coin flip & FBO smoke shader | MIT |
| Lenis (`lenis`) | Lightweight smooth scroll (desktop fine-pointer) | MIT |
| Lucide React | Crisp vector icons | ISC |
| Geologica, Cormorant Garamond, IBM Plex Mono | Trilingual typography (`en` / `ru` / `kk`) | SIL OFL 1.1 |
| FastAPI & Pydantic & Uvicorn | Python health service | MIT |
| Caddy | HTTPS web server & reverse proxy | Apache-2.0 |
