# AI Audit Report & AI Critique — HW04 Automation Testing

**Assignment ID:** HW04-AI  
**Student Name:** Phan Trung Tín  
**Student ID:** 23120372  
**Date:** 2026-12-05  

---

## 1. Mandatory AI Declaration

I use AI tools for the following tasks,

- **AI Tool:** Gemini (with Antigravity coding assistant)
- **Automation Framework:** Playwright (`@playwright/test` v1.65.2)
- **HTML Reporter:** Playwright HTML Reporter (with custom branding wrapper `scripts/run-report.js`)
- **Runtime Environment:** Node.js v25.1.0, npm v11.7.0, Windows 11

---

## 2. Step-by-Step AI Interaction Log

### Interaction 1: Spec Alignment & Setup Configuration
- **Tool:** Gemini
- **Timestamp:** 2026-12-05 14:07 +07:00
- **Full Prompt:**
  ```text
  Evaluate 23120372_HW04_Automation_Testing_Spec.md against 2026.HW04.Automation Testing_En.pdf. Identify gaps for HTML report branding, git commit rules, AI Templates, and assessment table, then configure playwright.config.ts for Chromium, Firefox, and WebKit.
  ```
- **AI Output (Summary):** Generated `playwright.config.ts` with 3 browser projects (`chromium`, `firefox`, `webkit`), `metadata` fields, and `scripts/run-report.js` to separate 9 output folders (`reports/<feature>-<browser>/`) and inject `Run by: 23120372` + runtime ISO timestamp into `index.html`.
- **Verdict:** **PARTIAL** (Initially `sut-helper.ts` used `execSync('node -e ' + JSON.stringify(script))`, which failed on Windows Node.js with `SyntaxError: Expected unicode escape`).
- **Student Fix:** Replaced `execSync` string interpolation with `spawnSync('node', ['-e', script])` in `tests/helpers/sut-helper.ts` (commit `7fe6ef9`).

---

### Interaction 2: FR-02 Initial Script & Data-Driven Refactor
- **Tool:** Gemini
- **Timestamp:** 2026-12-05 14:09 +07:00
- **Full Prompt:**
  ```text
  Step 1 for FR-02 (Login and account lockout): inspect frontend-web Login.jsx and generate an initial Playwright test script for valid login and invalid password, then refactor it to be data-driven using data/fr02-login.csv with 12 positive, negative, and edge cases.
  ```
- **AI Output (Summary):** Created `tests/fr02-login.spec.ts` (commits `9d5dd46`, `9ea49d1`) and `data/fr02-login.csv` with 12 rows.
- **Verdict:** **INCOMPLETE** (Used positional `input.nth(0)` / `input.nth(1)` and Tailwind class `.bg-red-100`, lacked DB lockout reset between tests, and omitted lockout threshold and password masking checks).
- **Student Fix:** Refactored selectors to label-scoped locators and `getByRole('button', { name: 'Sign In' })`, added `resetUserLockout()` in `beforeEach`, added 4 distinct assertion patterns (`toHaveURL`, `toBeVisible`/`toContainText`, `toBeEnabled`/`toHaveAttribute`, `localStorage` token evaluation), and added `FR02-UI-13`..`FR02-UI-15` (commits `f4e90a7`, `22c4f12`).

---

### Interaction 3: FR-09 Coupon Script & Boundary Review
- **Tool:** Gemini
- **Timestamp:** 2026-12-05 14:12 +07:00
- **Full Prompt:**
  ```text
  Step 2 for FR-09 (Discount coupons): inspect Checkout.jsx and server.js, generate initial coupon tests, refactor to data/fr09-coupons.json with 12 cases (valid, invalid, expired, min_order boundaries, percent vs fixed, empty input), and add human review fixes.
  ```
- **AI Output (Summary):** Generated `tests/fr09-coupons.spec.ts` and `data/fr09-coupons.json` (commits `1b307d9`, `4e27ae1`).
- **Verdict:** **PARTIAL** (Initial script used `.bg-orange-500` and `.text-green-700` CSS classes, did not clear `coupon_usage` between tests, and did not verify numeric discount/final amounts or cart-to-checkout usage-limit integration).
- **Student Fix:** Replaced CSS classes with `getByPlaceholder` and `getByRole`, added `resetCouponUsage()` in `beforeEach`, added locale-safe regex assertions on `Tiết kiệm` and `Thành tiền`, and added `FR09-UI-13` & `FR09-UI-14` (commits `751b1c7`, `bd138a2`).

---

### Interaction 4: FR-16 CSV Import Fixtures & Assertions
- **Tool:** Gemini
- **Timestamp:** 2026-12-05 14:15 +07:00
- **Full Prompt:**
  ```text
  Step 3 for FR-16 (Product import from CSV): inspect frontend-admin App.jsx, create 12 CSV fixtures in fixtures/csv/ plus data/fr16-import.json, write Playwright data-driven tests, and strengthen assertions on preview rows and product table counts.
  ```
- **AI Output (Summary):** Generated 12 CSV fixtures, `data/fr16-import.json`, and `tests/fr16-import.spec.ts` (commits `51adc74`, `1bb7c75`).
- **Verdict:** **PARTIAL** (Initial script did not clean up imported products between tests, did not assert preview row count `toHaveCount()`, and lacked template download link checks).
- **Student Fix:** Added `resetImportedProducts()` in `beforeEach`, asserted preview table row count, `toBeDisabled`/`toBeEnabled`, product table inclusion, and added `FR16-UI-13` & `FR16-UI-14` (commits `4481db7`, `71f4321`).

---

### Interaction 5: Multi-Browser Matrix Execution & Bug Triage
- **Tool:** Gemini
- **Timestamp:** 2026-12-05 14:17 +07:00
- **Full Prompt:**
  ```text
  Execute all 3 features across Chromium, Firefox, and WebKit into 9 separate branded HTML reports, triage all failing assertions into genuine SUT defects vs script errors, and create Bug_Reports.md + GitHub Issues with screenshots.
  ```
- **AI Output (Summary):** Executed `scripts/run-all-reports.js`, producing 9 branded HTML reports (`111 passed`, `18 failed` across `129` executions), verified all 6 unique failures as genuine SUT defects, and filed GitHub Issues `#1`–`#6` with screenshots.
- **Verdict:** **VALID** (All 9 reports verified to contain `Run by: 23120372` and runtime ISO timestamps; all 6 defects backed by screenshots and source-code evidence).

---

## 3. AI Critique (200–300 words, Mandatory)

During this assignment, the AI significantly accelerated boilerplate setup and data-driven refactoring, yet it made several concrete mistakes in its initial outputs. First, it generated fragile positional and utility-class selectors such as `input.nth(0)`, `.bg-red-100`, and `.bg-orange-500` instead of semantic locators, and it omitted database state resets between tests—meaning a single lockout in FR-02 or coupon usage in FR-09 would silently poison subsequent test cases. Second, its initial helper used `execSync` with `JSON.stringify`, which threw a `SyntaxError` on Windows Node.js due to escaped newline sequences inside `-e` scripts. Third, the AI initially missed domain-specific edge cases such as password field masking (`type="password"`), RFC 4180 quoted commas in CSVs, total-change coupon resets, and exact `min_order_amount` boundaries, while relying on weak visibility-only assertions rather than numeric discount checks. It failed to catch these issues because LLM generation relies on isolated, stateless happy-path patterns unless constrained by the SUT's actual DOM structure, SQLite persistence rules, and explicit edge-case prompts. The core principle I learned is **step-by-step human-in-the-loop verification**: never issue a single generic prompt or submit raw AI output; instead, guide the AI incrementally, enforce externalized data and diverse assertion patterns, execute the suite against the real SUT across all three browsers, and personally triage every failure to distinguish script flaws from genuine defects.
