# 07 — Component Design System

**Visual Reference Artifacts:** [`visuals/06-component-reference-sheet.svg`](../../../design/high-fidelity/06-component-reference-sheet.svg) · [`visuals/07-dark-light-component-comparison.svg`](../../../design/high-fidelity/07-dark-light-component-comparison.svg)

---

## 1. Component Specifications

### Navigation Components
* **Desktop Header:** Sticky (`position: fixed`, height `76px`), `1px` bottom `border.hairline`, translucent surface backdrop (`backdrop-filter: blur(12px)`), left primary lockup (`Monogram` + `ZAFAR ANSARI`), center mono links (`01.WORK`, `02.EXPERIENCE`, `03.SYSTEMS`, `04.CONTACT`), right utilities (`Resume ↓` + `Theme Toggle`), bottom `2px` `accent.primary` scroll-progress rule.
* **Mobile Navigation Drawer (`<1024px`):** `44×44px` menu toggle with `aria-expanded` & `aria-controls`; full-height slide-in drawer (`max-width: 380px`, `surface.elevated`) with focus trap, `Esc` dismiss, and stacked `48px`-tall links.
* **Active Section Indicator:** Mono prefix + `2px` underline synced to `ScrollTrigger` section bounds (`aria-current="location"` or visual indicator).
* **Theme Toggle:** `36×36px` visual button inside `>= 44×44px` hit target, `aria-label="Switch to Light Editorial Mode"` / `aria-pressed`, swapping theme tokens smoothly.

### Action Components (`>= 44×44px` Touch Targets)
* **Primary CTA:** `accent.primary` fill + `accent.onPrimary` bold text (`padding: 12px 24px`, `radius: 4px`, `min-height: 44px`). Optional subtle magnetic pull (`<= 0.3×`, max `12px`) on desktop pointer only.
* **Secondary CTA:** Transparent fill + `1.5px solid border.control` + `text.primary`; hover fills `surface.interactive` and shifts border to `accent.primary`.
* **Text / External Project Links:** `link.default` with inline `ArrowUpRight` (`lucide-react`), `4px` gap, visible underline on hover/focus, `target="_blank" rel="noopener noreferrer"`.
* **Icon Buttons (GitHub, LinkedIn, Email):** `44×44px` square hit area, `1px solid border.control`, mandatory `aria-label`.
* **Resume Download Button:** Explicit PDF label (`Resume.pdf ↓`), triggers download of sanitized resume filename once confirmed in Phase 3.

### Content Components
* **Section Heading:** `eyebrow` (`02 // EXPERIENCE`) stacked `8px` above `h2`, optional hairline divider.
* **Editorial Text Block:** `body.lg` lead + `body.regular` (`max-width: 68ch`).
* **Professional Metric:** `metric` (`JetBrains Mono`, `tabular-nums`) + concise label + CV context tag.
* **Experience Timeline Item:** Left date/duration mono badge (`pending confirmation` flagged until Phase 0A resolved), role title `h3`, company subtitle, concise achievement bullets, stack tags.
* **Project Showcase Card / Rail Panel:** Index (`01`), category eyebrow, title (`display.m` / `h3`), 2-line architectural summary, crisp preview frame (`aspect-ratio: 16/10`), stack pills, `Read Case Study →` + external GitHub/Live link.
* **Technology Capability Item & Architecture Node:** Layered chip or SVG node (`diagram.nodeBg`, `1.5px` stroke, semantic status dot + text label—never color-only).

### Contact Components *(Provider Pending — Visual & Interaction Contract Only)*
* **Contact CTA & Email/Social Links:** Copy-email button with inline `"Copied"` `aria-live="polite"` toast + direct `mailto:` / GitHub / LinkedIn links.
* **Form Fields (Name, Email, Inquiry Type, Message):** Explicit `<label>`, `min-height: 48px`, `bg.primary` input surface inside `surface.default` container, `1.5px` `border.control`, `16px` font size (prevents iOS zoom).

---

## 2. Universal Component State Matrix

| State | Visual & Interactive Contract | Reduced-Motion Behavior |
| :--- | :--- | :--- |
| **Default** | Base semantic surface, `border.control` (`>=3:1`), crisp `text.primary` | Identical |
| **Hover** | `200ms` color/border shift to `accent.primaryHover` / `surface.interactive`; subtle lift (`-2px` max) | Color/border shift only (`0px` lift) |
| **Focus-Visible** | `2px solid focus.ring` + `2px` offset (`outline-offset: 2px`), never obscured by sticky header | Identical |
| **Active / Pressed** | `scale(0.98)` (`120ms`) or deepened background | Instant opacity/color feedback |
| **Disabled** | `opacity: 0.45`, `cursor: not-allowed`, `aria-disabled="true"` | Identical |
| **Loading** | Inline SVG spinner (`lucide-react Loader2`) + `aria-busy="true"` + disabled double-submit | Static `"Sending..."` label (no spin) |
| **Selected** | `accent.primary` border + tinted `selection.bg` fill + `aria-selected="true"` / `aria-pressed="true"` | Instant toggle |
| **Error** | `1.5px` `status.error` border + `✕` icon + inline error text linked via `aria-describedby` | Instant reveal |
| **Success** | `status.success` border + `✓` icon + `role="status"` polite announcement | Instant reveal |
