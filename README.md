# Ehsan Bali — Personal Website (TSIS #01)

A multilingual (**Kazakh, Russian, English**), animated, light/dark-themed personal portfolio website built for **Software Engineering TSIS #01** at **KBTU** following a traceable engineering workflow (Requirements → Content & Ethics → Design & UML → Implementation → Testing & Security → AI Review → Deployment).

## Tech Stack
- **Frontend:** React 18 + TypeScript + Vite + Tailwind CSS + Framer Motion + Three.js (WebGL) + Lenis + Lucide Icons
- **Backend API:** Python 3.12 + FastAPI (managed via `uv`) for `GET /api/health`
- **Hosting & HTTPS:** Self-hosted on VPS behind **Caddy** (automatic Let's Encrypt HTTPS) with a **DuckDNS** domain

## Repository Structure
```text
├── docs/                  # Engineering documentation (T1–T8)
│   ├── 01_Requirements_and_Agile_Plan.md
│   ├── 02_Content_Privacy_Ethics.md
│   ├── 03_Software_Design_and_UML.md
│   ├── 04_Vibe_Coded_Implementation.md
│   ├── 05_Multilingual_and_Accessible_Experience.md
│   ├── 06_Testing_Security_and_Quality.md
│   ├── 07_Repository_AI_Workflow_and_Review.md
│   └── 08_Deployment_Launch_and_Reflection.md
├── documentation/         # Evidence records and agent handoff
├── diagrams/              # Editable Mermaid (.mmd) UML sources
│   ├── sequence_language_and_contact.mmd
│   └── component_architecture.mmd
├── frontend/              # React + TypeScript + Vite application (created in Implementation phase)
├── backend/               # FastAPI + uv service (created in Implementation phase)
├── deploy/                # Caddyfile & VPS deployment config
├── AGENTS.md              # AI coding conventions, scope, and acceptance criteria
├── LICENSE                # MIT License
└── README.md
```

## Local Development

On Windows, install [Node.js LTS](https://nodejs.org/) and [uv](https://docs.astral.sh/uv/getting-started/installation/), then double-click **start.bat** in this folder. The first run installs frontend dependencies and synchronizes the locked Python environment (internet required). It starts both servers on loopback and opens the website in your browser once they are ready.

The website normally opens at http://127.0.0.1:5173 and the API uses port 8000. If either port is unavailable, Windows picks a free port and the launcher opens the correct URL. **Press Enter in the launcher window to stop the two servers it started.** Startup logs are saved under the Git-ignored `documentation/private/launcher/` folder. After changing frontend dependencies, run `npm ci` in `frontend/` to refresh the installed packages.

Manual commands:
- **Frontend:** `cd frontend && npm install && npm run dev`
- **Backend (`uv`):** `cd backend && uv sync && uv run uvicorn app.main:app --reload --port 8000`
- **Production Build:** `cd frontend && npm run build`

Before building for deployment, set `SITE_URL` to the confirmed public HTTPS origin. Vite uses it for the Home and Contact canonical URLs, social cards, and `dist/sitemap.xml`. The generated `robots.txt` advertises the sitemap. Home, Contact, and the error page have their own HTML metadata before JavaScript runs.

Set Caddy's `SITE_DOMAIN` to the same hostname without the scheme. The site redirects HTTP requests to that HTTPS hostname with status 301. If you also own an alternate hostname and its DNS points to this server, set `SITE_ALIAS` and copy `deploy/Caddyfile.alias.example` to `deploy/aliases/redirect.caddy` next to the deployed Caddyfile. Caddy then redirects both HTTP and HTTPS traffic for the alias. Use the standalone canonical hostname for DuckDNS unless you have a configured alias. The static error page is served with status 404.

The Caddy Content Security Policy pins the inline startup script and critical skeleton styles in `frontend/index.html` by SHA-256. If either inline block changes, update its hash in `deploy/Caddyfile` using the exact text between the tags in the generated HTML. Verify the placeholder and both WebGL scenes over HTTPS after a policy change.

## Assessment workflow

Use the eight numbered assessment files in [docs](docs/) and follow the evidence and handoff instructions in [documentation/RULES.md](documentation/RULES.md). The Contact section uses approved public profile links.

## License
MIT License — see [LICENSE](LICENSE). All third-party library licenses are documented in [docs/03_Software_Design_and_UML.md](docs/03_Software_Design_and_UML.md).
