# 06 — Website Sitemap & Logical Route Evaluation

**Visual Reference Artifact:** [`visuals/01-website-sitemap.svg`](visuals/01-website-sitemap.svg)  
**Machine-Readable Specification:** [`sitemap.json`](sitemap.json)

---

## 1. Proposed Logical Routes (`basePath: "/portfolio"` handled by Next.js config)

| Logical Route | Production URL | Purpose | Static Export Mechanism |
| :--- | :--- | :--- | :--- |
| **`/`** | `https://codewithzaff.github.io/portfolio/` | 8-scene executive, engineering, and automation showcase | Static HTML/CSS/JS root |
| **`/work/`** | `.../portfolio/work/` | Complete filterable project archive (Flagship + Supporting) | Static route |
| **`/work/[slug]/`** | `.../portfolio/work/<slug>/` | Deep 8-part MDX engineering case studies | `generateStaticParams()` |
| **`/privacy/`** *(Conditional)* | `.../portfolio/privacy/` | Minimal privacy notice if external form service or analytics is enabled | Static route |
| **`/404`** | `.../portfolio/404.html` | Branded recovery page linking back to `/` and `/work/` | `not-found.tsx` -> `404.html` |
| **Static Resume PDF** | `.../portfolio/MD-Zafar-Ansari-Resume.pdf` | Clean public-safe resume download | `public/` static file |

---

## 2. Evaluation of Separate `/about`, `/experience`, `/contact` Pages

* **Recommendation: Do NOT create separate `/about/`, `/experience/`, or `/contact/` pages.**
* **Rationale:** Separating About, Experience, and Contact onto standalone routes fragments the 8-scene narrative, creates duplicate copy to maintain, and adds unnecessary clicks for a 30-second recruiter scan. Smooth-scrolling anchor IDs (`#identity`, `#experience`, `#work`, `#systems`, `#contact`) on `/` satisfy direct navigation cleanly, while `/work/` and `/work/[slug]/` hold deep technical documentation.
