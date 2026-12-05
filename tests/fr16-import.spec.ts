import fs from 'fs';
import path from 'path';
import { test, expect } from '@playwright/test';
import { resetImportedProducts, resetUserLockout } from './helpers/sut-helper';

interface ImportTestCase {
  tc_id: string;
  type: string;
  description: string;
  fixture: string;
  expected_preview_rows: number;
  expected_outcome: 'imported' | 'disabled' | 'partial_or_error' | 'rejected';
  expected_message: string;
  expected_product_name: string;
}

const dataPath = path.resolve(__dirname, '../data/fr16-import.json');
const testCases: ImportTestCase[] = JSON.parse(fs.readFileSync(dataPath, 'utf-8'));

async function loginAsAdmin(page: import('@playwright/test').Page) {
  await page.goto('http://localhost:5174');
  await page.locator('form input').nth(0).fill('admin@eshop.com');
  await page.locator('form input').nth(1).fill('Admin123!');
  await page.getByRole('button', { name: /Đăng nhập|Sign In|Login/i }).click();
  await page.getByText('Sản phẩm', { exact: true }).click();
  await expect(page.getByRole('heading', { name: 'Quản lý Sản phẩm' })).toBeVisible();
}

test.describe('FR-16: Product Import from CSV', () => {
  test.beforeEach(() => {
    resetUserLockout('admin@eshop.com');
    resetImportedProducts();
  });

  for (const tc of testCases) {
    test(`${tc.tc_id} [${tc.type}]: ${tc.description}`, async ({ page }) => {
      await loginAsAdmin(page);

      const fileInput = page.locator('input[type="file"]');
      await expect(fileInput).toBeVisible();

      const fixturePath = path.resolve(__dirname, '../fixtures/csv', tc.fixture);
      await fileInput.setInputFiles(fixturePath);

      const importBtn = page.getByRole('button', { name: /Import \d+ sản phẩm/ });

      if (tc.expected_outcome === 'disabled') {
        await expect(importBtn).toBeDisabled();
        await expect(page.getByText(/Xem trước \(\d+ dòng\):/)).toBeHidden();
        return;
      }

      const previewRows = page.locator('.overflow-x-auto table tbody tr');
      await expect(previewRows).toHaveCount(tc.expected_preview_rows);
      await expect(importBtn).toBeEnabled();

      await importBtn.click();
      await expect(page.getByText(tc.expected_message)).toBeVisible();

      if (tc.expected_product_name) {
        const productTable = page.locator('table').last();
        await expect(productTable).toContainText(tc.expected_product_name);
      }
    });
  }

  test('FR16-UI-13 [positive]: Sample CSV template download link has valid data URI and filename', async ({ page }) => {
    await loginAsAdmin(page);
    const templateLink = page.getByRole('link', { name: /Tải file mẫu/i });
    await expect(templateLink).toBeVisible();
    await expect(templateLink).toHaveAttribute('download', 'template_import.csv');
    await expect(templateLink).toHaveAttribute('href', /data:text\/csv/);
  });

  test('FR16-UI-14 [positive]: Product list row count increases accurately after multi-row import', async ({ page }) => {
    await loginAsAdmin(page);
    const productRows = page.locator('table').last().locator('tbody tr');
    const initialCount = await productRows.count();

    const fixturePath = path.resolve(__dirname, '../fixtures/csv/valid-multi.csv');
    await page.locator('input[type="file"]').setInputFiles(fixturePath);
    await page.getByRole('button', { name: /Import 3 sản phẩm/ }).click();

    await expect(page.getByText('Import hoàn tất: 3/3 sản phẩm được thêm')).toBeVisible();
    await expect(productRows).toHaveCount(initialCount + 3);
  });
});
