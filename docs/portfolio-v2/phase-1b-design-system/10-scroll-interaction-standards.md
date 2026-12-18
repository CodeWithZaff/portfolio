# 10 — Scroll Interaction Standards

---

## 1. Core Scroll Architecture

* **Native Scroll Foundation:** Browser native scroll mechanics, scrollbar dragging, Find-in-Page (`Ctrl+F`), and keyboard scrolling (`Space`, `PageDown`, arrow keys) must always work without hijacking.
* **Lenis Progressive Enhancement:** On desktop pointers (`>=1024px` and `prefers-reduced-motion: no-preference`), Lenis smooth-scrolls vertically and synchronizes frame-accurately with `ScrollTrigger` (`lenis.on('scroll', ScrollTrigger.update)`). Disabled automatically on touch devices, reduced-motion users, and inside nested modal scroll containers.
* **Zero Blocking Intro:** Never lock scrolling behind a preloader or forced entrance sequence.

---

## 2. Pinned Section Governance & Horizontal Showcase

* **Strict Pinning Limit:** **Maximum 1 pinned section** on the homepage (`Featured Case Studies` horizontal rail at `>=1024px`). Experience timeline uses native CSS `position: sticky` instead of GSAP pinning to minimize layout recalculations.
* **Deterministic Height & Refresh:** Call `ScrollTrigger.refresh()` after `document.fonts.ready` and image dimension resolution.
* **Accessible Horizontal Rail Alternatives:**
  * Desktop `>=1024px`: Vertical scroll scrubs horizontally, paired with visible `Prev` / `Next` buttons and clickable `01`–`05` index tabs that scroll smoothly to each slide's scroll offset.
  * Below `1024px` or `prefers-reduced-motion`: Renders as a clean vertical sequence of editorial project sections.

---

## 3. Sticky Header, Progress Indicator & Anchor Behavior

* **Scroll-Padding Offset:** Root `html` enforces `scroll-padding-top: calc(var(--nav-height) + 24px)` (`100px`) so anchor links (`#work`, `#experience`, `#contact`) and keyboard Tab focus never land hidden beneath the fixed header (WCAG 2.2 `Focus Not Obscured`).
* **Header Behavior:** Persistent compact `76px` sticky bar with `2px` bottom scroll-progress bar (`scaleX: 0 → 1` across document height).
* **Skip Navigation:** First tabbable element on every page is `"Skip to main content"` (`sr-only focus:not-sr-only`) styled with high-contrast `focus.ring`.
