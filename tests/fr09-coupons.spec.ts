import fs from 'fs';
import path from 'path';
import { test, expect } from '@playwright/test';

interface CouponTestCase {
  tc_id: string;
  type: string;
  description: string;
  code: string;
  order_total: number;
  expected_outcome: 'success' | 'error' | 'disabled';
  expected_message: string;
  expected_discount_text: string;
  expected_final_text: string;
}

const dataPath = path.resolve(__dirname, '../data/fr09-coupons.json');
const testCases: CouponTestCase[] = JSON.parse(fs.readFileSync(dataPath, 'utf-8'));

test.describe('FR-09: Discount Coupons (Data-Driven)', () => {
  for (const tc of testCases) {
    test(`${tc.tc_id} [${tc.type}]: ${tc.description}`, async ({ page }) => {
      await page.goto('/checkout');
      await page.locator('input[type="number"]').fill(String(tc.order_total));
      await page.locator('input[type="text"]').fill(tc.code);

      const applyBtn = page.locator('button.bg-orange-500');
      if (tc.expected_outcome === 'disabled') {
        await expect(applyBtn).toBeDisabled();
        return;
      }

      await applyBtn.click();
      if (tc.expected_outcome === 'success') {
        await expect(page.locator('.text-green-700')).toContainText(tc.expected_message);
      } else {
        await expect(page.locator('.text-red-600').last()).toContainText(tc.expected_message);
      }
    });
  }
});
