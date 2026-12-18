# 13 — Engineering Case Study Content Model

**Visual Reference:** [`visuals/05-case-study-architecture.svg`](visuals/05-case-study-architecture.svg)  
**JSON Schema:** `ProjectCaseStudy` in [`content-schema.json`](content-schema.json)

Every `/work/[slug]/` MDX case study follows an identical 8-part structure:
* **A. Project Overview:** Title, Slug, Category, Status (`Production` / `Internal` / etc.), 2-line Summary, Organization *(only if NDA approved)*, Confirmed Timeline, Individual Role.
* **B. Business Context:** Original problem, stakeholder needs, legacy bottlenecks, business objectives.
* **C. Engineering Challenges:** Technical constraints, scale, third-party integration limits, security, SEO/Core Web Vitals, accessibility.
* **D. Architecture & Solution:** Decoupled system design, stack, component boundaries, data flow, APIs, ADRs, sanitized conceptual SVG diagram.
* **E. Individual Contributions:** Explicit buckets separating `Personally Designed` · `Personally Implemented` · `Led / Coordinated` · `Collaborated On` · `Maintained` · `Proposed Only`.
* **F. Results & Outcomes:** Verified CV/confirmed outcomes only (clear distinction between individual and team scope).
* **G. Technical Reflection:** Architectural trade-offs, engineering lessons, future hardening roadmap.
* **H. Supporting Evidence:** Approved screenshots *(no fictional UI mocks)*, public URL, GitHub repo, sanitized diagrams, ADR notes.
