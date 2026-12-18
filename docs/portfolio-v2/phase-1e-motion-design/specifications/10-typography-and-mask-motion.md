# 10 — Typography & Mask Motion

- **Overflow Masking:** `.hero-line-mask` (`display: block; overflow: hidden`) and `.closing-line` mask vertical word travel (`yPercent: 100 -> 0`) without altering line-box height (`CLS = 0`).
- **Word-Split Restraint:** Following UI UX Pro Max `motion.csv` limits (`<= 8 words` headline rule) and avoiding per-character DOM wrapping preserves clean accessibility tree reading order for screen readers.
- **Tabular Numerals:** Scene 03 counters apply `.tabular` (`font-variant-numeric: tabular-nums`) so numeric ticks (`8`, `4`, `3`, `2`, `5`) never jitter adjacent column widths.
