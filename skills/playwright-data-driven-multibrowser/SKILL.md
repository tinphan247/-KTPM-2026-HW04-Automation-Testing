---
name: playwright-data-driven-multibrowser
description: Generate, review, and execute data-driven Playwright web automation suites across Chromium, Firefox, and WebKit with branded HTML reports and bug triage.
---

# Playwright Data-Driven Multi-Browser Automation Skill

Use this skill whenever automating a web feature end-to-end with Playwright, external `.csv`/`.json` test data, multi-browser execution, human review, and traceable reporting.

## Inputs Required
- **Feature / FR**: Functional requirement ID, description, and UI routes.
- **Test Cases**: At least 12 UI-automatable positive, negative, and edge cases.
- **Student ID**: Used for HTML report branding (`Run by: {StudentID}`).
- **SUT Environment**: Running frontend/backend URLs and DB reset strategy.

## Step-by-Step Workflow

### Step 1: Analyze Feature & UI Locators
1. Inspect the SUT UI routes, form fields, buttons, and API responses.
2. Prefer resilient semantic locators (`getByRole`, `getByPlaceholder`, `getByLabel`, `getByText`) over CSS utility classes or positional `.nth()` selectors.
3. Identify state dependencies (lockout counters, usage limits, uploaded records) and add a `beforeEach` DB/state reset hook.

### Step 2: Externalize Test Data (`.csv` or `.json`)
1. Store all test inputs and expected outcomes in `data/<feature>.csv` or `data/<feature>.json`.
2. For file-upload features, store sample files separately in `fixtures/<type>/` and reference filenames from `data/<feature>.json`.
3. Never hardcode inline test-data arrays/objects inside `.spec.ts` files.

### Step 3: Generate Data-Driven Script & Assertions
1. Load the external `.csv`/`.json` file and iterate over test cases with unique `TC_ID` titles.
2. Enforce **at least 3 distinct assertion patterns** per feature:
   - **URL / Navigation**: `expect(page).toHaveURL(...)`
   - **Visibility / Text / Regex**: `expect(locator).toBeVisible()`, `expect(locator).toContainText(...)`
   - **Element State / Attribute**: `expect(btn).toBeEnabled()`, `expect(btn).toBeDisabled()`, `expect(input).toHaveAttribute(...)`
   - **Collection / Count**: `expect(rows).toHaveCount(...)`

### Step 4: Human Review & Fix Loop
1. Run the initial script on Chromium and inspect failures.
2. Separate **script issues** (fragile selectors, missing waits, state leakage) from **genuine SUT defects**.
3. Fix all script issues and log every AI mistake, root cause (prompt quality, model limitation, feature characteristic), and fix in the Review Log.

### Step 5: Multi-Browser Execution & Branded HTML Reports
1. Configure `chromium`, `firefox`, and `webkit` in `playwright.config.ts`.
2. Run each feature on all 3 browsers into separate `reports/<feature>-<browser>/` folders.
3. Inject/verify visible branding `Run by: {StudentID}` and a runtime ISO-8601 timestamp in every `index.html` report.

### Step 6: Bug Triage & Traceability
1. Capture screenshots for every failing assertion caused by a genuine SUT defect.
2. Log bugs in `Bug_Reports.md` and GitHub Issues with reproduction steps and screenshots.
3. Document any non-automatable test cases with technical justification.
