# 02 — UI UX Pro Max Research Report

**Tool:** `<ui-ux-pro-max-skill>/scripts/search.py`  
**Python Executable:** `python` (`Python 3.12.10`)  
**Execution Mode:** Non-persisting research queries (`--persist` deliberately omitted during Phase 1A)

---

## 1. Design System Generator Runs (Three Concept Seeds)

### Run A — Concept A (`--variance 8 --motion 9 --density 4`)
* **Command:**
  `python.exe <ui-ux-pro-max-skill>/scripts/search.py "Senior software architect developer portfolio, cinematic dark premium editorial, interactive architectural geometry, immersive scroll storytelling, headless CMS, microservices, technical leadership" --design-system --variance 8 --motion 9 --density 4 -p "Concept A - The Digital Architect" -f markdown`
* **Actual Generated Output Summary:**
  * **Pattern:** `Scroll-Triggered Storytelling` (`Intro hook > Chapter 1 > Chapter 2 > Chapter 3 > Climax CTA`; keep narrative readable without scroll effects; render static final state under `prefers-reduced-motion`).
  * **Style Matched:** `Brutalism` (Variance 8/10 biased toward `Brutalism` / asymmetric grids).
  * **Colors Returned:** Primary `#1C1917`, Accent `#A16207` (amber-gold), Background `#FAFAF9`, Foreground `#0C0A09`, Muted `#E8ECF0`, Border `#D6D3D1` *(Note: light background returned despite "dark" in query because `Brutalism` lists Light/Dark `supported` rather than dark-primary)*.
  * **Typography Returned:** `Inter` / `Inter` (`dark, cinematic, technical, precision, clean, premium`).
  * **Motion Returned (`Complex` tier):** `Scroll Reveal` — GSAP `ScrollTrigger` pinned scrub (`scrub: 1, pin: true`), max 1–2 pinned sections per page, `matchMedia('(prefers-reduced-motion: reduce)')` fallback.

### Run B — Concept B (`--variance 9 --motion 9 --density 5`)
* **Command:**
  `python.exe <ui-ux-pro-max-skill>/scripts/search.py "Award-quality creative frontend engineering portfolio, Swiss editorial typography, kinetic typography, cinematic transitions, horizontal scrolling projects, premium minimal design" --design-system --variance 9 --motion 9 --density 5 -p "Concept B - Engineering in Motion" -f markdown`
* **Actual Generated Output Summary:**
  * **Pattern:** `Scroll-Triggered Storytelling`.
  * **Style Matched:** `Brutalism` (asymmetric, visible grid, bold typography 700+).
  * **Colors Returned:** Monochrome `#18181B` / `#FAFAFA` / `#09090B` + Cobalt Accent `#2563EB`.
  * **Typography Returned:** `Archivo` (Heading) + `Space Grotesk` (Body) — `minimal, portfolio, designer, creative, clean, artistic`.
  * **Motion Returned (`Complex` tier):** `Page Transition` — GSAP `Flip.getState` / `Flip.from` (`500-800ms`, `expo.inOut`), limit shared-element Flip to one pair per route transition.

### Run C — Concept C (`--variance 8 --motion 8 --density 6`)
* **Command:**
  `python.exe <ui-ux-pro-max-skill>/scripts/search.py "AI automation architect professional portfolio, interactive system architecture, animated data pipelines, technical visualization, premium dark interface, intelligent connected systems" --design-system --variance 8 --motion 8 --density 6 -p "Concept C - The Automation Architect" -f markdown`
* **Actual Generated Output Summary:**
  * **Pattern:** `Real-Time / Operations Landing` (`Hero > Key metrics/indicators > How it works > CTA`; pause/hide controls for live previews; static final snapshot under reduced motion).
  * **Style Matched:** `Brutalism` (from `--variance 8`).
  * **Colors Returned:** Dark terminal `#020617` Background, `#0F172A` Primary, `#0E1223` Card, `#F8FAFC` Foreground, `#94A3B8` Muted Foreground, `#334155` Border, `#16A34A` Accent *(resolved dark-first palette)*.
  * **Typography Returned:** `Fira Code` (Heading) + `Fira Sans` (Body) — `dashboard, data, analytics, code, technical, precise`.
  * **Motion Returned (`Complex` tier):** `Page Transition` (GSAP `Flip`, `500-800ms`, `expo.inOut`).

### Deviation Analysis on Generator Outputs
The skill's `--variance 8–9` dial maps automatically to `Brutalism` in `DIAL_TIERS` and defaulted Concept A to a light `#FAFAF9` palette because `Brutalism` supports both modes. Targeted `--domain style`, `--domain color`, and `--domain typography` searches below resolve this cleanly—allowing us to pair `Exaggerated Minimalism` / `Dark Mode (OLED)` / `Kinetic Typography` / `Dimensional Layering` / `3D` guidance with Concept A's editorial dark vision without raw anti-design harshness.

---

## 2. Targeted Visual, Typography, Color & Landing Research

### Visual Styles (`--domain style`)
* **`dark-mode-oled`** (`"editorial minimalism dark mode"`): Low-light high-contrast dark surfaces (`#000000` / `#121212` / `#0A0E27`), minimal glow only, 7:1+ contrast target for primary text, `color-scheme: dark`, visible focus states.
* **`exaggerated-minimalism`** (`"exaggerated minimalism"`): Oversized display typography (`clamp(3rem, 10vw, 12rem)`), tight display tracking (`-0.05em`), generous negative space (`padding: 8rem+`), monochrome base + **single vibrant accent**.
* **`kinetic-typography`** (`"kinetic typography"`): Scroll-triggered text reveals, GSAP `SplitText`, variable font weight/width transitions; **High accessibility risk** requiring `prefers-reduced-motion` and no-JS fallback.
* **`brutalism`** (`"swiss brutalism asymmetric kinetic"`): Visible architectural gridlines, intentional asymmetry, sharp `0px`–`4px` corners, high contrast.
* **`3d-and-hyperrealism` / `dimensional-layering`** (`"interactive 3d spatial"`): WebGL / Three.js (`react-three-fiber`), multi-layer depth, `perspective: 1000px`, 300–400ms smooth 3D transitions; high perf/a11y risk if unoptimized.

### Typography (`--domain typography` & `--domain google-fonts`)
* **`Modern Dark Cinema (Inter System)`:** Single precision sans (`Inter` 700 `-1.5` tracking display; 400 body; 500 uppercase labels) — ideal baseline readability.
* **`Archivo` + `Space Grotesk`:** Geometric Swiss editorial heading + modern grotesque body (`Concept B`).
* **`Developer Mono` (`JetBrains Mono` + `IBM Plex Sans`):** Technical precision pairing for code/architecture specs.
* **`Bold Typography Mobile` (`Inter` + `Playfair Display` italic + `JetBrains Mono`):** Scale reference `12px` mono labels / `16px` body / `22px` subhead / `32px` section / `40px` H2 / `56px` H1 / `72px` hero (`1.1` headline line-height, `1.6` body).
* **Variable Google Fonts Identified:** `Instrument Sans` (`wdth: 75..100, wght: 400..700`), `Special Gothic` (`wdth: 75..125, wght: 400..700`), `Spline Sans Mono` (`wght: 300..700`), `Red Hat Mono` (`wght: 300..700`), `Datatype` (`wdth: 50..150, wght: 100..900`).

### Color Systems (`--domain color`)
* **Dark Developer / API Portal (`#020617` bg / `#0F172A` surface / `#0E1223` card / `#F8FAFC` text / `#94A3B8` muted / `#334155` border / `#22C55E` accent):** High contrast slate foundation with semantic status accents.
* **Portfolio / Personal (`#18181B` / `#FAFAFA` / `#09090B` / `#2563EB` accent / `#475569` muted):** Clean light-mode editorial monochrome + cobalt accent.
* **Architecture / Interior (`#171717` / `#FFFFFF` / `#A16207` gold accent):** Architectural warmth when paired with neutral stone/charcoal.

### Landing Patterns (`--domain landing`)
* **`scroll-triggered-storytelling`:** `Intro hook > Problem > Journey > Solution > Climax CTA` — must remain readable without scroll effects, provide a progress indicator, simplify on mobile, and render final static states under reduced motion.
* **`hero-centric-design`:** `Full-bleed Hero > Value prop strip > Proof > Primary CTA` — one dominant CTA, 4.5:1+ CTA contrast, visible next-section cue.
* **`portfolio-grid`:** `Hero > Project Showcase > About/Philosophy > Contact` — fast asset loading and category filtering.

---

## 3. Motion, GSAP & UX Accessibility Research (`--domain gsap`, `--domain ux`)

| Pattern / Concern | `ui-ux-pro-max` Verified Rule | Constraints & Reduced-Motion Strategy |
| :--- | :--- | :--- |
| **Scroll Reveal (Subtle / Standard)** | `300–600ms`, `power1.out` / `power2.out`, `y: 12–24px`, `stagger: 0.08`, `useGSAP({ scope })` | Never leave SEO/content invisible without JS fallback; max ~8 staggered children per trigger |
| **Pinned / Scrubbed Sections** | `scrub: 0.5–1.5`, `pin: true`, deterministic height, `ScrollTrigger.refresh()` after font/image load | **Max 1–2 pinned sections per page**; disable pinning/scrub on reduced motion & simplify on mobile |
| **Kinetic SplitText** | `GSAP SplitText` (`400–700ms`, `expo.out`, `stagger: 0.015`, `rotateX: -40`) | **Headlines under ~8 words only**; call `split.revert()` on cleanup; skip under `gsap.matchMedia('(prefers-reduced-motion: reduce)')` |
| **Parallax Layers** | `yPercent: 5–15` (subtle) or `i * -8` (standard) on decorative layers only | **Never parallax body copy or interactive controls**; `overflow: hidden` parent; release `will-change` after settle |
| **Magnetic Hover** | `pointermove` offset clamped `* 0.3`, `elastic.out(1, 0.4)` (`300–500ms`) | Limit to **1–2 focal CTAs per viewport**; clean up named listeners; disable on touch / reduced motion |
| **Page / Route Transitions** | Overlay `yPercent` (`400–600ms`, `power2.inOut`) or single `Flip` shared element (`500–800ms`) | Keep exit faster than enter (`~200–250ms` max exit); never block navigation on slow fetches |
| **UX & WCAG 2.2 AA** | `4.5:1` body contrast, `2px` focus ring (`outline-offset: 2px`), skip-to-content link, logical tab order | Max 1–2 animated focal elements per view; no infinite decorative motion; no scroll-jacking |

---

## 4. Creative Stack Research (`--stack nextjs`, `react`, `threejs`, `html-tailwind`)

* **Next.js (`stacks/nextjs.csv` — verified up to `16.2`):**
  * **Static Export (`output: 'export'`) Compatibility:** GitHub Pages requires static HTML/CSS/JS output. Consequently, `next/image` default server optimization is unavailable unless `images: { unoptimized: true }` (or a static custom loader + pre-optimized WebP/AVIF assets) is configured. Prefer Server Components by default; isolate `'use client'` strictly to GSAP/Motion/R3F interactive leaves; use `next/dynamic` (`ssr: false`) for Three.js canvases.
  * Use Next.js `Metadata` API (`export const metadata` / `generateMetadata`) and `generateStaticParams` for MDX case study routes.
* **React 19 (`stacks/react.csv` — verified `19.2.x`):**
  * Always return cleanup functions in `useEffect` / `useGSAP` for GSAP contexts, `ScrollTrigger` instances, Lenis RAF loops, and event listeners.
  * Profile before manual memoization; use `React.memo` selectively for heavy visualization nodes; ensure React 19 peer dependency compatibility for `@react-three/fiber` (R3F v9 supports React 19; R3F v8 does not) and `@react-three/drei` before Phase 2 installation.
* **Three.js (`stacks/threejs.csv` — verified `0.185.1`):**
  * **VRAM Hygiene (Critical):** Explicitly call `geometry.dispose()`, `material.dispose()`, and `texture.dispose()` on unmount/route swap.
  * **Performance:** Cap `devicePixelRatio` at `Math.min(window.devicePixelRatio, 2)`; use `InstancedMesh` for 50+ repeated nodes; share `BufferGeometry` instances; **never** allocate geometry inside `useFrame` / `animate()`; size via `ResizeObserver` on container `clientWidth`/`clientHeight`; link camera motion cleanly with `scrub: 1`.
* **Tailwind CSS v4 (`stacks/html-tailwind.csv` — verified `4.3`):**
  * Support dark & light modes consistently (`@custom-variant dark` / CSS token switching); use `gap-*` utilities over item margins; use `@tailwindcss/typography` (`prose`) for MDX case study rendering.
