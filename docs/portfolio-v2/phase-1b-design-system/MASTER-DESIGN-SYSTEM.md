# MASTER DESIGN SYSTEM — MD Zafar Ansari Portfolio

**Version:** `1.0.0-phase1b`  
**Creative Direction:** Hybrid Architectural Editorial (`Concept A` Spatial Spine + `Concept B` Kinetic Editorial Motion + `Concept C` Interactive Automation Pipeline)  
**Primary Content Truth:** [`CV/[LATEST_CV_PDF_EXCLUDED]`](#excluded-private-artifact)  
**Machine-Readable Tokens:** [`design-tokens.json`](../../../design/tokens/design-tokens.json)

---

## 1. Brand & Visual Essence

* **Identity:** MD Zafar Ansari — **Senior Web Developer & Automation Architect**.
* **Tone:** Confident, precise, architectural, restrained, editorial, timeless. Zero neon/cyberpunk tropes, zero repetitive card grids, zero vanity skill percentages.
* **Monogram Status:** Three original SVG explorations created in [`02-monogram-and-logo-exploration.md`](02-monogram-and-logo-exploration.md) (`ZA Architectural Interlock` recommended; awaiting final user approval).
* **Social Scope (Locked):** GitHub (`CodeWithZaff`), LinkedIn (`md-zafar-ansari-0763aa227`), Email (`Zafaransari4347@gmail.com`).

---

## 2. Theme & Color Summary (WCAG 2.2 AA Verified)

* **Default Theme — Dark Architectural Mode:**
  * Primary Canvas `#090C12` · Surface `#101520` · Elevated `#171E2E`
  * Primary Text `#F4F6FA` (`18.09:1`) · Secondary `#CBD5E1` (`13.18:1`) · Muted `#94A3B8` (`7.63:1`)
  * Primary Accent Cyan `#22D3EE` (`10.83:1` on canvas; `#090C12` on cyan button `10.83:1`) · Secondary Emerald `#34D399` (`10.18:1`) · Control Border `#5E7291` (`≥3.2:1` UI contrast)
* **Secondary Theme — Light Editorial Mode (Independently Designed):**
  * Warm Editorial Paper `#F7F7F5` · Secondary `#EFEFE9` · Surface `#FFFFFF`
  * Primary Text `#0F172A` (`16.64:1`) · Secondary `#334155` (`9.65:1`) · Muted `#475569` (`7.06:1`)
  * Primary Accent Deep Cyan `#0E7490` (`4.99:1` on paper; `#FFFFFF` on button `5.36:1`) · Secondary Deep Emerald `#047857` (`5.11:1`) · Control Border `#64748B` (`4.76:1` on white)

---

## 3. Typography System Summary

* **Recommended Pairing (Pairing 01):**
  * **Display:** `Instrument Sans` (variable `wdth 75..100`, `wght 400..700`, OFL)
  * **Body:** `Inter` (variable `wght 300..700`, OFL)
  * **Technical / Metrics / Code:** `JetBrains Mono` (variable `wght 100..800`, OFL, `tabular-nums`)
* **Fluid Scale Highlights:** Display XL `clamp(2.75rem, 6.2vw, 5.75rem)` · H1 `clamp(2.0rem, 3.6vw, 3.25rem)` · H2 `clamp(1.625rem, 2.8vw, 2.5rem)` · Body `1rem` (`1.65` line-height, max `68ch`) · Eyebrow/Tech `0.75rem` uppercase mono.
* **Engineering:** Self-hosted WOFF2 via `next/font/google` (subset `latin`), `display: swap`, zero external CDN runtime fonts, and `< 130 KB` total font transfer budget.

---

## 4. Grid, Motion & Creative Experience Rules

* **Grid:** 12-col Desktop (`max-width: 1440px`, `24px` gutter, `64px` margin) · 8-col Tablet (`20px` gutter, `32px` margin) · 4-col Mobile (`16px` gutter, `20px` margin).
* **Motion Tokens:** Micro `150–200ms` · Standard `250–300ms` (`cubic-bezier(0.22,1,0.36,1)`) · Content Reveal `600ms` (`expo.out`) · Cinematic `900ms` · Scrub `0.8s`.
* **Pinned Section Cap:** **Max 1 pinned section** on the homepage (Desktop `>=1024px` Horizontal Case-Study Rail); automatically unpinned to vertical editorial cards below `1024px` and under `prefers-reduced-motion`.
* **3D Architectural Lattice (Hero):** Lazy-loaded (`ssr: false`), `dpr={[1, 2]}`, `≤ 4` draw calls (`InstancedMesh` + `LineSegments`), pointer tilt `≤ ±6°`, explicit `dispose()` teardown, offscreen suspension, and crisp static SVG fallback on `<768px` or reduced motion.
* **Technical Pipelines (Ecosystem & AI Sections):** Sanitized conceptual SVG node graphs with keyboard-focusable nodes and mandatory **Pause / Play flow pulse** toggle.

---

## 5. Companion Specification Index

* Brand & Visual Foundation: [`01-brand-identity.md`](01-brand-identity.md) · [`02-monogram-and-logo-exploration.md`](02-monogram-and-logo-exploration.md) · [`03-color-architecture.md`](03-color-architecture.md) · [`04-typography-system.md`](04-typography-system.md) · [`05-responsive-grid-and-layout.md`](05-responsive-grid-and-layout.md) · [`06-spacing-and-design-tokens.md`](06-spacing-and-design-tokens.md)
* Components & Motion: [`07-component-design-system.md`](07-component-design-system.md) · [`08-interaction-design-standards.md`](08-interaction-design-standards.md) · [`09-motion-design-system.md`](09-motion-design-system.md) · [`10-scroll-interaction-standards.md`](10-scroll-interaction-standards.md)
* Creative Experiences: [`11-3d-visual-language.md`](11-3d-visual-language.md) · [`12-technical-visualization-system.md`](12-technical-visualization-system.md) · [`13-dark-light-theme-system.md`](13-dark-light-theme-system.md)
* Quality & Governance: [`14-accessibility-design-standards.md`](14-accessibility-design-standards.md) · [`15-performance-design-budget.md`](15-performance-design-budget.md) · [`16-design-governance.md`](16-design-governance.md) · [`17-ui-ux-pro-max-research-evidence.md`](17-ui-ux-pro-max-research-evidence.md) · [`18-phase1b-final-review.md`](18-phase1b-final-review.md)
