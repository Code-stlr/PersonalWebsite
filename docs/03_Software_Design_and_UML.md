# T3. Software Design, Wireframes & UML Models

## 1. Sitemap
Because the site prioritizes speed, storytelling, and zero-reload language switching, it uses a **structured single-page application (SPA)** with clear anchor-navigable sections and a fallback 404 view:

```text
/ (Home)
├── #hero          — Introduction, Role, Quick CTAs, Language (KK/RU/EN) & Theme Toggle
├── #about         — Education (KBTU IS 3rd Year, Aktau High School) & Completed Subjects
├── #projects      — Filterable Interactive Project Showcase (5 Projects + Detail Modal)
├── #interests     — Blockchain Vision, Swimming, Future Plans
├── #contact       — Validated Contact Form (POST /api/contact) & Safe Professional Links
└── /privacy       — Inline Modal / Footer Drawer with Privacy Statement
```

---

## 2. Low-Fidelity Wireframes

### Desktop Layout (`1280px+`)
```text
+-------------------------------------------------------------------------+
| [EB.]   About   Projects   Interests   Contact    [KK|RU|EN]  [Sun/Moon]|
+-------------------------------------------------------------------------+
|                                                                         |
|   Ehsan Bali                                                            |
|   3rd-Year Information Systems @ KBTU · Future Blockchain Developer     |
|   "Loves building systems, low-latency bots, and swimming."             |
|   [ Explore Projects ]   [ Contact Me ]                                 |
|                                                                         |
+-------------------------------------------------------------------------+
|  EDUCATION & BACKGROUND                                                 |
|  +-------------------------------+  +---------------------------------+ |
|  | KBTU (3rd Year)               |  | Completed Subjects & Skills     | |
|  | B.Sc. Information Systems     |  | [TBD - Iteration 2]             | |
|  | High School: Aktau            |  |                                 | |
|  +-------------------------------+  +---------------------------------+ |
+-------------------------------------------------------------------------+
|  FEATURED PROJECTS          [All] [Web] [Bots & Crypto] [Java Systems]  |
|  +---------------------+ +---------------------+ +--------------------+ |
|  | SweetSaver          | | Crypto Remit Bot    | | Pharmacy-IS        | |
|  | Food-saving market  | | 3-lang TG + 2 exch. | | Multi-branch RBAC  | |
|  +---------------------+ +---------------------+ +--------------------+ |
|  +---------------------+ +---------------------+                        |
|  | University System   | | TG Job Matcher Bot  |                        |
|  | Pure Java replica   | | Channel scraper     |                        |
|  +---------------------+ +---------------------+                        |
+-------------------------------------------------------------------------+
|  INTERESTS & FUTURE PLANS                                               |
|  [ Blockchain Engineering ]   [ Swimming ]   [ Future Roadmap ]         |
+-------------------------------------------------------------------------+
|  CONTACT                                                                |
|  +---------------------------------+  +-------------------------------+ |
|  | Name / Email / Message Form     |  | Safe Links & Privacy Note     | |
|  +---------------------------------+  +-------------------------------+ |
+-------------------------------------------------------------------------+
|  © 2026 Ehsan Bali · Built with React + FastAPI · Privacy Statement     |
+-------------------------------------------------------------------------+
```

### Mobile Layout (`375px`)
```text
+-------------------------------+
| [EB.]     [KK|RU|EN] [Theme][=]|
+-------------------------------+
| Ehsan Bali                    |
| KBTU IS · Blockchain Dev      |
| [Explore Projects] [Contact]  |
+-------------------------------+
| EDUCATION                     |
| [ KBTU - Information Systems ]|
| [ High School - Aktau        ]|
+-------------------------------+
| PROJECTS  [All v]             |
| +---------------------------+ |
| | SweetSaver                | |
| +---------------------------+ |
| | Crypto Remittance Bot     | |
| +---------------------------+ |
| | Pharmacy-IS               | |
| +---------------------------+ |
+-------------------------------+
| CONTACT                       |
| [ Name                      ] |
| [ Email                     ] |
| [ Message                   ] |
| [ Send Message              ] |
+-------------------------------+
| © 2026 Ehsan Bali · Privacy   |
+-------------------------------+
```

---

## 3. Architecture & Mechanisms
- **Frontend (`frontend/`):** React 18 + TypeScript + Vite + Tailwind CSS + Framer Motion.
  - **Language Switching (`i18n`):** A React Context (`LanguageProvider`) holds the active locale (`"en" | "ru" | "kk"`), reads/writes `localStorage`, updates `document.documentElement.lang` and `document.title`, and resolves strongly typed translation objects from `src/i18n/{en,ru,kk}.ts`.
  - **Theme Engine:** A `ThemeProvider` toggles the `dark` class on `<html>`, persists choice in `localStorage`, and defaults to `window.matchMedia('(prefers-color-scheme: dark)')`.
  - **Performance Optimization:** Vite tree-shaking & manual chunking, lazy-loaded project detail modal, hardware-accelerated Framer Motion transitions (`transform`/`opacity`), and `useReducedMotion()` support.
- **Backend (`backend/`):** Python FastAPI managed with `uv`.
  - Exposes `GET /api/health` and `POST /api/contact`.
  - Uses Pydantic v2 schemas for strict validation, a hidden honeypot field (`website`) to drop bots silently, and in-memory IP rate limiting.
- **Deployment (`deploy/`):** VPS running Caddy as the edge reverse proxy with a DuckDNS domain (`*.duckdns.org`). Caddy automatically provisions Let's Encrypt TLS certificates (HTTPS), serves the static `frontend/dist` bundle with Zstd/Gzip compression, and proxies `/api/*` to FastAPI on `127.0.0.1:8000`.

---

## 4. Editable UML Diagrams
- **Sequence Diagram:** [diagrams/sequence_language_and_contact.mmd](../diagrams/sequence_language_and_contact.mmd) (Language switching & Contact API flow)
- **Component Diagram:** [diagrams/component_architecture.mmd](../diagrams/component_architecture.mmd) (Browser, DuckDNS, Caddy HTTPS, Static React SPA, FastAPI `uv` service)

---

## 5. Design Decisions & Trade-offs
1. **React + Vite SPA + FastAPI (`uv`) vs. Next.js Monolith**
   - *Decision:* Separate Vite React frontend + FastAPI (`uv`) backend behind Caddy.
   - *Trade-off:* Slightly more initial setup (2 processes/folders), but gains ultra-fast static edge serving from Caddy, clean separation of concerns, smaller client JS overhead, and alignment with the owner's `uv` + Caddy VPS workflow.
2. **Typed TypeScript i18n Dictionaries vs. Separate Static HTML Files per Language**
   - *Decision:* Single React codebase with strongly typed `en.ts`, `ru.ts`, and `kk.ts` dictionaries.
   - *Trade-off:* Relies on client-side JS for runtime switching, but guarantees 100% structural and key parity at compile time (TypeScript fails the build if a Kazakh or Russian key is missing) and eliminates layout drift across 3 languages.
3. **Caddy Reverse Proxy vs. Manual Nginx + Certbot**
   - *Decision:* Caddy with DuckDNS.
   - *Trade-off:* Less granular legacy module ecosystem than Nginx, but provides zero-config automatic HTTPS, TLS 1.3, HTTP/2–3, and clean 10-line configuration.

---

## 6. Reused Components & Licenses
| Component / Library | Purpose | License |
|---|---|---|
| React & React DOM | UI rendering | MIT |
| Vite & TypeScript | Build tool & static typing | MIT / Apache-2.0 |
| Tailwind CSS | Utility-first styling & Dark mode | MIT |
| Framer Motion | Smooth, accessible animations | MIT |
| Lucide React | Crisp vector icons | ISC |
| FastAPI & Pydantic & Uvicorn | Python API & validation | MIT |
| Caddy | HTTPS web server & reverse proxy | Apache-2.0 |
