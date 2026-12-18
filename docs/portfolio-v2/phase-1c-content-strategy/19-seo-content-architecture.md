# 19 — SEO Content Architecture

**Machine-Readable Draft:** [`seo-metadata-draft.json`](seo-metadata-draft.json)

---

## 1. Search Intent & Metadata Strategy
* **Primary Search Intent:** Senior Web Developer, Next.js / React / TypeScript Engineer, Headless WordPress Architect, Automation Architect (Bengaluru / Remote).
* **Secondary Search Intent:** n8n & AI Workflow Automation Engineer, Node.js Microservice Developer, Technical Lead portfolio.
* **Canonical Strategy (`/portfolio` Subpath):** Every route resolves canonicals under `https://codewithzaff.github.io/portfolio/...` with `trailingSlash: true` matching GitHub Pages static directory output (`work/index.html`).
* **Title & Meta Limits:** Titles `<= 60–65` chars (`%s | MD Zafar Ansari`); descriptions `140–158` chars; strictly **one `<h1>` per page** followed sequentially by `<h2>` and `<h3>`.
* **Open Graph / Social Previews:** Static `1200×630` `og-cover.png` hosted under `/portfolio/og-cover.png` (designed in Phase 1D/3).
* **Technical Crawl Files:** Static `sitemap.xml` (listing `/`, `/work/`, and approved `/work/[slug]/` URLs only) and `robots.txt` (`Allow: /`, `Sitemap: https://codewithzaff.github.io/portfolio/sitemap.xml`).

---

## 2. Structured Data (JSON-LD) Scope
* **Approved Schema Types:** `Person`, `WebSite`, `ProfilePage`, `BreadcrumbList`, and `CreativeWork` (for case studies).
* **Strict Truthfulness Filter:** Do **not** include `award`, `aggregateRating`, `review`, or unverified certifications/credentials. Include `sameAs` only for `GitHub` and `LinkedIn`, `alumniOf` (`St. Xavier's College, Ranchi`), and verified Bengaluru location.
