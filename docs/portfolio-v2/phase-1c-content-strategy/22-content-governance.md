# 22 — Content Governance & Publication Safety

---

## 1. Publication Lifecycle States
`Draft` → `Pending Verification` → `Pending Permission` → `Approved` → `Published` → `Archived`

---

## 2. Ownership & Safety Rules
* **Source Verification:** Every claim traces to an ID in `content-verification-register.json`. `CV-supported` != `User-confirmed` for public naming/NDA.
* **Separation of Concerns:** Internal review notes, `[PENDING]` markers, private evidence, and `Conflicting information` logs stay strictly in editorial governance docs—never bundled into public Next.js MDX/JSON payloads.
* **Confidentiality Gate:** Zero employer/client logos, internal hostnames, credentials, PII, or unapproved proprietary workflows may move past `Pending Permission`.
* **Pre-Publish Checklist:**
  * [ ] All Priority 1 clarifications (`03-pending-clarification-questionnaire.md`) answered and approved.
  * [ ] Zero `[PENDING]` placeholder strings remaining in public MDX/JSON.
  * [ ] All links (`GitHub`, `LinkedIn`, `wilacms`, `mailto:`, `/work/[slug]/`) validated with `basePath: /portfolio`.
  * [ ] Public-safe `MD-Zafar-Ansari-Resume.pdf` verified free of unapproved personal details.
  * [ ] Schema.org JSON-LD contains zero fabricated awards, ratings, or dates.
