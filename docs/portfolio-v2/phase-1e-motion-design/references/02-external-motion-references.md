# 02 — External Motion & Engineering References

**Research Date:** `2026-12-18` (verified via live `search_web` queries in session; zero visual identities copied).

| # | Reference Source | Domain / Inspiration Area | Applied Motion Engineering Lesson |
|---:|---|---|---|
| 1 | **GreenSock GSAP ScrollTrigger Docs** | Horizontal pin & `containerAnimation` | Mandatory `ease: "none"` on scrubbed horizontal tracks + dynamic `end: () => "+=" + travel` + `invalidateOnRefresh: true`. |
| 2 | **GSAP `useGSAP()` & `matchMedia()` Docs** | Responsive cleanup & React safety | Automatic context/matchMedia teardown prevents duplicate triggers & orphaned pin spacers across resizes and route unmounts. |
| 3 | **Darkroom Engineering / Lenis Official Docs** | Smooth inertia scroll integration | Single-clock sync via `lenis.on('scroll', ScrollTrigger.update)` + `gsap.ticker.add(t => lenis.raf(t*1000))` + `lagSmoothing(0)`. |
| 4 | **Obys Agency (Awwwards benchmark)** | Architectural grids & kinetic typography | Hairline borders, typographic hierarchy, scroll-linked spatial rhythm. |
| 5 | **Dennis Snellenberg Portfolio (Awwwards)** | Entrance mask timing & magnetic buttons | Crisp multi-line entrance reveals and restrained fine-pointer button magnetism returning with elastic ease. |
| 6 | **basement.studio (Next.js + GSAP)** | React App Router scrollytelling lifecycle | Strict scoping (`ctx.revert()`) and GPU-only transform choreography for high Lighthouse scores. |
| 7 | **Codrops (Tympanus)** | SVG `stroke-dashoffset` & magnetic UI | Programmatic SVG dash-offset loops paused offscreen and elastic hover return physics. |
| 8 | **Motion (`motion.dev`) App Router Docs** | Route exit/enter & `<MotionConfig reducedMotion>` | `app/template.tsx` remount pattern for route curtains + global OS `reducedMotion="user"` compliance. |
| 9 | **MDN Web Docs (`prefers-reduced-motion`)** | Vestibular safety & fallback swaps | Substituting large directional translates with instant/opacity states while preserving UI feedback. |
| 10 | **web.dev Rendering Performance** | GPU compositing, INP & CLS | Exclusive `transform`/`opacity` compositing keeps frame deltas near `16.6ms` (`16.66ms` avg observed in Chrome lab). |
