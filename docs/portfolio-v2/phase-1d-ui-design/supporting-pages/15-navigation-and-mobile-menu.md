# 15 — Navigation & Mobile Menu Specification

**Visual Sheet:** [`../interaction-states/navigation-and-mobile-states.svg`](../../../../design/high-fidelity/navigation-and-mobile-states.svg)

* **Desktop (`>=1024px`):** Sticky `76px` header (`ZA` Monogram + `ZAFAR ANSARI`, `Home`, `About`, `Experience`, `Work`, `Contact`, `Resume ↓`, `Theme Toggle`) + `2px` bottom scroll-progress line.
* **Mobile / Tablet (`<1024px`):** Collapses nav links into `☰` drawer trigger (`aria-expanded`, `aria-controls`); hides `Resume ↓` from header bar `< 480px` (verified `320px` fit) while keeping it prominent in Hero and inside Mobile Drawer.
* **Accessibility:** `Esc` closes drawer, focus moves to `✕` on open and restores to `☰` on close, background scroll locks while drawer is open, all buttons `>= 44×44px` (`48px` drawer links).
