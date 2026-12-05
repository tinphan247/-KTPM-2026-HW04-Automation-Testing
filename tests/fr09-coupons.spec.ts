import fs from 'fs';
import path from 'path';
import { test, expect } from '@playwright/test';
import { resetCouponUsage, resetUserLockout } from './helpers/sut-helper';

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

function toLocaleNumberRegex(numStr: string): RegExp {
  return new RegExp(numStr.replace(/,/g, '[.,]'));
}

test.describe('FR-09: Discount Coupons', () => {
  test.beforeEach(() => {
    resetCouponUsage();
    resetUserLockout('test@eshop.com');
  });

  for (const tc of testCases) {
    test(`${tc.tc_id} [${tc.type}]: ${tc.description}`, async ({ page }) => {
      await page.goto('/checkout');
      await expect(page).toHaveURL(/\/checkout/);

      const totalInput = page.locator('input[type="number"]');
      const couponInput = page.getByPlaceholder('Nhập mã giảm giá...');
      const applyBtn = page.getByRole('button', { name: 'Áp dụng' });
      const checkoutBtn = page.getByRole('button', { name: 'Xác Nhận Thanh Toán' });

      await expect(totalInput).toBeVisible();
      await expect(checkoutBtn).toBeEnabled();

      await totalInput.fill(String(tc.order_total));
      await couponInput.fill(tc.code);

      if (tc.expected_outcome === 'disabled') {
        await expect(applyBtn).toBeDisabled();
        return;
      }

      await expect(applyBtn).toBeEnabled();
      await applyBtn.click();

      if (tc.expected_outcome === 'success') {
        const summaryHeading = page.getByText(/Tổng thanh toán:/);
        await expect(page.getByText(tc.expected_message)).toBeVisible();
        await expect(page.getByText(/Tiết kiệm:/)).toContainText(
          toLocaleNumberRegex(tc.expected_discount_text)
        );
        await expect(page.getByText(/Thành tiền:/)).toContainText(
          toLocaleNumberRegex(tc.expected_final_text)
        );
        await expect(summaryHeading).toContainText(
          toLocaleNumberRegex(tc.expected_final_text)
        );
      } else {
        const errorMsg = page.getByText(new RegExp(tc.expected_message, 'i'));
        await expect(errorMsg).toBeVisible({ timeout: 5000 });
        await expect(page.getByText(/Tiết kiệm:/)).toBeHidden();
      }
    });
  }
});
