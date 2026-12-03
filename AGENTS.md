# AGENTS.md — Engineering Conventions & Guardrails

Before working on this project, read [documentation/RULES.md](documentation/RULES.md) and the assessment file for the current stage. Record evidence and update the handoff as part of the same work.

## 1. Project Scope
- **Owner:** Ehsan Bali (3rd-year Information Systems student at KBTU)
- **Purpose:** Personal portfolio website for TSIS #01 showcasing education, projects, hobbies, skills, and safe contact methods.
- **Languages:** Kazakh (`kk`), Russian (`ru`), and English (`en`) — 100% parity across all UI labels, metadata, and validation messages.
- **Authentication:** Explicitly out of scope (`no auth`). Do not create login forms or fake access control.

## 2. Architecture & Tech Stack
- **Frontend:** React + TypeScript + Vite + Tailwind CSS + Framer Motion.
  - Keep all user-facing copy in structured i18n dictionaries (`kk`, `ru`, `en`), never hardcoded inside JSX components.
  - Support both **Light** and **Dark** themes via CSS variables / Tailwind `dark:` class with `localStorage` persistence and `prefers-color-scheme` fallback.
  - Optimize for user performance: lazy-load heavy sections/modals, optimize images (WebP/SVG), respect `prefers-reduced-motion`.
- **Backend:** Python FastAPI managed with `uv` (`pyproject.toml` + `uv.lock`).
  - Provide `GET /api/health` with a minimal response. Use approved public LinkedIn, GitHub, and social links for contact.
  - Keep secrets, stack traces, and personal email and phone numbers out of client bundles and API responses.
- **Deployment:** VPS + Caddy (HTTPS) + DuckDNS.

## 3. Privacy & Content Rules (T2)
- Never publish private identifiers, home address, phone number, grades, or official documents.
- Only publish truthful information provided by the owner. Mark unconfirmed content in planning documents as `[TBD — Iteration 2]` and resolve or omit it before launch.

## 4. Coding & Review Standards
- Semantic HTML5 (`<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`), keyboard navigation, visible focus rings, and `alt` text on all images.
- Update `<html lang="...">` and `<title>` dynamically when switching between `kk`, `ru`, and `en`.
- Run TypeScript typecheck, production build, and backend tests before committing.
- Use meaningful commit messages (e.g., `docs(t1): add requirements baseline and agile backlog`).

## 5. Agent roles
- The active agent handles implementation and verification directly. Delegate only when the owner explicitly requests it.
