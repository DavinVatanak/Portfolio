# Davin Vatanak — portfolio

Binary-inspired static portfolio for Davin Vatanak, Full-Stack Developer and fifth-year engineering student at the Institute of Technology of Cambodia (ITC), available for a 12-week internship starting February 2027. His recent Saat R&D Center internship (Saat Menu, 1 July – 1 October 2026) leads the work and experience sections.

Plain HTML, CSS, and vanilla JavaScript. No build step is required to serve the site.

## Run locally

Open `index.html` directly, or serve the folder with any static server:

```bash
npx serve .
```

`package.json` still holds the original Sass/PostCSS tooling for the base `css/style.css`. Current styling is plain CSS spread across `css/*.css`; avoid running the minifying `build` script unless you intend to rewrite `css/style.css`.

## Structure

- `index.html` — markup, metadata, inline JSON-LD, CV viewer, project dialog and image lightbox.
- `index.js` — public project data, EN/KM translations, archive filter/search/pagination, case-study dialog rendering, copy email, theme and language state, mobile menu.
- `js/internship-config.js` — single source for internship dates, duration, location, graduation, confirmed role and work preferences, contact email, and email subjects; drives the hero badge, availability panel, contact copy, and email links.
- `js/tech-icons.js` — technology registry and inline SVG icon renderer.
- `js/skills.js` — core skills, category tabs, full tech collection.
- `js/showcases.js` — featured project showcases, illustrative Saat Menu workflow, conceptual payment workflow diagram, architecture-diagram data/renderer, showcase gallery and image lightbox.
- `js/private-projects.js` — nine bilingual private projects with extended case-study fields (no live links except Angkor Odyssey metadata).
- `js/notes.js` — four bilingual engineering notes, including delayed Saat Menu payment confirmations, rendered from public-safe implementation details.
- `js/beyond.js` — experience/notes/case-study labels, floating dock with hide-on-down/reveal-on-up behavior, command palette, Phnom Penh clocks.
- `js/cv-viewer.js` — local PDF.js viewer with fit/zoom, open and download actions.
- `js/vendor/pdfjs/` — vendored PDF.js build (Apache-2.0, see `LICENSE`).
- `assets/` — portrait, favicon, project screenshots, technology logos.
- `scripts/check-content.mjs` — content regression assertions.
- `scripts/portrait.js` — regenerates the binary portrait from the source photo.

## Updating content

- Project entries live in `index.js` (public) and `js/private-projects.js` (private).
- Internship availability lives in `js/internship-config.js`. Update dates, duration, email, or recommended preferences there; also update the static meta/OG/Twitter/JSON-LD tags and no-JS `mailto:` fallback in `index.html`. To retire availability after the internship, set `active: false` there.
- Every project needs English and Khmer copy.
- Never add a URL or source link to a private project.
- Keep private descriptions to verified, publication-safe summaries: no source, credentials, or confidential business details.
- Private work uses categories `frontend`, `backend`, `full-stack`, `devops`; the archive filter derives its categories from project data.
- Technology icons are registered once in `js/tech-icons.js` and referenced by name; the Skills & Tools tabs are generated from the same registry.
- [SVG sources and representative marks](assets/tech/SOURCES.md) documents logo provenance and where a representative mark is used.

## Features

- Editorial monochrome layout for mobile, tablet, and desktop; light and dark themes with system preference detection and persistence.
- English and Khmer interface with persistence, dynamic `lang`, and Khmer font fallback in the mono stack.
- Binary portrait in the hero, sampled from a local headshot into a 46×58 grid of 0s and 1s, with pointer/touch interaction, idle flicker, visibility pause, and reduced-motion fallback.
- Hero positioning: "Full-Stack Developer" headline, name and fifth-year ITC line, availability indicator with February 2027 and 12 weeks, concise Saat/KHQR/Angkor intro, live proof link to Angkor Odyssey, and primary "View selected work" / "View CV" actions; mobile puts intro, lede, and CTAs before the portrait.
- Featured showcases: `01 Saat Menu` (internship project with role, organization, team, period, contributions, stack, illustrative demo, case-study CTA), `02 Angkor Odyssey` (live, team project), `03 Cookie Shop Storefront` (private). Each states purpose, contributions, tech, and clearly labels live, private, or illustrative status.
- Saat Menu case study: overview, business problem, target users, role and contributions, team collaboration, stack, key features, customer ordering workflow, merchant management, payment integration, conceptual payment workflow diagram (main path plus delayed confirmation/reconciliation path) with a text alternative, architecture, technical decisions, engineering challenges, solutions, results, and lessons.
- Case-study dialogs with project type/status meta, lead and walkthrough, project context, role, team & collaboration, audience, problem, features, data-driven architecture diagrams, stack, frontend/backend/database, workflow, technical decisions, testing, deployment, expandable challenges & solutions, results, lessons, and a screenshot gallery with an accessible lightbox (previous/next, arrow keys, Escape, backdrop close, focus restore).
- One unified archive of all 23 projects with recruiter-friendly bilingual descriptions, category filters, tech filter, search across titles/descriptions/stack/aliases in both languages, pagination, URL state, empty state with reset, and keyboard-accessible project dialogs. Search accepts `Saat Menu`, `SaatMenu`, `SaatMoney`, `KHQR`, `Restaurant Ordering Platform`, and `Restaurant ordering`.
- Experience & education section: Saat R&D Center Full-Stack Developer Intern card first with team, React ordering, NestJS APIs/merchant tools, SaatMoney/KHQR, delayed-payment reconciliation bullets and an "Explore Saat Menu →" dialog trigger; verified employment (Chrong Baitong Restaurant — Graphic Designer; Restaurant Service Staff), CV-listed engineering/collaborative projects, a compact recruiter-friendly internship availability panel (available for internship; seeking Full-Stack / Backend Development; start February 2027; 12 weeks; Phnom Penh, Cambodia; On-site preferred, open to hybrid; graduation 2027 expected; Khmer/English; Email me and View CV actions), and ITC education. Unconfirmed details are tracked in `MISSING-CONTENT.md`.
- Skills section: 10 core technologies, category tabs (Core, Frontend, Backend, Database, DevOps, Other), per-skill evidence panel, and an expandable full collection grouped by category. Logos are monochrome by default with brand-color treatment on hover, focus, or selection; no proficiency percentages.
- Engineering notes: four bilingual accordion notes with reading times — handling delayed payment confirmations in a restaurant ordering system (Saat Menu, public-safe conceptual lifecycle and reconciliation), binary portrait (real `scripts/portrait.js` excerpt), bilingual static page (real `index.js` excerpt), and booking-window rules across layers plus backup/restore checks (conceptual, no proprietary code). Open state survives language changes.
- About copy grounded in verified background; unverified timeline dates and claims are not shown.
- CV viewer with local PDF.js, fit-to-screen, zoom, open in new tab, and download (`Davin_Vatanak_CV.pdf`); graceful fallback links if PDF rendering fails.
- Contact: professional internship-seeking copy; Email me (prefilled subject "Software Engineering Internship Opportunity – February 2027"), Copy email with clipboard → `execCommand` fallback → selected-text failure message, View CV, Download CV, GitHub/LinkedIn links, Phnom Penh clock. The public LinkedIn URL stays linked; no verification status is displayed.
- Accessibility: skip link, visible focus states, semantic landmarks and headings, labelled controls, `aria-live` status, native modal dialogs with Escape and focus restoration, CV viewer focus trap, 44px touch targets for key mobile controls, `prefers-reduced-motion` support.
- Quiet touches: command palette (`Ctrl+K` / `Cmd+K`), floating section dock that tucks away on intentional downward scroll and returns on upward scroll or keyboard focus, scroll progress, dark/light theme-color meta. The dock respects safe-area insets, hides while dialogs are open, and disables transitions for reduced motion.

## Deployment

Deploy the repository root to any static host (GitHub Pages, Netlify, Vercel). No build command is needed for the current plain-CSS version.

Before publishing:

- Set the real site URL, then add `<link rel="canonical">`, `og:url`, and absolute `og:image` / `twitter:image` URLs. They are currently relative (or absent) because no deployment URL is verified; `https://davinvatanak.github.io/Portfolio/` returned 404 at review time.
- Add a `sitemap.xml` once the canonical URL is known and reference it from `robots.txt`.
- Social crawlers generally require absolute image URLs, so link previews may not render until step 1 is done.
- `screenshots/`, `REPOSITORY-INVENTORY.md`, `.claude/`, `node_modules/`, and `debug.log` are local/dev artifacts and are ignored by Git. Deploy from tracked files only.

## Verification

Run from the repo root:

```bash
node scripts/check-content.mjs
node --check index.js
node --check js/internship-config.js
node --check js/showcases.js
node --check js/notes.js
node --check js/beyond.js
node --check js/skills.js
node --check js/cv-viewer.js
node --check js/private-projects.js
node --check js/tech-icons.js
node --check scripts/portrait.js
```

`check-content.mjs` asserts the project counts (14 public repositories, 9 bilingual private projects, 23 total), the core skills count range (8–12), registry/logo integrity (77 unique monochrome logos, 20 color marks), publication-safety of private entries, project technologies resolving to icons, CV filename references in the viewer, and the internship config (confirmed February 2027 start, 12-week duration, contact email/subject, and confirmed role and work preferences).

Browser checks were run with headless Chromium, Firefox, and WebKit (Playwright) against a local static server; the harness lives outside the repo and is not committed. They cover desktop and mobile widths 320–1920, both themes and languages, archive filtering/search/pagination/empty state, all 23 project dialogs, featured walkthroughs, command palette, theme/language persistence, mobile menu, CV viewer fit/zoom/download, copy-email success/fallback/failure, keyboard focus restoration, reduced motion, contrast and overflow. Feature checks also cover the experience section, notes accordions (real code excerpts, open state across language toggle), all three architecture diagrams, expandable challenge/solution entries, the gallery lightbox (open, next/previous, arrow keys, Escape, backdrop, focus restore, Khmer labels), and the case-study dialogs and notes at 320–1920 in both languages and themes. Earlier runs: 64/64 core checks, 19/19 archive/feature checks, 85/85 new-feature checks; screenshots are in `screenshots/final-review/` (ignored by Git).

Final refinement round (30 December 2026): `refine-test.cjs` passed 112/112 checks in Chromium — featured order (Saat Menu, Angkor Odyssey, Cookie Shop Storefront), Saat card facts and "Illustrative demo" label, Saat case-study sections, two-path payment workflow with text alternative and no QR/image, architecture lanes without unverified platform-staff wording, experience link opening the Saat dialog and focus return on Escape, four notes with the delayed-payment note first, all six Saat archive search aliases, 23 unique projects across five pages, 36 width × language × theme overflow combinations (320, 375, 390, 430, 768, 1024, 1280, 1440, 1920), Saat dialog overflow at 320/390, CV viewer smoke, mobile hero order and first-viewport CTA, touch hint, carousel controls/dots/ArrowRight, dock hide/reveal with 24px/12px thresholds, 10px jitter tolerance, focus retention, dialog hiding and reduced motion. A separate cross-browser smoke (`browser-smoke.cjs`) passed 13/13 checks in Chromium, Firefox 1589, and Playwright WebKit. Before/after screenshots are in `screenshots/refinement/` (ignored by Git).

Missing or unverified content is tracked in [`MISSING-CONTENT.md`](MISSING-CONTENT.md).

Not verified:

- Lighthouse scores (not run).
- Real Safari (WebKit was exercised through Playwright's WebKit build), physical mobile devices, and manual screen-reader passes.
- LinkedIn URL via command line (returned HTTP 999 bot-protection response); GitHub profile and Angkor Odyssey returned 200.
- Live deployment URL, canonical URL, absolute social image, and sitemap (blocked on hosting URL).
- `REPOSITORY-INVENTORY.md` remains a local reference for the private-repository audit; it is intentionally untracked.

## Public CV

Use Davin_Vatanak_Public_CV.pdf for the viewer and downloads. Keep the original Davin_Vatanak_CV.pdf outside the published folder because it contains private contact details. The public edition follows the updated Junior Full-Stack Developer CV and includes the Saat R&D Center internship.
