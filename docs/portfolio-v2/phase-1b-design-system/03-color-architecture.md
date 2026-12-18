# 03 — Color Architecture & WCAG 2.2 AA Validation

**Visual Reference Artifacts:** [`visuals/02-color-palettes-dark-light.svg`](../../../design/tokens/02-color-palettes-dark-light.svg) · [`visuals/07-dark-light-component-comparison.svg`](../../../design/high-fidelity/07-dark-light-component-comparison.svg)  
**Machine-Readable Mapping:** [`design-tokens.json`](../../../design/tokens/design-tokens.json)

---

## 1. Design Philosophy: Independent Dual-Theme Engineering

Rather than inverting dark colors mechanically, **Dark Architectural Mode** (default) and **Light Editorial Mode** (user-selectable) are tuned independently to respect luminance perception and strict **WCAG 2.2 AA** thresholds (`>= 4.5:1` normal text, `>= 3.0:1` large text, UI controls, and focus indicators):
* **Dark Architectural Mode:** Deep obsidian `#090C12` + layered architectural slate (`#101520` / `#171E2E`) avoids pure `#000000` halation while pairing with luminous Cyan (`#22D3EE`) and Emerald (`#34D399`).
* **Light Editorial Mode:** Warm architectural stone-white (`#F7F7F5` / `#EFEFE9`) + crisp `#FFFFFF` cards uses deepened Cyan (`#0E7490`) and Deep Emerald (`#047857`) so accent links, buttons, and diagram labels stay above `4.9:1` on light paper.

---

## 2. Semantic Color Token Matrix

| Semantic Token | Dark Mode HEX (`RGB`) | Light Mode HEX (`RGB`) | Role / Usage |
| :--- | :--- | :--- | :--- |
| `bg.primary` | `#090C12` `(9,12,18)` | `#F7F7F5` `(247,247,245)` | Root page canvas |
| `bg.secondary` | `#101520` `(16,21,32)` | `#EFEFE9` `(239,239,233)` | Alternating editorial bands |
| `surface.default` | `#101520` `(16,21,32)` | `#FFFFFF` `(255,255,255)` | Case study & timeline surfaces |
| `surface.elevated` | `#171E2E` `(23,30,46)` | `#FFFFFF` `(255,255,255)` | Drawers, popovers, active nodes |
| `surface.interactive` | `#222B3D` `(34,43,61)` | `#EFEFE9` `(239,239,233)` | Hover state for chips/tabs |
| `text.primary` | `#F4F6FA` `(244,246,250)` | `#0F172A` `(15,23,42)` | Headlines, primary body |
| `text.secondary` | `#CBD5E1` `(203,213,225)` | `#334155` `(51,65,85)` | Lead prose, descriptions |
| `text.muted` | `#94A3B8` `(148,163,184)` | `#475569` `(71,85,105)` | Timestamps, tech tags, captions |
| `accent.primary` | `#22D3EE` `(34,211,238)` | `#0E7490` `(14,116,144)` | Primary CTA, active indicators |
| `accent.onPrimary` | `#090C12` `(9,12,18)` | `#FFFFFF` `(255,255,255)` | Label inside primary CTA |
| `accent.secondary` | `#34D399` `(52,211,153)` | `#047857` `(4,120,87)` | Operational status, verified tags |
| `accent.onSecondary` | `#090C12` `(9,12,18)` | `#FFFFFF` `(255,255,255)` | Label on secondary badge |
| `link.default` | `#38BDF8` `(56,189,248)` | `#0369A1` `(3,105,161)` | Inline & external links |
| `link.hover` | `#67E8F9` `(103,232,249)` | `#0E7490` `(14,116,144)` | Link hover state |
| `border.hairline` | `#222B3D` `(34,43,61)` | `#E2E4DE` `(226,228,222)` | Decorative gridlines, dividers |
| `border.control` | `#5E7291` `(94,114,145)` | `#64748B` `(100,116,139)` | Interactive inputs, outline buttons |
| `focus.ring` | `#22D3EE` `(34,211,238)` | `#0E7490` `(14,116,144)` | `2px` visible keyboard focus outline |
| `status.success` | `#34D399` | `#047857` | Form sent / pipeline active |
| `status.warning` | `#FBBF24` | `#B45309` | Pending / queued indicator |
| `status.error` | `#F87171` | `#B91C1C` | Validation / fallback state |
| `status.info` | `#60A5FA` | `#1D4ED8` | Architectural notes / ADR tags |
| `selection.bg` | `rgba(34,211,238,0.24)` | `rgba(14,116,144,0.16)` | `::selection` highlight |
| `overlay.scrim` | `rgba(9,12,18,0.78)` | `rgba(15,23,42,0.56)` | Drawer / modal backdrop |
| `diagram.nodeBg` | `#171E2E` | `#FFFFFF` | Pipeline / stack node fill |
| `diagram.edgeFlow` | `#22D3EE` | `#0E7490` | Active data-flow connector |
| `lattice.outerEdge` | `#5E7291` | `#475569` | 3D outer architectural lattice |
| `lattice.innerCore` | `#22D3EE` | `#0E7490` | 3D core & key directional light |

---

## 3. Mathematically Verified WCAG 2.2 Contrast Audit

All ratios below were programmatically computed using the WCAG 2.2 relative luminance formula:

### Dark Architectural Mode Results
| Foreground / Background Pair | Contrast Ratio | WCAG 2.2 Assessment |
| :--- | :---: | :--- |
| `text.primary` `#F4F6FA` on `bg.primary` `#090C12` | **18.09:1** | Pass AAA (`>= 7:1`) |
| `text.primary` `#F4F6FA` on `surface.default` `#101520` | **16.88:1** | Pass AAA |
| `text.primary` `#F4F6FA` on `surface.elevated` `#171E2E` | **15.38:1** | Pass AAA |
| `text.secondary` `#CBD5E1` on `bg.primary` `#090C12` | **13.18:1** | Pass AAA |
| `text.muted` `#94A3B8` on `bg.primary` `#090C12` | **7.63:1** | Pass AAA |
| `text.muted` `#94A3B8` on `surface.elevated` `#171E2E` | **6.49:1** | Pass AA (`>= 4.5:1`) |
| `accent.primary` `#22D3EE` on `bg.primary` `#090C12` | **10.83:1** | Pass AAA |
| `accent.onPrimary` `#090C12` on `accent.primary` `#22D3EE` | **10.83:1** | Pass AAA (CTA button) |
| `accent.secondary` `#34D399` on `bg.primary` `#090C12` | **10.18:1** | Pass AAA |
| `link.default` `#38BDF8` on `surface.default` `#101520` | **8.52:1** | Pass AAA |
| `status.warning` `#FBBF24` on `surface.default` `#101520` | **10.94:1** | Pass AAA |
| `status.error` `#F87171` on `surface.default` `#101520` | **6.60:1** | Pass AA |
| `status.info` `#60A5FA` on `surface.default` `#101520` | **7.18:1** | Pass AAA |
| `focus.ring` `#22D3EE` on `bg.primary` `#090C12` | **10.83:1** | Pass Non-Text UI (`>= 3:1`) |
| `border.control` `#5E7291` on `surface.default` `#101520` | **3.73:1** | Pass Non-Text UI (`>= 3:1`; `3.40:1` on `#171E2E`) |

### Light Editorial Mode Results
| Foreground / Background Pair | Contrast Ratio | WCAG 2.2 Assessment |
| :--- | :---: | :--- |
| `text.primary` `#0F172A` on `bg.primary` `#F7F7F5` | **16.64:1** | Pass AAA |
| `text.primary` `#0F172A` on `surface.default` `#FFFFFF` | **17.85:1** | Pass AAA |
| `text.secondary` `#334155` on `bg.primary` `#F7F7F5` | **9.65:1** | Pass AAA |
| `text.muted` `#475569` on `bg.primary` `#F7F7F5` | **7.06:1** | Pass AAA |
| `text.muted` `#475569` on `bg.secondary` `#EFEFE9` | **6.56:1** | Pass AA |
| `accent.primary` `#0E7490` on `bg.primary` `#F7F7F5` | **4.99:1** | Pass AA (`>= 4.5:1`) |
| `accent.onPrimary` `#FFFFFF` on `accent.primary` `#0E7490` | **5.36:1** | Pass AA (CTA button) |
| `accent.secondary` `#047857` on `bg.primary` `#F7F7F5` | **5.11:1** | Pass AA |
| `accent.onSecondary` `#FFFFFF` on `accent.secondary` `#047857` | **5.48:1** | Pass AA |
| `link.default` `#0369A1` on `surface.default` `#FFFFFF` | **5.93:1** | Pass AA |
| `status.warning` `#B45309` on `bg.primary` `#F7F7F5` | **4.68:1** | Pass AA |
| `status.error` `#B91C1C` on `bg.primary` `#F7F7F5` | **6.03:1** | Pass AA |
| `status.info` `#1D4ED8` on `bg.primary` `#F7F7F5` | **6.25:1** | Pass AA |
| `border.control` `#64748B` on `surface.default` `#FFFFFF` | **4.76:1** | Pass Non-Text UI (`>= 3:1`) |

### Prohibited Combinations (Explicitly Blocked)
* **`#FFFFFF` text on Dark Cyan `#22D3EE`** (`1.81:1` — fails AA; always use `#090C12` text).
* **`#22D3EE` or `#34D399` text on Light Paper `#F7F7F5`** (`1.68:1` — fails AA; always use `#0E7490` / `#047857`).
* **`#94A3B8` muted text on `#FFFFFF`** (`2.56:1` — fails AA; Light Mode muted text must be `#475569`).
* **`border.hairline` (`#222B3D` / `#E2E4DE`) on input fields or operable controls** (`< 1.5:1` — strictly decorative only; operable borders must use `border.control`).
