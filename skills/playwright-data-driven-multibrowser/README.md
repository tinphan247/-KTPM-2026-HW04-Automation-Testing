# `playwright-data-driven-multibrowser` Agent Skill

Reusable Agent Skill for generating, reviewing, and running Playwright data-driven multi-browser test suites.

## Structure
- `SKILL.md` — Core 6-step workflow instructions for the AI agent.
- `templates/test-case-table.md` — Traceability matrix template (`TC ID` ↔ `FR` ↔ `Data row` ↔ `Spec file`).
- `templates/review-log-template.md` — Human review & AI gap analysis table.
- `templates/bug-report-template.md` — Genuine SUT defect report template.

## How to Reuse on a New Feature (e.g., FR-05 Search or FR-14 Categories)
1. Invoke the AI agent with `SKILL.md` and specify the new FR ID, UI route, and test cases.
2. Add `data/<new-fr>.csv` or `.json` and `tests/<new-fr>.spec.ts`.
3. Add the feature key to `scripts/run-report.js` (`specMap`) and run:
   ```bash
   node scripts/run-report.js <new-fr> chromium
   node scripts/run-report.js <new-fr> firefox
   node scripts/run-report.js <new-fr> webkit
   ```
4. Inspect `reports/<new-fr>-<browser>/index.html` for `Run by: 23120372` and ISO timestamp.
