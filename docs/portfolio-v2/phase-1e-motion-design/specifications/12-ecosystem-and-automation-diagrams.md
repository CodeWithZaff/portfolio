# 12 — Ecosystem & Automation Diagrams (Scenes 06 & 07)

**Storyboards:** [scene-06-ecosystem-storyboard.svg](../../../../design/motion-storyboards/phase-1e/ecosystem/scene-06-ecosystem-storyboard.svg) · [scene-07-automation-storyboard.svg](../../../../design/motion-storyboards/phase-1e/automation/scene-07-automation-storyboard.svg)

- **Scene 06 (`#systems`):** 6 accessible `<button data-eco-node>` architecture groups reveal in grid; hover, keyboard focus, or click locks highlight (`border-color: --accent-primary`) and dims 5 peers (`opacity: 0.48`), keeping zero fake `%` competency bars.
- **Scene 07 (`#automation`):** 3 selectable workflow tabs (`AI Business Operations`, `Document Microservice`, `Headless Revalidation`) dynamically update all 4 inline SVG stage boxes (`#svg-wf-0`..`#svg-wf-3`) and `#node-inspector-text`. Dashed `.pipe-packet-path` animates linear `strokeDashoffset: 48 -> 0` (`2.4s`) ONLY while `#automation` is inside viewport (`ScrollTrigger` `onEnter`/`onLeave`) and `#pipeline-pause-btn` is unpaused and Reduced Motion is off.


> **Repository Correction Note:** Headless ISR Revalidation is excluded from the static-export GitHub Pages portfolio prototype (`prototypes/portfolio-v2-motion/`) and retained in architecture notes purely as an external conceptual reference.
