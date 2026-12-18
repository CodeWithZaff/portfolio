# 06 — Page Load & Route Transitions

- **Routes Covered:** `index.html`, `work.html`, `case-study-wila.html`, `case-study-admission.html`, `404.html`.
- **Curtain Mechanism:** Fixed non-interactive overlay `.route-curtain` (`pointer-events: none`) sweeps `scaleY(0 -> 1)` over `200ms` (`power2.in`) only on plain left-click navigation of `[data-route-link]` anchors when GSAP is active and reduced motion is off.
- **Back/Forward (`bfcache`) Safety:** A `window.addEventListener('pageshow', ...)` handler resets `.route-curtain` `transform: scaleY(0)` so browser Back navigation never lands behind an opaque overlay.
- **Future Next.js App Router Mapping:** Maps to `app/template.tsx` remount transitions using Motion `<AnimatePresence>` or an equivalent lightweight route overlay with `<MotionConfig reducedMotion="user">`.
