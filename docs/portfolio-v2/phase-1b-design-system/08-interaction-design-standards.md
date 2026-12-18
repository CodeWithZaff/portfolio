# 08 — Interaction Design Standards

---

## 1. Input Modality & Cursor Discipline

* **Native Cursor Preserved:** Never hide or replace the OS pointer with a lagging custom cursor blob. Precision pointer feedback happens directly on interactive controls (magnetic pull, border illuminate, link arrow nudge).
* **Pointer vs. Touch Detection:** Hover-only and magnetic pointer effects are gated behind `@media (hover: hover) and (pointer: fine)` so touch devices never suffer sticky hover states or jitter.
* **Minimum Touch Target:** Every interactive control (links inside nav, theme toggle, drawer close, pipeline nodes, form submit) enforces `>= 44×44px` hit box.

---

## 2. Micro-Interaction Standards

* **Magnetic Focal CTAs:** Restricted to **at most 2 focal CTAs per viewport** (Hero Primary CTA and Contact Submit CTA). Clamped displacement `<= 0.3 × pointerDelta` (capped at `12px`), returning via `elastic.out(1, 0.4)` (`350ms`) on `pointerleave`.
* **External Link Affordance:** Arrow icon shifts `+3px, -3px` (`200ms`, `cubic-bezier(0.22, 1, 0.36, 1)`) on hover/focus.
* **Capability Filter Tabs & Pipeline Node Selection:** Keyboard arrow navigation (`Left`/`Right` or `Up`/`Down` per WAI-ARIA Tabs pattern) updates active stratum/node inspector panel instantaneously (`250ms` layout fade).
* **Case Study Drawer / Route Navigation:** Pressing `Esc` closes any open preview modal/drawer and returns focus cleanly to the triggering project card.
* **Form Validation & Feedback:** Validate on blur/submit (never aggressively on first keystroke); retain user input on error; focus linked error summary or first invalid field with `aria-invalid="true"`.
