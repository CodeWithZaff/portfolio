# 01 — UI UX Pro Max Motion Research & Synthesis

**Raw Outputs Directory:** [research/](uipm-design-system.md)  
**Verified CLI Execution:** `python.exe .agents/skills/ui-ux-pro-max/scripts/search.py` (`--variance 8 --motion 9 --density 5`, plus `--domain gsap|ux|style|typography` and `--stack nextjs|react|threejs|html-tailwind`).

## 1. Raw Skill Findings
- **Design System Generator (`uipm-design-system.md`):** Recommended bold asymmetric variance (`8/10`), complex motion (`9/10`), `expo.inOut` route transition guidance (`500–800ms`), and `prefers-reduced-motion` gating.
- **GSAP Domain (`uipm-domain-gsap.txt`):** Enforced `<= 1–2` pinned sections per page, linear `ease: "none"` for scrubbed pins, `ScrollTrigger.refresh()` discipline, short headline split discipline (`<= 8 words` + `split.revert()` cleanup), subtle `y: 12px` section reveals with no-JS visibility protection.
- **UX Domain (`uipm-domain-ux.txt`):** Enforced deceleration (`ease-out`) for entrances, linear for constant progress loops, shared motion tokens rather than copy-pasted durations, and strict reduced-motion compliance.
- **Stack Guidelines (`uipm-stack-nextjs.txt`, `uipm-stack-threejs.txt`, `uipm-stack-react.txt`):** Highlighted CLS avoidance, bundle budget discipline, and strict GPU resource disposal / instancing preparation if WebGL is later activated.

## 2. Governance Deviations (Documented)
UI UX Pro Max's default `--design-system` heuristic suggested Brutalism (`JetBrains Mono` / `IBM Plex Sans` / `#22C55E` green). Per locked **Phase 1B & 1D** governance, Portfolio V2 retains **Hybrid Architectural Editorial** typography (`Instrument Sans` + `Inter` + `JetBrains Mono`) and Obsidian/Cyan/Emerald tokens while adopting 100% of the skill's motion, GSAP pin-cap, easing, Next.js CLS, and accessibility rules.
