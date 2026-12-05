import fs from 'fs';
import path from 'path';
import { parse } from 'csv-parse/sync';
import { test, expect } from '@playwright/test';

interface LoginTestCase {
  tc_id: string;
  type: string;
  description: string;
  email: string;
  password: string;
  expected_outcome: string;
  expected_url: string;
  expected_text: string;
}

const csvPath = path.resolve(__dirname, '../data/fr02-login.csv');
const testCases: LoginTestCase[] = parse(fs.readFileSync(csvPath, 'utf-8'), {
  columns: true,
  skip_empty_lines: true,
  trim: false,
});

test.describe('FR-02: Login and Account Lockout (Data-Driven)', () => {
  for (const tc of testCases) {
    test(`${tc.tc_id} [${tc.type}]: ${tc.description}`, async ({ page }) => {
      await page.goto('/login');
      await page.locator('input').nth(0).fill(tc.email);
      await page.locator('input').nth(1).fill(tc.password);
      await page.locator('button[type="submit"]').click();

      if (tc.expected_outcome === 'success') {
        await expect(page).toHaveURL(`http://localhost:5173${tc.expected_url}`);
      } else if (tc.expected_outcome === 'error') {
        await expect(page.locator('.bg-red-100')).toContainText(tc.expected_text);
      } else {
        await expect(page).toHaveURL(/\/login/);
      }
    });
  }
});
