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

Set `SITE_URL` to the confirmed public HTTPS origin before building. The build uses it for both canonical tags, the absolute social image URL, the two entries in `sitemap.xml`, and the sitemap directive in `robots.txt`. Caddy's `SITE_DOMAIN` must match the hostname. Enable the optional alias config only for an alternate hostname with DNS pointed to the same server.

Local Caddy 2.11.9 testing with a reserved test hostname verified the raw Home and Contact metadata, sitemap delivery, the branded HTTP 404 response, the social PNG, and HTTP 301 redirects from canonical HTTP and both alias schemes. The final public hostname, DNS, certificate, and deployed responses remain pending.

Azure runs Caddy 2.6.2. Its config adapter rejected the newer status-specific `handle_errors` and single-argument `rewrite` forms. The explicit status matcher and wildcard rewrite validated on Azure before release. The systemd service uses port 8024 on loopback. Set Caddy's `SITE_API_UPSTREAM` to `127.0.0.1:8024` and `SITE_ROOT` to `/srv/ehsan-portfolio/current/dist` for this host.
