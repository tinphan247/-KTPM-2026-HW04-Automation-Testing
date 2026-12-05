import fs from 'fs';
import path from 'path';
import { test, expect } from '@playwright/test';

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

test.describe('FR-16: Product Import from CSV (Data-Driven)', () => {
  for (const tc of testCases) {
    test(`${tc.tc_id} [${tc.type}]: ${tc.description}`, async ({ page }) => {
      await page.goto('http://localhost:5174');
      await page.locator('input').nth(0).fill('admin@eshop.com');
      await page.locator('input').nth(1).fill('Admin123!');
      await page.locator('button[type="submit"]').click();
      await page.locator('li', { hasText: 'Sản phẩm' }).click();

      const fixturePath = path.resolve(__dirname, '../fixtures/csv', tc.fixture);
      await page.locator('input[type="file"]').setInputFiles(fixturePath);

      const importBtn = page.locator('button', { hasText: /Import/ });
      if (tc.expected_outcome === 'disabled') {
        await expect(importBtn).toBeDisabled();
        return;
      }

      await importBtn.click();
      await expect(page.locator('body')).toContainText(tc.expected_message);
    });
  }
});
