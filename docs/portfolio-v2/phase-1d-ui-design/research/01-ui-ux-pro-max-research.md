# 01 — UI UX Pro Max Research Evidence (Phase 1D)

**Python Executable:** `python`  
**Skill:** `<ui-ux-pro-max-skill>/scripts/search.py` (no `--persist` used in application repo)

---

## Executed Queries & Visual Design Impact

1. **`--domain style`: `"architectural editorial swiss"` & `"dark mode kinetic typography"`**
   * Returned `Minimalism & Swiss Style`, `Editorial Grid / Magazine`, `Dark Mode (OLED)`, `Bauhaus`, `3D & Hyperrealism`.
   * *Design Influence:* Adopted asymmetric editorial gridlines, generous whitespace, and OLED-friendly `#090C12` dark canvas; **rejected** Bauhaus primary red/yellow and hard `4px` drop shadows to preserve locked Cyan/Emerald architectural tokens.
2. **`--domain landing`: `"horizontal scroll hero"`**
   * Returned `Horizontal Scroll Journey`, `Scroll-Triggered Storytelling`, `Hero-Centric Design`.
   * *Design Influence:* Confirmed placing dominant Hero CTA above fold (`Explore My Work`), keeping Showcase rail unpinned/vertical under mobile and reduced motion.
3. **`--domain ux`: `"navigation responsive menu"` & `"interactive accessible contrast"`**
   * Returned `Sticky Navigation` (`scroll-padding-top` nav compensation), `Horizontal Scroll` zero-overflow check, `Compact Control Semantics` (`<button aria-pressed>` over clickable `<div>` for pipeline nodes & filters!), and `ARIA Labels`.
   * *Design Influence:* Every pipeline node, filter pill, and theme toggle in `prototype/` uses native `<button>` with `aria-pressed` / `aria-selected`.
4. **`--domain gsap`, `--stack threejs`, `--stack html-tailwind`**
   * Confirmed `max 1–2 pinned sections`, `ResizeObserver` + `dispose()` + `dpr <= 2` on R3F canvas, `focus-visible:ring-2`, and `gap-*` grid discipline.
