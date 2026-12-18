# 14 — Accessibility Design Standards (WCAG 2.2 AA)

---

## 1. Contrast & Non-Text Standards
* **Normal Text (`< 18pt` / `< 14pt bold`):** Minimum **`4.5:1`** contrast ratio across both Dark and Light themes (achieved: `6.49:1–18.09:1` dark, `4.68:1–17.85:1` light).
* **Large Text (`>= 18pt` / `>= 14pt bold`) & Non-Text UI / Focus Rings / Control Borders:** Minimum **`3.0:1`** contrast ratio.
* **No Color-Only Meaning:** Pipeline states, form errors, and active tabs always combine color with explicit text labels, icons (`✓`, `✕`, `●`), or structural borders.

---

## 2. Keyboard, Focus & Navigation Architecture
* **Skip Link:** `"Skip to main content"` as the very first focusable node.
* **Focus-Visible Indicator:** `2px solid var(--focus-ring)` with `2px` offset on every button, link, tab, input, drawer control, and pipeline node (`:focus-visible` only so mouse clicks stay clean).
* **Focus Not Obscured (`SC 2.4.11`):** `scroll-padding-top: 100px` ensures fixed header never covers focused elements; Footer Curtain Reveal disables `z-index` overlap or shifts focus safely into view when Tab enters footer.
* **Logical Focus Order & Modal Traps:** Mobile drawer and Case Study preview modals trap Tab focus cleanly while open, close on `Esc`, and restore focus to the opener button.

---

## 3. Motion, 3D & Progressive Enhancement
* **Reduced Motion (`prefers-reduced-motion: reduce`):**
  * Disables Lenis smooth scroll, GSAP `SplitText` character motion, parallax, magnetic pull, pinning (`Horizontal Rail` -> vertical stack), and Curtain Footer parallax.
  * Renders all sections and metrics immediately in their readable final state.
* **Pause / Stop Controls:** Interactive pipeline diagrams include an explicit **Pause / Play** button.
* **No-JS / Animation-Failure Resilience:** Critical SSR HTML renders at `opacity: 1` by default (JS entrance animations use progressive `fromTo` or GSAP `matchMedia` hydration guards so content is never stuck hidden).
* **Screen Readers & Touch:** Decorative 3D canvas and icons beside text carry `aria-hidden="true"`; icon-only buttons carry explicit `aria-label`; all touch targets `>= 44×44px`; body copy scales cleanly up to `200%` browser zoom without horizontal scrolling.
