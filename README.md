# Ehsan Bali · Developer Portfolio

**English** · [Қазақша](README.kk.md) · [Русский](README.ru.md)

[Live site](https://callmex.duckdns.org/) · [Contact](https://callmex.duckdns.org/contact/)

A personal portfolio featuring software projects, selected coursework, and interests. The site supports English, Kazakh, and Russian, with light and dark themes. Its Three.js hero uses a particle sculpture and respects reduced-motion preferences.

![Portfolio homepage in dark mode with the Three.js particle sculpture](assets/portfolio-dark.webp)

## Project structure

| Directory | Contents |
| --- | --- |
| `frontend/` | React, TypeScript, Vite, Tailwind CSS, Framer Motion, and Three.js |
| `backend/` | FastAPI service and tests for `GET /api/health` |
| `deploy/` | Caddy and systemd configuration for the live site |

## Run locally

Requires [Node.js](https://nodejs.org/) 22.12+ (or 20.19+ on Node 20), Python 3.12+, and [uv](https://docs.astral.sh/uv/getting-started/installation/). On Windows, open `start.bat` to start both services and open the site in your browser.

To start the services manually, run the following in separate terminals from the repository root.

**Frontend**

```sh
cd frontend
npm ci
npm run dev
```

**Backend**

```sh
cd backend
uv sync --locked
uv run uvicorn app.main:app --port 8000
```

Open [the local site](http://localhost:5173/) or check [API health](http://127.0.0.1:8000/api/health).

## Checks and deployment

Run `npm run typecheck` and `npm run build` in `frontend/`, and `uv run pytest -q` in `backend/`.

For production, set `SITE_URL` to the public HTTPS origin before building. Serve `frontend/dist/` with Caddy and set `SITE_DOMAIN`, `SITE_ROOT`, and `SITE_API_UPSTREAM` to match your host and API service.

## License and credits

Project code is available under the [MIT License](LICENSE). See the [hero bust credits](frontend/public/bust-attribution.txt) and [Belvedere Torso credits](frontend/public/belvedere-attribution.txt) for the artwork licenses.
