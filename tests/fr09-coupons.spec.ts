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

  test('FR09-UI-13 [edge]: Changing order total resets applied coupon result', async ({ page }) => {
    await page.goto('/checkout');
    const totalInput = page.locator('input[type="number"]');
    const couponInput = page.getByPlaceholder('Nhập mã giảm giá...');
    const applyBtn = page.getByRole('button', { name: 'Áp dụng' });

    await totalInput.fill('600000');
    await couponInput.fill('BIGBUY');
    await applyBtn.click();
    await expect(page.getByText('Áp dụng thành công')).toBeVisible();

    await totalInput.fill('700000');
    await expect(page.getByText('Áp dụng thành công')).toBeHidden();
    await expect(page.getByText(/Tổng thanh toán:/)).toContainText(/700[.,]000/);
  });

  test('FR09-UI-14 [edge]: Coupon usage limit blocks second use by same logged-in user', async ({ page }) => {
    // 1. Login as test@eshop.com
    await page.goto('/login');
    await page.locator('form div').filter({ hasText: 'Username' }).locator('input').fill('test@eshop.com');
    await page.locator('form div').filter({ hasText: 'Mật khẩu' }).locator('input').fill('Test1234!');
    await page.getByRole('button', { name: 'Sign In' }).click();
    await expect(page).toHaveURL('http://localhost:5173/');

    // 2. Add a product and go to checkout
    await page.getByRole('button', { name: /Thêm vào giỏ/i }).first().click();
    await page.getByRole('link', { name: /Giỏ hàng/i }).click();
    await page.getByRole('button', { name: /Thanh toán/i }).click();
    await expect(page).toHaveURL(/\/checkout/);

    // 3. Apply BIGBUY and checkout
    await page.getByPlaceholder('Nhập mã giảm giá...').fill('BIGBUY');
    await page.getByRole('button', { name: 'Áp dụng' }).click();
    await expect(page.getByText('Áp dụng thành công')).toBeVisible();
    await page.getByRole('button', { name: 'Xác Nhận Thanh Toán' }).click();
    await expect(page.getByText('Thanh toán thành công!')).toBeVisible();

    // 4. Return to checkout and try BIGBUY again -> blocked by max_uses_per_user=1
    await page.getByRole('button', { name: 'Quay lại trang chủ' }).click();
    await page.getByRole('link', { name: /Giỏ hàng/i }).click();
    await page.goto('/checkout');
    await page.locator('input[type="number"]').fill('600000');
    await page.getByPlaceholder('Nhập mã giảm giá...').fill('BIGBUY');
    await page.getByRole('button', { name: 'Áp dụng' }).click();
    await expect(page.getByText(/đã đạt giới hạn/i)).toBeVisible();
  });
});
