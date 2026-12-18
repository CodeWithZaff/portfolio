# 05 — Smooth Scrolling Architecture (`Lenis` + `gsap.ticker`)

Verified against `lenis@1.3.31` and `gsap@3.15.1` in `prototype/prototype.js`.

## Single-Clock Synchronization
- Instantiated strictly inside `gsap.matchMedia()` `(min-width: 1024px)` only when `window.Lenis` is loaded and reduced motion is false.
- Configured with `new Lenis({ lerp: 0.1, smoothWheel: true, autoRaf: false })`.
- Driven inside `gsap.ticker.add(tickerFn)` calling `lenis.raf(time * 1000)` + `gsap.ticker.lagSmoothing(0)`.
- `lenis.on('scroll', ScrollTrigger.update)` keeps ScrollTrigger pinned offsets frame-locked with interpolated wheel momentum.
- When crossing `< 1024px` or enabling Reduced Motion, `stopLenis()` removes `tickerFn` and invokes `lenis.destroy()` immediately—verified in Chrome CDP sweep (`1440px lenisActive: true` -> `390px lenisActive: false` -> `1440px lenisActive: true`).
