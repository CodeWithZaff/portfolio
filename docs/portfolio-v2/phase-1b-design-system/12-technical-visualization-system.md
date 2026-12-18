# 12 — Technical Visualization Design Language

**Visual Reference Artifact:** [`visuals/10-technical-visualization-sheet.svg`](../../../design/high-fidelity/10-technical-visualization-sheet.svg)

---

## 1. Purpose & Confidentiality Guardrail

Visualizations must prove real engineering architecture—showing how **Headless WordPress**, **Next.js 15**, **Node.js PDF/Barcode Microservices**, **n8n + AI Agents**, **Salesforce API / Pabbly Connect**, and **Playwright/Jest QA** connect—using **strictly sanitized conceptual schemas** (no internal endpoints, credentials, student PII, or confidential infrastructure topology).

---

## 2. Visual Taxonomy & Node System

| Element | Visual Specification | Semantic Role |
| :--- | :--- | :--- |
| **System / Frontend Node** | Rounded `6px` box, `diagram.nodeBg`, `1.5px solid accent.primary` when active | Client apps (`Next.js 15`, `React/TS Portal`, `WordPress`) |
| **Automation / AI Node** | Rounded `6px` box, `1.5px solid accent.secondary`, directional pulse badge | Orchestration (`n8n`, `AI Agents`, `Pabbly Connect`) |
| **Service / Microservice Node** | Rounded `6px` box with mono layer tag (`03. MICROSERVICE`) | Backend (`Node.js PDF/Barcode Service`, `Express`) |
| **Storage / CRM / External Node** | Rounded `6px` box, `border.control` stroke, tabular schema tag | Persistence & Targets (`MySQL`, `MongoDB`, `Salesforce CRM`) |
| **API / Data Connection** | Orthogonal or smooth cubic SVG `<path>` (`2px`), directional arrowhead, dashed `stroke-dasharray: 6 4` | `REST API`, `Webhook`, `CRM Sync` |
| **Interactive Hotspot / Inspector** | Every node is a `<button>` updating an adjacent live architectural spec panel | Reveals CV-verified responsibilities & stack |

### Node & Edge States (Never Color-Only)
* **Active / Selected:** `accent.primary` border + `● SELECTED` mono indicator + `aria-pressed="true"`.
* **Operational / Verified:** `accent.secondary` border + `✓ VERIFIED` mono label.
* **Inactive / Unfiltered:** `opacity: 0.45` + `○` prefix when another workflow filter is focused.
* **Guardrail / Fallback:** `status.error` border + `! REGRESSION BLOCKED` / retry indicator (illustrating QA & error handling).

---

## 3. Accessibility & Motion Rules (`ui-ux-pro-max` Real-Time Pattern)

* Include a visible **`Pause / Play Flow Pulse`** button above every animated diagram.
* Automatically pause SVG `stroke-dashoffset` animations when offscreen (`IntersectionObserver`) or when `prefers-reduced-motion: reduce` is active (rendering clean directional arrows in final state).
* Keyboard users can Tab and Arrow-navigate across every node to inspect architecture details without a mouse.
