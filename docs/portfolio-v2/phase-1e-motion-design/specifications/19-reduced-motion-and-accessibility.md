# 19 — Reduced Motion & Accessibility Compliance

**Comparison Visual:** [full-vs-reduced-motion-comparison.svg](../../../../design/motion-storyboards/phase-1e/reduced-motion/full-vs-reduced-motion-comparison.svg)  
**Rules JSON:** [reduced-motion-rules.json](../machine-readable/reduced-motion-rules.json)

1. **Dual Detection:** Respects CSS `@media (prefers-reduced-motion: reduce)`, JS `matchMedia` change listener, AND persistent header toggle `#motion-toggle` (`FX: Full` <-> `FX: Reduced`).
2. **Verified Reduced-Motion State (Chrome CDP MT-15):** Under both OS reduced-motion emulation and UI `#motion-toggle`: `reducedMotion: true`, `lenisActive: false`, `pinSpacerCount: 0`, `scrollTriggerCount: 0`, Hero/Identity/Impact/Experience/Work/Automation remain 100% readable immediately.
3. **Focus & Contrast Integrity:** Visible `2px` `--focus-ring` preserved; dark/light themes meet WCAG contrast across animated and static states.
