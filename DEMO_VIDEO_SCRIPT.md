# Kịch bản quay video Demo — HW04 Automation Testing (bản demo trực tiếp)

**Sinh viên:** Phan Trung Tín — `23120372`  
**Feature demo:** `FR-02` — Login & Account Lockout  
**Thời lượng mục tiêu:** 6–7 phút  
**Phong cách:** vào thẳng demo, không giới thiệu bản thân, không giới thiệu repo.

> **Lưu ý compliance:** PDF HW04 yêu cầu video phải có bằng chứng tác giả (face-cam hoặc terminal chạy `whoami` + `hostname`). Nếu bạn không quay face-cam, chỉ cần chèn khoảng 3–5 giây quay terminal `whoami` + `hostname` ở đầu hoặc cuối video, không cần thuyết minh. Nếu đã có face-cam thì bỏ qua hoàn toàn.

---

## 1. Chuẩn bị trước khi quay

### 1.1. Khởi động SUT

**Terminal 1 — Backend**
```powershell
cd C:\HCMUS\hk7\Testing\HW2\eshop-sut\backend
node server.js
```
Kết quả mong đợi:
```text
Server is running on http://localhost:3001
```

**Terminal 2 — Frontend Web**
```powershell
cd C:\HCMUS\hk7\Testing\HW2\eshop-sut\frontend-web
npm run dev
```
Kết quả mong đợi:
```text
Local: http://localhost:5173/
```

### 1.2. Reset database

```powershell
cd C:\HCMUS\hk7\Testing\HW2\eshop-sut\backend
node database.js
cd C:\HCMUS\hk7\Testing\hw4
```

### 1.3. Mở sẵn

- VS Code: `tests/fr02-login.spec.ts`, `data/fr02-login.csv`
- Terminal tại `C:\HCMUS\hk7\Testing\hw4`, font 16–18pt
- Chrome tab `http://localhost:5173`
- GitHub Issues: `https://github.com/tinphan247/-KTPM-2026-HW04-Automation-Testing/issues`
- File Explorer mở `reports/`

### 1.4. Checklist

- [ ] Tắt thông báo
- [ ] Test micro
- [ ] `localhost:5173` đăng nhập được
- [ ] Chạy thử 1 test rồi reset DB:
  ```powershell
  npx playwright test tests/fr02-login.spec.ts --project=chromium -g "FR02-UI-01"
  ```

---

## 2. Timeline

| Thời gian | Nội dung |
|---|---|
| 0:00–0:35 | Mở spec + CSV, nói ngay đây là bộ test FR-02 |
| 0:35–1:25 | Data-driven, 15 test, 3 kiểu assertion |
| 1:25–2:05 | Lỗi AI đã sửa (`commit f4e90a7`) |
| 2:05–3:45 | Chạy Chromium |
| 3:45–4:55 | Chạy Firefox + WebKit (tua nhanh đoạn chờ) |
| 4:55–6:05 | Mở 3 HTML report |
| 6:05–6:45 | GitHub Issues + Bug Reports |
| 6:45–7:00 | Tổng kết ngắn |

---

## 3. Kịch bản chi tiết

### Cảnh 1 — Vào thẳng spec và data (0:00–0:35)

**Màn hình:** VS Code mở `tests/fr02-login.spec.ts`.

**Thao tác:**
1. Mở `tests/fr02-login.spec.ts`.
2. Chỉ đoạn đọc CSV và vòng lặp sinh test.
3. Mở `data/fr02-login.csv`, chỉ 12 dòng `FR02-UI-01` → `FR02-UI-12`.

**Lời thoại:**

> “Đây là bộ test FR-02 — Login và Account Lockout. Script đọc dữ liệu từ file CSV gồm 12 test case, mỗi dòng sinh ra một test. Ngoài ra em có 3 test edge là `FR02-UI-13`, `-14`, `-15`, nên tổng cộng FR-02 có 15 test. Dữ liệu nằm ngoài script, không hardcode, đúng yêu cầu data-driven.”

---

### Cảnh 2 — Data-driven và assertion (0:35–1:25)

**Màn hình:** VS Code, file spec.

**Thao tác:** Chỉ lần lượt:
- `parse(fs.readFileSync(csvPath, 'utf-8'), ...)`
- `for (const tc of testCases)`
- `await expect(page).toHaveURL(...)`
- `await expect(errorBox).toBeVisible()`
- `await expect(errorBox).toContainText(...)`
- `await expect(passwordInput).toHaveAttribute('type', 'password')`
- `const token = await page.evaluate(() => localStorage.getItem('token'))`

**Kết quả mong đợi:** 12 test data-driven + 3 test edge = 15 test; có 4 kiểu assertion.

**Lời thoại:**

> “Phần assertion em dùng nhiều kiểu khác nhau: kiểm tra URL bằng `toHaveURL`, kiểm tra text hiển thị bằng `toBeVisible` và `toContainText`, kiểm tra thuộc tính HTML bằng `toHaveAttribute`, và kiểm tra token trong `localStorage` bằng `page.evaluate`. Như vậy vượt yêu cầu tối thiểu 3 kiểu assertion. Ngoài 12 case trong CSV, 3 case edge kiểm tra khóa tài khoản sau 3 lần sai, password có bị mask không, và đăng nhập thành công có reset bộ đếm không.”

---

### Cảnh 3 — Lỗi AI đã sửa (1:25–2:05)

**Màn hình:** Terminal tại repo.

**Thao tác:**
```powershell
git show f4e90a7 -- tests/fr02-login.spec.ts
```

**Kết quả mong đợi:** Diff hiện:
- Xóa `input.nth(0)`, `input.nth(1)`, `button[type="submit"]`, `.bg-red-100`
- Thêm `resetUserLockout(...)` trong `beforeEach`
- Thêm locator theo label và `getByRole('button', { name: 'Sign In' })`
- Thêm assertion token `toBeTruthy()` / `toBeNull()`

**Lời thoại:**

> “Đây là một lỗi AI em đã sửa trong lúc review, commit `f4e90a7`. Ban đầu AI dùng locator theo vị trí `input.nth(0)` và class Tailwind `.bg-red-100`, rất dễ vỡ khi giao diện đổi thứ tự hoặc đổi màu. AI cũng không reset trạng thái khóa tài khoản giữa các test. Em đã đổi sang locator theo label, dùng `getByRole` cho nút Sign In, thêm `resetUserLockout` trong `beforeEach`, và thêm assertion token. Lý do AI sai là prompt chưa có DOM thật, model đoán giao diện và bỏ qua trạng thái database giữa các lần chạy.”

---

### Cảnh 4 — Chạy Chromium (2:05–3:45)

**Màn hình:** Terminal.

**Thao tác trước khi chạy:**
```powershell
cd C:\HCMUS\hk7\Testing\HW2\eshop-sut\backend
node database.js
cd C:\HCMUS\hk7\Testing\hw4
```

**Lệnh chạy:**
```powershell
node scripts/run-report.js fr02 chromium
```

**Kết quả mong đợi:**
```text
13 passed
2 failed
```
- `FR02-UI-13` fail: UI không hiện thông báo `bị khóa`, chỉ hiện lỗi chung.
- `FR02-UI-14` fail: password input là `type="text"` thay vì `password`.
- Exit code = 1 là đúng, vì đây là 2 bug thật.
- Tạo `reports/fr02-chromium/index.html`.

**Lời thoại:**

> “Em chạy FR-02 trên Chromium. Script chạy 15 test, khoảng 80 giây. Kết quả cuối là 13 pass và 2 fail. Hai test fail là FR02-UI-13 và FR02-UI-14. Đây không phải lỗi script mà là hai bug thật của SUT. FR02-UI-13 kiểm tra thông báo khóa tài khoản, nhưng giao diện đang nuốt lỗi 403 và chỉ hiện câu ‘Đăng nhập thất bại’ chung chung. FR02-UI-14 kiểm tra password phải có `type=password`, nhưng SUT đang để `type=text`, làm lộ mật khẩu. Em giữ nguyên failure để làm bằng chứng bug, không sửa assertion cho pass.”

---

### Cảnh 5 — Firefox và WebKit (3:45–4:55)

**Màn hình:** Terminal.

**Thao tác:**
```powershell
node scripts/run-report.js fr02 firefox
node scripts/run-report.js fr02 webkit
```

**Kết quả mong đợi:**
- Firefox: 15 test, **13 passed / 2 failed**, cùng 2 test.
- WebKit: 15 test, **13 passed / 2 failed**, cùng 2 test.
- Tạo `reports/fr02-firefox/` và `reports/fr02-webkit/`.

> **Ghi chú quay:** WebKit chạy lâu hơn, có thể tua nhanh 2x–4x đoạn chờ. Vẫn phải quay rõ lệnh bắt đầu và dòng tổng kết cuối.

**Lời thoại:**

> “Tiếp theo em chạy cùng bộ test trên Firefox. Kết quả vẫn là 13 pass, 2 fail, đúng cùng hai bug, chứng tỏ bug không phụ thuộc trình duyệt. Sau đó em chạy trên WebKit. WebKit chạy lâu hơn một chút, em tua nhanh phần chờ. Kết quả cuối vẫn là 13 pass và 2 fail. Như vậy FR-02 đã chạy đủ trên ba trình duyệt, đúng yêu cầu tối thiểu 3 browser run cho mỗi feature.”

---

### Cảnh 6 — Mở 3 HTML report (4:55–6:05)

**Màn hình:** Terminal + browser.

**Thao tác:**
```powershell
npx playwright show-report reports/fr02-chromium
```
Chỉ:
1. Banner: `Run by: 23120372 | Feature: FR02 | Browser: chromium` + timestamp.
2. Title tab: `Run by: 23120372 | Playwright Test Report`.
3. Test fail `FR02-UI-13` → error + screenshot.
4. Test fail `FR02-UI-14` → `Expected: "password"`, `Received: "text"`.
5. `Ctrl+C`, mở Firefox rồi WebKit:
   ```powershell
   npx playwright show-report reports/fr02-firefox
   npx playwright show-report reports/fr02-webkit
   ```

**Kết quả mong đợi:** cả 3 report đều có branding, timestamp, 15 test, 13 pass, 2 fail.

**Lời thoại:**

> “Đây là HTML report của Chromium. Trên đầu trang có banner `Run by: 23120372`, feature FR02, browser chromium và timestamp ISO. Title tab cũng có `Run by: 23120372`. Report có 15 test, 13 pass, 2 fail. Em mở FR02-UI-13, error là không tìm thấy text ‘bị khóa’, kèm screenshot giao diện chỉ hiện thông báo chung. Tiếp theo là FR02-UI-14, report ghi expected là `password` nhưng received là `text`. Em mở tiếp report Firefox và WebKit, cả hai đều có branding giống nhau và cùng 2 failure. Mỗi browser run có một report riêng, đúng yêu cầu.”

---

### Cảnh 7 — GitHub Issues và Bug Reports (6:05–6:45)

**Màn hình:** Browser + VS Code.

**Thao tác:**
1. Mở `Bug_Reports.md`, chỉ bảng 6 bug.
2. Mở GitHub Issues #1 và #2, chỉ screenshot trong issue.
3. Mở nhanh #3–#6.

**Lời thoại:**

> “Toàn bộ failure đã được log thành 6 GitHub Issue, mỗi issue có mô tả, test case fail trên cả ba trình duyệt và screenshot kèm theo. Ví dụ issue số 1 là lỗi UI nuốt thông báo khóa tài khoản, issue số 2 là password để `type=text`. Các issue còn lại là bug ở FR-09 và FR-16: boundary min_order, công thức phần trăm, CSV có dấu phẩy trong ngoặc kép, và giá âm.”

---

### Cảnh 8 — Tổng kết ngắn (6:45–7:00)

**Màn hình:** VS Code hoặc terminal.

**Lời thoại:**

> “Tóm lại, FR-02 có 15 test, chạy đủ Chromium, Firefox, WebKit, tạo 3 HTML report có branding, phát hiện 2 bug thật và đã log kèm screenshot. Toàn bộ bài làm gồm 43 test, 9 report và 6 bug. Em xin cảm ơn thầy cô đã theo dõi.”

---

## 4. Phương án dự phòng

| Tình huống | Cách xử lý |
|---|---|
| `localhost:5173` không lên | Kiểm tra terminal `npm run dev`, chạy lại; đảm bảo backend 3001 đang chạy |
| Fail nhiều hơn 2 | Chạy `node database.js` rồi chạy lại |
| Report không có banner | Phải chạy qua `node scripts/run-report.js`, không chạy `npx playwright test` trực tiếp |
| `show-report` báo port bận | `npx playwright show-report reports/fr02-chromium --port 9324` |
| WebKit quá lâu | Tua nhanh khi edit, vẫn giữ lệnh và kết quả cuối |

---

## 5. Sau khi quay

1. Upload YouTube **Unlisted**, title:
   ```text
   HW04 Automation Testing - 23120372 - Phan Trung Tín
   ```

2. Điền link vào `README.md` dòng 5 và `Main_Report.md` mục 8.

3. Cập nhật self-assessment:
   - Task 2: **15**
   - Agent Skills: **10** (nếu có video skill)
   - Total: **100**

4. Xuất lại PDF:
   ```powershell
   node scripts/md-to-pdf.js Main_Report.md
   ```

5. Commit + push:
   ```powershell
   git add README.md Main_Report.md Main_Report.pdf
   git commit -m "docs: add demo video link and final self-assessment"
   git push origin main
   ```

6. Đóng ZIP:
   ```text
   23120372_HW04_AI_Automation_100.zip
   ```
