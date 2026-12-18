# 05 — Responsive Grid & Editorial Layout System

**Visual Reference Artifact:** [`visuals/05-responsive-grid-system.svg`](../../../design/high-fidelity/05-responsive-grid-system.svg)

---

## 1. Grid Specification

| Tier | Representative Widths | Columns | Gutter | Outer Margin | Sticky Header Height |
| :--- | :--- | :---: | :---: | :---: | :---: |
| **Desktop** | `1280px`, `1440px`, `1920px` | **12 columns** | `24px` | `64px` (centered within `1440px` max) | `76px` |
| **Tablet** | `768px`, `1024px` | **8 columns** | `20px` | `32px` | `72px` |
| **Mobile** | `320px`, `375px`, `390px`, `430px` | **4 columns** | `16px` | `20px` | `64px` |

### Container Tiers
* **Full-Bleed (`100%` / `max-w-none`):** Hero architectural hairline grid backdrop, Pinned Horizontal Case-Study Rail, Pipeline Visualization Canvas, Curtain Footer. *(Uses `overflow-x: clip` — never `overflow-x: hidden`, preserving `position: sticky`!)*.
* **Standard Shell (`1440px`):** Primary 12-column page container (`margin-inline: auto`).
* **Editorial Container (`1160px`):** About spread, Experience timeline, Capabilities matrix, Contact split.
* **Case Study MDX Container (`840px` / `68ch` prose):** Long-form architectural case studies & ADRs.

---

## 2. Verification Viewport Behavior (`320px` to `1920px`)

* **`320px` / `375px` / `390px` / `430px` (Mobile):** Single-column flow on 4-col grid; Display XL clamps cleanly to `44px`; 3D Hero swaps to static SVG lattice; horizontal case-study rail unpins to vertical panels; pipeline diagrams flow top-to-bottom; touch targets `>= 44×44px`; zero horizontal overflow.
* **`768px` (Tablet Portrait):** 8-col grid activates 2-column Impact Ledger and side-by-side Contact info; Horizontal Showcase stays vertical (`<1024px`) for comfortable touch scrolling.
* **`1024px` (Tablet Landscape / Compact Laptop):** Transition threshold where Pinned Horizontal Case-Study Rail (`pin: true`) and Sticky Experience Rail (`4/8` split) activate; header expands from drawer trigger to full horizontal nav links.
* **`1280px` / `1440px` (Standard Desktop):** Primary agency target composition (`8/4` Hero split, `5-column` Impact Ledger, full pipeline canvas).
* **`1920px` (Ultrawide):** Content anchors inside `1440px` max-width while hairline architectural rules extend edge-to-edge cleanly without over-stretching line length (`<= 68ch`).

---

## 3. Section Composition Variation Map (Anti-Repetition Rule)

Every section uses a distinct spatial composition—never repeating centered heading + 3-card grids:
1. **Hero:** Asymmetric `8 / 4` split (Display Headline left + 3D Lattice right).
2. **Impact Metrics:** 5-column horizontal typographic ledger separated by vertical hairlines.
3. **About / Identity:** Editorial magazine spread (`4 cols` masked portrait left + `8 cols` narrative & 4-pillar index right).
4. **Experience & Leadership:** `4 / 8` sticky-left / scrolling-right vertical timeline with animated progress spine.
5. **Featured Projects:** Full-bleed **pinned horizontal showcase rail** (`01`–`05`).
6. **Tech Capabilities:** Interactive 4-tier horizontal architectural stratum matrix with filter tabs.
7. **AI & Automation Workflows:** Interactive left-to-right node-and-edge SVG pipeline canvas + node inspector drawer.
8. **Practices & Education:** Compact 2-column editorial ledger (`ADRs / QA / CWV` + `B.Sc. IT`).
9. **Contact & Footer:** Asymmetric `5 / 7` direct links + form split, closing into a full-bleed Curtain Footer.
