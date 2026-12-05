import { test, expect } from '@playwright/test';

test.describe('FR-09: Discount Coupons (Initial)', () => {
  test('FR09-UI-01: Apply valid fixed coupon BIGBUY', async ({ page }) => {
    await page.goto('/checkout');
    await page.locator('input[type="number"]').fill('600000');
    await page.locator('input[type="text"]').fill('BIGBUY');
    await page.locator('button.bg-orange-500').click();
    await expect(page.locator('.text-green-700')).toBeVisible();
  });

  test('FR09-UI-02: Apply invalid coupon shows error', async ({ page }) => {
    await page.goto('/checkout');
    await page.locator('input[type="number"]').fill('600000');
    await page.locator('input[type="text"]').fill('INVALIDCODE');
    await page.locator('button.bg-orange-500').click();
    await expect(page.locator('.text-red-600')).toBeVisible();
  });
});
