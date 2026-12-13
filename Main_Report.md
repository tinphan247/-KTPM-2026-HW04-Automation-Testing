# HW04 — Automation Testing Report

**Student:** Phan Trung Tín (`23120372`)  
**Course:** Software Testing (KTPM 2026)  
**SUT:** EShop (`https://github.com/ttbhanh/eshop-sut`)  
**Repository:** https://github.com/tinphan247/-KTPM-2026-HW04-Automation-Testing  
**Framework & Reporter:** Playwright (`@playwright/test` v1.65.2) + Playwright HTML Reporter  
**Browsers:** Chromium, Firefox, WebKit  

---

## 1. Environment & Feature Selection

### 1.1 SUT Environment
- **Backend:** `http://localhost:3001` (`eshop-sut/backend/server.js`, SQLite `database.sqlite`)
- **Frontend Web:** `http://localhost:5173` (`eshop-sut/frontend-web`)
- **Frontend Admin:** `http://localhost:5174` (`eshop-sut/frontend-admin`)
- **Test Accounts:** `test@eshop.com / Test1234!` (user), `admin@eshop.com / Admin123!` (admin)

### 1.2 Feature Selection (Aligned with HW02)
Per HW04 §5, the same three web features selected in HW02 (one per Pool A, B, C) are automated; Pool D (`FR-20` Mobile App) is excluded because HW04 automates the web frontend only. Group non-duplication was confirmed in HW02.

| Slot | Pool | FR | Feature Name | HW02 Designed Cases | HW04 Automated Cases |
|---|---|---|---|---:|---:|
| A | Pool A | **FR-02** | Login and account lockout | 37 | **15** |
| B | Pool B | **FR-09** | Discount coupons | 48 | **14** |
| C | Pool C | **FR-16** | Product import from CSV | 52 | **14** |
| **Total** | | | | **137** | **43** |

---

## 2. Automation Architecture & Data-Driven Design

- **Config:** `playwright.config.ts` defines 3 projects (`chromium`, `firefox`, `webkit`) and dynamic `REPORT_DIR` output.
- **Report Branding:** `scripts/run-report.js` executes each `(feature, browser)` pair into `reports/<feature>-<browser>/` and ensures `index.html` visibly displays `Run by: 23120372` and the runtime ISO-8601 timestamp.
- **Externalized Data Files (No Inline Arrays):**
  - `data/fr02-login.csv` (12 rows) + `tests/fr02-login.spec.ts` (15 tests total)
  - `data/fr09-coupons.json` (12 rows) + `tests/fr09-coupons.spec.ts` (14 tests total)
  - `data/fr16-import.json` (12 rows) + `fixtures/csv/*.csv` (12 CSV fixtures) + `tests/fr16-import.spec.ts` (14 tests total)
- **State Isolation:** `tests/helpers/sut-helper.ts` resets user lockout counters (`resetUserLockout`), coupon usage (`resetCouponUsage`), and imported products (`resetImportedProducts`) in `beforeEach` hooks.

---

## 3. Assertion Pattern Inventory (≥3 Distinct Patterns per Feature)

| Feature | Pattern 1: URL / Navigation | Pattern 2: Visibility / Text / Regex | Pattern 3: Element State / Attribute | Pattern 4: Storage / Collection Count |
|---|---|---|---|---|
| **FR-02** | `expect(page).toHaveURL(...)` | `expect(errorBox).toBeVisible()`, `toContainText()` | `expect(submitBtn).toBeEnabled()`, `toHaveAttribute('required' / 'type', ...)` | `localStorage.getItem('token')` (`toBeTruthy()` / `toBeNull()`) |
| **FR-09** | `expect(page).toHaveURL(/\/checkout/)` | `toBeVisible()`, `toBeHidden()`, `toContainText(toLocaleNumberRegex(...))` | `expect(applyBtn).toBeDisabled()` / `toBeEnabled()` | Verified discount & final numeric totals across cart + checkout |
| **FR-16** | Admin login & tab navigation | `toContainText(expected_message)` on result & product table | `expect(importBtn).toBeDisabled()` / `toBeEnabled()`, `toHaveAttribute('download', ...)` | `expect(previewRows).toHaveCount(N)`, `expect(productRows).toHaveCount(initial + 3)` |

---

## 4. Multi-Browser Execution Results (9 Runs)

| Run # | Feature | Browser | Total | Passed | Failed | HTML Report | Branding & ISO Timestamp |
|---:|---|---|---:|---:|---:|---|---|
| 1 | FR-02 | Chromium | 15 | 13 | 2 | [reports/fr02-chromium/index.html](reports/fr02-chromium/index.html) | Verified (`Run by: 23120372`) |
| 2 | FR-02 | Firefox | 15 | 13 | 2 | [reports/fr02-firefox/index.html](reports/fr02-firefox/index.html) | Verified (`Run by: 23120372`) |
| 3 | FR-02 | WebKit | 15 | 13 | 2 | [reports/fr02-webkit/index.html](reports/fr02-webkit/index.html) | Verified (`Run by: 23120372`) |
| 4 | FR-09 | Chromium | 14 | 12 | 2 | [reports/fr09-chromium/index.html](reports/fr09-chromium/index.html) | Verified (`Run by: 23120372`) |
| 5 | FR-09 | Firefox | 14 | 12 | 2 | [reports/fr09-firefox/index.html](reports/fr09-firefox/index.html) | Verified (`Run by: 23120372`) |
| 6 | FR-09 | WebKit | 14 | 12 | 2 | [reports/fr09-webkit/index.html](reports/fr09-webkit/index.html) | Verified (`Run by: 23120372`) |
| 7 | FR-16 | Chromium | 14 | 12 | 2 | [reports/fr16-chromium/index.html](reports/fr16-chromium/index.html) | Verified (`Run by: 23120372`) |
| 8 | FR-16 | Firefox | 14 | 12 | 2 | [reports/fr16-firefox/index.html](reports/fr16-firefox/index.html) | Verified (`Run by: 23120372`) |
| 9 | FR-16 | WebKit | 14 | 12 | 2 | [reports/fr16-webkit/index.html](reports/fr16-webkit/index.html) | Verified (`Run by: 23120372`) |
| **Total** | **3 features** | **9 runs** | **129** | **111** | **18** | **9 HTML Reports** | **All 9 Verified** |

*Note: All 18 failed executions across the 9 runs correspond to **6 unique genuine SUT defects** (2 per feature), each reproducing identically on Chromium, Firefox, and WebKit.*

---

## 5. Human Review & Gap Analysis (AI Mistakes & Fixes)

| ID | Feature | What AI Got Wrong / Missed (v1) | Category | Why AI Missed It | Human Fix Applied | Commit |
|---|---|---|---|---|---|---|
| `FR02-R1` | FR-02 | Used positional `input.nth(0)` and Tailwind class `.bg-red-100` | Fragile selector | No DOM context in initial prompt | Replaced with label-scoped locators & `getByRole('button', { name: 'Sign In' })` | `f4e90a7` |
| `FR02-R2` | FR-02 | No DB reset between tests; lockout state leaked | State leak | Assumed stateless tests | Added `resetUserLockout()` in `beforeEach` | `f4e90a7` |
| `FR02-R3` | FR-02 | Omitted lockout threshold, password masking, and counter reset | Missing edge cases | Happy-path bias | Added `FR02-UI-13`..`FR02-UI-15` | `22c4f12` |
| `FR09-R1` | FR-09 | Used `.bg-orange-500` / `.text-green-700` CSS classes & no `coupon_usage` reset | Fragile selector & state leak | Generic React styling guess | Replaced with `getByPlaceholder` / `getByRole` + `resetCouponUsage()` | `751b1c7` |
| `FR09-R2` | FR-09 | Did not assert numeric discount/final totals or total-change reset | Weak assertion | Only checked banner visibility | Added regex assertions on `Tiết kiệm` / `Thành tiền` + `FR09-UI-13`..`14` | `bd138a2` |
| `FR16-R1` | FR-16 | Did not clean up imported products or assert preview table row count | State leak & weak assertion | Ignored persistent SQLite table | Added `resetImportedProducts()` + `toHaveCount(expected_preview_rows)` | `4481db7` |
| `FR16-R2` | FR-16 | Omitted sample template link and product table count verification | Missing coverage | Focused only on upload action | Added `FR16-UI-13` and `FR16-UI-14` | `71f4321` |
| `SUP-R1` | Helper | `execSync('node -e ' + JSON.stringify(...))` threw `SyntaxError` on Windows | Environment bug | Escaped `\n` inside `-e` string | Switched to `spawnSync('node', ['-e', script])` | `7fe6ef9` |

---

## 6. Genuine Defects Found (Summary)

Full details and reproduction steps are in [Bug_Reports.md](Bug_Reports.md) and on GitHub Issues:

1. **`BUG-FR02-01`** — Login UI swallows HTTP 403 lockout message ([Issue #1](https://github.com/tinphan247/-KTPM-2026-HW04-Automation-Testing/issues/1), `screenshots/BUG-FR02-01.png`)
2. **`BUG-FR02-02`** — Password input uses `type="text"` instead of `type="password"` ([Issue #2](https://github.com/tinphan247/-KTPM-2026-HW04-Automation-Testing/issues/2), `screenshots/BUG-FR02-02.png`)
3. **`BUG-FR09-01`** — Exact `min_order_amount` boundary (`500,000`) fails and hangs request ([Issue #3](https://github.com/tinphan247/-KTPM-2026-HW04-Automation-Testing/issues/3), `screenshots/BUG-FR09-01.png`)
4. **`BUG-FR09-02`** — Percent coupon `SAVE10` computes `(1 - discount_value)` yielding `-9,000,000 ₫` ([Issue #4](https://github.com/tinphan247/-KTPM-2026-HW04-Automation-Testing/issues/4), `screenshots/BUG-FR09-02.png`)
5. **`BUG-FR16-01`** — Naive CSV `split(",")` corrupts RFC 4180 quoted commas ([Issue #5](https://github.com/tinphan247/-KTPM-2026-HW04-Automation-Testing/issues/5), `screenshots/BUG-FR16-01.png`)
6. **`BUG-FR16-02`** — CSV product import accepts negative prices without validation ([Issue #6](https://github.com/tinphan247/-KTPM-2026-HW04-Automation-Testing/issues/6), `screenshots/BUG-FR16-02.png`)

---

## 7. Non-Automatable / Excluded Test Cases

- **FR-02 Real-time 3-minute lockout expiry:** Waiting 180 seconds of wall-clock time inside a UI test suite slows multi-browser execution unnecessarily; verified via DB seed/reset and immediate locked-retry test (`FR02-UI-13`).
- **HW02 Direct API / SQLite Integrity Cases:** Cases from HW02 that directly inject malformed JWTs or bypass the React UI via `curl`/SQLite are out of scope for HW04 web frontend UI automation.
- **Pool D (`FR-20` Mobile App):** Excluded per HW04 §5 (*"The Pool D (mobile) feature is not used in this homework, because here you automate the web frontend."*).

---

## 8. Agent Skill & Demo Videos

- **Agent Skill:** [skills/playwright-data-driven-multibrowser/SKILL.md](skills/playwright-data-driven-multibrowser/SKILL.md) (with `README.md` and 3 reusable templates).
- **Task 2 Demo Video (Unlisted YouTube, ≥5 min, Vietnamese):** https://youtu.be/dLPhDDvil6s
- **Agent Skill Demo Video (Unlisted YouTube):** Not included — the reusable skill itself is submitted in `skills/playwright-data-driven-multibrowser/`.

---

## 9. Appendix: AI Audit Report & AI Critique

See [AI_Audit_Report.md](AI_Audit_Report.md) (and `AI_Audit_Report.pdf`) for the mandatory AI declaration, full interaction log, and 200–300 word AI Critique.
