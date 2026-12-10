# Kịch bản quay video Demo — HW04 Automation Testing

**Sinh viên:** Phan Trung Tín — `23120372`  
**Repo:** https://github.com/tinphan247/-KTPM-2026-HW04-Automation-Testing  
**SUT:** EShop (`C:\HCMUS\hk7\Testing\HW2\eshop-sut`)  
**Feature chọn để demo:** `FR-02` — Login & Account Lockout  
**Thời lượng mục tiêu:** 8–9 phút (yêu cầu tối thiểu 5 phút)

---

## 0. Trạng thái repo trước khi quay

Đã kiểm tra repo mới nhất (`main` = commit `4559715`):

| Hạng mục | Trạng thái |
|---|---|
| 3 spec Playwright (`FR-02`, `FR-09`, `FR-16`) | ✅ Có |
| 43 test case, data-driven `.csv` / `.json` | ✅ Có |
| 9 HTML report (3 feature × 3 browser), có `Run by: 23120372` + timestamp | ✅ Có |
| 6 bug + 6 GitHub Issues (#1–#6) | ✅ Có |
| Screenshot cho 6 issue | ✅ Đã khôi phục và push (`4559715`) |
| AI Audit + AI Critique + PDF | ✅ Có |
| Main Report + PDF, Bug Reports + PDF, README | ✅ Có |
| Git commit log (12 commit đổi test script) | ✅ Có |
| Agent Skill | ✅ Có |
| **Video demo Task 2** | ❌ Chưa quay |
| **Video Agent Skill** | ❌ Chưa quay |
| Link YouTube trong README / Main Report | ❌ Chưa điền |
| File ZIP nộp Moodle | ❌ Chưa đóng gói |

> Kết luận: **không chỉ còn mỗi video**. Còn 2 video, điền link, cập nhật self-assessment, xuất lại PDF và đóng ZIP. Phần kỹ thuật thì đã đầy đủ.

---

## 1. Thông số video

- Nền tảng: **YouTube, chế độ Unlisted**
- Độ phân giải: 1080p, 30 fps
- Ngôn ngữ: **tiếng Việt**, thuyết minh bằng giọng thật
- Thời lượng: **8–9 phút** (an toàn hơn mức tối thiểu 5 phút)
- Bắt buộc thể hiện tác giả: **face-cam** hoặc **terminal chạy `whoami` + `hostname`**
- Bắt buộc trình diễn:
  1. Một automation script chạy end-to-end
  2. Chạy đa trình duyệt (Chromium / Firefox / WebKit)
  3. Mở HTML report có `Run by: 23120372`
  4. Thuyết minh **ít nhất một lỗi AI đã được sửa trong lúc review**
- Không cắt ghép làm mất tính liên tục của phần chạy test; chỉ được tua nhanh (speed up) đoạn chờ.

---

## 2. Chuẩn bị trước khi bấm Record

### 2.1. Khởi động SUT

Mở **3 terminal riêng**:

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

**Terminal 3 — Frontend Admin** (chỉ cần nếu demo FR-16; video này demo FR-02 nên có thể bỏ qua)
```powershell
cd C:\HCMUS\hk7\Testing\HW2\eshop-sut\frontend-admin
npm run dev
```
Kết quả mong đợi:
```text
Local: http://localhost:5174/
```

### 2.2. Reset database về trạng thái sạch

```powershell
cd C:\HCMUS\hk7\Testing\HW2\eshop-sut\backend
node database.js
cd C:\HCMUS\hk7\Testing\hw4
```

### 2.3. Mở sẵn các cửa sổ

1. **VS Code** tại `C:\HCMUS\hk7\Testing\hw4`
   - `tests/fr02-login.spec.ts`
   - `data/fr02-login.csv`
   - `playwright.config.ts`
2. **Terminal** tại repo, font 16–18pt, cửa sổ đủ rộng
3. **Chrome/Edge** với các tab:
   - `http://localhost:5173`
   - `https://github.com/tinphan247/-KTPM-2026-HW04-Automation-Testing`
   - `https://github.com/tinphan247/-KTPM-2026-HW04-Automation-Testing/issues`
4. **File Explorer** mở thư mục `reports` để thấy 9 folder report

### 2.4. Checklist trước khi quay

- [ ] Tắt thông báo Windows / Zalo / Messenger
- [ ] Ẩn các tab cá nhân không liên quan
- [ ] Kiểm tra micro, test 10 giây
- [ ] Kiểm tra `whoami` và `hostname` chạy được
- [ ] Kiểm tra `http://localhost:5173` đăng nhập được bằng `test@eshop.com / Test1234!`
- [ ] Chạy thử nhanh 1 test FR-02 để chắc SUT ổn:
  ```powershell
  npx playwright test tests/fr02-login.spec.ts --project=chromium -g "FR02-UI-01"
  ```
- [ ] Sau khi chạy thử, reset DB lại:
  ```powershell
  cd C:\HCMUS\hk7\Testing\HW2\eshop-sut\backend
  node database.js
  cd C:\HCMUS\hk7\Testing\hw4
  ```

---

## 3. Timeline tổng

| Thời gian | Nội dung |
|---|---|
| 0:00–0:35 | Mở đầu + xác nhận tác giả bằng `whoami`, `hostname` |
| 0:35–1:25 | Giới thiệu repo, 3 feature, 43 test, 9 report |
| 1:25–2:35 | Giải thích data-driven + 3 kiểu assertion |
| 2:35–3:45 | Thuyết minh một lỗi AI đã sửa (`commit f4e90a7`) |
| 3:45–5:35 | Chạy FR-02 trên Chromium |
| 5:35–6:50 | Chạy FR-02 trên Firefox và WebKit (tua nhanh đoạn chờ) |
| 6:50–8:00 | Mở 3 HTML report, chỉ `Run by: 23120372`, failure, screenshot |
| 8:00–8:45 | Mở GitHub Issues #1–#6 + Bug Reports |
| 8:45–9:15 | Tổng kết, cảm ơn |

---

## 4. Kịch bản chi tiết

### Cảnh 1 — Mở đầu và xác nhận tác giả (0:00–0:35)

**Màn hình:** Terminal tại `C:\HCMUS\hk7\Testing\hw4`, toàn màn hình.

**Thao tác:**
```powershell
whoami
hostname
git remote -v
```

**Kết quả mong đợi:**
```text
desktop-xxxxx\admin
DESKTOP-XXXXX
origin  https://github.com/tinphan247/-KTPM-2026-HW04-Automation-Testing (fetch)
origin  https://github.com/tinphan247/-KTPM-2026-HW04-Automation-Testing (push)
```

**Lời thoại:**

> “Xin chào thầy cô, em là Phan Trung Tín, MSSV 23120372. Đây là video demo cho bài HW04 Automation Testing. Để xác nhận tác giả, em chạy `whoami` và `hostname` trên chính máy đang thực hiện bài. Kết quả cho thấy tài khoản Windows và tên máy của em. Repo bài làm là `github.com/tinphan247/-KTPM-2026-HW04-Automation-Testing`. Trong video này em sẽ demo feature FR-02 là Login và Account Lockout, chạy trên cả Chromium, Firefox và WebKit.”

---

### Cảnh 2 — Giới thiệu repo và phạm vi bài làm (0:35–1:25)

**Màn hình:** VS Code + terminal.

**Thao tác:**
```powershell
git log --oneline -12
dir tests
dir data
dir reports
```
Sau đó mở nhanh `README.md`, chỉ bảng self-assessment và bảng test summary.

**Kết quả mong đợi:**
- Log có ít nhất 12 commit đổi test script.
- `tests/` có 3 file: `fr02-login.spec.ts`, `fr09-coupons.spec.ts`, `fr16-import.spec.ts`.
- `data/` có `fr02-login.csv`, `fr09-coupons.json`, `fr16-import.json`.
- `reports/` có đúng 9 folder:
  `fr02-chromium`, `fr02-firefox`, `fr02-webkit`, `fr09-*`, `fr16-*`.
- README ghi 3 feature, 43 test case, 9 browser run, 6 bug.

**Lời thoại:**

> “Bài làm chọn đúng 3 feature đã chọn ở HW02: FR-02 Login và khóa tài khoản, FR-09 Mã giảm giá, FR-16 Import sản phẩm từ CSV. Tổng cộng em có 43 test case: FR-02 có 15, FR-09 có 14, FR-16 có 14. Mỗi feature chạy trên 3 trình duyệt nên có 9 browser run và 9 HTML report tương ứng. Trong 129 lượt chạy, có 111 lượt pass và 18 lượt fail. 18 lượt fail này không phải lỗi script, mà là 6 bug thật của SUT, mỗi bug lặp lại trên cả 3 trình duyệt. Các bug đã được log thành 6 GitHub Issue, có screenshot kèm theo.”

---

### Cảnh 3 — Data-driven và 3 kiểu assertion (1:25–2:35)

**Màn hình:** VS Code.

**Thao tác:**
1. Mở `tests/fr02-login.spec.ts`.
2. Chỉ đoạn đọc CSV:
   ```ts
   const testCases: LoginTestCase[] = parse(fs.readFileSync(csvPath, 'utf-8'), ...);
   ```
3. Chỉ vòng lặp sinh test:
   ```ts
   for (const tc of testCases) {
     test(`${tc.tc_id} [${tc.type}]: ${tc.description}`, ...)
   }
   ```
4. Mở `data/fr02-login.csv`, chỉ 12 dòng dữ liệu `FR02-UI-01` → `FR02-UI-12`.
5. Quay lại spec, chỉ 3 test bổ sung `FR02-UI-13`, `-14`, `-15`.
6. Chỉ các assertion:
   - `await expect(page).toHaveURL(...)`
   - `await expect(errorBox).toBeVisible()` và `toContainText(...)`
   - `await expect(passwordInput).toHaveAttribute('type', 'password')`
   - `const token = await page.evaluate(() => localStorage.getItem('token'))`

**Kết quả mong đợi:**
- 12 test data-driven + 3 test edge = 15 test FR-02.
- Dữ liệu nằm ngoài script, không hardcode trong file spec.
- Có ít nhất 3 kiểu assertion khác nhau.

**Lời thoại:**

> “Đây là file test của FR-02. Dữ liệu không hardcode trong script mà đọc từ file CSV gồm 12 test case, em chỉ cần thêm một dòng CSV là sinh thêm một test. Ngoài 12 case data-driven, em bổ sung 3 case edge là khóa tài khoản sau 3 lần sai, kiểm tra password có bị mask không, và đăng nhập thành công có reset bộ đếm không. Như vậy FR-02 có 15 test. Về assertion, em dùng nhiều kiểu khác nhau: kiểm tra URL bằng `toHaveURL`, kiểm tra text hiển thị bằng `toBeVisible` và `toContainText`, kiểm tra thuộc tính HTML bằng `toHaveAttribute`, và kiểm tra token trong `localStorage` bằng `page.evaluate`. Mỗi feature đều đạt yêu cầu tối thiểu 3 kiểu assertion.”

---

### Cảnh 4 — Thuyết minh một lỗi AI đã sửa (2:35–3:45)

**Màn hình:** Terminal tại repo.

**Thao tác:**
```powershell
git show f4e90a7 -- tests/fr02-login.spec.ts
```

**Kết quả mong đợi:** Diff hiện ra:
- Xóa `page.locator('input').nth(0)`, `page.locator('input').nth(1)`, `button[type="submit"]`, `.bg-red-100`.
- Thêm `resetUserLockout(...)` trong `beforeEach`.
- Thêm locator theo label:
  ```ts
  page.locator('form div').filter({ hasText: 'Username' }).locator('input')
  ```
- Thêm `getByRole('button', { name: 'Sign In' })`.
- Thêm assertion token `toBeTruthy()` / `toBeNull()`.
- Thêm kiểm tra `required` cho trường rỗng.

**Lời thoại:**

> “Đây là một lỗi AI mà em đã phát hiện và sửa trong lúc review, commit `f4e90a7`. Ban đầu AI sinh ra locator theo vị trí là `input.nth(0)` và `input.nth(1)`, cùng với class Tailwind `.bg-red-100`. Cách này rất dễ vỡ vì chỉ cần giao diện đổi thứ tự field hoặc đổi màu là test fail, dù chức năng vẫn đúng. AI cũng không reset trạng thái khóa tài khoản giữa các test, nên một test làm khóa tài khoản sẽ đầu độc các test sau. Em đã sửa lại bằng locator theo label, dùng `getByRole` cho nút Sign In, thêm `resetUserLockout` trong `beforeEach`, và thêm assertion kiểm tra token trong `localStorage`. Lý do AI sai là prompt ban đầu chưa cung cấp DOM thật, nên model đoán theo kinh nghiệm chung và bỏ qua việc database có trạng thái tồn tại giữa các lần chạy. Đây là lý do vì sao phải review và chạy test trên SUT thật, không thể tin ngay output của AI.”

> “Ngoài ra em còn sửa một lỗi Windows: AI dùng `execSync` với `JSON.stringify` để chạy script Node, gây lỗi `SyntaxError` vì dấu xuống dòng bị escape. Em đổi sang `spawnSync('node', ['-e', script])` ở commit `7fe6ef9`.”

---

### Cảnh 5 — Chạy FR-02 trên Chromium (3:45–5:35)

**Màn hình:** Terminal + trình duyệt SUT.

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
- Playwright chạy 15 test với 1 worker.
- Khoảng 80–90 giây.
- Kết quả cuối:
  ```text
  13 passed
  2 failed
  ```
- 2 test fail là:
  - `FR02-UI-13`: không thấy thông báo `bị khóa`, vì UI nuốt lỗi 403 và hiện thông báo chung.
  - `FR02-UI-14`: `type` của password là `text` thay vì `password`.
- Exit code = 1. **Đây là kết quả mong đợi**, vì 2 assertion đang phát hiện bug thật.
- Folder `reports/fr02-chromium/` được tạo, có `index.html`.

**Lời thoại:**

> “Em bắt đầu chạy FR-02 trên Chromium. Script này chạy 15 test, dùng file CSV và 3 test edge. Trong lúc chạy, các bạn thấy test nào pass thì hiện dấu tick, test nào fail thì hiện dấu x. Kết quả cuối là 13 pass và 2 fail. Hai test fail là FR02-UI-13 và FR02-UI-14. Đây không phải lỗi của script, mà là hai bug thật của SUT. FR02-UI-13 kiểm tra thông báo khóa tài khoản, nhưng giao diện đang nuốt lỗi 403 và chỉ hiện câu ‘Đăng nhập thất bại’ chung chung. FR02-UI-14 kiểm tra input password phải có `type=password`, nhưng SUT đang để `type=text`, làm lộ mật khẩu. Vì vậy exit code là 1, và em giữ nguyên failure để làm bằng chứng bug, không sửa assertion cho pass.”

---

### Cảnh 6 — Chạy Firefox và WebKit (5:35–6:50)

**Màn hình:** Terminal.

**Thao tác:**
```powershell
node scripts/run-report.js fr02 firefox
node scripts/run-report.js fr02 webkit
```

**Kết quả mong đợi:**
- Firefox: 15 test, **13 passed / 2 failed**, cùng 2 test `FR02-UI-13`, `FR02-UI-14`.
- WebKit: 15 test, **13 passed / 2 failed**, cùng 2 test.
- Tạo ra `reports/fr02-firefox/` và `reports/fr02-webkit/`.
- Mỗi report có timestamp riêng.

> **Ghi chú quay:** WebKit chạy lâu hơn (khoảng 2 phút). Có thể tua nhanh (2x–4x) đoạn chờ, nhưng vẫn phải quay rõ lệnh bắt đầu và dòng tổng kết cuối. Không được cắt để giả kết quả.

**Lời thoại:**

> “Tiếp theo em chạy cùng bộ test trên Firefox. Kết quả vẫn là 13 pass, 2 fail, đúng cùng hai bug, chứng tỏ bug không phụ thuộc trình duyệt. Sau đó em chạy trên WebKit. WebKit chạy lâu hơn một chút, em tua nhanh phần chờ. Kết quả cuối vẫn là 13 pass và 2 fail. Như vậy feature FR-02 đã chạy đủ trên ba trình duyệt, đúng yêu cầu tối thiểu 3 browser run cho mỗi feature.”

---

### Cảnh 7 — Mở 3 HTML report (6:50–8:00)

**Màn hình:** Terminal + browser.

**Thao tác:**
```powershell
npx playwright show-report reports/fr02-chromium
```
Trong report:
1. Chỉ banner đầu trang: `Run by: 23120372 | Feature: FR02 | Browser: chromium` và `Timestamp: ...`.
2. Chỉ title tab: `Run by: 23120372 | Playwright Test Report`.
3. Click test fail `FR02-UI-13`, mở error + screenshot.
4. Click test fail `FR02-UI-14`, chỉ `Expected: "password"`, `Received: "text"`.
5. Nhấn `Ctrl+C` để tắt report server.
6. Lặp lại với:
   ```powershell
   npx playwright show-report reports/fr02-firefox
   npx playwright show-report reports/fr02-webkit
   ```

**Kết quả mong đợi:**
- Report Chromium mở ở `http://localhost:9323`.
- Banner và title đều có `Run by: 23120372`.
- Có timestamp ISO-8601.
- Mỗi report có 15 test, 13 pass, 2 fail.
- Click failure thấy screenshot, error message, trace (nếu có).

**Lời thoại:**

> “Đây là HTML report của Chromium. Ngay trên đầu trang có banner `Run by: 23120372`, feature FR02, browser chromium và timestamp ISO. Title của tab cũng có `Run by: 23120372`. Trong report có 15 test, 13 pass và 2 fail. Em mở test FR02-UI-13, các bạn thấy error là không tìm thấy text ‘bị khóa’, kèm screenshot giao diện chỉ hiện thông báo chung. Tiếp theo là FR02-UI-14, report ghi rõ expected là `password` nhưng received là `text`. Em mở tiếp report Firefox và WebKit, cả hai đều có branding giống nhau và cùng 2 failure. Như vậy mỗi browser run đều có report riêng, đúng yêu cầu.”

---

### Cảnh 8 — Bug reports và GitHub Issues (8:00–8:45)

**Màn hình:** Browser + VS Code.

**Thao tác:**
1. Mở `Bug_Reports.md`, chỉ bảng 6 bug.
2. Mở GitHub Issues #1 và #2.
3. Chỉ screenshot trong issue (ảnh phải load được).
4. Mở nhanh issue #3–#6 hoặc chỉ bảng tổng hợp.

**Kết quả mong đợi:**
- 6 issue, label `bug`.
- Mỗi issue có mô tả, test fail, và screenshot.
- Screenshot load thành công (đã khôi phục ở commit `4559715`).

**Lời thoại:**

> “Toàn bộ failure đã được em log thành 6 GitHub Issue, mỗi issue có mô tả, test case fail trên cả ba trình duyệt và screenshot kèm theo. Ví dụ issue số 1 là lỗi UI nuốt thông báo khóa tài khoản, issue số 2 là password để `type=text`. Các issue còn lại là bug ở FR-09 và FR-16: boundary min_order, công thức phần trăm, CSV có dấu phẩy trong ngoặc kép, và giá âm. Tất cả đều có screenshot và nằm trong file `Bug_Reports.md`.”

---

### Cảnh 9 — Tổng kết (8:45–9:15)

**Màn hình:** VS Code mở `README.md`, `Main_Report.md`, `AI_Audit_Report.md`.

**Thao tác:** Cuộn qua bảng self-assessment, test summary, mục AI Audit/Critique.

**Lời thoại:**

> “Tóm lại, bài làm đã hoàn thành 3 feature với 43 test case, 9 browser run, 9 HTML report có branding, 6 bug được log kèm screenshot, cùng AI Audit Report, AI Critique, Main Report và Git commit log. Video này demo FR-02 trên đủ ba trình duyệt và thuyết minh một lỗi AI đã sửa. Em xin cảm ơn thầy cô đã theo dõi.”

---

## 5. Phương án dự phòng khi quay

| Tình huống | Cách xử lý |
|---|---|
| `localhost:5173` không lên | Kiểm tra terminal `npm run dev`, chạy lại; đảm bảo backend cổng 3001 đang chạy |
| Test fail nhiều hơn 2 | Chạy `node database.js` để reset DB, rồi chạy lại; nếu vẫn lỗi, kiểm tra đúng repo `hw4` và đúng SUT path |
| Report không có banner | Chạy qua `node scripts/run-report.js`, không chạy `npx playwright test` trực tiếp |
| `show-report` báo port bận | `npx playwright show-report reports/fr02-chromium --port 9324` |
| WebKit chạy quá lâu | Tua nhanh khi edit, vẫn giữ nguyên lệnh và kết quả cuối |
| Quên reset DB | Trong `beforeEach` đã có `resetUserLockout`; nhưng nên reset trước khi quay để sạch |
| Video chưa đủ 5 phút | Bổ sung phần giải thích data-driven/assertion và mở chi tiết trace của một failure |

---

## 6. Sau khi quay

### 6.1. Upload YouTube

- Chế độ: **Unlisted**
- Title gợi ý: `HW04 Automation Testing - 23120372 - Phan Trung Tín`
- Description gợi ý:
  ```text
  HW04 Automation Testing - EShop SUT
  Sinh viên: Phan Trung Tín - 23120372
  Repo: https://github.com/tinphan247/-KTPM-2026-HW04-Automation-Testing
  Features: FR-02, FR-09, FR-16
  Timestamps:
  00:00 Xác nhận tác giả
  00:35 Giới thiệu repo
  01:25 Data-driven và assertion
  02:35 Lỗi AI đã sửa
  03:45 Chạy Chromium
  05:35 Chạy Firefox / WebKit
  06:50 HTML reports
  08:00 Bug issues
  ```

### 6.2. Cập nhật link trong repo

Sửa `README.md` dòng 5:
```md
**Demo Video (Task 2):** https://youtu.be/...
```

Sửa `Main_Report.md` mục 8:
```md
- **Task 2 Demo Video:** https://youtu.be/...
```

Nếu đã quay video Agent Skill, sửa `README.md` dòng 6 và mục 8 tương ứng.

### 6.3. Cập nhật self-assessment

Trong `README.md`:

| No. | Criteria | Grade | Self-Assessed Grade |
|---|---|---:|---:|
| 2 | Task 2 — Demo video | 15 | **15** |
| 3 | Agent Skills | 10 | **10** (nếu đã có skill video) |
| | **Total** | **100** | **100** |

### 6.4. Xuất lại PDF

```powershell
node scripts/md-to-pdf.js Main_Report.md
```

Nếu có sửa `README.md` thì không cần PDF cho README. Nếu sửa `AI_Audit_Report.md` hoặc `Bug_Reports.md` thì xuất lại tương ứng:
```powershell
node scripts/md-to-pdf.js AI_Audit_Report.md Bug_Reports.md
```

### 6.5. Commit và push

```powershell
git add README.md Main_Report.md Main_Report.pdf
git commit -m "docs: add demo video link and final self-assessment"
git push origin main
```

### 6.6. Đóng gói ZIP nộp Moodle

Tên file:
```text
23120372_HW04_AI_Automation_100.zip
```

Nội dung tối thiểu:
- `Main_Report.md` + `Main_Report.pdf`
- `AI_Audit_Report.md` + `AI_Audit_Report.pdf`
- `Bug_Reports.md` + `Bug_Reports.pdf`
- `README.md`
- `git_commit_log.txt`
- `screenshots/` (6 ảnh bug)
- `reports/` (9 HTML report) hoặc link repo trong README
- Link YouTube demo + link skill video

Không đưa `node_modules/`, `.git/`, `test-results/` vào ZIP.

---

## 7. Kịch bản video Agent Skill (video 2 — 3–4 phút)

Video này giúp lấy thêm 5 điểm Agent Skills.

**Mở đầu (0:00–0:20):**
> “Đây là video demo Agent Skill `playwright-data-driven-multibrowser`. Skill này đóng gói quy trình tạo test Playwright data-driven, chạy 3 trình duyệt và xuất report có branding.”

**Thao tác:**
1. Mở `skills/playwright-data-driven-multibrowser/SKILL.md`, chỉ phần Inputs và Workflow 5 bước.
2. Mở template trong `skills/.../templates/`.
3. Áp dụng skill cho một feature mới (ví dụ FR-05 hoặc FR-14):
   - Phân tích DOM/route.
   - Tạo file data `.json` hoặc `.csv`.
   - Sinh spec từ template.
   - Chạy 3 browser.
   - Mở report có `Run by: 23120372`.
4. Kết thúc:
   > “Skill giúp tái sử dụng quy trình cho feature mới mà không phải làm lại từ đầu. Em đã dùng skill này để tạo bộ test cho feature X và chạy đủ 3 trình duyệt.”

**Sau khi quay:** upload Unlisted, điền link vào `README.md` dòng 6 và `Main_Report.md` mục 8, cập nhật điểm Agent Skills từ 5 → 10.

---

## 8. Checklist nộp bài cuối cùng

- [ ] Video Task 2 ≥ 5 phút, tiếng Việt, có `whoami` + `hostname` hoặc face-cam
- [ ] Video có chạy đủ 3 browser và mở HTML report
- [ ] Video có thuyết minh ít nhất 1 lỗi AI đã sửa
- [ ] Video Agent Skill (nếu muốn +5 điểm)
- [ ] Link YouTube đã điền vào README + Main_Report
- [ ] Self-assessment cập nhật đúng (100/100 nếu đủ 2 video)
- [ ] `Main_Report.pdf` đã xuất lại sau khi thêm link
- [ ] Đã commit + push
- [ ] ZIP đúng tên `23120372_HW04_AI_Automation_100.zip`
- [ ] Nộp Moodle trước deadline **14/12/2026**
