# T1. Requirements Baseline & Agile Plan

## 1. Project Brief
- **Project:** Personal Portfolio Website for **Ehsan Bali** (TSIS #01 — Software Engineering, KBTU).
- **Target Audience:**
  1. Software & Blockchain Engineering recruiters / hiring managers.
  2. KBTU instructors, course reviewers, and peers.
  3. Potential project collaborators and hackathon teammates.
- **User Goals:**
  - Quickly understand Ehsan's academic background (KBTU Information Systems, high school in Aktau), technical interests (blockchain, full-stack systems), and personal character (builder mindset, swimming).
  - Explore interactive project showcases with clear problem/solution/stack summaries.
  - Switch seamlessly between **Kazakh (`kk`)**, **Russian (`ru`)**, and **English (`en`)**, as well as **Light** and **Dark** themes.
  - Reach out safely via a validated contact form or public professional links.
- **Project Scope:**
  - Single-page / multi-section responsive React + TypeScript web app with smooth animations, interactive project filtering/modals, theme toggle, 3-language support, and a FastAPI (`uv`) contact backend served behind Caddy HTTPS on a DuckDNS domain.
- **Constraints:**
  - Must be served over **HTTPS** (Caddy + DuckDNS on VPS).
  - Must support **Kazakh, Russian, and English** completely (including UI, metadata, and validation errors).
  - Zero paid domains or paid AI platform subscriptions required.
  - All personal data must respect privacy boundaries (no phone, address, grades, or private IDs).
- **Risks & Mitigations:**
  - *Risk:* Heavy animations hurting mobile performance → *Mitigation:* GPU-accelerated CSS/Framer Motion transforms, `prefers-reduced-motion` support, code splitting.
  - *Risk:* Incomplete or inconsistent translations → *Mitigation:* Centralized typed i18n schema (`kk`/`ru`/`en`) with TypeScript compile-time key parity checks.
  - *Risk:* Contact form spam/abuse → *Mitigation:* FastAPI Pydantic validation, honeypot field, and IP rate limiting.
- **Exclusions (Out of Scope):**
  - User authentication / login system (`no auth` for this release).
  - Public display of private grades, transcripts, phone numbers, or home address.
  - E-commerce, payments, or CMS admin panel.

---

## 2. Functional Requirements (`FR`)
| ID | Requirement | Priority |
|---|---|---|
| **FR-01** | **Home & Identity Hero:** Display Ehsan Bali's name, role (3rd-year KBTU IS student, blockchain enthusiast), short intro, and primary CTAs. | Must |
| **FR-02** | **3-Language Switcher:** Allow switching between Kazakh (`kk`), Russian (`ru`), and English (`en`) from the persistent header on every view without losing context. | Must |
| **FR-03** | **Light & Dark Mode:** Provide a theme toggle supporting Light and Dark modes, persisting user preference in `localStorage` and respecting OS preference on first visit. | Must |
| **FR-04** | **Education & Learning Portfolio:** Present KBTU (Information Systems, 3rd year), previous high school in Aktau, and completed subjects (`[TBD — Iteration 2]`). | Must |
| **FR-05** | **Interactive Project Showcase:** Display 5 core projects (SweetSaver, Cross-Border Telegram Remittance Bot, Pharmacy-IS, Pure Java University System, Telegram Job-Matching Bot) with category filters and detail modals/drawers. | Must |
| **FR-06** | **Hobbies & Extracurriculars:** Present personal interests (swimming, building systems, blockchain research) and achievements. | Should |
| **FR-07** | **Future Study & Career Plans:** Present future blockchain development and career goals (`[TBD — Iteration 2]` expansion). | Should |
| **FR-08** | **Validated Contact Form & Safe Links:** Provide a contact form connected to `POST /api/contact` with localized client & server validation, plus safe professional links (`[TBD — Iteration 2]`). | Must |
| **FR-09** | **Privacy Statement & Footer:** Display a concise privacy statement explaining what data is (and is not) collected by the site and contact form. | Must |
| **FR-10** | **Graceful 404 / Error Handling:** Handle unknown routes and API/network failures gracefully with localized user-friendly messages. | Should |

---

## 3. Non-Functional Requirements (`NFR`)
| ID | Category | Requirement |
|---|---|---|
| **NFR-01** | **Responsiveness** | Layout adapts cleanly across mobile (`360px+`), tablet (`768px+`), and desktop (`1280px+`) with zero horizontal overflow. |
| **NFR-02** | **Usability** | Navigation requires ≤2 clicks to reach any section; active language and theme are always clearly indicated. |
| **NFR-03** | **Accessibility** | Semantic HTML5 landmarks, keyboard-navigable controls, visible focus states, WCAG AA contrast in both Light and Dark modes, and descriptive `alt` text. |
| **NFR-04** | **Privacy** | No tracking cookies, no third-party analytics, and zero exposure of private identifiers, phone numbers, home addresses, or grades. |
| **NFR-05** | **Security** | HTTPS-only via Caddy, strict Pydantic input validation, honeypot + rate limiting on `/api/contact`, and no exposed secrets or stack traces. |
| **NFR-06** | **Performance** | Optimized Vite production bundle with code splitting, compressed assets, and target Lighthouse Performance ≥ 90 on desktop/mobile. |
| **NFR-07** | **Maintainability** | Strict TypeScript, modular component architecture, centralized typed i18n dictionaries, and documented `uv` Python environment. |
| **NFR-08** | **Encoding & i18n** | UTF-8 encoding everywhere; accurate rendering of Kazakh (`ә, ғ, қ, ң, ө, ұ, ү, һ, і`) and Russian Cyrillic characters; dynamic `<html lang>` updates. |

---

## 4. User Stories (`US`) & Acceptance Criteria (`AC`)

### US-01: Multilingual Navigation
*As a visitor, I want to switch the website between Kazakh, Russian, and English so I can read all content in my preferred language.*
- **AC-01:** **Given** a visitor is on any section of the website, **When** they select `ҚАЗ`, `РУС`, or `ENG` in the header, **Then** all navigation labels, headings, project descriptions, buttons, `<title>`, and `<html lang>` update immediately without a page reload or losing scroll context.
- **AC-02:** **Given** a visitor selects a language and reloads the browser, **When** the page initializes, **Then** their selected language is restored from `localStorage`.

### US-02: Light & Dark Theme Switching
*As a visitor, I want to toggle between Light and Dark mode so I can view the site comfortably in any lighting condition.*
- **AC-03:** **Given** a visitor clicks the theme toggle button, **When** the theme switches between Light and Dark, **Then** all surfaces, text, borders, and project cards maintain readable contrast and persist across reloads.

### US-03: Responsive Desktop & Mobile Experience
*As a mobile or desktop user, I want the layout and navigation to adapt to my screen size so I can browse comfortably on any device.*
- **AC-04:** **Given** a viewport width of `375px` (mobile) or `1440px` (desktop), **When** the page renders, **Then** navigation collapses into an accessible mobile menu on small screens and all sections render without horizontal scrolling or clipped text.

### US-04: Interactive Project Exploration
*As a recruiter or peer, I want to filter and inspect Ehsan's projects so I can evaluate his engineering skills.*
- **AC-05:** **Given** the Projects section is visible, **When** a visitor clicks a category filter (e.g., All, Web, Bots, Systems), **Then** the displayed project cards animate smoothly to show only matching projects.
- **AC-06:** **Given** a visitor clicks on a project card, **When** the project detail modal opens, **Then** it displays the problem, architecture/tech stack, and key features in the active language, and can be closed via button or `Escape` key.

### US-05: Education, Hobbies & Personal Story
*As a visitor, I want to learn about Ehsan's education at KBTU, high school background, and interests so I understand his background.*
- **AC-07:** **Given** a visitor scrolls to the About & Education sections, **When** the content loads, **Then** KBTU (3rd year, Information Systems), high school in Aktau, swimming, and blockchain enthusiasm are accurately presented without exposing private personal identifiers.

### US-06: Safe Contact Form Submission
*As a recruiter or collaborator, I want to send Ehsan a message through the website so I can reach him without exposing anyone's personal data unnecessarily.*
- **AC-08:** **Given** a visitor submits an empty or invalid email in the contact form, **When** validation runs, **Then** localized error messages appear next to the invalid fields and no network request is sent.
- **AC-09:** **Given** a visitor submits a valid name, email, and message, **When** `POST /api/contact` succeeds, **Then** the UI displays a localized confirmation message and clears the form.
- **AC-10:** **Given** the backend is unreachable or returns a rate-limit error, **When** the form is submitted, **Then** the UI displays a localized, graceful error message without crashing.

### US-07: Privacy & Accessibility Compliance
*As a visitor using keyboard navigation or caring about privacy, I want accessible controls and a clear privacy statement.*
- **AC-11:** **Given** a user navigates using only `Tab`, `Enter`, and `Escape`, **When** moving through header controls, project cards, modals, and the contact form, **Then** focus indicators are clearly visible and all interactive elements are operable.
- **AC-12:** **Given** a visitor opens the footer/privacy section, **When** reading the privacy statement, **Then** it clearly states that no tracking cookies are used and form data is used solely to reply.

---

## 5. Prioritized Agile Backlog & Iterations

### Iteration 1 — Core Foundation & MVP
1. `FR-01` Home & Hero section with animations
2. `FR-02` Typed 3-language i18n engine (`kk`, `ru`, `en`)
3. `FR-03` Light/Dark theme engine
4. `FR-04` Education & About section
5. `FR-05` Interactive Project Showcase (5 projects + filter + modal)
6. `FR-08` FastAPI (`uv`) backend `/api/health` & `/api/contact`

### Iteration 2 — Content Completion, Hardening & Launch
1. Populate `[TBD — Iteration 2]` items (completed subjects, exact Aktau high school name if desired, safe contact links, expanded future plans)
2. `FR-06` & `FR-07` Hobbies/Achievements & Future Plans polish
3. `FR-09` & `FR-10` Privacy notice, 404/error states, performance optimization (lazy loading, bundle audit)
4. **T6** Automated + peer manual testing (12+ test cases) & security hardening
5. **T7** Agentic code review (3 accepted, 1 corrected, 1 rejected)
6. **T8** VPS + Caddy + DuckDNS HTTPS deployment & 400–600 word reflection

---

## 6. Teacher Supervision Checkpoint Log
| Checkpoint | Focus | Status | Notes / Changes |
|---|---|---|---|
| **#01 Requirements** | Scope, public/private content, stories, criteria, backlog | Pending | Baseline authored in T1 & T2 |
| **#02 Design** | Sitemap, wireframes, UML, architecture, multilingual plan | Pending | Baseline authored in T3 |
| **#03 Prototype** | First deployed/local version, repo structure, risks | Pending | Scheduled after Iteration 1 |
| **#04 Quality** | Traceability, executed tests, defects, agentic review | Pending | Scheduled in Iteration 2 |
| **#05 Launch** | Public HTTPS URL, final evidence, reflection, demo | Pending | Scheduled before Dec 06, 2026 |
