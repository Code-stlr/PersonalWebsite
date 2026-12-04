# Deployment and Launch Evidence

| Item | Value or evidence |
|---|---|
| Hosting | Shared Azure Ubuntu VPS with Caddy, DuckDNS, and a dedicated systemd health service |
| Public HTTPS URL | https://callmex.duckdns.org/ |
| Deployed commit and release tag | `c031258dea0a71457a3b7f319ea7d47d98b295cf`, `launch-2026-12-04` |
| Launch date | 2026-12-04 |
| Screenshots and public smoke tests | Chromium at 1440×900 and 390×844 in English, Kazakh, and Russian. Private captures and HTTP evidence are in `documentation/private/azure-launch/`. |
| Hosting limitations or known issues | Vite warns that the Three.js vendor chunk exceeds 500 kB before compression. Public field performance awaits traffic. |

The Windows local launcher now handles occupied or reserved ports and opens the actual local URL. This was verified with both defaults unavailable. See [Testing_and_Defects.md](Testing_and_Defects.md).

Set `SITE_URL` to the confirmed public HTTPS origin before building. The build uses it for both canonical tags, the absolute social image URL, the two entries in `sitemap.xml`, and the sitemap directive in `robots.txt`. Caddy's `SITE_DOMAIN` must match the hostname. Enable the optional alias config only for an alternate hostname with DNS pointed to the same server.

Local Caddy 2.11.9 testing with a reserved hostname first verified the metadata, sitemap, branded 404, social PNG, and canonical redirects.

Azure runs Caddy 2.6.2. Its config adapter rejected the newer status-specific `handle_errors` and single-argument `rewrite` forms. The explicit status matcher and wildcard rewrite validated on Azure before release. The systemd service uses port 8024 on loopback. Set Caddy's `SITE_API_UPSTREAM` to `127.0.0.1:8024` and `SITE_ROOT` to `/srv/ehsan-portfolio/current/dist` for this host.

## Public verification

- DuckDNS resolved to the Azure host. The public TLS certificate was issued by Let's Encrypt and names `callmex.duckdns.org`. HTTP and duplicate route requests returned the expected 301 redirects.
- Home, Contact, health, sitemap, robots, and the social image returned 200. A missing route returned the branded 404. Home and Contact metadata use the live canonical URLs. CSP and HSTS were present, and the served Home, Contact, 404 and social image matched the production build byte for byte.
- Desktop and mobile Chromium checked all three locales, live Home artwork, translated headings and document language, Contact navigation and profile link targets, and the 404 Home link. The screenshots show Home, Contact and 404 at each size. The test checked external profile URLs in the page without signing in to the external services.
- `ehsan-portfolio-api` is enabled and active on `127.0.0.1:8024`. Public `GET /api/health` returned `{"status":"ok","service":"ehsan-portfolio-api"}`. The three neighboring HTTPS sites returned 200 before and after the Caddy reload.
- The host records the release in `/srv/ehsan-portfolio/current/RELEASE_COMMIT`. The previous shared Caddy config is backed up at `/var/backups/ehsan-portfolio/Caddyfile.c031258dea0a71457a3b7f319ea7d47d98b295cf`.
