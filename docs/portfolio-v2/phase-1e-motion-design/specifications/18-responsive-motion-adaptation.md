# 18 — Responsive Motion Adaptation

**Diagram:** [desktop-vs-tablet-vs-mobile-motion.svg](../../../../design/motion-storyboards/phase-1e/responsive-studies/desktop-vs-tablet-vs-mobile-motion.svg)  
**Rules JSON:** [responsive-motion-rules.json](../machine-readable/responsive-motion-rules.json)

Verified across **9 viewports** in Headless Chrome CDP (`1920x1080`, `1440x900`, `1280x800`, `1024x768`, `768x1024`, `430x932`, `390x844`, `360x800`, `320x640`, plus live `1440 -> 390 -> 1440` crossing):
- Zero horizontal overflow (`scrollWidth <= innerWidth` across every viewport, `0px` excess on mobile/tablet).
- Desktop (`>= 1024px`): `pinSpacers = 1`, `lenisActive = true`, `triggers = 10`.
- Tablet/Mobile (`< 1024px`): `pinSpacers = 0`, `lenisActive = false`, `triggers = 7`.
