import fs from 'fs';
import path from 'path';
import { parse } from 'csv-parse/sync';
import { test, expect } from '@playwright/test';
import { resetUserLockout } from './helpers/sut-helper';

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

test.describe('FR-02: Login and Account Lockout', () => {
  test.beforeEach(() => {
    resetUserLockout('test@eshop.com');
    resetUserLockout('admin@eshop.com');
  });

  for (const tc of testCases) {
    test(`${tc.tc_id} [${tc.type}]: ${tc.description}`, async ({ page }) => {
      await page.goto('/login');

      const emailInput = page.locator('form div').filter({ hasText: 'Username' }).locator('input');
      const passwordInput = page.locator('form div').filter({ hasText: 'Mật khẩu' }).locator('input');
      const submitBtn = page.getByRole('button', { name: 'Sign In' });

      await expect(emailInput).toBeVisible();
      await expect(submitBtn).toBeEnabled();

      await emailInput.fill(tc.email);
      await passwordInput.fill(tc.password);
      await submitBtn.click();

      if (tc.expected_outcome === 'success') {
        await expect(page).toHaveURL(`http://localhost:5173${tc.expected_url}`);
        const token = await page.evaluate(() => localStorage.getItem('token'));
        expect(token).toBeTruthy();
      } else if (tc.expected_outcome === 'error') {
        const errorBox = page.getByText(tc.expected_text);
        await expect(errorBox).toBeVisible();
        await expect(errorBox).toContainText(tc.expected_text);
        await expect(page).toHaveURL(/\/login/);
        const token = await page.evaluate(() => localStorage.getItem('token'));
        expect(token).toBeNull();
      } else {
        await expect(emailInput).toHaveAttribute('required', '');
        await expect(passwordInput).toHaveAttribute('required', '');
        await expect(page).toHaveURL(/\/login/);
      }
    });
  }
});
