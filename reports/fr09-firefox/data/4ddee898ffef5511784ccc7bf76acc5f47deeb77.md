# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: fr09-coupons.spec.ts >> FR-09: Discount Coupons >> FR09-UI-08 [edge]: Order total exactly equal to min_order_amount (500000) is accepted
- Location: tests\fr09-coupons.spec.ts:32:5

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByText('Áp dụng thành công')
Expected: visible
Timeout: 7000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" getByText('Áp dụng thành công') with timeout 7000ms
  - waiting for getByText('Áp dụng thành công')

```

```yaml
- banner:
  - link "EShop":
    - /url: /
  - navigation:
    - link "Giỏ hàng":
      - /url: /cart
    - link "Đăng nhập":
      - /url: /login
    - link "Đăng ký":
      - /url: /register
- main:
  - heading "Xác Nhận Đơn Hàng" [level=2]
  - heading "Sản phẩm:" [level=3]
  - list
  - text: "Tổng tiền thanh toán (VND):"
  - spinbutton: "500000"
  - text: Mã Giảm Giá
  - textbox "Nhập mã giảm giá...": BIGBUY
  - button "Áp dụng"
  - paragraph: Đơn hàng chưa đủ giá trị tối thiểu 500,000 ₫ để áp dụng mã này
  - text: "Tổng thanh toán: 500,000 ₫"
  - button "Xác Nhận Thanh Toán"
- contentinfo: © 2026 EShop SUT. Dành cho mục đích kiểm thử.
```

# Test source

```ts
  1   | import fs from 'fs';
  2   | import path from 'path';
  3   | import { test, expect } from '@playwright/test';
  4   | import { resetCouponUsage, resetUserLockout } from './helpers/sut-helper';
  5   | 
  6   | interface CouponTestCase {
  7   |   tc_id: string;
  8   |   type: string;
  9   |   description: string;
  10  |   code: string;
  11  |   order_total: number;
  12  |   expected_outcome: 'success' | 'error' | 'disabled';
  13  |   expected_message: string;
  14  |   expected_discount_text: string;
  15  |   expected_final_text: string;
  16  | }
  17  | 
  18  | const dataPath = path.resolve(__dirname, '../data/fr09-coupons.json');
  19  | const testCases: CouponTestCase[] = JSON.parse(fs.readFileSync(dataPath, 'utf-8'));
  20  | 
  21  | function toLocaleNumberRegex(numStr: string): RegExp {
  22  |   return new RegExp(numStr.replace(/,/g, '[.,]'));
  23  | }
  24  | 
  25  | test.describe('FR-09: Discount Coupons', () => {
  26  |   test.beforeEach(() => {
  27  |     resetCouponUsage();
  28  |     resetUserLockout('test@eshop.com');
  29  |   });
  30  | 
  31  |   for (const tc of testCases) {
  32  |     test(`${tc.tc_id} [${tc.type}]: ${tc.description}`, async ({ page }) => {
  33  |       await page.goto('/checkout');
  34  |       await expect(page).toHaveURL(/\/checkout/);
  35  | 
  36  |       const totalInput = page.locator('input[type="number"]');
  37  |       const couponInput = page.getByPlaceholder('Nhập mã giảm giá...');
  38  |       const applyBtn = page.getByRole('button', { name: 'Áp dụng' });
  39  |       const checkoutBtn = page.getByRole('button', { name: 'Xác Nhận Thanh Toán' });
  40  | 
  41  |       await expect(totalInput).toBeVisible();
  42  |       await expect(checkoutBtn).toBeEnabled();
  43  | 
  44  |       await totalInput.fill(String(tc.order_total));
  45  |       await couponInput.fill(tc.code);
  46  | 
  47  |       if (tc.expected_outcome === 'disabled') {
  48  |         await expect(applyBtn).toBeDisabled();
  49  |         return;
  50  |       }
  51  | 
  52  |       await expect(applyBtn).toBeEnabled();
  53  |       await applyBtn.click();
  54  | 
  55  |       if (tc.expected_outcome === 'success') {
  56  |         const summaryHeading = page.getByText(/Tổng thanh toán:/);
> 57  |         await expect(page.getByText(tc.expected_message)).toBeVisible();
      |                                                           ^ Error: expect(locator).toBeVisible() failed
  58  |         await expect(page.getByText(/Tiết kiệm:/)).toContainText(
  59  |           toLocaleNumberRegex(tc.expected_discount_text)
  60  |         );
  61  |         await expect(page.getByText(/Thành tiền:/)).toContainText(
  62  |           toLocaleNumberRegex(tc.expected_final_text)
  63  |         );
  64  |         await expect(summaryHeading).toContainText(
  65  |           toLocaleNumberRegex(tc.expected_final_text)
  66  |         );
  67  |       } else {
  68  |         const errorMsg = page.getByText(new RegExp(tc.expected_message, 'i'));
  69  |         await expect(errorMsg).toBeVisible({ timeout: 5000 });
  70  |         await expect(page.getByText(/Tiết kiệm:/)).toBeHidden();
  71  |       }
  72  |     });
  73  |   }
  74  | 
  75  |   test('FR09-UI-13 [edge]: Changing order total resets applied coupon result', async ({ page }) => {
  76  |     await page.goto('/checkout');
  77  |     const totalInput = page.locator('input[type="number"]');
  78  |     const couponInput = page.getByPlaceholder('Nhập mã giảm giá...');
  79  |     const applyBtn = page.getByRole('button', { name: 'Áp dụng' });
  80  | 
  81  |     await totalInput.fill('600000');
  82  |     await couponInput.fill('BIGBUY');
  83  |     await applyBtn.click();
  84  |     await expect(page.getByText('Áp dụng thành công')).toBeVisible();
  85  | 
  86  |     await totalInput.fill('700000');
  87  |     await expect(page.getByText('Áp dụng thành công')).toBeHidden();
  88  |     await expect(page.getByText(/Tổng thanh toán:/)).toContainText(/700[.,]000/);
  89  |   });
  90  | 
  91  |   test('FR09-UI-14 [edge]: Coupon usage limit blocks second use by same logged-in user', async ({ page }) => {
  92  |     // 1. Login as test@eshop.com
  93  |     await page.goto('/login');
  94  |     await page.locator('form div').filter({ hasText: 'Username' }).locator('input').fill('test@eshop.com');
  95  |     await page.locator('form div').filter({ hasText: 'Mật khẩu' }).locator('input').fill('Test1234!');
  96  |     await page.getByRole('button', { name: 'Sign In' }).click();
  97  |     await expect(page).toHaveURL('http://localhost:5173/');
  98  | 
  99  |     // 2. Add a product and go to checkout
  100 |     await page.getByRole('button', { name: /Thêm vào giỏ/i }).first().click();
  101 |     await page.getByRole('link', { name: /Giỏ hàng/i }).click();
  102 |     await page.getByRole('button', { name: /Thanh toán/i }).click();
  103 |     await expect(page).toHaveURL(/\/checkout/);
  104 | 
  105 |     // 3. Apply BIGBUY and checkout
  106 |     await page.getByPlaceholder('Nhập mã giảm giá...').fill('BIGBUY');
  107 |     await page.getByRole('button', { name: 'Áp dụng' }).click();
  108 |     await expect(page.getByText('Áp dụng thành công')).toBeVisible();
  109 |     await page.getByRole('button', { name: 'Xác Nhận Thanh Toán' }).click();
  110 |     await expect(page.getByText('Thanh toán thành công!')).toBeVisible();
  111 | 
  112 |     // 4. Return to checkout and try BIGBUY again -> blocked by max_uses_per_user=1
  113 |     await page.getByRole('button', { name: 'Quay lại trang chủ' }).click();
  114 |     await page.getByRole('link', { name: /Giỏ hàng/i }).click();
  115 |     await page.goto('/checkout');
  116 |     await page.locator('input[type="number"]').fill('600000');
  117 |     await page.getByPlaceholder('Nhập mã giảm giá...').fill('BIGBUY');
  118 |     await page.getByRole('button', { name: 'Áp dụng' }).click();
  119 |     await expect(page.getByText(/đã đạt giới hạn/i)).toBeVisible();
  120 |   });
  121 | });
  122 | 
```