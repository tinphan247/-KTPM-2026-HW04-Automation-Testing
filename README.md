# HW04 — Automation Testing (EShop SUT)

**Student:** Phan Trung Tín (`23120372`)  
**Repository:** https://github.com/tinphan247/-KTPM-2026-HW04-Automation-Testing  
**Demo Video (Task 2):** https://youtu.be/dLPhDDvil6s  
**Agent Skill Video:** Not included — the reusable skill itself is submitted in `skills/playwright-data-driven-multibrowser/`  

---

## 1. Self-Assessment Table (Official Template — HW04 §15)

| No. | Criteria | Grade | Self-Assessed Grade |
|---|---|---:|---:|
| 1 | Task 1 - Feature A (`FR-02`: Login & account lockout) | 25 | 25 |
| 1 | Task 1 - Feature B (`FR-09`: Discount coupons) | 25 | 25 |
| 1 | Task 1 - Feature C (`FR-16`: Product import from CSV) | 25 | 25 |
| 2 | Task 2 — Demo video | 15 | **15** |
| 3 | Agent Skills | 10 | **5** *(skill submitted; no separate skill video)* |
| | **Total** | **100** | **95** |

---

## 2. Test Summary Report (HW04 §14)

| Metric | Value |
|---|---|
| Number of features automated | **3** (`FR-02`, `FR-09`, `FR-16`) |
| Number of unique test cases automated | **43** (`FR-02`: 15, `FR-09`: 14, `FR-16`: 14) |
| Number of browser runs | **9** (3 features × Chromium, Firefox, WebKit) |
| Total browser-case executions | **129** (43 × 3) |
| Passed executions | **111** |
| Failed executions | **18** (caused by **6 unique genuine SUT defects** across 3 browsers) |
| Genuine bugs logged | **6** ([Bug_Reports.md](Bug_Reports.md) & [GitHub Issues #1–#6](https://github.com/tinphan247/-KTPM-2026-HW04-Automation-Testing/issues)) |

| Feature | Designed (HW02) | Automated | Executed (3 Browsers) | Passed | Failed | Unique Bugs |
|---|---:|---:|---:|---:|---:|---:|
| FR-02 | 37 | 15 | 45 | 39 | 6 | 2 |
| FR-09 | 48 | 14 | 42 | 36 | 6 | 2 |
| FR-16 | 52 | 14 | 42 | 36 | 6 | 2 |
| **Total** | **137** | **43** | **129** | **111** | **18** | **6** |

---

## 3. Repository Contents

- `tests/` — Playwright data-driven test specs (`fr02-login.spec.ts`, `fr09-coupons.spec.ts`, `fr16-import.spec.ts`)
- `data/` — Externalized test data (`fr02-login.csv`, `fr09-coupons.json`, `fr16-import.json`)
- `fixtures/csv/` — 12 CSV upload fixtures for `FR-16`
- `reports/` — 9 branded multi-browser HTML reports (`Run by: 23120372` + ISO timestamp)
- `screenshots/` — 6 failure screenshots for GitHub Issues `#1`–`#6`
- `skills/playwright-data-driven-multibrowser/` — Reusable Agent Skill + templates
- `Main_Report.md` / `Main_Report.pdf` — Full automation report & review/gap analysis
- `AI_Audit_Report.md` / `AI_Audit_Report.pdf` — Mandatory AI Audit & 200–300 word AI Critique
- `Bug_Reports.md` — Genuine SUT defect reports
- `git_commit_log.txt` — Full Git commit history (≥12 test-script commits)
