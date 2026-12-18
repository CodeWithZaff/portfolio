# 09 — Pinning & Horizontal Scroll Specifications (`#work`)

**Diagram:** [horizontal-pin-mechanics-diagram.svg](../../../../design/motion-storyboards/phase-1e/scroll-maps/horizontal-pin-mechanics-diagram.svg)  
**Trigger Spec:** [scroll-trigger-specifications.json](../machine-readable/scroll-trigger-specifications.json)

## Desktop Pin Formula (`>= 1024px` & `!reducedMotion`)
- `horizontalTravel = Math.max(0, track.scrollWidth - viewport.clientWidth)` (`1499px` verified at `1440x900`).
- `.work-pin-stage` pins at `start: 'top top'` with `padding-top: 88px` (clears sticky `72px` header cleanly), `end: () => '+=' + Math.max(1, getTravel())`, `pin: true`, `pinSpacing: true`, `anticipatePin: 1`, `scrub: 0.8`, `ease: 'none'`, `invalidateOnRefresh: true`.
- **Keyboard & Pointer Sync:** `#rail-prev`, `#rail-next`, and 5 `[data-rail-index]` buttons jump directly via `lenis.scrollTo()` / `window.scrollTo()` to `[start .. end]` coordinates while updating `#rail-index-readout` (`01 / 05` .. `05 / 05`) and GPU `scaleX` progress fill.
- **Unpinned Mobile/Reduced Fallback:** Crossing below `1024px` or enabling Reduced Motion removes `html.motion-pin-active`, kills `.pin-spacer`, clears inline `x` transforms, and renders responsive 2-col/1-col grid cards.
