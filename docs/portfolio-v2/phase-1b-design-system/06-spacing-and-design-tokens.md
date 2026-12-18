# 06 — Spacing & Four-Tier Design Token Architecture

**Machine-Readable Specification:** [`design-tokens.json`](../../../design/tokens/design-tokens.json)

---

## 1. Spacing Rhythm (`4px` / `8px` Base Grid)

| Token | Value | Primary Application |
| :--- | :---: | :--- |
| `--space-1` | `4px` | Micro badge gaps, focus-ring offsets |
| `--space-2` | `8px` | Icon-to-label spacing, tight pill gaps |
| `--space-3` | `12px` | Logo lockup gap, compact stack gaps |
| `--space-4` | `16px` | Mobile grid gutter, input inner padding |
| `--space-5` | `20px` | Mobile page margin, tablet grid gutter |
| `--space-6` | `24px` | Desktop grid gutter, card compact padding |
| `--space-8` | `32px` | Tablet margin, featured card padding, block spacing |
| `--space-12` | `48px` | Subsection separation |
| `--space-16` | `64px` | Desktop outer margin, major component groups |
| `--space-20` | `80px` | Mobile section vertical padding (`section.padYMobile`) |
| `--space-30` | `120px` | Desktop editorial section vertical padding (`section.padYDesktop`) |

---

## 2. Four-Tier Token Inheritance Model

1. **Tier 1 — Primitive Tokens:** Raw palette steps (`obsidian.950`, `paper.50`, `cyan.400`, `cyan.700`), font stacks, spacing units, radii (`0px–8px`), border widths (`1px`, `1.5px`, `2px`), opacities, durations, and easing curves. **Never referenced directly inside UI components.**
2. **Tier 2 — Semantic Tokens:** Purpose-driven aliases mapped independently per `[data-theme="dark"]` and `[data-theme="light"]` (`--bg-primary`, `--surface-default`, `--text-primary`, `--accent-primary`, `--border-control`, `--focus-ring`, layout metrics, typography roles).
3. **Tier 3 — Component Tokens:** Scoped dimensions and behavior rules (`--nav-height: 76px`, `--btn-min-height: 44px`, `--btn-magnetic-pull: 0.3`, `--timeline-spine-width: 2px`).
4. **Tier 4 — Creative Experience Tokens:** Dedicated Three.js & scroll-motion boundaries (`--lattice-outer-edge`, `--lattice-inner-edge`, `--lattice-dpr-max: 2`, `--lattice-max-tilt-deg: 6`, `--parallax-max-percent: 12`, `--scrub-smooth: 0.8s`).

---

## 3. Naming Convention & Tailwind CSS v4 Handoff Rule

* **JSON Path:** `tier.category.role` (e.g., `semantic.themes.dark.accent.primary`).
* **CSS Custom Property:** `--{category}-{role}` exposed on `:root` (dark default) and `[data-theme="light"]` (override), mapped into Tailwind CSS v4 `@theme inline` tokens in Phase 2 (`--color-accent: var(--accent-primary);`) so utility classes (`bg-surface`, `text-muted`, `border-control`) switch instantaneously with zero JS re-render cost.
