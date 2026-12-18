# 22 — Isolated Phase 1E Prototype Architecture

**Directory:** [prototype/](../../../../prototypes/portfolio-v2-motion/index.html)

## Files & Pinned Offline Dependencies
- Pages: `index.html`, `work.html`, `case-study-wila.html`, `case-study-admission.html`, `404.html`
- Styles & Logic: `styles.css`, `prototype.js`
- Isolated Vendor (`prototype/vendor/`, installed outside Git repo in scratch):
  - `gsap@3.15.1`: `gsap.min.js` (`73,357` B, `3d1bea...`), `ScrollTrigger.min.js` (`44,683` B, `b5bb36...`) — GSAP Standard License
  - `lenis@1.3.31`: `lenis.min.js` (`22,315` B, `9eed34...`), `lenis.css` (`513` B, `2f668a...`) — MIT License
- Verification Hook: `window.__PORTFOLIO_MOTION__` (`getState()`, `destroy()`, `reinit()`, `setReducedMotion()`, `goToPanel()`).
