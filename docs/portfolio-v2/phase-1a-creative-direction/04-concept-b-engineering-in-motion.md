# 04 — Concept B: Engineering in Motion

**Concept Thesis:** *Precision Swiss editorial typography meets kinetic scroll engineering—treating layout rhythm, horizontal case-study rails, and masked transitions as the hero visual engine.*

![Concept B — Engineering in Motion Moodboard](design/brand/moodboards/moodboard-concept-b.jpg)

---

## 1. UI UX Pro Max Generator Output & Deviations

* **Dials Used:** `--variance 9` (Bold/Asymmetric) | `--motion 9` (Complex) | `--density 5` (Standard)
* **Tool Recommendations:**
  * **Pattern:** `Scroll-Triggered Storytelling` (progressive reveal, readable without JS, progress indicator).
  * **Style Matched:** `Brutalism` (visible gridlines, asymmetric blocks, `0px` sharp geometry, bold 700+ type).
  * **Color Tokens Generated:** `#18181B` Primary, `#FAFAFA` Background, `#09090B` Foreground, `#2563EB` Accent, `#E4E4E7` Border (*Monochrome + blue accent*).
  * **Typography Generated:** `Archivo` (Heading) + `Space Grotesk` (Body) — paired with `JetBrains Mono` from targeted `--domain typography` research.
  * **Motion Generated:** `Page Transition` via GSAP `Flip` (`500–800ms`, `expo.inOut`) for single shared-element route continuity.
* **Justified Deviations from Raw Tool Output:**
  * Retain Swiss editorial contrast (both Warm Stone Light `#F5F5F4` / `#FAFAFA` and Deep Ink `#09090B` inverted bands) instead of pure stark black/white brutalism, softening grid rules to `1px` hairlines for international agency polish.
  * Upgrade primary display font to variable `Archivo` / `Instrument Sans` (`wdth` + `wght` axes) + `Space Grotesk` + `JetBrains Mono` for crisp numeric indices (`01`–`07`).

---

## 2. Visual Identity, Color & Typography Direction

* **Mode Polarity:** Dual-mode native—high-contrast **Editorial Light** (`#FAFAFA` / `#F5F5F4`) paired with **Inverted Dark Ink** (`#09090B` / `#18181B`) showcase chapters.
* **Accent Discipline:** Cobalt (`#2563EB`) in light bands, Sky Cyan (`#38BDF8`) in inverted dark bands—used strictly for active states, indices, and primary CTAs.
* **Typography Hierarchy:**
  * **Display:** `Archivo` / condensed grotesque (`clamp(3rem, 8.5vw, 9rem)`, `-0.04em` tracking, line-height `0.95`).
  * **Body:** `Space Grotesk` (`1rem–1.125rem`, line-height `1.6`).
  * **Indices / Metadata:** `JetBrains Mono` (`0.75rem`, uppercase, `+0.08em` tracking).

---

## 3. Signature Layouts & Motion Signature

* **Hero Composition:** Full-bleed typographic manifesto split across an asymmetric 12-column Swiss hairline grid; masked line-by-line typography reveal (`expo.out`) with a subtle interactive cursor-reactive spec badge.
* **Horizontal Project Showcase:** Pinned 100vh dark-ink chapter scrolling horizontally through featured case studies (`01 WILA`, `02 Unified EdTech`, `03 AI Operations`, `04 Admission Microservice`, `05 E-Commerce`) with `clip-path` image wipes and GSAP `Flip` expansion into full MDX case study views.
* **3D / WebGL Role:** Minimal or omitted in favor of pure DOM/CSS/SVG kinetic precision—keeping initial JS bundle ultra-lean.
* **Accessibility & Recruiter Fit:** Exceptionally legible and scannable; high visual originality; slightly lighter on explicit *system architecture / AI automation* storytelling unless paired with dedicated diagram blocks.
