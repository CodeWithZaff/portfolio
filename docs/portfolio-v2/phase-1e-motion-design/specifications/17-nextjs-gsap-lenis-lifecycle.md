# 17 — Future Next.js 15 + GSAP + Lenis Lifecycle Architecture (Phase 1F Blueprint)

1. **`useGSAP({ scope: containerRef })`:** Wraps all ScrollTrigger timelines so React 19 Strict Mode double-invocations and route navigations automatically invoke `ctx.revert()`.
2. **`gsap.matchMedia()` Inside `useGSAP`:** Manages `(min-width: 1024px)`, `(max-width: 1023px)`, and `(prefers-reduced-motion: reduce)` cleanly without manual `mm.revert()`.
3. **Single Client Scroll Provider (`SmoothScrollProvider.tsx`):** Initializes `Lenis({ autoRaf: false })` only for non-reduced desktop sessions, forwarding `lenis.on('scroll', ScrollTrigger.update)` into `gsap.ticker`, and cleaning up on unmount.
4. **App Router `app/template.tsx` + `<MotionConfig reducedMotion="user">`:** Handles inter-route transitions cleanly without leaking stale ScrollTriggers across `/work/` or case studies (`ScrollTrigger.refresh()` on settle).
