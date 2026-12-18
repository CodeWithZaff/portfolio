# 01 — Brand Identity System

**Owner:** MD Zafar Ansari  
**Designation:** Senior Web Developer & Automation Architect  
**Portfolio Domain:** `https://codewithzaff.github.io/portfolio/`

---

## 1. Brand Positioning & Personality

### Core Positioning Pillars
1. **Engineering Excellence & Architectural Thinking:** Decoupled Next.js 15 + Headless WordPress (`WILA`), Architecture Decision Records (ADRs), TypeScript microservices, and automated Playwright/Jest QA discipline.
2. **Intelligent Automation & Systems Integration:** `n8n`, Agentic AI Workflows, AI Agents, Salesforce CRM integration (`69` forms / `32` pages), server-side PDF/barcode pipelines, and API orchestration.
3. **Technical Leadership & Credibility:** Unblocking marketing teams (`50+` landing pages via custom Gutenberg blocks), maintaining `99.9%` uptime across Docker/Nginx/Hostinger, and shipping `5` production e-commerce builds.

### Personality Matrix
| Attribute | Expressive In-Product Behavior | Deliberate Anti-Pattern Avoided |
| :--- | :--- | :--- |
| **Confident & Precise** | Swiss grid proportions, tabular metrics, exact architecture labels | Exaggerated percentage bars, self-promotional hype |
| **Technical & Intelligent** | Clean monospace metadata, interactive system pipelines, ADR structure | Cliché terminal matrix rain, fake hacker CLI screens |
| **Cinematic & Editorial** | Generous negative space, high-contrast display typography, measured motion | Neon glow shadows, heavy frosted glassmorphism, cluttered bento boxes |
| **Timeless** | Obsidian slate & warm editorial paper palettes | Flashy gradient trends that age within 12 months |

---

## 2. Wordmark & Monogram Usage Guidelines

*(Final monogram selection remains open for user approval in [`02-monogram-and-logo-exploration.md`](02-monogram-and-logo-exploration.md).)*

### Wordmark Lockups
* **Primary Wordmark (Desktop Header & Footer):**
  * `[Monogram Mark]` + `ZAFAR ANSARI` (`Instrument Sans` Bold `700`, `15px`, `+0.04em` tracking, uppercase) with subtle mono descriptor `// ARCHITECT` or omitted on tight viewports.
* **Secondary Wordmark (Formal Documents, Case-Study Headers & Metadata):**
  * `MD ZAFAR ANSARI` stacked above `Senior Web Developer & Automation Architect` (`JetBrains Mono`, `12px`, `text.muted`).
* **Monogram-Only Lockup:**
  * Used in browser favicons (`16px`, `32px`, `180px` Apple touch icon), mobile collapsed header (`<= 375px` if needed), and section watermarks.

### Sizing, Clear Space & Alignment
* **Minimum Display Size:**
  * Monogram only: **`20px × 20px`** in UI (`16px × 16px` simplified favicon variant).
  * Primary Horizontal Lockup: **`140px` width** minimum.
* **Clear Space (`X` rule):** Let `X` equal the height of the monogram's central crossbar or `50%` of mark height (`~12px` at `24px` header height). Maintain **`>= 1X` unobstructed padding** on all four sides.
* **Alignment:** Optical vertical center alignment (`align-items: center`) with `12px` (`--space-3`) gap between monogram mark and wordmark baseline.

### Color & Theme Variants
* **Dark Architectural Mode:** Primary mark strokes `#F4F6FA` (`ink.50`) + accent path `#22D3EE` (`cyan.400`) + keystone accent `#34D399` (`emerald.400`).
* **Light Editorial Mode:** Primary mark strokes `#0F172A` (`slate.950`) + accent path `#0E7490` (`cyan.700`) + keystone accent `#047857` (`emerald.700`).
* **Monochrome Variant (Print / Watermark / Single-Ink):** `100% #F4F6FA` on dark or `100% #0F172A` on light.

### Favicon Direction
* Rounded-square container (`rx="6"` at `32×32`, solid `#090C12` background so it stays crisp on both light and dark OS/browser tabs) enclosing the simplified high-contrast stroke geometry (`#F4F6FA` + `#22D3EE`).

### Animated Logo Reveal Concept (Non-Blocking)
* On initial page mount (or hover micro-interaction on header brand link), the monogram's SVG vector paths trace via `stroke-dashoffset` (`450ms`, `cubic-bezier(0.16, 1, 0.3, 1)`), settling cleanly with the wordmark sliding `8px` into place (`opacity: 0 → 1`). Under `prefers-reduced-motion: reduce`, renders immediately in final static state.

### Incorrect Usage Rules
* **Do NOT** apply outer neon `drop-shadow` or blur glows around the mark.
* **Do NOT** stretch, skew, or rotate the monogram outside `0°`.
* **Do NOT** place the cyan accent stroke directly over Light Mode `#F7F7F5` without using the deepened `#0E7490` Light token.
* **Do NOT** mix personal Facebook/Instagram handles alongside the professional wordmark lockup (locked social set: GitHub, LinkedIn, Email only).
