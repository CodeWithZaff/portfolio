# 16 — Design Governance

---

## 1. Single Source of Truth

* **Authoritative Specification:** [`MASTER-DESIGN-SYSTEM.md`](MASTER-DESIGN-SYSTEM.md) and [`design-tokens.json`](../../../design/tokens/design-tokens.json) govern all visual, typographic, layout, motion, 3D, and accessibility decisions.
* **Zero Ad-Hoc Overrides:** Individual sections or MDX case studies may **not** introduce unapproved hex colors, custom font families, arbitrary spacing steps, or undocumented animation durations.

---

## 2. Versioning & Naming Conventions

* **Semantic Versioning:** `MAJOR.MINOR.PATCH` (currently `1.0.0-phase1b`). Breaking token renames increment `MAJOR`; new semantic/component tokens increment `MINOR`; WCAG contrast or spacing tweaks increment `PATCH`.
* **Token Naming:** `tier.category.role` in JSON (`semantic.themes.dark.accent.primary`) → `--{category}-{role}` in CSS (`--accent-primary`).
* **Component Naming:** PascalCase domain-explicit React components (`HeroLatticeCanvas`, `HorizontalCaseRail`, `AutomationPipelineGraph`, `ThemeToggle`, `MagneticButton`).

---

## 3. Mandatory Acceptance & Change Approval Gates

1. **Theme & Contrast Gate:** Any new color token or component surface must pass programmatic WCAG 2.2 AA validation (`>= 4.5:1` text, `>= 3.0:1` UI/focus) in **both** Dark and Light modes.
2. **Motion & Pinning Gate:** No additional `ScrollTrigger` pinned sections beyond the approved cap (`1`) without explicit design review; every new animation must define its `prefers-reduced-motion` static state.
3. **Content Truth Gate:** No unverified CV dates, NDA-protected client names, or unconfirmed metrics may enter design mocks or MDX files without explicit user approval.
4. **Handoff Rule:** Phase 1C (Information Architecture & Content Strategy) and Phase 2 (Technical Architecture & ADRs) inherit `design-tokens.json` directly when generating Tailwind v4 `@theme` CSS variables.
