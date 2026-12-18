# MASTER MOTION DESIGN SYSTEM — Portfolio V2 (Phase 1E)

**Owner:** MD Zafar Ansari — Senior Web Developer & Automation Architect  
**Creative Direction:** Hybrid Architectural Editorial (`Dark Architectural` default, `Light Editorial` secondary)  
**Motion Engines (Verified Isolated Versions):** `gsap@3.15.1` (`ScrollTrigger`), `lenis@1.3.31` (`autoRaf: false` synchronized to `gsap.ticker`)  
**Prototype Root:** [prototype/](../../../prototypes/portfolio-v2-motion/index.html)

---

## 1. Executive Architecture

Motion in Portfolio V2 communicates architectural rigor and interactive precision rather than decorative spectacle:

1. **Composited GPU-First Pipeline:** Motion targets `transform`, `opacity`, `clip-path`, and SVG `stroke-dashoffset` (`motion-tokens.json`), avoiding layout/reflow triggers (`width`, `height`, `top`, `left`).
2. **Single Scroll-Clock Owner:** Desktop smooth inertia (`>= 1024px`) runs `Lenis({ autoRaf: false, lerp: 0.1, smoothWheel: true })` driven exclusively inside `gsap.ticker` with `gsap.ticker.lagSmoothing(0)`.
3. **Strict Pin Cap (`<= 1`):** Only **Scene 05 (`#work`)** pins on desktop (`>= 1024px`, `!reducedMotion`) to scrub horizontal project showcase travel (`horizontalTravel = max(0, track.scrollWidth - viewport.clientWidth)` — `1499px` verified at `1440x900`).
4. **Full Accessibility & Fallback Parity:** OS `prefers-reduced-motion: reduce`, UI toggle `#motion-toggle` (`FX: Full` <-> `FX: Reduced`), Missing Lenis, Missing GSAP, and JS-Disabled paths keep 100% of content legible with `0` permanently hidden nodes.

---

## 2. Canonical Motion Token Reference

Full machine-readable tokens: [motion-tokens.json](./machine-readable/motion-tokens.json)

| Token | Duration / Value | Easing (GSAP / CSS) | Primary Usage |
|---|---:|---|---|
| `duration.micro` | `150ms` (`0.15s`) | `power3.out` | Press state, focus shift |
| `duration.fast` | `200ms` (`0.2s`) | `power2.in` / CSS | Hover highlight, route curtain exit |
| `duration.standard` | `300ms` (`0.3s`) | `power3.out` | Node dimming, theme fade, tabs |
| `duration.magneticReturn` | `350ms–450ms` | `elastic.out(1, 0.45)` | Fine-pointer magnetic CTA spring reset (`<= 12px` clamp) |
| `duration.reveal` | `600ms–650ms` | `expo.out` | Portrait `clip-path`, ecosystem/closing entrance |
| `duration.counter` | `650ms–700ms` | `power2.out` | Provisional CV KPI tabular counter tween |
| `duration.cinematic` | `900ms` ceiling | `expo.out` | Above-the-fold Hero word mask + CTA + lattice settle |
| `duration.scrubLag` | `0.8s` | `none` | Mandatory linear ease on `#work` scrubbed pin |
| `duration.dataPacketCycle` | `2.4s` loop | `none` | In-view SVG workflow `stroke-dashoffset` cycle |

---

## 3. Breakpoint Matrix (`gsap.matchMedia()`)

| Viewport Range | Lenis Smooth Scroll | `#work` Horizontal Pin | Sticky Career Column | Magnetic CTAs (`<=12px`) |
|---|---:|---:|---:|---:|
| Desktop (`>= 1024px`) | Active (`autoRaf: false`) | **Active (`1` pin spacer)** | CSS Sticky | Active (`pointer: fine` only) |
| Tablet (`768px–1023px`) | Destroyed cleanly (`0` RAF) | Disabled (`0` pin spacers) | Unstuck flow | Disabled |
| Mobile (`<= 767px`) | Destroyed cleanly (`0` RAF) | Disabled (`0` pin spacers) | Unstuck flow | Disabled |
| Reduced Motion (Any width) | Destroyed cleanly | Disabled (2-col / 1-col grid) | Static | Disabled |

Visual Diagram: [desktop-vs-tablet-vs-mobile-motion.svg](../../../design/motion-storyboards/phase-1e/responsive-studies/desktop-vs-tablet-vs-mobile-motion.svg)
