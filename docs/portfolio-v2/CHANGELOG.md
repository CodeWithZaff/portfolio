# Changelog — Portfolio V2 (`develop/portfolio-v2`)

All notable design and engineering planning checkpoints for the Portfolio V2 revamp are recorded here.  
Milestone status follows the strict Phase Gate Governance policy.

---

## `[v2.0.0-phase1e-checkpoint]` — 2026-12-18

### Added
- Recorded explicit portfolio owner approval of **Phase 1E — Motion Design & Scroll Choreography** (`2026-12-18`).
- Published Phase 1E master specifications, scene storyboards (`design/motion-storyboards/phase-1e/`), validated machine-readable motion JSON manifests (`docs/portfolio-v2/phase-1e-motion-design/machine-readable/`), UI UX Pro Max motion research, and Chrome CDP laboratory testing records.
- Added isolated sanitized motion prototype (`prototypes/portfolio-v2-motion/`) with vendored `gsap@3.15.1` (`ScrollTrigger`) and `lenis@1.3.31`, desktop horizontal project pin with keyboard `focusin` + Prev/Next/Dot sync, offscreen & background-tab suspension, hero lattice pause control, and standalone keyframe review viewer (`motion-review-viewer.html`).

### Architectural Corrections & Sanitization Applied
- Corrected roadmap phases across `README.md` / `ROADMAP.md` (`Phase 1F`: 3D & Interactive Experience Design; `8 of 16` milestones / `50%` approved by count).
- Excluded server-dependent Next.js ISR revalidation from the public GitHub Pages static-export prototype and reaffirmed static export deployment under `/portfolio`.
- Kept all 3 approved workflows (Intelligent Lead Intake & Routing, Salesforce Integration, Student Admission & Documents) and replaced unverified quantitative CV figures/labels with explicit illustrative demo values pending owner verification.
- Separated laboratory Headless Chrome CDP frame traces and targeted 23-check runtime validation cleanly from production Core Web Vitals and formal `WCAG 2.2 AA` certification claims.

---

## `[v2.0.0-phase1d-checkpoint]` — 2026-12-18

### Added
- Created isolated development branch `develop/portfolio-v2` without modifying `main` or live GitHub Pages assets.
- Organized complete Phase 0–1D publication-safe repository architecture under `docs/portfolio-v2/`, `design/`, and `prototypes/portfolio-v2/`.
- Extracted approved `Option 01 — ZA Architectural Interlock` standalone mark to `design/brand/za-monogram.svg`.
- Published locked design system documentation (`docs/portfolio-v2/phase-1b-design-system/`), IA specs (`docs/portfolio-v2/phase-1c-content-strategy/`), and Phase 1D UI prototype (`prototypes/portfolio-v2/`).
