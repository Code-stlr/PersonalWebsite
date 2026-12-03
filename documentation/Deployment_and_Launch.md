# Deployment and Launch Evidence

| Item | Value or evidence |
|---|---|
| Hosting | VPS with Caddy and DuckDNS, selected by the owner |
| Public HTTPS URL | Pending |
| Final commit and tag or archive | Pending |
| Launch date | Pending |
| Screenshots and public smoke tests | Pending (VPS HTTPS deployment); local Vite + FastAPI `GET /api/health` verified (`uv run pytest -v`: 3 passed) |
| Hosting limitations or known issues | Pending |

The Windows local launcher now handles occupied or reserved ports and opens the actual local URL. This was verified with both defaults unavailable. See [Testing_and_Defects.md](Testing_and_Defects.md).

Set `SITE_URL` to the confirmed public HTTPS origin before running the frontend production build. Vite emits `dist/sitemap.xml` containing the homepage and `/contact/` URLs. The footer provides the human-readable site map. XML generation is verified with a sample origin. Check XML delivery and direct loading of `/contact/` on the public host after deployment.
