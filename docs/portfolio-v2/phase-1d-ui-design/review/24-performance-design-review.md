# 24 — Performance Design Review

*(Targets below are design constraints, not measured implementation metrics.)*

* **LCP Protection:** Hero text, monogram, and CTAs render immediately in static SSR HTML; 3D R3F lattice is lazy-loaded (`ssr: false`) and replaced by `< 4 KB` SVG on `< 768px` mobile.
* **Font & Media Discipline:** Variable `Instrument Sans`, `Inter`, and `JetBrains Mono` (`latin` subset via `next/font/google`, `<= 130 KB` budget); heavy `1 MB+` legacy PNGs (`amazon.PNG`, `port.PNG`) excluded and replaced by pre-optimized WebP/AVIF + sanitized SVG schematics.
* **Motion & GPU Discipline:** Single pinned rail (`>= 1024px` only), `<= 4` WebGL draw calls, `dpr <= 2`, offscreen pipeline/canvas pause, zero heavy backdrop-blur stacks inside scrollable cards.
* **Pending Verification (Phase 4):** Actual Lighthouse (`>= 90` Perf, `>= 95` A11y/SEO), LCP `<= 2.5s`, INP `<= 200ms`, CLS `<= 0.1`, and 60 FPS frame profiling.
