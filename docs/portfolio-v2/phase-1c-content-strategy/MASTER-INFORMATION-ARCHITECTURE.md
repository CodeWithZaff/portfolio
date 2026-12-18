# MASTER INFORMATION ARCHITECTURE — MD Zafar Ansari Portfolio

**Production Target:** `https://codewithzaff.github.io/portfolio/` (`basePath: "/portfolio"`, `trailingSlash: true`)  
**Visual References:** [`visuals/01-website-sitemap.svg`](visuals/01-website-sitemap.svg) · [`visuals/02-homepage-content-hierarchy.svg`](visuals/02-homepage-content-hierarchy.svg)

---

## 1. Logical Route Architecture (Static Export)

* **`/` (Primary Flagship Homepage):** 8-scene narrative designed so a recruiter grasps role, scale, timeline, flagship work, stack, and contact in 30 seconds while technical leaders can dive deeper.
* **`/work/` (Engineering Case Studies Index):** Filterable archive separating Flagship vs. Supporting builds across domains.
* **`/work/[slug]/` (Deep-Dive MDX Case Studies):** Pre-rendered via `generateStaticParams()` using the 8-part standardized engineering case study schema.
* **`/privacy/` (Conditional Static Page):** Required if an external form service or privacy-safe analytics endpoint is selected.
* **`/404` (`404.html`):** Branded recovery page for GitHub Pages subpath routing.
* **Static Resume Asset:** `/MD-Zafar-Ansari-Resume.pdf` (public-safe filename pending redaction review).

---

## 2. Eight-Scene Homepage Content Flow

1. **Scene 01 — Cinematic Introduction:** Name, Title, Kinetic Display Headline, 1-line Value Prop, `Explore Work` + `Download Resume` CTAs, Scroll cue + lazy 3D Lattice.
2. **Scene 02 — Professional Identity:** Editorial Portrait + 4-Pillar Engineering Manifesto + Short Bio.
3. **Scene 03 — Impact & Achievements:** 5 contextual CV metrics (`3.5+ Yrs`, `50+ Landing Pages`, `69 Forms / 32 Pages`, `99.9% Uptime`, `5 E-Commerce Builds`).
4. **Scene 04 — Experience & Leadership:** Sticky-left / scrolling-right timeline (*EdTech Organization [NDA Pending]*, *E-Commerce Brand [Employer Name NDA Pending]*, *Freelance* — dates marked pending confirmation).
5. **Scene 05 — Selected Engineering Work:** Horizontal pinned desktop showcase (`>=1024px`) / vertical mobile stack (`<1024px`) featuring 4–5 Flagship Case Studies linking to `/work/[slug]/`.
6. **Scene 06 — Technology Ecosystem:** 6 evidence-classified stack categories connected directly to applied projects (zero `%` charts).
7. **Scene 07 — AI & Automation:** Interactive sanitized SVG pipeline diagrams (`AI Business Ops` & `Document Microservice`) with Pause/Play toggle.
8. **Scene 08 — Contact & Closing:** Engineering Practices + Education (`B.Sc. IT, 2017`), Collaboration CTA, Email/GitHub/LinkedIn, accessible contact form, and Curtain Footer.

---

## 3. Specification Index

* [`06-website-sitemap.md`](06-website-sitemap.md) · [`07-route-and-navigation-architecture.md`](07-route-and-navigation-architecture.md) · [`08-homepage-content-architecture.md`](08-homepage-content-architecture.md) · [`09-homepage-copy-draft.md`](09-homepage-copy-draft.md)
* Machine-Readable Schemas: [`content-schema.json`](content-schema.json) · [`sitemap.json`](sitemap.json)
