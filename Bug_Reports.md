# Bug Reports — HW04 Automation Testing (EShop SUT)

**Student:** Phan Trung Tín (`23120372`)  
**SUT:** EShop (`https://github.com/ttbhanh/eshop-sut`)  
**Repository & Issues:** https://github.com/tinphan247/-KTPM-2026-HW04-Automation-Testing/issues  

All 6 defects below were detected by failing Playwright assertions consistently across **Chromium, Firefox, and WebKit** and verified against the SUT source code.

---

## Summary Table

| Bug ID | Title | Feature | Severity | Browsers | Failing TC | Screenshot | GitHub Issue |
|---|---|---|---|---|---|---|---|
| `BUG-FR02-01` | Login UI swallows HTTP 403 lockout message and shows generic error | FR-02 | High | Chromium, Firefox, WebKit | `FR02-UI-13` | [BUG-FR02-01.png](screenshots/BUG-FR02-01.png) | [#1](https://github.com/tinphan247/-KTPM-2026-HW04-Automation-Testing/issues/1) |
| `BUG-FR02-02` | Password input field uses `type="text"` instead of `type="password"` | FR-02 | High (Security) | Chromium, Firefox, WebKit | `FR02-UI-14` | [BUG-FR02-02.png](screenshots/BUG-FR02-02.png) | [#2](https://github.com/tinphan247/-KTPM-2026-HW04-Automation-Testing/issues/2) |
| `BUG-FR09-01` | Exact `min_order_amount` boundary (500,000 VND) fails and hangs request | FR-09 | High | Chromium, Firefox, WebKit | `FR09-UI-08` | [BUG-FR09-01.png](screenshots/BUG-FR09-01.png) | [#3](https://github.com/tinphan247/-KTPM-2026-HW04-Automation-Testing/issues/3) |
| `BUG-FR09-02` | Percent coupon calculation uses `(1 - discount_value)` instead of `(discount_value / 100)` | FR-09 | Critical | Chromium, Firefox, WebKit | `FR09-UI-10` | [BUG-FR09-02.png](screenshots/BUG-FR09-02.png) | [#4](https://github.com/tinphan247/-KTPM-2026-HW04-Automation-Testing/issues/4) |
| `BUG-FR16-01` | Naive CSV `split(",")` corrupts RFC 4180 quoted commas in product import | FR-16 | Medium | Chromium, Firefox, WebKit | `FR16-UI-11` | [BUG-FR16-01.png](screenshots/BUG-FR16-01.png) | [#5](https://github.com/tinphan247/-KTPM-2026-HW04-Automation-Testing/issues/5) |
| `BUG-FR16-02` | CSV product import accepts negative prices without validation | FR-16 | High | Chromium, Firefox, WebKit | `FR16-UI-12` | [BUG-FR16-02.png](screenshots/BUG-FR16-02.png) | [#6](https://github.com/tinphan247/-KTPM-2026-HW04-Automation-Testing/issues/6) |

---

## Detailed Defect Descriptions

### `BUG-FR02-01`: Login UI swallows HTTP 403 account lockout message
- **GitHub Issue:** [#1](https://github.com/tinphan247/-KTPM-2026-HW04-Automation-Testing/issues/1)
- **Preconditions:** Clean `test@eshop.com` account (`login_attempts = 0`).
- **Steps:** Submit invalid password 3 times on `/login`, then submit valid credentials (`test@eshop.com` / `Test1234!`).
- **Expected:** UI displays the backend 403 lockout message (`Tài khoản đã bị khóa. Vui lòng thử lại sau.`).
- **Actual:** `Login.jsx` catches all errors and displays `Đăng nhập thất bại. Vui lòng kiểm tra lại.` (and `server.js` also increments `login_attempts` by `+2`, locking on attempt 2).
- **Evidence:** `screenshots/BUG-FR02-01.png`

### `BUG-FR02-02`: Password input field exposes plaintext (`type="text"`)
- **GitHub Issue:** [#2](https://github.com/tinphan247/-KTPM-2026-HW04-Automation-Testing/issues/2)
- **Steps:** Open `/login` and inspect the password `<input>` element.
- **Expected:** `<input type="password" ...>` so characters are masked.
- **Actual:** `frontend-web/src/pages/Login.jsx` line 40 renders `<input type="text" ...>`.
- **Evidence:** `screenshots/BUG-FR02-02.png`

### `BUG-FR09-01`: Exact `min_order_amount` boundary (`500,000`) fails and hangs
- **GitHub Issue:** [#3](https://github.com/tinphan247/-KTPM-2026-HW04-Automation-Testing/issues/3)
- **Steps:** Open `/checkout`, enter `500000` for order total, enter `BIGBUY` (min order `500,000`), click `Áp dụng`.
- **Expected:** Coupon applies (`50,000 ₫` discount, `450,000 ₫` final).
- **Actual:** `backend/server.js` checks `total_amount > coupon.min_order_amount` without `>=` and has no `else` branch, leaving the HTTP request pending indefinitely.
- **Evidence:** `screenshots/BUG-FR09-01.png`

### `BUG-FR09-02`: Percent coupon `SAVE10` produces negative discount (`-9,000,000 ₫`)
- **GitHub Issue:** [#4](https://github.com/tinphan247/-KTPM-2026-HW04-Automation-Testing/issues/4)
- **Steps:** Open `/checkout`, enter `1000000` for order total, enter `SAVE10` (`type = 'percent'`, `discount_value = 10`), click `Áp dụng`.
- **Expected:** `Tiết kiệm: 100,000 ₫`, `Thành tiền: 900,000 ₫`.
- **Actual:** `Tiết kiệm: -9,000,000 ₫`, `Thành tiền: 10,000,000 ₫` because `server.js` computes `total_amount * (1 - coupon.discount_value)`.
- **Evidence:** `screenshots/BUG-FR09-02.png`

### `BUG-FR16-01`: Naive CSV `split(",")` corrupts RFC 4180 quoted commas
- **GitHub Issue:** [#5](https://github.com/tinphan247/-KTPM-2026-HW04-Automation-Testing/issues/5)
- **Steps:** Login to admin (`http://localhost:5174`), go to `Sản phẩm`, upload `fixtures/csv/quoted-comma.csv` containing `"Laptop Gaming, 16GB RAM"`.
- **Expected:** Product imported with full name `Laptop Gaming, 16GB RAM`.
- **Actual:** `App.jsx` splits by `,`, truncating name to `"Laptop Gaming` and shifting `16GB RAM"` into the price column.
- **Evidence:** `screenshots/BUG-FR16-01.png`

### `BUG-FR16-02`: CSV product import accepts negative prices
- **GitHub Issue:** [#6](https://github.com/tinphan247/-KTPM-2026-HW04-Automation-Testing/issues/6)
- **Steps:** Upload `fixtures/csv/negative-price.csv` (`price = -50000`) and click `Import 1 sản phẩm`.
- **Expected:** Import rejects negative price (`Import hoàn tất: 0/1` with validation error).
- **Actual:** Backend inserts the product with `-50000` (`Import hoàn tất: 1/1 sản phẩm được thêm`).
- **Evidence:** `screenshots/BUG-FR16-02.png`
