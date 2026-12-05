# SPEC — HW04 AUTOMATION TESTING (2026)

| Trường | Giá trị |
| :--- | :--- |
| Sinh viên | Phan Trung Tín |
| Student ID | **23120372** |
| Exercise | HW04 — Automation Testing |
| Hình thức | Individual Assignment |
| Deadline | **14/12/2026** (bạn xác nhận; đối chiếu lại link Moodle) |
| SUT | EShop — https://github.com/ttbhanh/eshop-sut |
| Framework | **Playwright** |
| Browsers | **Chromium / Firefox / WebKit** |
| Reporter | **Playwright HTML reporter** |
| AI tool | **Gemini** |
| Repo | https://github.com/tinphan247/-KTPM-2026-HW04-Automation-Testing |
| Features | **FR-02 (Pool A) · FR-09 (Pool B) · FR-16 (Pool C)** |
| Agent Skill | **Có** |
| Trạng thái spec | **v1.1 — đã rà soát & bổ sung theo PDF** |

---

## 0. Nguồn dữ liệu & quy ước

### 0.1 Nguồn

1. **HW04 PDF** — `2026.HW04.Automation Testing_En.pdf` (8 trang): nguồn chính của mọi yêu cầu.
2. **HW02 submission** — `C:\HCMUS\hk7\Testing\HW2\23120372_HW02_AI_DomainTesting`: nguồn xác nhận 3 feature đã chọn, số test case đã thiết kế, môi trường chạy và tài khoản test.
3. **GitHub repo HW04** — public, default branch `main`, đã có spec; chưa có Playwright project (kiểm tra ngày 02/12/2026).
4. **Thông tin bạn cung cấp** — Student ID, họ tên, đường dẫn HW02, framework, browser set, AI tool, repo, deadline.

### 0.2 Quy ước

- **[PDF]** = yêu cầu bắt buộc hoặc thông tin có trong HW04 PDF.
- **[HW02]** = thông tin lấy từ bài HW02 đã nộp, không phải yêu cầu mới của HW04.
- **[Đề xuất]** = cách triển khai/kiểm chứng do spec đề xuất, không phải yêu cầu mới.
- `<...>` = placeholder cần điền sau khi thực thi.
- Các con số trong bảng test summary là **template**, không phải kết quả đã chạy. Không được dùng số liệu chưa có evidence.

> **Nguyên tắc không bịa:** spec này không khẳng định hành vi chi tiết của SUT. Mọi hành vi cụ thể (số lần lockout, mã lỗi, format CSV, v.v.) phải được kiểm chứng lại khi thực thi; nếu khác HW02 thì ghi nhận theo kết quả thật.

---

## 1. Tóm tắt điều hành

Bài làm phải tạo ra:

- **3 feature web** đúng HW02: FR-02, FR-09, FR-16 — mỗi feature thuộc một pool A/B/C.
- **≥12 test case được automate cho mỗi feature** → tổng **≥36 test case**.
- **Data-driven**: test data nằm trong `.csv`/`.json` riêng, không hardcode inline array/object.
- **≥3 assertion pattern** cho mỗi feature.
- **3 browser** (Chromium/Firefox/WebKit) × 3 feature = **≥9 browser runs**.
- **9 HTML report** (an toàn nhất: mỗi feature × browser một report), mỗi report có:
  - `Run by: 23120372`
  - **ISO timestamp**.
- **Review/fix log** cho từng feature: AI sai/miss gì, vì sao, sửa thế nào.
- **Bug report** cho bug thật: Markdown + GitHub Issues + screenshot.
- **Video demo** YouTube unlisted ≥5 phút, tiếng Việt, có multi-browser + HTML report + ≥1 fix.
- **Agent Skill** + video demo skill.
- **AI Audit Report** + **AI Critique 200–300 từ**.
- **Repo public** với **≥8 commit chỉ sửa test-script files**.
- **Zip** đúng tên, đủ tài liệu, nộp Moodle trước **14/12/2026**.

### 1.1 Hard gates

| # | Gate | Nguồn |
|---|---|---|
| 1 | Đúng 3 feature: 1 Pool A + 1 Pool B + 1 Pool C, trùng HW02, không trùng trong nhóm | [PDF §5], [HW02] |
| 2 | ≥12 test case automated **mỗi feature** (tổng ≥36) | [PDF §6 Task 1] |
| 3 | Test data trong `.csv`/`.json` riêng; không inline array/object | [PDF §6 Task 1] |
| 4 | ≥3 assertion pattern khác nhau (áp dụng an toàn cho từng feature) | [PDF §6 Task 1] |
| 5 | Mỗi feature chạy đủ 3 browser → ≥9 runs; mỗi run có HTML report | [PDF §6 Task 1] |
| 6 | Report hiển thị `Run by: 23120372` + ISO timestamp | [PDF §6, §11] |
| 7 | Review/fix log nêu lỗi AI + nguyên nhân + cách sửa | [PDF §6 Task 1] |
| 8 | Bug thật → Markdown + GitHub Issues + screenshot | [PDF §6 Task 1] |
| 9 | Video unlisted ≥5 phút, tiếng Việt, multi-browser + report + ≥1 fix | [PDF §6 Task 2] |
| 10 | Agent Skill + video demo skill | [PDF §7, §15] |
| 11 | AI Audit + AI Critique 200–300 từ | [PDF §9, §10] |
| 12 | Repo public, ≥8 commit chỉ sửa test-script files | [PDF §12] |
| 13 | Zip đúng tên, đủ tài liệu, nộp Moodle trước hạn | [PDF §14, §17] |

> Thiếu bất kỳ tài liệu bắt buộc nào → **0 điểm** [PDF §17]. Nộp muộn → **không được nộp** [PDF §17].

---

## 2. Thông tin bài tập [PDF §1]

| Mục | Nội dung |
|---|---|
| Exercise ID | HW04 |
| Thời lượng | 10 giờ |
| Hình thức | Individual Assignment |
| Nộp bài | Moodle (report) |
| Deadline | Theo link Moodle; bạn xác nhận **14/12/2026** |
| AI Policy | Open — bắt buộc declaration + AI Audit Report |
| Bloom-AI Level | G9.1 → G9.6 tùy homework; HW04 yêu cầu **G9.2 Apply, G9.3 Analyse, G9.4 Collaborate** |
| Giảng viên/TA | Dr. Lam Quang Vu / Dr. Tran Duy Hoang / MSc. Tran Thi Bich Hanh / MSc. Truong Phuoc Loc / MSc. Ho Tuan Thanh |

### 2.1 Learning outcomes [PDF §3]

Sau khi hoàn thành HW04, phải chứng minh được:

- Dùng AI để sinh automation test scripts cho **web frontend** của SUT bằng **Playwright hoặc Selenium**, sau đó review và tinh chỉnh.
- Áp dụng **data-driven testing** và **assertion patterns**, chạy suite đầy đủ trên **nhiều browser**.
- Review critical AI-generated automation: sửa lỗi, phân tích AI sai/miss gì, tạo output đầy đủ — **HTML reports** và **bug reports**.
- Thể hiện Bloom-AI: **G9.2 Apply**, **G9.3 Analyse**, **G9.4 Collaborate with AI**.

---

## 3. Phạm vi SUT & feature

### 3.1 SUT [PDF §4]

- **EShop** — Vietnamese e-commerce demo application.
- Repository: `https://github.com/ttbhanh/eshop-sut`
- HW04 chỉ automate **web frontend**; **không dùng Pool D (Mobile App)** [PDF §5].

### 3.2 Feature chốt [HW02]

| Slot | Pool | FR | Tên feature | Nguồn |
|---|---|---|---|---|
| A | Pool A — Authentication/Categories/Products | **FR-02** | **Login and account lockout** | HW02 |
| B | Pool B — Shopping Cart/Checkout | **FR-09** | **Discount coupons** | HW02 |
| C | Pool C — Web Admin | **FR-16** | **Product import from CSV** | HW02 |

### 3.3 Feature bị loại

| Pool | FR | Tên | Lý do |
|---|---|---|---|
| D | FR-20 | Mobile App | HW02 có chọn FR-20 (Pool D), nhưng HW04 quy định **Pool D không dùng** vì chỉ automate web frontend [PDF §5]. |

### 3.4 Nguồn test case sẵn có [HW02]

HW02 đã thiết kế và thực thi nhiều test case cho 3 feature:

| Feature | Số test case HW02 | Nguồn trong HW02 | Kế hoạch HW04 |
|---|---:|---|---|
| FR-02 | 37 | `Main_Report.md` §2 | Chọn/lọc **≥12 case UI-automatable**; bổ sung nếu thiếu |
| FR-09 | 48 | `Main_Report.md` §3 | Chọn/lọc **≥12 case UI-automatable**; bổ sung nếu thiếu |
| FR-16 | 52 | `Main_Report.md` §4 | Chọn/lọc **≥12 case UI-automatable**; bổ sung nếu thiếu |

**Lưu ý:**
- HW04 yêu cầu tối thiểu **12 case/feature**, không yêu cầu automate toàn bộ 37/48/52 case của HW02.
- Các case HW02 thiên về API/domain có thể không automate được qua UI → phải chuyển thành case UI hoặc ghi vào mục **non-automatable** kèm lý do [PDF §6].
- Mỗi case được chọn phải có **traceability** rõ ràng (xem §5.2).

### 3.5 Không trùng feature trong nhóm [PDF §5]

- HW02 ghi nhận đã xác nhận với nhóm; trước khi bắt đầu HW04, **xác nhận lại** và ghi vào report:
  - tên thành viên,
  - feature/FR từng người chọn,
  - xác nhận không trùng.
- Nếu phát hiện trùng → đổi feature trước khi viết script.
- **Fallback [PDF]:** nếu HW02 không khả dụng, self-declare 3 feature web từ Pool A–C ngay trong report và nêu rõ lý do HW02 không có. Trường hợp bài này: HW02 có sẵn, nên dùng FR-02/FR-09/FR-16.

---

## 4. Nguyên tắc làm việc [PDF §2]

1. **AI-first strategy** [PDF]: dùng AI cho đúng kỹ thuật đã học, nhưng phải **dẫn AI từng bước** theo quy trình — không dùng một prompt chung chung kiểu “viết hết script cho feature này”.
2. **Human review** [PDF]: mọi kết quả AI phải được review kỹ; tự chịu trách nhiệm; phải sửa/tinh chỉnh — **không nộp nguyên output AI**.
3. **AI Audit Report** [PDF]: ghi lại toàn bộ quá trình dùng AI; khuyến khích tạo skill/rule tự động trích xuất thông tin sau mỗi phiên AI.
4. **Documentation** [PDF]: toàn bộ quá trình làm phải được tài liệu hóa ở dạng text-based, ví dụ Markdown.
5. **Quality over completion** [PDF]: chấm theo **số lượng và chất lượng** deliverable: automation scripts, data files, HTML reports, bug report, demo video, referenced links.

### 4.1 Tool declaration [PDF §8]

Phải khai báo trong AI Audit Report:

| Tool | Dùng cho | Trạng thái |
|---|---|---|
| **Gemini** | Sinh test case/script, review | Bắt buộc khai báo |
| **Playwright** | Automation framework | Đã chọn |
| **Playwright HTML reporter** | HTML report | Đã chọn |
| Node.js/npm | Môi trường chạy Playwright | [Đề xuất] khai báo như môi trường |

> PDF cho phép “Any AI tool of your choice”; phải ghi **đúng tên tool** đã dùng, không ghi chung chung.

### 4.2 Môi trường chạy [HW02]

Theo HW02 README:

| Thành phần | Port | Ghi chú |
|---|---:|---|
| Backend | 3000 | `cd eshop-sut/backend && npm install && node database.js && node server.js` |
| Frontend web | 5173 | `cd eshop-sut/frontend-web && npm install && npm run dev` |
| Frontend admin | 5174 | `cd eshop-sut/frontend-admin && npm install && npm run dev` |
| Mobile | — | Không dùng trong HW04 |

- Tài khoản test HW02: admin và user đã xác minh trong HW02 README.
- Trước khi chạy suite: **reset DB/account state** để tránh contamination, đặc biệt với FR-02 (lockout) và FR-09 (coupon usage).

### 4.3 Repo

- Repo: `https://github.com/tinphan247/-KTPM-2026-HW04-Automation-Testing`
- Public, default branch `main`.
- Phải chứa: scripts, data files, HTML reports, README, docs.
- Không để `.gitignore` loại trừ report/evidence cần nộp.

---

## 5. Workflow thực hiện [Đề xuất — bám PDF]

| Phase | Việc cần làm | Output | Evidence |
|---|---|---|---|
| P0 — Setup | Clone SUT, chạy backend + frontend, tạo repo, chốt feature, xác nhận nhóm | Môi trường chạy được | README/report |
| P1 — Test design | Chọn ≥12 case/feature từ HW02 + bổ sung; ghi traceability | Test case table | Report |
| P2 — Prompt step-by-step | Dẫn AI: phân tích feature → selectors → script → data → assertion → report | Chuỗi prompt + output | AI Audit |
| P3 — Generate | AI sinh script cho từng feature | Script v1 | Repo commits |
| P4 — Human review | Rà selectors, assertions, waits, edge cases; sửa | Script v2+ | Review log + diff |
| P5 — Data-driven | Tách data ra `.csv`/`.json`; script đọc data | Data files | Repo |
| P6 — Assertion audit | Đảm bảo ≥3 pattern/feature; thay assertion yếu | Assertion inventory | Report |
| P7 — Multi-browser | Chạy 3 browser × 3 feature = 9 runs; xuất 9 HTML report | Report artifacts | Report + repo |
| P8 — Bug triage | Phân biệt lỗi SUT vs lỗi script; bug thật → Issue + screenshot | Bug report | Markdown + Issues |
| P9 — Docs | Viết main report, AI Audit, AI Critique, README | MD + PDF | Zip |
| P10 — Video | Quay demo ≥5 phút, tiếng Việt | YouTube unlisted | Link |
| P11 — Agent Skill | Đóng gói skill + video demo skill | Skill files + video | Zip/link |
| P12 — Package | Self-assess, đặt tên zip, nộp Moodle | Zip | Moodle |

---

## 6. Task 1 — AI-generated automation scripts [PDF §6]

> Task 1 = **75/100** (25 điểm × 3 feature). Mỗi feature phải **tự thỏa toàn bộ gate** của Task 1; không gánh điểm chéo.

### 6.1 Yêu cầu R1 — Sinh script bằng AI theo từng bước

**[PDF]**
- Với **mỗi feature**, dẫn AI **step by step**, không dùng một prompt generic.
- Chuyển **≥12 test case** thành automation scripts.
- 12 case có thể là **bất kỳ tổ hợp positive / negative / edge**; tất cả đều tính vào mức tối thiểu.

**[Đề xuất]**
- Mỗi feature lưu chuỗi prompt riêng:
  1. Phân tích feature/FR.
  2. Xác định test case.
  3. Chọn selector/chiến lược chờ.
  4. Viết script.
  5. Refactor data-driven.
  6. Thêm assertion.
  7. Cấu hình browser/report.
- Lưu **prompt + output + thời điểm + tên AI tool** cho từng bước vào AI Audit.

**Gate:** AI Audit thể hiện nhiều lượt tương tác cho mỗi feature, không phải one-shot.

---

### 6.2 Yêu cầu R2 — ≥12 test case mỗi feature

**[PDF]**  
“For each of your three features … convert at least 12 test cases into automation scripts.”

**[Đề xuất]** Bảng traceability:

| TC ID | FR | Loại (positive/negative/edge) | Precondition | Steps | Expected | Data row | Spec file | Automated? | Result |
|---|---|---|---|---|---|---|---|---|---|
| `FR02-UI-01` | FR-02 | positive | `[điền]` | `[điền]` | `[điền]` | `fr02-login.csv#1` | `tests/fr02-login.spec.ts` | Yes | `[pass/fail]` |

**Quy tắc:**
- Mỗi feature có **≥12 dòng Automated = Yes** và **có kết quả executed**.
- Không đếm case bị skip, case chỉ liệt kê, hoặc case không chạy được.
- Nếu một case không automate được → ghi vào mục **non-automatable** kèm lý do [PDF].

**Gate:** mỗi feature có ≥12 case thực sự chạy.

---

### 6.3 Yêu cầu R3 — Data-driven

**[PDF]**
- Test data phải nằm trong file **`.csv` hoặc `.json` riêng**.
- **Không chấp nhận** hardcoded inline arrays/objects trong script.

**[Đề xuất]**

| Feature | Data file | Nội dung |
|---|---|---|
| FR-02 | `data/fr02-login.csv` | email, password, expected message/url/state |
| FR-09 | `data/fr09-coupons.json` | coupon code, cart subtotal, expected discount/total/message |
| FR-16 | `data/fr16-import.json` | fixture CSV path, expected success/error rows/message |

**Lưu ý riêng FR-16:**
- Phân biệt:
  - **(a) data-driven test data file** của framework (`fr16-import.json` hoặc `.csv`), và
  - **(b) CSV fixture** đưa vào SUT để test chức năng import (`fixtures/csv/*.csv`).
- Cả hai phải được quản lý trong repo; không nhúng nội dung CSV trực tiếp vào script.

**Gate:** review code + data file thấy data tách rời; không còn inline test-data array/object.

---

### 6.4 Yêu cầu R4 — ≥3 assertion patterns

**[PDF]**  
Scripts phải dùng **at least three distinct assertion patterns**.

**[Đề xuất — ví dụ pattern, không bắt buộc]**
- So sánh text/value.
- Kiểm tra element visible/hidden/enabled.
- Kiểm tra URL/navigation.
- Kiểm tra số lượng/collection (count).
- Kiểm tra text chứa chuỗi/regex.
- Soft assertion cho nhiều điểm kiểm tra.

**Bảng inventory cần có:**

| Pattern | Ví dụ assertion | TC áp dụng |
|---|---|---|
| Text/value | `expect(message).toHaveText(...)` | `[điền]` |
| Visibility/state | `expect(button).toBeEnabled()` | `[điền]` |
| URL/navigation | `expect(page).toHaveURL(...)` | `[điền]` |
| Collection/count | `expect(rows).toHaveCount(...)` | `[điền]` |

**Gate:** mỗi feature có ≥3 pattern **khác nhau thực chất**, không phải 3 biến thể của cùng một kiểu.

---

### 6.5 Yêu cầu R5 — 3 browser, ≥9 runs, HTML report có branding

**[PDF]**
- Chạy trên **≥3 browser**: `Chromium / Firefox / WebKit` hoặc `Chrome / Edge / Firefox`.
- **Mỗi feature phải chạy trên cả 3 browser** → tổng **≥9 browser runs**.
- **Mỗi run phải tạo HTML report** — dùng **Allure** hoặc **Playwright HTML reporter**.
- Report phải hiển thị rõ **`Run by: 23120372`** ở title/header/footer/metadata.
- Report phải có **ISO timestamp** [PDF §11].

**[Đề xuất — cách an toàn nhất]**
- Chạy riêng từng cặp feature × browser → **9 lần chạy**, mỗi lần xuất một HTML report.
- Đặt tên report/thư mục:

```text
reports/fr02-chromium/
reports/fr02-firefox/
reports/fr02-webkit/
reports/fr09-chromium/
reports/fr09-firefox/
reports/fr09-webkit/
reports/fr16-chromium/
reports/fr16-firefox/
reports/fr16-webkit/
```

- Mỗi report phải có chuỗi:

```text
Run by: 23120372
2026-12-__T__:__:__+07:00
```

- Timestamp phải **sinh ra lúc chạy**, không hardcode.
- **Cơ chế kỹ thuật (Playwright HTML reporter):**
  - Dùng `PLAYWRIGHT_HTML_OUTPUT_DIR` (hoặc `outputFolder` động theo biến môi trường `FEATURE` + `BROWSER`) để xuất **9 thư mục riêng** mà không bị ghi đè.
  - Cấu hình `metadata` trong `playwright.config.ts` (`runBy: 'Run by: 23120372'`, `timestamp: new Date().toISOString()`) và/hoặc inject banner hiển thị trực quan `Run by: 23120372 | <ISO-timestamp>` vào đầu trang HTML report nếu Playwright HTML reporter mặc định ẩn `metadata`, đảm bảo **mở `index.html` lên là thấy ngay bằng mắt**.
- Mở report kiểm tra bằng mắt trước khi nộp.

**Gate:** 9 report; mỗi report có branding + ISO timestamp; report được lưu trong repo và trong zip.

---

### 6.6 Yêu cầu R6 — Human review & fix

**[PDF]**
- Review critically script AI sinh ra và sửa.
- Report **AI làm sai/miss gì** — ví dụ:
  - fragile selectors,
  - weak hoặc missing assertions,
  - missing edge cases,
  - flaky waits.
- Giải thích **vì sao AI miss**: prompt quality, model limitations, hoặc characteristics of the feature.
- Sinh viên chịu hoàn toàn trách nhiệm về script cuối.

**[Đề xuất]** Bảng review cho mỗi feature:

| Issue | AI output | Sai/miss gì | Nhóm lỗi | Vì sao AI miss | Cách sửa | Evidence |
|---|---|---|---|---|---|---|
| `FR02-R1` | `[trích output AI]` | `[mô tả]` | fragile selector | model limitation | `[selector mới]` | commit/diff |

**Nhóm lỗi nên dùng:**
- Fragile selector.
- Weak/missing assertion.
- Missing edge case.
- Flaky wait.
- Data hardcoded.
- Sai precondition/cleanup.

**Gate:** mỗi feature có review log thực chất, có before/after hoặc diff, có giải thích nguyên nhân.

---

### 6.7 Yêu cầu R7 — Độ hoàn chỉnh, bug report, case không automate được

**[PDF]**
- Cố gắng để suite chạy **end-to-end** và tạo **càng đầy đủ output càng tốt**: multi-browser HTML reports và bug report.
- Khi một failing assertion phát hiện **genuine defect**:
  - log bug **trong Markdown report**,
  - log **trên GitHub Issues**,
  - **đính screenshot** cho mỗi issue.
- **Document any test cases you could not automate** và giải thích lý do.

**[Đề xuất]**
- Phân loại failure: lỗi SUT thật / lỗi script / lỗi môi trường / flaky. Chỉ bug thật mới lên GitHub Issues.
- Không bịa bug. Nếu không phát hiện bug thật, ghi rõ “không phát hiện defect nào từ failing assertion” kèm evidence chạy — không tạo issue giả.

**Bug report template:**

| Bug ID | Title | Feature/FR | Severity | Browser/Env | Preconditions | Steps | Expected | Actual | Screenshot | GitHub Issue |
|---|---|---|---|---|---|---|---|---|---|---|
| `BUG-FR02-01` | `[điền]` | FR-02 | `[điền]` | `[điền]` | `[điền]` | `[điền]` | `[điền]` | `[điền]` | `[link]` | `[link]` |

**Gate:** suite chạy end-to-end; danh sách non-automatable có lý do; bug thật có đủ Markdown + Issue + screenshot.

---

### 6.8 Kế hoạch riêng cho từng feature

#### FR-02 — Login and account lockout (Pool A)

| Mục | Kế hoạch |
|---|---|
| Precondition | Tài khoản test active; reset lockout/counter trước mỗi case |
| Data file | `data/fr02-login.csv` |
| Coverage tối thiểu | Login thành công; sai password; empty/invalid; tài khoản không tồn tại; lockout threshold; retry khi đang lock; unlock sau thời gian; counter reset sau login thành công |
| Assertion patterns | URL/redirect; error/success text; element state (visible/enabled); counter/state nếu UI hiển thị |
| Rủi ro | State lockout dính giữa các test; test song song; thời gian chờ |
| Cách giảm rủi ro | Reset DB/account; dùng tài khoản riêng cho từng nhóm case; wait có điều kiện, không sleep mù |

#### FR-09 — Discount coupons (Pool B)

| Mục | Kế hoạch |
|---|---|
| Precondition | Cart có sản phẩm; vào checkout; coupon fixtures hợp lệ |
| Data file | `data/fr09-coupons.json` |
| Coverage tối thiểu | Coupon hợp lệ; sai/không tồn tại; min-order boundary; usage limit; expired; percent/fixed; message khi áp dụng thành công/thất bại |
| Assertion patterns | Discount amount text; numeric total; visibility của message; URL/step |
| Rủi ro | Coupon usage count bị trừ dần; dữ liệu thời gian (expiry); state cart |
| Cách giảm rủi ro | Seed/reset coupon trước suite; dùng coupon riêng cho từng case; tránh phụ thuộc thời gian thực nếu có thể |

#### FR-16 — Product import from CSV (Pool C)

| Mục | Kế hoạch |
|---|---|
| Precondition | Admin login; vào trang import; fixture CSV sẵn sàng |
| Data file | `data/fr16-import.json` (map fixture → expected) |
| Fixtures | `fixtures/csv/valid-*.csv`, `invalid-*.csv`, `empty.csv`, ... |
| Coverage tối thiểu | File hợp lệ; file rỗng; sai header/cột; row lỗi; quoted comma/RFC4180; atomic/partial behavior; thông báo thành công/thất bại |
| Assertion patterns | Row count trong bảng; success/error message; file input state; URL |
| Rủi ro | Dữ liệu import còn lại giữa các test; file dialog; encoding |
| Cách giảm rủi ro | Cleanup product/DB sau mỗi case; dùng fixture riêng; set file input trực tiếp; kiểm tra encoding UTF-8 |

> Các coverage trên là **đề xuất** dựa trên tên feature + test case HW02; khi thực thi phải đối chiếu SUT thật và ghi lại case nào thực sự automate được.

---

### 6.9 Definition of Done cho mỗi feature

Một feature chỉ được coi là “Done” khi:

- [ ] Có ≥12 case automated, executed, có kết quả.
- [ ] Data nằm trong `.csv`/`.json` riêng.
- [ ] Có ≥3 assertion pattern.
- [ ] Chạy pass/ghi nhận fail trên đủ 3 browser.
- [ ] Có 3 HTML report (hoặc 1 report/browser) với branding + ISO timestamp.
- [ ] Có review/fix log.
- [ ] Có bug report cho bug thật (nếu có).
- [ ] Có danh sách non-automatable (nếu có).
- [ ] Có commit(s) chạm test-script files.

---

## 7. Task 2 — Demo video [PDF §6] (15 điểm)

### 7.1 Yêu cầu

**[PDF]**
- Video **unlisted YouTube**, **≥5 phút**.
- **Narrated in Vietnamese**.
- Demo **một automation script chạy end-to-end**, bao gồm:
  - **multi-browser run**,
  - **HTML report được generate**.
- Narrate **≥1 fix** đã sửa trong quá trình review script AI.
- Chứng minh authorship bằng **face-cam** hoặc **terminal chạy `whoami` và `hostname`**.

### 7.2 Storyboard đề xuất

| Thời lượng | Nội dung |
|---|---|
| 0:00–0:40 | Giới thiệu bản thân, HW04, 3 feature; cho thấy face-cam hoặc `whoami` + `hostname` |
| 0:40–1:30 | Mở repo/script, giải thích data-driven + browser config |
| 1:30–3:30 | Chạy script end-to-end trên Chromium; chỉ ra assertions |
| 3:30–4:30 | Chạy Firefox/WebKit; cho thấy multi-browser |
| 4:30–5:30 | Mở HTML report; chỉ ra `Run by: 23120372` + ISO timestamp |
| 5:30–6:30 | Narrate 1 fix: AI sai gì → phát hiện thế nào → sửa → chạy lại pass |
| 6:30–7:00 | Tóm tắt kết quả, bug/non-automatable, kết thúc |

> Target **6–7 phút** để chắc chắn vượt mức tối thiểu 5 phút.

### 7.3 Evidence checklist

- [ ] Link YouTube unlisted mở được.
- [ ] Video ≥5:00.
- [ ] Narration tiếng Việt.
- [ ] Có demo script end-to-end.
- [ ] Có multi-browser run.
- [ ] Có HTML report.
- [ ] Có ≥1 fix được narrate.
- [ ] Có face-cam hoặc `whoami` + `hostname`.
- [ ] Link video có trong README + main report.

---

## 8. Agent Skill [PDF §7] (10 điểm)

### 8.1 Mục tiêu

Xây **Agent Skill** áp dụng workflow automation (data-driven, multi-browser script generation and maintenance) để tái sử dụng cho feature khác.

### 8.2 Phạm vi đề xuất

Tên skill đề xuất: `playwright-data-driven-multibrowser`

Skill cần mô tả được:

| Bước | Nội dung |
|---|---|
| Input | FR/feature, test case list, data schema, browser set |
| Step 1 | Phân tích feature, xác định UI flow/selectors |
| Step 2 | Sinh test case + data file `.csv`/`.json` |
| Step 3 | Sinh script Playwright data-driven |
| Step 4 | Thêm ≥3 assertion pattern |
| Step 5 | Cấu hình 3 browser + HTML report branding |
| Step 6 | Review/fix checklist |
| Step 7 | Xuất report + bug/non-automatable |

### 8.3 Deliverables

- [ ] `SKILL.md` mô tả workflow.
- [ ] Templates (test case table, data schema, review log, bug report).
- [ ] Ví dụ chạy trên một feature hoàn chỉnh.
- [ ] Video demo YouTube end-to-end.
- [ ] Hướng dẫn tái sử dụng cho feature khác.

### 8.4 Video demo skill

**[PDF]** Nộp skill kèm video demo YouTube thể hiện **end-to-end** cách dùng skill trên **một feature hoàn chỉnh**.

- Video này **có thể khác** video Task 2.
- Phải cho thấy:
  - đưa feature/test case vào skill,
  - skill sinh data/script,
  - chạy multi-browser,
  - xuất report,
  - review/fix.

---

## 9. AI Audit Report — Mandatory Appendix [PDF §9]

### 9.1 Declaration

**[PDF]** Nếu **không dùng AI**, ghi đúng câu:

```text
I do not use any AI help in this exercise.
```

Nếu **có dùng AI**, ghi:

```text
I use AI tools for the following tasks,
```

### 9.2 Thông tin mỗi interaction

| # | AI tool | Date/time | Prompt | AI output | Review note |
|---|---|---|---|---|---|
| 1 | **Gemini** | `[YYYY-MM-DD HH:mm]` | `[prompt nguyên văn]` | `[output]` | `[đã sửa gì]` |

**[PDF]** Mỗi interaction phải có:
- Name of the AI tool
- Date and time
- Your prompt
- The AI output

**[Đề xuất]**
- Ghi **toàn bộ** interaction, kể cả prompt sai/failed attempt.
- Lưu prompt nguyên văn, không tóm tắt.
- Nếu output dài, lưu file log riêng và dẫn link trong bảng.
- Ghi thời gian có timezone.

### 9.3 Tool declaration

Khai báo đầy đủ:
- **Gemini** (AI tool).
- Playwright.
- Playwright HTML reporter (hoặc Allure nếu dùng).
- Môi trường Node.js/npm.

### 9.4 Format

- [ ] AI Audit Report nằm trong **appendix** của main report.
- [ ] Nộp **Markdown + PDF**.
- [ ] Khớp với script/repo thực tế.
- [ ] Dùng **AI Templates** của môn học nếu có (tham chiếu `C:\HCMUS\hk7\Testing\HW01\TEMPLATES\AI-02_Audit_Report.md` và `AI-03_Disclosure_Form.md`).
- [ ] Ghi đúng nguyên văn câu khai báo PDF §9: `"I use AI tools for the following tasks,"`.

### 9.5 Khuyến khích tự động hóa audit

**[PDF]** Khuyến khích tạo skill/rule tự động trích xuất thông tin (tool, date/time, prompt, output) sau mỗi phiên AI.

---

## 10. AI Critique — 200–300 từ [PDF §10]

**[PDF]** Viết một đoạn **200–300 từ**, trả lời:

1. AI sai/biased/incomplete ở đâu?
2. Vì sao AI không phát hiện được vấn đề?
3. Học được nguyên tắc gì khi cộng tác với AI trong bài này?

**[Đề xuất]**
- Gắn với ví dụ cụ thể trong 3 feature (selector, assertion, edge case, wait, data).
- Nêu rõ “AI mạnh gì / AI yếu gì” và vai trò human review.
- Kiểm tra word count trước khi nộp.
- Nộp **Markdown + PDF**.
- Dùng **AI Templates** nếu được cung cấp.

**Gate:** đúng 200–300 từ, trả lời đủ 3 câu, có ví dụ thật từ bài làm.

---

## 11. Git Commit Log [PDF §12]

**[PDF]**
- Duy trì **public GitHub repository** với history có ý nghĩa.
- **≥8 commits**.
- **Chỉ commit thay đổi test-script files** (`.spec.js`, `.spec.ts`, hoặc tương đương) mới được tính.
- Commit chỉ sửa README/PDF/tài liệu khác **không tính**.
- Cung cấp **Git commit log ở dạng text file**.

### 11.1 Kế hoạch commit đề xuất

| # | Commit | File chạm |
|---|---|---|
| 1 | `test(FR-02): add initial login UI cases` | `.spec.ts` |
| 2 | `test(FR-02): make login cases data-driven` | `.spec.ts` |
| 3 | `test(FR-02): fix selectors and assertions after review` | `.spec.ts` |
| 4 | `test(FR-02): add lockout edge cases` | `.spec.ts` |
| 5 | `test(FR-09): add initial coupon UI cases` | `.spec.ts` |
| 6 | `test(FR-09): make coupon cases data-driven` | `.spec.ts` |
| 7 | `test(FR-09): fix waits and assertions after review` | `.spec.ts` |
| 8 | `test(FR-09): add coupon boundary cases` | `.spec.ts` |
| 9 | `test(FR-16): add initial CSV import UI cases` | `.spec.ts` |
| 10 | `test(FR-16): make import cases data-driven` | `.spec.ts` |
| 11 | `test(FR-16): fix file upload and cleanup` | `.spec.ts` |
| 12 | `test: add multi-browser assertions and report checks` | `.spec.ts` (chắc chắn chạm file test-script) |

> Mục tiêu **≥12 commit chạm trực tiếp các file `*.spec.ts`** để chắc chắn vượt mức tối thiểu 8 của PDF §12 (không tính commit chỉ sửa config, README hoặc docs).

### 11.2 Xuất log

```bash
git log --stat --pretty=fuller > git_commit_log.txt
```

- [ ] `git_commit_log.txt` nằm trong zip.
- [ ] Đếm được ≥8 commit chạm `.spec.*` (hoặc tương đương).
- [ ] Không tính commit docs.

---

## 12. Anti-AI-Cheat Constraints [PDF §11]

**[PDF]** Các nội dung sau **không được AI-generate hoặc fabricated**, TA sẽ kiểm tra:

1. **HTML reports**:
   - phải có `Run by: 23120372`,
   - phải có **ISO timestamp**.
2. **Demo video**:
   - phải có **giọng narration của bạn**,
   - phải có **face-cam** hoặc terminal chạy `whoami` + `hostname`.

**Quy tắc:**
- Không chỉnh sửa report để thêm timestamp giả.
- Không dùng video AI/voice AI thay giọng thật.
- Không bịa bug/screenshot.
- Không copy prompt/bài của người khác [PDF §17].

---

## 13. Report & gói nộp [PDF §14]

### 13.1 Cấu trúc main report

1. Thông tin sinh viên, môi trường, tool đã dùng.
2. Feature selection + traceability với HW02 (FR-02, FR-09, FR-16).
3. Kiến trúc automation, data files, browser config.
4. Kết quả từng feature: test case table, data, assertions, runs, report links.
5. **Review / gap analysis** script AI: lỗi, nguyên nhân, cách sửa.
6. Bug report (nếu có) + link GitHub Issues + screenshot.
7. Các test case không automate được + lý do.
8. Test summary.
9. Agent Skill + video link.
10. AI Audit Report (appendix).
11. AI Critique.
12. Self-assessment table.

### 13.2 README.md [PDF §14]

Phải có:

- **Self-assessment table** (theo mẫu §15.1).
- **Test summary report**:

| Feature | Designed | Automated | Executed | Passed | Failed | Bugs |
|---|---:|---:|---:|---:|---:|---:|
| FR-02 | `[ ]` | `[ ]` | `[ ]` | `[ ]` | `[ ]` | `[ ]` |
| FR-09 | `[ ]` | `[ ]` | `[ ]` | `[ ]` | `[ ]` | `[ ]` |
| FR-16 | `[ ]` | `[ ]` | `[ ]` | `[ ]` | `[ ]` | `[ ]` |
| **Total** | `[ ]` | `[ ]` | `[ ]` | `[ ]` | `[ ]` | `[ ]` |

- Số feature: **3**
- Số browser runs: **9**
- **Assessment Table chính thức [PDF §15]:** Bắt buộc dùng đúng 5 dòng chuẩn trong `README.md` (`Task 1 - Feature A/B/C: 25`, `Task 2 — Demo video: 15`, `Agent Skills: 10`, `Total: 100`).
- **Lưu ý `.gitignore` & file đề PDF:** Không đưa `reports/` vào `.gitignore` để repo public chứa đủ HTML reports theo PDF §14; không commit lẫn file đề gốc `2026.HW04.Automation Testing_En.pdf` vào gói nộp nếu không cần thiết.

### 13.3 Tên file nộp [PDF §14]

```text
23120372_HW04_AI_Automation_<SelfAssessedGrade>.zip
```

- `SelfAssessedGrade`: **3 chữ số**, từ `000` đến `100`.
- Ví dụ: `23120372_HW04_AI_Automation_100.zip` (chỉ dùng nếu thực sự đạt).

### 13.4 Nội dung bắt buộc trong zip [PDF §14]

- [ ] Main report (**Markdown + PDF**), gồm automation report + review/gap analysis.
- [ ] Link **public GitHub repository** (scripts, data files, HTML reports).
- [ ] **9 multi-browser HTML reports**.
- [ ] Link **YouTube unlisted demo video**.
- [ ] **AI Critique + AI Audit Report** (**Markdown + PDF**).
- [ ] **Git commit log** (text file).
- [ ] **Bug report** + screenshot trên GitHub Issues (nếu có).
- [ ] **README.md** chứa self-assessment table + test summary.
- [ ] Tài liệu hỗ trợ khác (nếu có): skill, fixtures, setup guide.

> Thiếu bất kỳ tài liệu bắt buộc nào → **0 điểm** [PDF §17].

### 13.5 Deadline

- **14/12/2026** (bạn xác nhận).
- Nộp qua Moodle.
- **Không được nộp muộn** [PDF §17].

### 13.6 Oral defense [PDF §13]

- **30% sinh viên** được chọn ngẫu nhiên có thể được mời **oral defense 5–7 phút** trong tuần sau deadline.
- Nội dung: giải thích cách hoàn thành HW04.
- Không phải deliverable nộp bài, nhưng phải chuẩn bị (xem checklist §16.10).

---

## 14. Ma trận truy vết yêu cầu PDF → deliverable

| Yêu cầu PDF | Nơi đáp ứng trong spec | Evidence |
|---|---|---|
| §1 General information | §1, §2 | Metadata, deadline, tools |
| §2 Guiding principles | §4 | AI Audit, review log, docs |
| §3 Learning outcomes | §2.1, §6, §7 | Scripts, reports, bug report |
| §4 SUT | §3.1 | README/report |
| §5 Feature selection | §3.2–3.5 | Bảng feature + xác nhận nhóm |
| §6 Task 1 — AI scripts | §6 | Scripts, data files, reports |
| §6 Task 1 — data-driven | §6.3 | `.csv`/`.json` |
| §6 Task 1 — assertions | §6.4 | Assertion inventory |
| §6 Task 1 — multi-browser | §6.5 | 9 reports |
| §6 Task 1 — review/fix | §6.6 | Review log |
| §6 Task 1 — bugs/non-automatable | §6.7 | Bug report + Issues |
| §6 Task 2 — video | §7 | YouTube link |
| §7 Agent Skill | §8 | Skill + video |
| §8 Allowed tools | §4.1 | AI Audit declaration |
| §9 AI Audit | §9 | Audit MD+PDF |
| §10 AI Critique | §10 | Critique MD+PDF |
| §11 Anti-cheat | §12 | Report branding + timestamp; video authorship |
| §12 Git commit log | §11 | ≥8 spec commits + log text |
| §13 Oral defense | §13.6, §16.10 | Chuẩn bị Q&A |
| §14 Submission | §13 | Zip + Moodle |
| §15 Assessment | §15 | Self-assessment |
| §16 References | §20 | Danh mục tham khảo |
| §17 Regulations | §1, §13.5 | Không muộn, không thiếu tài liệu, không copy |

---

## 15. Rubric

### 15.1 Rubric chính thức [PDF §15]

| No. | Criteria | Grade | Self-Assessed Grade |
|---|---|---|---|
| 1 | Task 1 — Feature A (FR-02) | 25 | |
| 1 | Task 1 — Feature B (FR-09) | 25 | |
| 1 | Task 1 — Feature C (FR-16) | 25 | |
| 2 | Task 2 — Demo video | 15 | |
| 3 | Agent Skills | 10 | |
| | **Total** | **100** | |

### 15.2 Rubric con cho mỗi feature (25 điểm/feature)

> Thang **nội bộ** để tự chấm/phủ yêu cầu; không phải thang điểm chính thức của giảng viên.

| Mã | Tiêu chí | Điểm | Đạt khi |
|---|---|---:|---|
| F1 | ≥12 test case automated, có traceability, có kết quả chạy | 6 | ≥12 dòng Automated=Yes; executed |
| F2 | Data-driven đúng chuẩn | 4 | Data trong `.csv`/`.json` riêng; không inline array/object |
| F3 | ≥3 assertion pattern | 3 | Inventory ≥3 pattern khác nhau thực chất |
| F4 | 3 browser + ≥3 run/feature + report | 5 | Đủ 3 browser; mỗi run có HTML report |
| F5 | Report branding + timestamp | 3 | Thấy `Run by: 23120372` + ISO timestamp |
| F6 | Human review & fix log | 3 | Nêu lỗi AI, nguyên nhân, cách sửa, evidence |
| F7 | Completeness: end-to-end, bug, non-automatable | 1 | Suite chạy end-to-end; bug thật đủ evidence; case không automate có lý do |
| | **Tổng/feature** | **25** | |

### 15.3 Rubric Task 2 — Demo video (15 điểm)

| Mã | Tiêu chí | Điểm | Đạt khi |
|---|---|---:|---|
| D1 | YouTube unlisted, ≥5 phút, tiếng Việt | 4 | Link mở được; đủ thời lượng; narration tiếng Việt |
| D2 | Demo 1 script end-to-end + multi-browser + HTML report | 5 | Video thể hiện rõ 3 browser và report |
| D3 | Narrate ≥1 fix trong review | 3 | Có lỗi AI → cách sửa → chạy lại |
| D4 | Authorship evidence | 3 | Face-cam hoặc `whoami` + `hostname` |
| | **Tổng** | **15** | |

### 15.4 Rubric Agent Skill (10 điểm)

| Mã | Tiêu chí | Điểm | Đạt khi |
|---|---|---:|---|
| S1 | Skill áp dụng workflow, có thể tái sử dụng | 5 | Skill artifact + README; thể hiện data-driven, multi-browser, maintenance |
| S2 | Video demo skill end-to-end trên feature hoàn chỉnh | 5 | Video cho thấy dùng skill từ đầu đến cuối |
| | **Tổng** | **10** | |

### 15.5 Cách tự chấm

1. Chấm từng feature theo F1–F7; chỉ cho điểm khi **có evidence** (file/link/report).
2. Cộng 3 feature + D1–D4 + S1–S2.
3. Ghi `SelfAssessedGrade` dạng 3 chữ số.
4. **Không inflate**: nếu thiếu tài liệu bắt buộc, toàn bài 0 theo PDF.
5. Đối chiếu checklist §16 trước khi chốt.

### 15.6 Chiến lược tối đa điểm

| Ưu tiên | Việc |
|---|---|
| P0 | Đủ 3 feature; ≥12 case/feature; data-driven; 3 assertions; 3 browser; 9 report có branding/timestamp |
| P0 | Review/fix log; bug thật + Issue + screenshot; non-automatable |
| P0 | Video ≥5 phút đúng nội dung; AI Audit + Critique; ≥8 commit spec; zip đủ |
| P1 | Tăng chất lượng: thêm case (14–16/feature), thêm assertion pattern, bug rõ ràng, review sâu |
| P1 | Agent Skill có template + demo end-to-end |
| P2 | Polish report, ảnh minh họa, README rõ ràng |

> Không hy sinh P0 để làm P1/P2.

---

## 16. Checklist

### 16.1 Trước khi bắt đầu

- [ ] Xác nhận 3 feature FR-02 / FR-09 / FR-16 đúng HW02.
- [ ] Xác nhận không trùng feature với thành viên nhóm; ghi tên + FR vào report.
- [ ] Repo public đã tạo: `https://github.com/tinphan247/-KTPM-2026-HW04-Automation-Testing`.
- [ ] Đã clone SUT và chạy được backend + frontend web + frontend admin.
- [ ] Đã cài Playwright + browsers (Chromium/Firefox/WebKit).
- [ ] Đã chọn reporter: Playwright HTML reporter.
- [ ] Đã xác nhận deadline **14/12/2026**.

### 16.2 Checklist chung cho mỗi feature

- [ ] Dẫn AI step-by-step, không one-shot.
- [ ] Có ≥12 test case automated.
- [ ] Có bảng traceability TC ↔ FR ↔ data ↔ spec file.
- [ ] Test data trong `.csv`/`.json` riêng.
- [ ] Không còn inline array/object test data.
- [ ] Có ≥3 assertion pattern khác nhau.
- [ ] Đã review/sửa selectors.
- [ ] Đã review/sửa assertions yếu/thiếu.
- [ ] Đã bổ sung edge cases AI bỏ sót.
- [ ] Đã xử lý flaky waits.
- [ ] Có review log: AI sai gì, vì sao, sửa thế nào.
- [ ] Chạy pass/ghi nhận fail trên 3 browser.
- [ ] Mỗi browser run có HTML report.
- [ ] Mỗi report có `Run by: 23120372`.
- [ ] Mỗi report có ISO timestamp.
- [ ] Bug thật → Markdown + GitHub Issue + screenshot.
- [ ] Case không automate được → ghi lý do.

### 16.3 FR-02 — Login and account lockout

- [ ] Data file `data/fr02-login.csv` tồn tại và được dùng.
- [ ] Có case login thành công.
- [ ] Có case sai password / invalid input.
- [ ] Có case lockout (theo FR-02).
- [ ] Có case retry khi đang lock.
- [ ] Có case unlock sau thời gian lock.
- [ ] Có reset state/counter giữa các test.
- [ ] Có ≥3 assertion pattern.
- [ ] Có 3 report: FR-02 × Chromium/Firefox/WebKit.

### 16.4 FR-09 — Discount coupons

- [ ] Data file `data/fr09-coupons.json` tồn tại và được dùng.
- [ ] Có case coupon hợp lệ.
- [ ] Có case coupon sai/không tồn tại.
- [ ] Có case boundary min-order (theo HW02).
- [ ] Có case usage limit / expired (theo HW02).
- [ ] Có case percent/fixed (theo HW02).
- [ ] Có assertion trên discount amount và total.
- [ ] Có reset coupon state trước suite.
- [ ] Có 3 report: FR-09 × Chromium/Firefox/WebKit.

### 16.5 FR-16 — Product import from CSV

- [ ] Data file `data/fr16-import.json` tồn tại và được dùng.
- [ ] Có fixtures CSV hợp lệ.
- [ ] Có fixtures CSV lỗi (empty/header/row).
- [ ] Có case quoted comma/RFC4180 (theo HW02).
- [ ] Có assertion trên row count.
- [ ] Có assertion trên success/error message.
- [ ] Có cleanup dữ liệu import.
- [ ] Có 3 report: FR-16 × Chromium/Firefox/WebKit.

### 16.6 Toàn suite

- [ ] Tổng ≥36 test case automated.
- [ ] Tổng ≥9 browser runs.
- [ ] Suite chạy end-to-end.
- [ ] Đã phân loại failure: SUT bug / script bug / môi trường / flaky.
- [ ] Có test summary: designed, automated, executed, passed, failed.
- [ ] Có danh sách bug + link Issues.
- [ ] Có danh sách non-automatable + lý do.

### 16.7 Tài liệu

- [ ] Main report Markdown.
- [ ] Main report PDF.
- [ ] Main report có automation report + review/gap analysis.
- [ ] AI Audit Report đầy đủ interaction (tool, date/time, prompt, output).
- [ ] AI Audit Report Markdown + PDF.
- [ ] AI Critique 200–300 từ, trả lời đủ 3 câu.
- [ ] AI Critique Markdown + PDF.
- [ ] README.md có self-assessment table.
- [ ] README.md có test summary đầy đủ metric.
- [ ] README.md có demo video link.
- [ ] Git commit log text file.

### 16.8 Video & Agent Skill

- [ ] Video demo unlisted YouTube.
- [ ] Video ≥5 phút.
- [ ] Narration tiếng Việt.
- [ ] Video demo 1 script end-to-end.
- [ ] Video thể hiện multi-browser run.
- [ ] Video thể hiện HTML report.
- [ ] Video narrate ≥1 fix trong review.
- [ ] Video có face-cam hoặc `whoami` + `hostname`.
- [ ] Có Agent Skill artifact.
- [ ] Có README/hướng dẫn dùng skill.
- [ ] Có video demo skill end-to-end trên feature hoàn chỉnh.

### 16.9 Git & package

- [ ] Repo public.
- [ ] ≥8 commit thay đổi test-script files (`.spec.js`, `.spec.ts`, hoặc tương đương).
- [ ] Không tính commit chỉ sửa README/PDF/docs.
- [ ] Đã xuất `git_commit_log.txt`.
- [ ] Zip đúng format `23120372_HW04_AI_Automation_<Grade>.zip`.
- [ ] Grade là 3 chữ số (`000`–`100`).
- [ ] Zip có đủ main report MD+PDF.
- [ ] Zip có link repo.
- [ ] Zip có 9 HTML reports.
- [ ] Zip có video link.
- [ ] Zip có AI Critique + AI Audit MD+PDF.
- [ ] Zip có git log.
- [ ] Zip có bug report + screenshot (nếu có bug).
- [ ] Zip có README.md.
- [ ] Đã nộp Moodle trước **14/12/2026**.
- [ ] Không nộp muộn.
- [ ] Không copy bài/prompt của người khác.

### 16.10 Chuẩn bị oral defense [PDF §13]

- [ ] Giải thích được cách chọn FR-02/FR-09/FR-16.
- [ ] Giải thích được kiến trúc script + data-driven.
- [ ] Giải thích được ≥1 lỗi AI và cách sửa.
- [ ] Giải thích được multi-browser + report.
- [ ] Giải thích được bug report + non-automatable.
- [ ] Giải thích được Agent Skill.
- [ ] Sẵn sàng demo 5–7 phút nếu được chọn.

---

## 17. Rủi ro & cách xử lý

| Rủi ro | Cách xử lý |
|---|---|
| FR-02 lockout state dính giữa test | Reset DB/account trước mỗi case; dùng tài khoản riêng; không chạy song song các case lockout |
| FR-09 coupon usage/expiry bị trừ dần | Seed/reset coupon; dùng coupon riêng; kiểm soát thời gian |
| FR-16 import để lại dữ liệu | Cleanup product/DB sau mỗi case; dùng fixture riêng |
| AI sinh selector fragile | Review + thay bằng role/label/test-id ổn định hơn |
| AI viết assertion yếu (`expect(true)`) | Thay bằng assertion cụ thể; kiểm tra inventory |
| AI hardcode data | Tách ra `.csv`/`.json`; review code |
| AI bỏ sót edge case | Đối chiếu HW02 test case + FR; bổ sung |
| Flaky wait | Dùng web-first assertion/auto-wait; bỏ sleep mù |
| Report thiếu branding/timestamp | Kiểm tra từng report trước khi nộp; regenerate nếu thiếu |
| Không tìm thấy bug | Không bịa; ghi rõ không phát hiện defect từ failing assertion |
| <8 commit test-script | Tách commit theo từng thay đổi script thực chất |
| Thiếu tài liệu | Checklist §16.9; thiếu bất kỳ mục nào → 0 |
| Nộp muộn | Không được nộp muộn; nộp trước 14/12/2026 |
| Copy prompt/bài | 0 điểm cả hai bên |

---

## 18. Giả định & việc cần xác nhận

1. **Tên sinh viên**: Phan Trung Tín (bạn xác nhận).
2. **Deadline** 14/12/2026 do bạn cung cấp; đối chiếu lại Moodle trước khi nộp.
3. **AI tool**: Gemini (bạn xác nhận) — dùng tên này trong AI Audit.
4. **Nhóm**: HW02 ghi đã xác nhận không trùng feature; cần xác nhận lại và ghi tên/FR vào report.
5. **Tài khoản test**: dùng tài khoản đã xác minh ở HW02; nếu DB reset thì tạo lại và ghi vào setup guide.
6. **Repo HW04** đã có spec — cần khởi tạo Playwright project và commit tiếp theo.
7. **Số test case HW02** (37/48/52) là số đã thiết kế, không phải cam kết automate toàn bộ trong HW04; chỉ cần ≥12 UI-automatable/feature.

---

## 19. Ghi chú cuối

- Spec này **chưa tạo script, chưa chạy test, chưa tạo report**; chỉ là kế hoạch và tiêu chí nghiệm thu.
- Mọi kết quả trong report/README phải là **kết quả thật** sau khi chạy.
- Không đưa số liệu, bug, timestamp, screenshot hoặc video giả vào bài nộp.
- Khi hoàn thành, đối chiếu lại **Checklist §16** và **Rubric §15** trước khi đặt tên zip và nộp Moodle.

---

## 20. Tài liệu tham khảo [PDF §16]

- ISTQB Foundation Level Syllabus (latest edition).
- Hardman, P. (2025). *A Post-AI Learning Taxonomy*.
- Fuster Rabella, M. (2025). *OECD Education Working Paper No. 338*.
- Anthropic (2025). *Building Reliable AI Test Agents* — engineering blog.
- DeepEval & Promptfoo documentation — LLM testing frameworks.
