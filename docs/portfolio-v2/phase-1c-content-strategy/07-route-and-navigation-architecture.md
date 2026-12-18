# 07 — Route & Navigation Architecture

---

## 1. Global Header & Footer Navigation

* **Top Header Links (Max 4 Primary Anchors + Utility Actions):**
  * Brand Lockup (`ZA` + `ZAFAR ANSARI`) → `/`
  * `01. WORK` → `/#work` *(or `/work/` when viewing subpages)*
  * `02. EXPERIENCE` → `/#experience`
  * `03. SYSTEMS` → `/#systems`
  * `04. CONTACT` → `/#contact`
  * Utilities: `Resume ↓` (PDF download) + `Theme Toggle` (`Dark` / `Light`)
* **Footer Navigation:**
  * Logical Routes: `Home (/)` · `All Work (/work/)` · `Privacy (/privacy/)` *(if active)* · `Resume PDF`
  * External Links: `GitHub` · `LinkedIn` · `Email` (no Facebook/Instagram)

---

## 2. Per-Route Specification

| Route | Title Template / Intent | Primary CTA | Secondary CTA | Internal Links |
| :--- | :--- | :--- | :--- | :--- |
| **`/`** | `MD Zafar Ansari — Senior Web Developer & Automation Architect` | `Explore My Work` (`#work`) | `Download Resume` | `/work/`, `/work/[slug]/`, `#contact` |
| **`/work/`** | `Engineering Case Studies \| MD Zafar Ansari` | `Read Case Study` (`/work/[slug]/`) | `Start a Conversation` (`/#contact`) | `/`, `/work/[slug]/` |
| **`/work/[slug]/`** | `{Title} — Case Study \| MD Zafar Ansari` | `Next Case Study` | `All Projects` (`/work/`) | `/`, `/work/`, next/prev slug |
| **`/privacy/`** | `Privacy Notice \| MD Zafar Ansari` | `Back to Portfolio` (`/`) | `Email Directly` | `/`, `/#contact` |
| **`/404`** | `Page Not Found \| MD Zafar Ansari` | `Return Home` (`/`) | `Browse Work` (`/work/`) | `/`, `/work/` |

* **Static Export Rules:** Configure `trailingSlash: true` and `basePath: '/portfolio'` in Next.js config (Phase 2) so all internal `<Link href="/work/">` routes never hardcode `/portfolio` manually and resolve identically across GitHub Pages subdirectories.
