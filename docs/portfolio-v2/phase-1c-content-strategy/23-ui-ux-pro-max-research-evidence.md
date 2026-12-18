# 23 — UI UX Pro Max Research Evidence (Phase 1C)

**Python Executable:** `python`  
**Skill Path:** `<ui-ux-pro-max-skill>/scripts/search.py`

---

## 1. Executed Searches & Findings

1. **`--domain landing`: `"portfolio hero cta"` & `"case study social proof"`**
   * `hero-centric-design` & `portfolio-grid`: Dominant hero value proposition above fold, single primary CTA + sticky nav action, fast visual load, category filtering on `/work/`.
   * `trust-authority-conversion`: Proof before conversion CTA; keep social proof verified and dated (zero fabricated testimonials/ratings).
2. **`--domain product`: `"developer portfolio agency"`**
   * Matched `Developer Tool / IDE` & `API Developer Portal`: Recommended `Dark Mode (OLED) + Minimalism & Swiss Style`, documentation-grade case study structure, and `Real-Time` showcase cues.
3. **`--domain ux`: `"navigation hierarchy mobile"`, `"heading hierarchy readability"`, `"skip links form accessibility"`**
   * Sequential headings (`<h1> -> <h2> -> <h3>` — never skipping levels), `scroll-padding` / `padding-top` nav compensation, `1.5–1.75` body line-height, explicit `<label>` elements on forms, visible submit loading/success/error feedback, skip-to-main link, and clean browser back-button history (`pushState`, never breaking `/work/` back nav).
4. **`--domain gsap`: `"storytelling scroll reveal"`**
   * Keep below-the-fold SEO content accessible in DOM without waiting for JS; max 1–2 pinned sections; `SplitText` short headlines only (`<= 8` words); `matchMedia('(prefers-reduced-motion: reduce)')` static fallback.
5. **`--stack nextjs` & `--stack html-tailwind`: `"metadata seo generateStaticParams"`, `"prose typography responsive"`**
   * Export `metadata` / `generateMetadata()` per route, `generateStaticParams()` for static `/work/[slug]/` routes, Open Graph images, and `@tailwindcss/typography` (`prose`) for MDX case study readability.
