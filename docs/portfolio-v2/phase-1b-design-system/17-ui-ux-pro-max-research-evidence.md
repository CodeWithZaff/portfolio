# 17 — UI UX Pro Max Research Evidence

**Skill Path:** `<ui-ux-pro-max-skill>`  
**Python Executable Used:** `python` (`Python 3.12.10`)  
**Persistence Note:** Consolidated `--design-system --persist` output was written exclusively to the out-of-repo scratch directory (`scratch/uipromax-persist/design-system/zafar-portfolio-phase-1b/MASTER.md`), leaving the application repository untouched.

---

## 1. Consolidated Design System Command & Raw Output Summary

* **Command Executed:**
  `python <ui-ux-pro-max-skill>\scripts\search.py "Premium senior software engineer and automation architect portfolio, hybrid architectural editorial design, obsidian dark surfaces, Swiss editorial typography, exaggerated minimalism, kinetic typography, cinematic scroll storytelling, interactive 3D architectural lattice, technical system visualizations, accessible light and dark themes" --design-system --variance 8 --motion 9 --density 5 --persist -o "...\scratch\uipromax-persist" -p "Zafar Portfolio Phase 1B" -f markdown --force`
* **Key Generated Recommendations:**
  * **Category Resolved:** `Architecture / Interior` · **Pattern:** `Portfolio Grid` (`Hero > Project Grid > About/Philosophy > Contact`)
  * **Style Matched:** `Brutalism` (`Variance 8/10`)
  * **Palette Generated:** Background `#0F172A`, Card `#111827`, Foreground `#F8FAFC`, Muted Foreground `#CBD5E1`, Border `#334155`, Primary `#171717`, Accent `#A16207` (Gold)
  * **Typography Generated:** `Inter` / `Inter`
  * **Spacing Generated (`Density 5`):** `4 / 8 / 16 / 24 / 32 / 48 / 64px`
  * **Motion Generated (`Motion 9`):** `ScrollTrigger` pinned scrub (`scrub: 1, pin: true`), `ScrollTrigger.refresh()` after fonts/images load, max `1–2` pinned sections, `matchMedia('(prefers-reduced-motion: reduce)')`

---

## 2. Targeted Domain & Stack Searches Executed

1. **Style (`--domain style`):** `"minimalism dark mode architectural"` → `dark-mode-oled` (low-light high contrast, minimal glow, `7:1+` contrast target).
2. **Color (`--domain color`):** `"dark slate portfolio cyan"` → `Portfolio/Personal` (`#18181B` / `#FAFAFA` / `#2563EB`), `Industrial Slate` (`#F8FAFC` / `#334155` / `#059669`), `Healthcare/Editor` dark cyan/emerald ramps.
3. **Typography (`--domain typography` & `--domain google-fonts`):** `"swiss grotesque modern developer"`, `"Manrope Space Grotesk Geist"`, `"IBM Plex Mono JetBrains Mono"`, `"geometric grotesque variable sans"` → `Modern Dark Cinema (Inter)`, `Developer Mono`, `Instrument Sans` (`wdth 75..100, wght 400..700`), `Manrope` (`200..800`), `Space Grotesk` (`300..700`), `JetBrains Mono` (`100..800`).
4. **Landing (`--domain landing`):** `"storytelling portfolio hero"` → `Scroll-Triggered Storytelling`, `Horizontal Scroll Journey` (must keep vertical reading path + disable scroll-jacking on reduced motion).
5. **UX / Accessibility (`--domain ux`):** `"focus contrast keyboard reduced motion"` → `WCAG 2.2` `Focus Appearance`, `Focus Not Obscured (Minimum)` (`scroll-padding-top`), `Reduced Motion`, `Keyboard Navigation`.
6. **GSAP (`--domain gsap`):** `"scroll reveal stagger parallax transition"` → `SplitText` (`<= 8` words, `split.revert()`), `Parallax` (`yPercent: 5–15%`, never on body text), `Flip` / fast exit (`<= 250ms`), `useGSAP({ scope })`.
7. **Icons (`--domain icons`):** `"arrow code external link menu theme"` → Verified contextual `aria-hidden="true"` vs. interactive `aria-label` rules (`SKILL.md` recommends Phosphor; **deviation noted below** for `lucide-react`).
8. **React (`--domain react` & `--stack react`):** `"memo effect cleanup bundle"`, `"cleanup compiler memoization"` → Strict `useEffect` cleanup, conditional dynamic import for heavy modules, React Compiler-first memoization.
9. **Next.js (`--stack nextjs`):** `"static export dynamic metadata image"` → `generateStaticParams()`, Metadata API, `next/dynamic`, `priority` on LCP hero only.
10. **Three.js (`--stack threejs`):** `"dispose pixel ratio resize gsap"` → `geometry/material/texture.dispose()`, `dpr <= 2`, `ResizeObserver` on container, `scrub: 1` camera sync, `InstancedMesh` + shared `BufferGeometry`.
11. **HTML/Tailwind (`--stack html-tailwind`):** `"dark mode grid typography focus"` → `focus-visible:ring-2`, `gap-*` grid discipline, `@tailwindcss/typography` (`prose`) for MDX.

---

## 3. Accepted, Modified & Rejected Recommendations

| Recommendation | Decision | Justification |
| :--- | :---: | :--- |
| Max `1–2` pinned sections + `scrub` + `matchMedia` reduced motion | **Accepted** | Directly protects mobile UX & accessibility while enabling horizontal rail. |
| `SplitText` `<= 8` words + `split.revert()` + fast `<= 250ms` route exit | **Accepted** | Preserves screen-reader DOM integrity and snappy perceived navigation. |
| Three.js `dispose()`, `dpr <= 2`, `ResizeObserver`, `InstancedMesh` | **Accepted** | Essential for `90+` Lighthouse and GPU VRAM safety. |
| `Scroll-Triggered Storytelling` + `Horizontal Scroll Journey` combined | **Accepted** | Fits Hybrid Concept A + B + C direction cleanly. |
| `Brutalism` (`0px` instant transitions) & `#A16207` Gold accent | **Modified / Rejected** | Replaced raw brutalism with refined `1px` Swiss editorial hairlines and smooth `150–350ms` easing; shifted accent to restrained **Cyan (`#22D3EE` / `#0E7490`) + Emerald (`#34D399` / `#047857`)** per approved Phase 1A direction. |
| Single-family `Inter` everywhere | **Modified** | Upgraded to **Pairing 01 (`Instrument Sans` variable display + `Inter` body + `JetBrains Mono` technical/metrics)** for stronger editorial character. |
| Phosphor Icons (`@phosphor-icons/react`) | **Modified** | Directive specifies `Lucide React` (`lucide-react`); retained all `ui-ux-pro-max` icon accessibility rules (`aria-hidden`, consistent `1.75px` stroke, `>= 44px` hit targets). |
| `Portfolio Grid` masonry card layout | **Rejected** | Replaced with distinct section compositions and a Horizontal Case-Study Rail to avoid repetitive card grids. |
