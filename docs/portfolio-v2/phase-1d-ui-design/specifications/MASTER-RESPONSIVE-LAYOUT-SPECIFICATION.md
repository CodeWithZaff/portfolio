# MASTER RESPONSIVE LAYOUT SPECIFICATION

**Visual Reference:** [`../responsive-studies/responsive-viewport-study.svg`](../../../../design/responsive-studies/responsive-viewport-study.svg)  
**Machine-Readable Rules:** [`../machine-readable/responsive-layout-rules.json`](../machine-readable/responsive-layout-rules.json)

---

## 1. Breakpoint Tiers & Verified Browser Results

* **Desktop (`1920px`, `1440px`, `1280px`):** 12 columns (`max-width: 1440px`, `64px` margins, `24px` gutter). `7/5` Hero split with lazy R3F lattice, 5-column Impact Ledger, `4/8` Sticky Timeline, Pinned Horizontal Case-Study Rail (`>= 1024px` only), 3×2 Ecosystem grid, 4-node horizontal AI Pipeline, `5/7` Contact & Curtain Footer.
* **Tablet (`1024px`, `768px`):** 8 columns (`32px` margins, `20px` gutter). `768px` unpins Showcase to vertical stack, converts Impact Ledger to 2-column grid, collapses top nav links to mobile drawer while retaining `Resume ↓` & Theme toggle.
* **Mobile (`430px`, `390px`, `360px`, `320px`):** 4 columns (`20px` margins, `16px` gutter). Zero horizontal overflow (`scrollWidth === innerWidth` verified at `390px` and `320px` in Chromium CDP after fixing `.btn.header-resume-btn` hiding `< 480px` and applying `minmax(0, 1fr)` on all grid tracks). Static SVG lattice fallback, vertical stacked pipeline, vertical project panels, and `>= 44×44px` touch targets.
