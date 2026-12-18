# 20 — Motion Performance Budget & Laboratory Telemetry

**Budget Spec:** [motion-performance-budget.json](../machine-readable/motion-performance-budget.json)  
**Raw CDP Metrics:** [cdp-performance-metrics.json](../performance/cdp-performance-metrics.json)

> **Honest Measurement Boundary:** Metrics below come from an isolated Headless Chrome CDP trace on localhost prototype files (`1440x900`). They validate prototype main-thread/frame pacing in laboratory conditions and must NOT be cited as production field Core Web Vitals.

- **Measured Scroll RAF Frame Pacing (`39` scroll samples):** `avgFrameMs: 16.66ms`, `maxFrameMs: 16.80ms` (~`60Hz` display sync).
- **Chrome Heap & Layout:** `JSHeapUsedSize: 5.78 MB` (`5777852` bytes), `JSHeapTotalSize: 9.18 MB` (`9175040` bytes), `LayoutCount: 1`, `RecalcStyleCount: 3`.
- **Hard Caps Enforced:** Max `1` pinned section (`#work`), max `1` infinite SVG loop (in-view gated), `0` `width`/`height`/`top`/`left` timeline animations.
