import path from 'path';
import { test, expect } from '@playwright/test';

test.describe('FR-16: Product Import from CSV (Initial)', () => {
  test('FR16-UI-01: Admin uploads valid single-product CSV', async ({ page }) => {
    await page.goto('http://localhost:5174');
    await page.locator('input').nth(0).fill('admin@eshop.com');
    await page.locator('input').nth(1).fill('Admin123!');
    await page.locator('button[type="submit"]').click();
    await page.locator('li', { hasText: 'Sản phẩm' }).click();

    await page.locator('input[type="file"]').setInputFiles(
      path.resolve(__dirname, '../fixtures/csv/valid-single.csv')
    );
    await page.locator('button', { hasText: /Import/ }).click();
    await expect(page.locator('body')).toContainText('Import hoàn tất');
  });
});
