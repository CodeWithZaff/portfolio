# 03 — Motion Philosophy & Engineering Principles

Portfolio V2 treats motion as structural telemetry rather than ornament:

1. **Hierarchy First:** Entrance choreography draws eyes to role context -> display headline -> CTA without blocking initial readability (above-the-fold Hero words reach `opacity: 1` within `0.61s` of mount and full CTA settle by `0.70s`, safely inside the `0.90s` ceiling).
2. **Spatial Continuity:** Clicking navigation controls or scrubbing into Scene 05 maps vertical scrollbar travel directly to horizontal X translation, paired with keyboard/button Prev, Next, and Jump controls.
3. **Calm Restraint:** Maximum `1` pinned section (`#work`), maximum `2` magnetic CTAs per viewport, zero unrequested scroll hijacking on touch/mobile, and zero fake skill progress bars.
4. **Progressive Visibility:** No script failure or slow device may leave sections stranded at `opacity: 0` (explicitly verified under Missing-Lenis, Missing-GSAP, and JS-Disabled headless Chrome runs).
