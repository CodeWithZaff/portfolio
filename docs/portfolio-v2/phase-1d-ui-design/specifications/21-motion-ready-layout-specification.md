# 21 — Motion-Ready Layout Specification

**Storyboard Visual:** [`../motion-storyboards/motion-preparation-storyboards.svg`](../../../../design/motion-storyboards/motion-preparation-storyboards.svg) · **JSON:** [`../machine-readable/motion-layer-map.json`](../machine-readable/motion-layer-map.json)

* Every scene maintains `opacity: 1` SSR content visibility before JS hydration so `No-JS` or slow scripts never trap content invisible.
* **Masks & Transform Origins:** Hero H1 line wrappers use `overflow: hidden` line-clipping; Scene 02 Portrait uses `clip-path: inset(...)`; Scene 04 Timeline spine uses `transform-origin: top center` (`scaleY`).
* **Pinning Boundary:** Strictly **1 pinned section** (`Scene 05` Horizontal Showcase, `>= 1024px` only); unpins cleanly below `1024px` and under `prefers-reduced-motion`.
* Detailed GSAP/Lenis timelines and `ScrollTrigger` callbacks remain deferred to **Phase 1E**.
