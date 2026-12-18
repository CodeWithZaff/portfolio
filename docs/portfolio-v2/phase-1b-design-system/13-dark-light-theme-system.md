# 13 — Dark & Light Theme System

**Visual Reference Artifact:** [`visuals/07-dark-light-component-comparison.svg`](../../../design/high-fidelity/07-dark-light-component-comparison.svg)

---

## 1. Dual-Theme Architecture

* **Default Theme:** **Dark Architectural Mode** (`data-theme="dark"` on `<html>`, `color-scheme: dark`).
* **Secondary Theme:** **Light Editorial Mode** (`data-theme="light"` on `<html>`, `color-scheme: light`).
* **Persistence Strategy:**
  * Store explicit user selection in `localStorage` (`za-theme: "dark" | "light"`).
  * If no explicit choice is stored yet, default to `"dark"` per approved Phase 1A/1B decision (while respecting user-triggered toggle instantaneously).
  * Inject a tiny synchronous inline `<script>` in root `<head>` (compatible with static export!) to read `localStorage` and set `data-theme` **before first paint**, eliminating theme flash (FOUC).

---

## 2. Theme-Specific Surface, Media & Visualization Adjustments

| Layer | Dark Architectural Mode | Light Editorial Mode |
| :--- | :--- | :--- |
| **Shadows vs. Borders** | Deep ambient shadows (`rgba(2,6,23,0.55)`) + `1px` slate border (`#222B3D`) define elevation | Crisp `1px` border (`#E2E4DE`) + subtle `rgba(15,23,42,0.06)` drop shadow |
| **Iconography** | `lucide-react` `1.75px` stroke in `#F4F6FA` / `#94A3B8` / `#22D3EE` | `1.75px` stroke in `#0F172A` / `#475569` / `#0E7490` |
| **Portrait & Project Images** | Natural tonal contrast framed by `1px` `#273248` border (no bright white borders) | Clean `#E2E4DE` hairline border; zero harsh black drop-frames |
| **3D Architectural Lattice** | Luminous cyan core (`#22D3EE`) + slate outer truss (`#5E7291`) | Drafting-ink outer truss (`#475569`) + deep cyan core (`#0E7490`) |
| **Editorial Chapter Inversions** | Optional high-contrast inverted showcase band respects active theme (e.g., stays cohesive in Dark Mode, uses `#0F172A` deep-ink band in Light Mode only if contrast-safe and never breaks header/focus visibility) | Same strict `>= 4.5:1` / `>= 3:1` invariant |
| **Transition Behavior** | `250ms` smooth background/color transition on user click (`0ms` under `prefers-reduced-motion`) | Identical |
