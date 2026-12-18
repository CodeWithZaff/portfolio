# 16 — Library Ownership Matrix

Machine-readable source: [animation-ownership-matrix.json](../machine-readable/animation-ownership-matrix.json)

**Golden Rule:** Two engines must never animate the same CSS property on the same DOM node simultaneously.
- **CSS Transitions:** `background-color`, `color`, `border-color`, `.eco-group` opacity state classes.
- **Lenis (`1.3.31`):** Scroll container interpolation on desktop (`>= 1024px`), tick-driven via GSAP.
- **GSAP + ScrollTrigger (`3.15.1`):** Entrance timelines, counters, hero lattice float/parallax, experience spine `scaleY`, desktop horizontal pin `x`, SVG packet `stroke-dashoffset`, magnetic `quickTo`, and route curtain `scaleY`.
- **Target Production React Split (Phase 1F Prep):** React/Motion owns component exit/mount transitions (`AnimatePresence` in `app/template.tsx`); GSAP (`useGSAP()` + `gsap.matchMedia()`) owns scrubbed scroll triggers and desktop pinning.
