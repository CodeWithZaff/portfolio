# 08 — Homepage Content Architecture (Eight-Scene Journey)

**Visual Reference:** [`visuals/02-homepage-content-hierarchy.svg`](visuals/02-homepage-content-hierarchy.svg)

1. **Scene 01 — Cinematic Introduction (`#hero`):**
   * Eyebrow (`MD ZAFAR ANSARI // BENGALURU`), Primary Title (`Senior Web Developer & Automation Architect`), Kinetic Headline (`<h1/>`), 1-sentence Value Prop, Primary CTA (`Explore My Work`), Secondary CTA (`Download Resume`), Scroll indicator, and lazy-loaded 3D Lattice (`aria-hidden="true"`). Hero copy renders immediately before 3D loads.
2. **Scene 02 — Professional Identity (`#identity`):**
   * `<h2>` Heading, Editorial Portrait (`<figure>` with clean framing once asset confirmed), Short Bio, Engineering Philosophy, and 4 Core Capability Pillars (`Full-Stack`, `System Architecture`, `AI & Automation`, `Technical Leadership`).
3. **Scene 03 — Impact & Achievements (`#impact`):**
   * `<h2>` Heading + 5 contextual CV metrics in a horizontal ledger (`3.5+ Years`, `50+ Landing Pages`, `69 Forms / 32 Pages`, `99.9% Uptime`, `5 E-Commerce Sites`), each carrying exact scope context.
4. **Scene 04 — Experience & Leadership (`#experience`):**
   * `<h2>` Heading + sticky-left/scrolling-right `<ol>` timeline covering *EdTech Organization [Employer Name NDA Pending] (Present)*, *E-Commerce Brand [Employer Name NDA Pending] (`2 Years` vs. `1.5 Yrs Freelance` marked `[PENDING DATES]`)*, and *Freelance Technical Consultant*. Zero fabricated dates.
5. **Scene 05 — Selected Engineering Work (`#work`):**
   * `<h2>` Heading + 4–5 Flagship Case Studies (*WILA*, *Unified EdTech*, *AI Business Ops*, *Student Admission & PDF Microservice*, *Custom Gutenberg Blocks*) in horizontal desktop rail / vertical mobile stack, each showing Category, Title, Problem Statement, Technical Summary, Stack, Verified Outcome, and `/work/[slug]/` CTA + `/work/` archive link.
6. **Scene 06 — Technology Ecosystem (`#systems`):**
   * `<h2>` Heading + 6 evidence-verified stack categories connected to applied CV projects. Zero `%` bars.
7. **Scene 07 — AI & Automation (`#automation`):**
   * `<h2>` Heading + sanitized interactive SVG pipelines (*AI Lead & CRM Operations*, *Automated Document & Admission Microservice*) explaining business problem, trigger, processing, and outcome without exposing internal hostnames or PII.
8. **Scene 08 — Practices, Education, Contact & Closing (`#contact`):**
   * Compact Engineering Practices (`ADRs`, `Playwright/Jest`, `Core Web Vitals & Schema`) + Education (`B.Sc. IT, St. Xavier's College, Ranchi, 2017`), Closing CTA Headline, accessible Contact Form (provider pending), Email/GitHub/LinkedIn, Resume link, and Curtain Footer.
