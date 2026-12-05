import { test, expect } from '@playwright/test';

test.describe('FR-02: Login and Account Lockout (Initial)', () => {
  test('FR02-UI-01: Valid user login redirects to home', async ({ page }) => {
    await page.goto('/login');
    await page.locator('input').nth(0).fill('test@eshop.com');
    await page.locator('input').nth(1).fill('Test1234!');
    await page.locator('button[type="submit"]').click();
    await expect(page).toHaveURL('http://localhost:5173/');
  });

  test('FR02-UI-02: Invalid password shows error message', async ({ page }) => {
    await page.goto('/login');
    await page.locator('input').nth(0).fill('test@eshop.com');
    await page.locator('input').nth(1).fill('WrongPass!');
    await page.locator('button[type="submit"]').click();
    await expect(page.locator('.bg-red-100')).toBeVisible();
  });
});
