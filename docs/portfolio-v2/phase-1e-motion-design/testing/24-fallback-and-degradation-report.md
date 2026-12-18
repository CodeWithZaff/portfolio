# 24 — Fallback & Graceful Degradation Report

All fallback modes were verified directly via Chrome CDP request blocking (`Network.setBlockedURLs`) and script disabling (`Emulation.setScriptExecutionDisabled`):

1. **Missing Lenis (`lenis.min.js` blocked):** `gsapLoaded: true`, `lenisActive: false`, `pinSpacerCount: 1`, `scrollTriggerCount: 10`. Native scroll drives ScrollTrigger cleanly without uncaught errors.
2. **Missing GSAP / ScrollTrigger (`gsap.min.js` + `ScrollTrigger.min.js` blocked):** `gsapLoaded: false`, `pinSpacerCount: 0`, `heroOpacity: "1"`, `.progress-bar` updates via native passive `scroll` listener, `#work` falls back to desktop 2-column CSS grid.
3. **JavaScript Disabled:** HTML/CSS renders all 8 scenes visible (`opacity: 1`), `timeline-spine-fill` sits at `scaleY(1)`, zero content trapped hidden (`15-no-js-fallback.png`).
4. **Prefers-Reduced-Motion / UI `FX: Reduced`:** Kills Lenis and pin spacers (`0`), preserves interactive filter/tab/copy/theme utilities cleanly.
