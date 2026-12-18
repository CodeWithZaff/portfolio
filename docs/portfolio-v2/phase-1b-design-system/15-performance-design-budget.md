# 15 — Performance Design Budget

*(Note: Figures below are engineering design budgets and target thresholds requiring empirical Playwright/Lighthouse validation in Phase 4, not verified measurements.)*

---

## 1. Asset & Bundle Budgets

| Resource Category | Design Budget Target | Enforcement Strategy |
| :--- | :---: | :--- |
| **Fonts (Self-Hosted WOFF2)** | `<= 130 KB` total | `next/font/google` (`latin` subset only), variable `Instrument Sans`, `Inter`, `JetBrains Mono` |
| **Hero Visual Assets** | `<= 80 KB` (SVG fallback `< 5 KB`; 3D scene chunk lazy) | Hero text & CTAs render in SSR; Three.js chunk loaded via `next/dynamic(..., { ssr: false })` |
| **Project & Portrait Images** | `<= 150 KB` per hero image; `<= 80 KB` per thumbnail | Convert existing `1 MB+` legacy PNGs to responsive WebP/AVIF with explicit `width`/`height` |
| **3D / WebGL Geometry** | `<= 4` draw calls, `dpr <= 2`, zero per-frame allocations | Shared `BufferGeometry` + `InstancedMesh`, explicit `dispose()`, offscreen pause |
| **Core JS (Initial Hydration)** | `<= 140 KB` gzipped (excluding lazy R3F chunk) | React Server Components by default; `'use client'` strictly on interactive/motion leaves |
| **Animation Complexity** | `<= 1` pinned section; `<= 8` staggered items/trigger | GPU-composited `transform`/`opacity` only; release `will-change` after settle |
| **Mobile Rendering** | Zero 3D WebGL, zero Lenis, zero pinning `< 1024px` | Static SVG lattice fallback `< 768px`; native touch momentum scroll |

---

## 2. Core Web Vitals & Lighthouse Targets

* **Lighthouse Performance:** `>= 90` (desktop & mobile)
* **Lighthouse Accessibility:** `>= 95`
* **Lighthouse SEO:** `>= 95`
* **Largest Contentful Paint (LCP):** `<= 2.5s` (driven by SSR hero typography, not WebGL)
* **Interaction to Next Paint (INP):** `<= 200ms` (debounced resize observers, zero heavy main-thread `SplitText` on long text)
* **Cumulative Layout Shift (CLS):** `<= 0.1` (`adjustFontFallback`, `tabular-nums`, explicit media aspect ratios)
* **Frame Rate:** Targeting `60 FPS` on capable desktop devices during scroll & pointer motion.

---

## 3. Cinematic Craft vs. Performance Trade-Offs

* **Trade-Off 1:** Full-page WebGL shaders vs. targeted Hero R3F lattice → choosing a **contained geometric wireframe lattice** saves ~500ms+ GPU startup and eliminates mobile thermal throttling.
* **Trade-Off 2:** Multi-section pinning vs. **1 pinned horizontal rail (`>= 1024px` only)** → delivers Awwwards storytelling without layout-thrashing mobile browsers.
