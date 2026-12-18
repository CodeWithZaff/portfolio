# 26 — Responsive Validation Report

## 1. Validation Method & Tooling

Because Windows `chrome.exe --headless=new --window-size=390,844` enforces a desktop minimum window width constraint (~500px), true viewport emulation was executed using **Google Chrome Headless (`chrome.exe`) + Chrome DevTools Protocol (CDP) `Emulation.setDeviceMetricsOverride`** (`deviceScaleFactor: 1`, `mobile: true` for `< 768px` viewports) against the isolated Phase 1D HTML/CSS/JS prototype (`prototype/index.html` and supporting routes).

- **Verified Breakpoint Grid System (from `MASTER-RESPONSIVE-LAYOUT-SPECIFICATION.md`):**
  - Desktop (`>= 1280px`): 12-column editorial grid, max container `1320px`, gutters `24px`–`32px`.
  - Tablet (`768px`–`1279px`): 8-column grid, fluid container, `20px`–`24px` gutters.
  - Mobile (`<= 767px`): 4-column grid (`16px` gutters), vertical stack across all scenes (no horizontal showcase pin).

---

## 2. Primary Homepage (`prototype/index.html`) Viewport Matrix

All nine target viewports specified in Section 9 of the Phase 1D directive were tested on the isolated homepage (`prototype/index.html`):

| Viewport Width | Category | Initial Horizontal Overflow Check (`scrollWidth` vs `innerWidth`) | Fixes Applied During Validation | Final Verified Result | Visual Inspection Artifacts |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **1920px** | Large Desktop | `overflow=False` (`1920 === 1920`) | Max container cap keeps typography & 12-col margins balanced | **PASS (0px overflow)** | Verified via CDP metrics |
| **1440px** | Primary Desktop Artboard | `overflow=False` (`1440 === 1440`) | Pre-paint `<head>` theme script added to prevent Light Mode transition FOUC | **PASS (0px overflow)** | `desktop-1440-dark-hero.png`, `desktop-1440-light-hero.png`, `desktop-1440-dark-full.png`, `desktop-1440-light-full.png`, `scene-02-identity.png`, `scene-04-experience.png`, `scene-05-work.png`, `scene-07-automation.png`, `scene-08-contact.png` |
| **1280px** | Compact Desktop | `overflow=False` (`1280 === 1280`) | Hero display scale `clamp()` cleanly avoids split-column collision | **PASS (0px overflow)** | Verified via CDP metrics |
| **1024px** | Small Desktop / Landscape Tablet | `overflow=False` (`1024 === 1024`) | Condensed spacing between nav links & right controls | **PASS (0px overflow)** | Verified via CDP metrics |
| **768px** | Primary Tablet Artboard | `overflow=False` (`768 === 768`) | Single-row header + mobile nav drawer transition; 8-col project/capability flow | **PASS (0px overflow)** | `tablet-768-dark-full.png`, `tablet-768-light-full.png` |
| **430px** | Large Mobile | `overflow=False` (`430 === 430`) | `minmax(0, 1fr)` grid tracks prevent wide `<pre>` / monospace badges from stretching columns | **PASS (0px overflow)** | Verified via CDP metrics |
| **390px** | Primary Mobile Artboard | `overflow=False` (`390 === 390`) | `{"iw":390,"sw":390}` re-verified after narrow-mobile header CSS update | **PASS (0px overflow)** | `mobile-390-dark-hero.png`, `mobile-390-dark-full.png`, `mobile-390-light-full.png` |
| **360px** | Standard Android Mobile | `overflow=False` (`360 === 360`) | Word wrap + fluid `clamp()` display typography keeps `ARCHITECT.` inside `360px` track | **PASS (0px overflow)** | Verified via CDP metrics |
| **320px** | Minimum-Width Stress Validation | **Defect Caught:** header `Resume` CTA + theme toggle + menu button pushed `scrollWidth > 320px` | Added `.btn.header-resume-btn { display: none; }` below `480px` (keeping Resume CTA inside Hero & Mobile Drawer) + `minmax(0, 1fr)` grid guards | **PASS (`{"iw":320,"sw":320}` re-verified after CSS fix)** | `mobile-320-dark-hero.png` |

---

## 3. Defects Caught & Resolved During Visual + CDP Inspection

1. **Defect #1 — Light-Mode Pre-Paint Transition Flash (FOUC / Dark-to-Light Mid-Transition Capture):**
   - **Observation:** When loading `index.html?theme=light`, the initial body color transition flashed dark background frames for ~200ms before `prototype.js` ran at the bottom of `<body>`.
   - **Root Cause:** Theme state was applied asynchronously after body parsing with CSS color transitions active on initial paint.
   - **Resolution:** Moved theme initialization into an inline pre-paint `<script>` inside `<head>` on all prototype HTML pages (`index.html`, `work.html`, `case-study-wila.html`, `case-study-admission.html`, `404.html`), setting `data-theme="light"` before first paint and gating transition animations until after load.
   - **Verification:** Visually re-captured `desktop-1440-light-hero.png`, `desktop-1440-light-full.png`, `tablet-768-light-full.png`, and `mobile-390-light-full.png`; crisp `#F7F7F5` editorial ground verified cleanly.

2. **Defect #2 — 320px Minimum-Width Header Overflow:**
   - **Observation:** At `320px`, keeping the header monogram, wordmark, standalone `Resume` pill, theme toggle (`44px`), and mobile menu trigger (`44px`) simultaneously in one row caused horizontal overflow (`scrollWidth > 320`).
   - **Resolution:** Hid `.btn.header-resume-btn` below `480px` while retaining `Download Resume` as a secondary CTA directly above the fold in Scene 01 Hero and inside the mobile drawer (`<= 768px`), and enforced `minmax(0, 1fr)` on all mobile grid definitions.
   - **Verification:** Re-ran Chrome CDP at `390px` (`{"iw":390,"sw":390}`) and `320px` (`{"iw":320,"sw":320}`); inspected `mobile-320-dark-hero.png` directly — clean alignment with zero clipping or horizontal scroll.

---

## 4. Key Responsive Transformation Rules Verified

| Pattern | Desktop (`1440px`) | Tablet (`768px`) | Mobile (`390px` / `320px`) |
| :--- | :--- | :--- | :--- |
| **Navigation Header** | Single row: Monogram + `MD Zafar Ansari` | Anchor Links | Theme Toggle + Resume CTA | Monogram + Theme Toggle + `44x44` Menu Drawer Trigger | Same; below `480px`, topbar drops redundant `Resume` button (kept in Hero & Drawer) |
| **Scene 01 Hero** | Asymmetric Split (`60/40`): Oversized kinetic stack on left, Interactive Isometric Cube Lattice SVG/3D zone on right | Balanced stack with compact lattice badge | Vertical editorial stack: Hero H1 + Role + CTAs above compact wireframe lattice (`min-height` fits comfortably without cutting primary CTA) |
| **Scene 05 Selected Work** | Sticky header rail + 5-project horizontal track with index, prev/next & progress indicator (`1` pinned showcase max) | Responsive 2-column editorial stack / reduced horizontal drag | Full vertical editorial stack with sequential `01`–`05` case study cards and direct `Explore Case Study` links |
| **Scene 06 Capabilities & Scene 07 AI** | Multi-column architectural capability ledger + horizontal node-flow topology diagram | 2-column category ledger + scaled SVG node diagram | Single-column accordion/stacked ledger (`minmax(0,1fr)`) + vertical-readable pipeline steps |
| **Scene 08 Contact & Footer** | Oversized closing statement (`ARCHITECTING SYSTEMS THAT SCALE`), direct email + copy-email button + GitHub/LinkedIn | Compact 2-zone closing band | Full-width `48px` tap targets for `Email` & `Copy Email`, stacked footer routes |

---

## 5. Supporting Route Viewport Checks (`work.html` & `case-study-wila.html`)

Verified via Chrome Headless CDP `Emulation.setDeviceMetricsOverride` after final CSS fixes:

| Supporting Route | `390px` Check (`iw` / `sw`) | `320px` Check (`iw` / `sw`) | Visual Captures |
| :--- | :---: | :---: | :--- |
| `prototype/work.html` | `{"iw":390,"sw":390}` (**PASS**) | `{"iw":320,"sw":320}` (**PASS**) | `work-1440-dark.png`, `work-1440-light.png`, `work-390-dark.png` |
| `prototype/case-study-wila.html` | `{"iw":390,"sw":390}` (**PASS**) | `{"iw":320,"sw":320}` (**PASS**) | `case-study-wila-1440-dark.png`, `case-study-wila-1440-light.png` |
