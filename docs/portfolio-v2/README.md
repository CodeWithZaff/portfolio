# Portfolio V2 — Design & Architecture Documentation

Complete architecture, brand identity, design system, information architecture, wireframes, high-fidelity UI specifications, and standalone HTML/CSS/JS prototype for **MD Zafar Ansari — Senior Web Developer & Automation Architect** (Phases `0A` through `1D` checkpoint).

> **Branch Policy:** All V2 planning, design artifacts, and prototype code live exclusively on `develop/portfolio-v2`. The `main` branch and live GitHub Pages production site remain untouched.

---

## 1. Project Vision & Creative Direction

- **Approved Direction:** **Hybrid Architectural Editorial**
  - **Visual Foundation:** Obsidian dark architectural surfaces (`#090C12` canvas, `#101520` surface) paired with restrained cyan (`#22D3EE`) and emerald (`#34D399`) accents, plus an accessible Light Editorial mode (`#F7F7F5` canvas, `#FFFFFF` elevated surface).
  - **Layout & Motion Foundation:** Asymmetric 12-column Swiss editorial grid, kinetic display typography, and scroll-driven 8-scene narrative flow.
  - **Technical Storytelling:** Interactive architectural lattice hero concept (Variation 01 — Modular Isometric Cube Lattice), system topology visualizations, and n8n/AI pipeline flows.
- **Approved Brand Identity:**
  - **Monogram:** Option 01 — `ZA` Architectural Interlock ([`za-monogram.svg`](../../design/brand/za-monogram.svg))
  - **Typography:** Display `Instrument Sans`, Body `Inter`, Technical/Meta `JetBrains Mono`
  - **Social Channels:** GitHub, LinkedIn, and Email only (personal phone excluded).

---

## 2. Proposed Production Technology Stack (Target Phase 1E+)

Validated for static GitHub Pages `/portfolio` subpath deployment (`output: 'export'` compatibility) during upcoming scaffolding phases:

- **Core:** Next.js 15, React 19, TypeScript, Tailwind CSS v4
- **Motion & Scroll:** GSAP, GSAP ScrollTrigger, Motion / Framer Motion, Lenis
- **3D & Icons:** Three.js, React Three Fiber, React Three Drei, Lucide React
- **Content & QA:** MDX, Playwright, GitHub Actions

*(No framework scaffolding or production dependencies have been installed at this Phase 1D checkpoint.)*

---

## 3. Current Milestone Status

| Phase | Scope | Status |
| :--- | :--- | :--- |
| **Phase 0A** | Career positioning & initial project audit | **Approved** |
| **Phase 0B** | Repository baseline & non-invasive backup | **Approved** |
| **Phase 0C** | Python & UI UX Pro Max design tooling readiness | **Approved** |
| **Phase 1A** | Product vision, concept exploration & 8-scene storyboard | **Approved** |
| **Phase 1B** | Brand identity, tokens, typography, motion & design system | **Approved** |
| **Phase 1C** | Content strategy, sitemap, IA, schemas & copy drafts | **Approved** |
| **Phase 1D** | Wireframes, high-fidelity UI specs, screenshots & prototype | **Technical review complete; final visual approval pending** |
| **Phase 1E onward** | Next.js 15 scaffolding, GSAP/Three.js, QA & deployment | **Not started** |

---

## 4. Repository Structure

```text
docs/portfolio-v2/
  README.md                          # Overview, vision, preview & pending approvals
  ROADMAP.md                         # Phase 0A-3 milestones and remaining gates
  CHANGELOG.md                       # Version history and checkpoint notes
  phase-0/                           # Sanitized Phase 0 summary & baseline hashes
  phase-1a-creative-direction/       # Vision, UX research, 3 concepts, storyboard
  phase-1b-design-system/            # Master design system, tokens, motion, 3D, a11y specs
  phase-1c-content-strategy/         # IA, sitemap, copy drafts, JSON schemas, visuals
  phase-1d-ui-design/                # Wireframe/scene/component specs & machine-readable maps

design/
  brand/                             # Approved ZA monogram SVG, concept sheets, moodboards
  tokens/                            # Authoritative design-tokens.json + palette/type sheets
  wireframes/                        # Low-fi wireframes & hero composition A/B/C SVGs
  high-fidelity/                     # Grid, component, state SVGs & viewport screenshots
  motion-storyboards/                # Motion choreography & scroll storyboards
  responsive-studies/                # Multi-viewport responsive behavior diagrams

prototypes/portfolio-v2/             # Standalone HTML/CSS/JS clickable prototype
```

---

## 5. Key Entry Documents & Design System

- **Master Design System:** [`MASTER-DESIGN-SYSTEM.md`](phase-1b-design-system/MASTER-DESIGN-SYSTEM.md)
- **Design Tokens:** [`design-tokens.json`](../../design/tokens/design-tokens.json)
- **Information Architecture:** [`MASTER-INFORMATION-ARCHITECTURE.md`](phase-1c-content-strategy/MASTER-INFORMATION-ARCHITECTURE.md)
- **Master UI & Responsive Specs:** [`MASTER-UI-DESIGN-SPECIFICATION.md`](phase-1d-ui-design/specifications/MASTER-UI-DESIGN-SPECIFICATION.md) · [`MASTER-RESPONSIVE-LAYOUT-SPECIFICATION.md`](phase-1d-ui-design/specifications/MASTER-RESPONSIVE-LAYOUT-SPECIFICATION.md)
- **Visual Artifact Manifest:** [`visual-artifact-manifest.json`](phase-1d-ui-design/machine-readable/visual-artifact-manifest.json)

---

## 6. Standalone Prototype Preview Instructions

From the repository root:

```bash
python -m http.server 8085 --bind 127.0.0.1 --directory prototypes/portfolio-v2
```

Open in your browser:
- Homepage: `http://127.0.0.1:8085/index.html` (`?theme=dark` or `?theme=light`)
- Work Archive: `http://127.0.0.1:8085/work.html`
- Case Study 01 (WILA): `http://127.0.0.1:8085/case-study-wila.html`
- Case Study 02 (Admission): `http://127.0.0.1:8085/case-study-admission.html`
- Custom 404: `http://127.0.0.1:8085/404.html`

---

## 7. Accessibility & Performance Objectives

- **Accessibility Target:** WCAG 2.2 AA (`>= 4.5:1` body contrast, `>= 3:1` UI controls in both themes), full keyboard tabbing, skip-to-content navigation, visible cyan/teal `:focus-visible` rings, semantic landmarks, and full `prefers-reduced-motion: reduce` alternatives across all animations.
- **Performance Target:** Static export (`output: 'export'`) optimized for `/portfolio`, `Lighthouse >= 90` target across Performance/Accessibility/Best Practices/SEO, self-hosted/subset fonts (`display=swap`), lazy-loaded WebGL/Three.js (`<= 1.2MB` total initial budget), and zero horizontal overflow down to `320px`.

---

## 8. Pending Confirmations Before Production Content Lock

Before transitioning from Phase 1D review into Phase 2 content lock, the following items remain **explicitly pending owner confirmation**:

1. Final visual sign-off on Phase 1D screens (homepage, archive, case studies, `404`, and `320px`–`1440px` responsive views).
2. Approved high-resolution editorial portrait (`4:5`, `>= 1000x1250px`).
3. Approved sanitized project screenshots.
4. Confirmed employment date ranges and employer NDA naming permissions.
5. Scope/metric confirmation for provisional CV figures and Student Admission PDF stack confirmation (`Node.js`, `Express`, `pdf-lib`, `bwip-js`).
6. Redacted public-safe resume PDF (personal phone omitted).
