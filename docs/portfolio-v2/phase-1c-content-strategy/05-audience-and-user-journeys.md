# 05 — Audience Strategy & User Journeys

**Visual Reference Artifacts:** [`visuals/03-recruiter-user-journey.svg`](visuals/03-recruiter-user-journey.svg) · [`visuals/04-hiring-manager-user-journey.svg`](visuals/04-hiring-manager-user-journey.svg)

---

## 1. Audience Strategy Matrix

| Audience | Primary Goal | Trust Signals Needed | Preferred Path | Conversion Action |
| :--- | :--- | :--- | :--- | :--- |
| **Recruiters** | Verify seniority (`3.5+ yrs`), stack match, location & availability in `<30s` | Clear title, Impact ledger, Experience list, clean Resume PDF | Hero → Impact → Timeline → Resume | Download Resume / Copy Email / LinkedIn |
| **Engineering Managers** | Validate delivery ownership, code quality, testing & cross-team impact | Playwright/Jest QA, Individual Contributions breakdown, GitHub (`wilacms`) | Hero → Experience → `/work/[slug]/` → Ecosystem | Schedule Technical Interview |
| **CTOs / Technical Leadership** | Assess architectural judgment, scalability, infra & leadership | ADRs (`WILA`), decoupled boundaries, `99.9%` Nginx/Docker SLA | Identity → Case Studies → Ecosystem → AI Pipeline | Direct Architecture Inquiry |
| **Potential Clients** | Evaluate reliability for CMS, eCommerce & automation systems | `50+` rapid pages, `5` e-commerce stores, Salesforce/n8n workflows | Hero → Work → AI & Automation → Contact | Submit Project Brief / Email |
| **Collaborators** | Explore open architecture patterns & craftsmanship | Clean frontend craft, public GitHub code, contact channels | Hero → `/work/wila-headless-cms/` → GitHub | GitHub / LinkedIn Connect |

---

## 2. Eight Required User Journeys

1. **Recruiter 30-Second Portfolio Scan:** Hero displays Name, Title, Bengaluru, and Resume CTA immediately in SSR HTML (0s wait) → scrolls past Impact Ledger (`3.5+`, `50+`, `69/32`, `99.9%`, `5`) → scans Experience → downloads PDF or copies Email.
2. **Engineering Manager Technical Capability Audit:** Jumps via `#work` / `/work/` → opens *WILA* or *Admission Microservice* case study → checks *Individual Contributions* (`Designed` vs. `Implemented` vs. `Led`) and QA stack (`Playwright`, `Jest`).
3. **CTO System Architecture & Leadership Review:** Reads Scene 02 *Four Pillars* → checks Scene 04 *EdTech Organization [NDA Pending] Technical Lead* ownership → inspects Scene 07 *Sanitized Pipeline Canvas* → audits `github.com/CodeWithZaff/wilacms`.
4. **Potential Client Automation Evaluation:** Scrolls to Scene 07 (*AI & Automation*) → switches tabs (`Lead Routing` vs. `Document Microservice`) → clicks nodes to inspect n8n/AI/CRM value → submits Contact inquiry.
5. **Deep Case Study Explorer:** Enters Scene 05 Horizontal Showcase (or `/work/` index) → clicks `Read Case Study →` → reads 8-part MDX narrative on `/work/[slug]/` → uses `Next Case Study` footer link.
6. **Mobile Visitor Downloading Resume:** On `375px` viewport, taps secondary Hero CTA (`Download Resume`) or sticky Header CTA without opening any submenu; zero horizontal overflow.
7. **Keyboard-Only Navigation:** Tabs from `"Skip to main content"` → header links (`01.WORK`..`04.CONTACT`, Theme Toggle) → uses `Prev/Next` buttons (or `/work/` link) instead of mouse drag on horizontal showcase → arrows through Ecosystem tabs & Pipeline nodes → navigates footer cleanly with `scroll-padding-top: 100px`.
8. **Reduced-Motion Visitor:** `prefers-reduced-motion: reduce` renders Hero static SVG lattice, disables `SplitText`/parallax/curtain/scrub, turns Horizontal Rail into a clean vertical project list, and defaults SVG pipeline pulses to static directional arrows.
