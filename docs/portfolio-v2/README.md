# Portfolio V2 — Design, Architecture & Motion Documentation

Complete brand identity, design system, information architecture, UI specifications, motion system, scroll choreography, and standalone HTML/CSS/JS prototypes for **MD Zafar Ansari — Senior Web Developer & Automation Architect** (`Phase 0A` through `Phase 1E` checkpoints).

> **Branch Policy:** All V2 planning, design artifacts, and prototype code live exclusively on `develop/portfolio-v2`. The `main` branch (`d2ece03ecbb75d8fc822727076b539b0b47e1d62`) and live GitHub Pages production site remain untouched.

---

## 1. Project Vision & Creative Direction

- **Approved Direction:** **Hybrid Architectural Editorial** (`#090C12` Obsidian Dark default + `#F7F7F5` Light Editorial toggle, cyan `#22D3EE` and emerald `#34D399` accents).
- **Approved Brand Identity:**
  - **Monogram:** Option 01 — `ZA` Architectural Interlock ([`za-monogram.svg`](../../design/brand/za-monogram.svg))
  - **Typography:** Display `Instrument Sans`, Body `Inter`, Technical/Meta `JetBrains Mono`
  - **Social Channels:** Email, GitHub, and LinkedIn only (personal phone excluded; public-safe resume PDF pending).

---

## 2. Phase 1E Motion Architecture & Deployment Target

- **Motion Prototype Libraries (Isolated Vendor):** `gsap@3.15.1` (`ScrollTrigger`) + `lenis@1.3.31` (`autoRaf: false` synchronized via `gsap.ticker`), with CSS/DOM progressive fallbacks when JS, GSAP, or Lenis are unavailable.
- **Eight-Scene Narrative:** Hero (`#hero`), Professional Identity (`#identity`), Illustrative Scale Ledger (`#impact`), Career Progression (`#experience`), Selected Work Desktop Pin (`#work`), Technology Ecosystem (`#systems`), Approved Automation Workflows (`#automation`: Intelligent Lead Intake & Routing, Salesforce Integration, Student Admission & Documents), and Closing / Footer Curtain (`#contact`).
- **Desktop vs. Mobile Adaptation:** Desktop (`>= 1024px`) enables single horizontal pin (`#work`), Lenis inertia scroll, fine-pointer `<= 12px` magnetic buttons, sticky experience column, and Prev/Next/Dot + `focusin` keyboard panel sync. Tablet/Mobile (`< 1024px`) disables pinning & Lenis, rendering vertical stacked cards cleanly.
- **Reduced Motion & Visibility:** OS `prefers-reduced-motion: reduce`, UI `#motion-toggle`, offscreen SVG pause (`st-hero-visibility`, `st-automation-visibility`), and `visibilitychange` background-tab suspension keep motion non-intrusive. *(Targeted 23-check browser QA validates prototype interaction behaviors and does not independently constitute formal `WCAG 2.2 AA` certification.)*
- **Production Deployment Architecture (GitHub Pages `/portfolio`):**
  `Content update -> Git commit -> GitHub Actions build -> Next.js static export -> GitHub Pages under /portfolio`
  *(Next.js ISR, server runtime API routes, and Node.js server processes are incompatible with GitHub Pages static hosting and excluded from portfolio architecture.)*

---

## 3. Milestone Status (`8 of 16` Approved · `50%` Milestone Count)

> **Effort Clarification:** Milestone completion (`50%`) measures planning/design phase count only and does **not** represent 50% of production engineering effort.

| Phase | Scope | Status |
| :--- | :--- | :--- |
| **Phase 0A–0C** | CV positioning, repo baseline & UI UX Pro Max tooling | **Approved** |
| **Phase 1A–1D** | Vision, design system, IA, wireframes, high-fidelity UI & visual review | **Approved (`v2.0.0-phase1d-checkpoint`)** |
| **Phase 1E** | Motion design system, 8-scene choreography, isolated GSAP/Lenis prototype & validation gate | **Owner-Approved (`2026-12-18`)** |
| **Phase 1F** | 3D & Interactive Experience Design | **Not started** |
| **Phase 2–8** | Technical Architecture/ADRs, Core Frontend, Motion/3D Production, SEO/A11y/Perf, QA, Deployment | **Not started** |

---

## 4. Repository Structure

```text
docs/portfolio-v2/
  README.md
  ROADMAP.md
  CHANGELOG.md
  phase-0/ ... phase-1d-ui-design/
  phase-1e-motion-design/
    README.md
    MASTER-MOTION-DESIGN-SYSTEM.md
    MASTER-SCROLL-CHOREOGRAPHY.md
    specifications/
    research/
    references/
    machine-readable/
    testing/
    performance/
    review/

design/motion-storyboards/phase-1e/
  hero/ identity/ impact/ experience/ selected-work/ ecosystem/ automation/ closing/
  timelines/ scroll-maps/ responsive-studies/ reduced-motion/ screenshots/

prototypes/
  portfolio-v2/                      # Preserved Phase 1D static prototype
  portfolio-v2-motion/               # Sanitized Phase 1E motion prototype + review viewer
```

---

## 5. Standalone Prototype & Keyframe Viewer Preview

From repository root:

```bash
python -m http.server 18096 --bind 127.0.0.1
```

- **Phase 1E Motion Prototype:** `http://127.0.0.1:18096/prototypes/portfolio-v2-motion/index.html` (`work.html`, `case-study-wila.html`, `case-study-admission.html`, `404.html`)
- **Keyframe Review Viewer:** `http://127.0.0.1:18096/prototypes/portfolio-v2-motion/motion-review-viewer.html` *(discrete timestamped PNG snapshots; not real-time video)*

---

## 6. Pending Production & Content Requirements

1. Approved high-resolution editorial portrait (`4:5`, `>= 1000x1250px`) and project screenshots.
2. Confirmed employment dates, employer NDA naming clearances, verified achievement metrics, and redacted public-safe resume PDF.
3. Longer GC-aware lifecycle memory profiling, production `WCAG 2.2 AA` audit, and real-device performance verification during Phases `3`–`7`.
