# 15 — Micro-Interactions & Cursor Behavior

- **Magnetic Focal CTAs (`[data-magnetic]`):** Applied strictly to max `2` focal actions (`Explore My Work →` in Hero and `Email Zafar →` in Closing). Active only under `(min-width: 1024px) and (pointer: fine)` and `!reducedMotion`.
- **Implementation:** Uses `gsap.quickTo(el, 'x'|'y', { duration: 0.35, ease: 'power3.out' })` clamped strictly to `[-12px, +12px]` (`0.25×` cursor offset) and resets cleanly on `mouseleave` (`elastic.out(1, 0.45)`, `0.45s`), plus removes listeners and `clearProps: 'x,y'` on `destroyMotion()`.
- **No Custom Cursor Replacement:** Keeps native OS pointer intact for latency-free pointer precision and screen magnifier compatibility.
