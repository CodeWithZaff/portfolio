# 07 — Hero Motion Choreography (Scene 01)

**Storyboard:** [scene-01-hero-storyboard.svg](../../../../design/motion-storyboards/phase-1e/hero/scene-01-hero-storyboard.svg)  
**Gantt Timeline:** [hero-entrance-timeline.svg](../../../../design/motion-storyboards/phase-1e/timelines/hero-entrance-timeline.svg)

## Entrance Sequence (`tl-hero-entrance`, 0.00s – 0.75s)
1. `0.00s`: `#hero .eyebrow` & `.hero-role` (`y: 14 -> 0`, `opacity: 0 -> 1`, `0.35s`, `expo.out`).
2. `0.06s`: 3 word spans inside `.hero-line-mask` (`ENGINEER.`, `ARCHITECT.`, `BUILDER.`) unmask (`yPercent: 100 -> 0`, `0.55s`, `0.07s` stagger). Notice zero DOM-bloating character-splitting library required.
3. `0.10s`: Isometric SVG lattice Variation 01 enters (`scale: 0.94 -> 1`, `opacity: 0 -> 1`, `0.65s`) followed by subtle ambient float (`y: -6`, `rotation: 1.2`, `4.2s`, `sine.inOut`, `yoyo`).
4. `0.24s–0.70s`: Lead copy + primary/secondary CTAs + scroll cue settle cleanly (`clearProps: 'transform,opacity'`).
5. **Hero Frame Sequence Evidence:** `hero-frame-00.png` through `hero-frame-05.png` captured at `165ms` intervals in [review-keyframes/](../../../../prototypes/portfolio-v2-motion/review-keyframes/hero-frame-00.png).
