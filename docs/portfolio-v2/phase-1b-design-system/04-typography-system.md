# 04 — Typography System

**Visual Reference Artifacts:** [`visuals/03-typography-pairings.svg`](../../../design/tokens/03-typography-pairings.svg) · [`visuals/04-typography-hierarchy.svg`](../../../design/tokens/04-typography-hierarchy.svg)

---

## 1. Three Typography Pairing Explorations

| Pairing | Display Font | Body Font | Technical Mono | Character & Assessment |
| :--- | :--- | :--- | :--- | :--- |
| **Pairing 01 *(Recommended)*** | **Instrument Sans** *(variable `wdth 75..100`, `wght 400..700`)* | **Inter** *(variable `wght 300..700`)* | **JetBrains Mono** *(variable `wght 100..800`)* | High Swiss editorial authority with variable width/weight kinetic flexibility in Display + industry-best `Inter` legibility for long-form MDX case studies + crisp `tabular-nums` in `JetBrains Mono`. |
| **Pairing 02** | **Archivo** | **Space Grotesk** | **JetBrains Mono** | Directly surfaces Concept B's `ui-ux-pro-max` recommendation. Punchy grotesque attitude, though `Space Grotesk` body copy is slightly less neutral across dense technical ADRs than `Inter`. |
| **Pairing 03** | **Manrope** | **IBM Plex Sans** | **IBM Plex Mono** | Ultra-clean enterprise technical poise; however, `IBM Plex Mono` lacks variable font axes in Google Fonts (requiring separate weight WOFF2 loads) and carries less editorial display tension. |

**Recommendation:** **Pairing 01 (`Instrument Sans` + `Inter` + `JetBrains Mono`)** — supported directly by `ui-ux-pro-max` `google-fonts.csv` and `typography.csv` entries, 100% SIL Open Font License (OFL), variable WOFF2 self-hostable via `next/font/google`.

---

## 2. Complete Fluid Typography Scale

All sizes use `rem` and CSS `clamp()` so text scales smoothly across `320px–1920px`, respects browser user font-size preferences, and never overflows `320px` viewports:

| Token | Font Family | Weight | Fluid Font Size (`clamp()` / `rem`) | Line Height | Letter Spacing | Intended Usage |
| :--- | :--- | :---: | :--- | :---: | :---: | :--- |
| `display.xl` | `Instrument Sans` | `700` | `clamp(2.75rem, 6.2vw, 5.75rem)` *(44–92px)* | `0.96` | `-0.035em` | Cinematic Hero H1 / Footer Monogram statement |
| `display.l` | `Instrument Sans` | `700` | `clamp(2.25rem, 4.5vw, 4.0rem)` *(36–64px)* | `1.02` | `-0.03em` | Chapter openers & MDX Case Study titles |
| `display.m` | `Instrument Sans` | `700` | `clamp(2.0rem, 3.6vw, 3.25rem)` *(32–52px)* | `1.08` | `-0.025em` | Featured Showcase titles |
| `h1` | `Instrument Sans` | `700` | `clamp(2.0rem, 3.6vw, 3.25rem)` | `1.08` | `-0.025em` | Subpage primary H1 |
| `h2` | `Instrument Sans` | `700` | `clamp(1.625rem, 2.8vw, 2.5rem)` *(26–40px)* | `1.15` | `-0.02em` | Major section headings |
| `h3` | `Instrument Sans` | `600` | `clamp(1.25rem, 1.8vw, 1.75rem)` *(20–28px)* | `1.25` | `-0.015em` | Project / timeline role titles |
| `h4` | `Instrument Sans` | `600` | `1.25rem` *(20px)* | `1.35` | `-0.01em` | Subsection / pillar headings |
| `h5` | `Inter` | `600` | `1.125rem` *(18px)* | `1.40` | `0em` | Inspector / drawer headings |
| `h6` | `JetBrains Mono` | `600` | `0.875rem` *(14px)* | `1.40` | `+0.04em` | Diagram / table sub-headers |
| `body.lg` | `Inter` | `400` | `clamp(1.0625rem, 1.2vw, 1.25rem)` *(17–20px)* | `1.60` | `0em` | Hero lead, editorial manifesto |
| `body.regular` | `Inter` | `400` | `1rem` *(16px)* | `1.65` | `0em` | Standard copy, MDX prose (`max-width: 68ch`) |
| `body.small` | `Inter` | `400` | `0.875rem` *(14px)* | `1.55` | `0em` | Supporting card descriptions, form hints |
| `caption` | `Inter` | `500` | `0.75rem` *(12px)* | `1.40` | `+0.01em` | Image captions, footnotes |
| `eyebrow` | `JetBrains Mono` | `500` | `0.75rem` *(12px)* | `1.35` | `+0.08em` | Uppercase section coordinates (`01 // IDENTITY`) |
| `nav` | `JetBrains Mono` | `500` | `0.75rem` *(12px)* | `1.20` | `+0.06em` | Header links, rail index counters |
| `button` | `Inter` | `600` | `0.875rem` *(14px)* | `1.20` | `+0.01em` | Primary & secondary CTAs |
| `tech.label` | `JetBrains Mono` | `500` | `0.75rem` *(12px)* | `1.35` | `+0.04em` | Stack pills, pipeline node labels, ADR badges |
| `code` | `JetBrains Mono` | `400` | `0.875rem` *(14px)* | `1.60` | `0em` | Inline code & MDX technical snippets |
| `metric` | `JetBrains Mono` | `700` | `clamp(2.25rem, 4vw, 3.5rem)` *(36–56px)* | `1.00` | `-0.02em` | Impact numbers (`font-variant-numeric: tabular-nums`) |

---

## 3. Font Engineering & GitHub Pages Compatibility

* **Variable WOFF2 & Self-Hosting:** Using Next.js `next/font/google` downloads `Instrument Sans`, `Inter`, and `JetBrains Mono` at build time and bundles self-hosted `.woff2` files directly into static `/_next/static/media/` assets—**zero external requests to `fonts.googleapis.com` at runtime**, guaranteeing full `/portfolio` subpath compatibility on GitHub Pages.
* **Subsetting & Licensing:** All three families are **SIL Open Font License 1.1**; load `subsets: ['latin']` only to keep total font payload **under `130 KB`**.
* **Zero Layout Shift (`CLS <= 0.01`):** `display: 'swap'` paired with Next.js automatic `adjustFontFallback` size-adjusted system fallbacks (`Arial` / `ui-monospace`) prevents layout shift during font hydration and ensures `ScrollTrigger.refresh()` runs after `document.fonts.ready`.
* **Mobile Overflow Guard:** Apply `overflow-wrap: break-word` and keep hero `SplitText` headlines concise (`<= 8` words, never oversized single long unbreakable tokens on `320px`).
