# Hướng dẫn Demo cho buổi báo cáo vấn đáp

Mã tài liệu: **DEMO-01** · Ngày lập: 2026-11-30 · Người phụ trách demo: **Mạnh (TV1, Test Lead)**
Đối tượng: buổi vấn đáp trực tiếp với giảng viên · Thời lượng mục tiêu: **15–20 phút**
Tài liệu liên quan: `reports/handoff-checklist.md` §14 · `docs/slides/slide-08-mccabe.md` · `submission/` (4 tài liệu nộp)

---

## 0. Nguyên tắc chỉ đạo demo

| Nguyên tắc | Lý do | Cụ thể |
|---|---|---|
| **Demo phải có bằng chứng máy** | Giảng viên muốn thấy sản phẩm thật, không phải lời nói | Luôn mở terminal chạy lệnh thật, không mô tả bằng miệng |
| **Demo ưu tiên "cổng kiểm tra"** (gate) trước mọi thứ khác | Cổng kiểm tra là bằng chứng ngắn gọn nhất rằng hồ sơ nhất quán | Mở đầu bằng `npm run gate` (3 giây) |
| **Mọi con số trên màn hình phải truy được về file thô** | Đây là điểm mạnh nhất của dự án — điểm yếu của nhiều đồ án | Chỉ mở file có thật: `reports/execution-log.csv`, `reports/raw/*.json` |
| **Demo hạn chế trước khi demo thành công** | Báo cáo trung thực là yêu cầu của đề bài, không phải điểm yếu | Chủ động nói "5/8 exit criteria chưa đạt, vì lý do X" || **Không demo thứ đã biết sẽ hỏng** | Site đích là production, có thể đã thay đổi | Không demo UAT (chưa chạy), không demo k6 tải nặng |

---

## 1. Kịch bản tổng thể (15–20 phút)

| # | Phần | Thời lượng | Màn hình | Mục tiêu trả lời |
|---|---|---|---|---|
| 1 | Bối cảnh: Hướng 2 và vì sao là 3 site thật | 2 phút | Slide mở đầu | "Chúng em test cái gì, trên cái gì?" |
| 2 | **Cổng kiểm tra (gate)** — truy vết 100% | 3 phút | Terminal | "Yêu cầu ↔ test case ↔ lỗi có khớp không?" |
| 3 | **Bằng chứng máy**: 1 spec Playwright tái hiện lỗi Critical | 5 phút | Terminal + trình duyệt | "Test tự động có thật không?" |
| 4 | **Báo cáo lỗi**: từ Fail → defect → bằng chứng | 4 phút | Editor mở CSV + ảnh | "Quy trình báo cáo lỗi ra sao?" |
| 5 | **Sản phẩm nộp**: Excel + 4 tài liệu | 3 phút | Excel + Markdown | "Đã nộp đủ và nhất quán chưa?" |
| 6 | Thiết kế test & McCabe (nếu giảng viên hỏi) | 2 phút | `docs/slides/slide-08-mccabe.md` | "Thiết kế test có bằng chứng đủ không?" |
| 7 | Hạn chế & việc còn nợ | 1 phút | Slide | "Còn thiếu gì?" |

> **Ưu tiên nếu bị cắt thời gian:** giữ nguyên phần 2 + 3 + 4. Đây là 3 phần chứng minh "đồ án là thật". Phần 5 và 6 có thể nói bằng lời.

---

## 2. Phần 1 — Bối cảnh (2 phút)

Nói, không mở terminal:

> "Chúng em chọn **Hướng 2**: thiết kế và kiểm thử cho phần mềm **đang hoạt động**. Vì không có mã nguồn và không được triển khai, chúng em chọn 3 website spa thú cưng đang vận hành thật: **T1 Pet NGON**, **T2 Mật Pet Family**, **T3 Pretty Paws**. Yêu cầu của đề bài là *mô tả chi tiết lại yêu cầu và tính năng* — nên chúng em đã **phân tích ngược** từ hành vi thật của site, đặc tả được trong SRS-01, rồi thiết kế và chạy test trên chính site đó."

Rồi chỉ vào 3 dòng số liệu (có sẵn trên slide):

- **60 yêu cầu** (53 chức năng + 7 phi chức năng) + 18 business rule + 8 use case
- **238 test case** · **186 đã thực thi** (148 Pass · 31 Fail · 7 Blocked) · 44 chưa thực thi
- **46 defect** · RTM bao phủ **100%**

---

## 3. Phần 2 — Cổng kiểm tra (3 phút) ★ điểm mấu chốt

Đây là phần demo **bắt buộc**, và là thứ ấn tượng nhất vì chứng minh tính nhất quán của cả hồ sơ.

### 3.1 Lệnh 1 — `npm run gate`

```powershell
npm run gate
```

Chạy mất **~3 giây**. Giảng viên sẽ thấy 4 cổng kiểm tra lần lượt xanh:

| Cổng | Nội dung hiển thị | Ý nghĩa |
|---|---|---|
| `req:check` | 0 vi phạm đặc tả | Mọi yêu cầu trong SRS đều có nghiệm thu định lượng |
| `rtm:check` | truy xuất 2 chiều 100% | Yêu cầu → test case → lỗi, không sót |
| `assign:check` | 4/4 nguyên tắc · chênh lệch 6 ≤ 7 | Công việc chia đều 4 thành viên |
| `exit:check` | **3/8 đạt** | ← điểm cần chủ động giải thích (xem §8) |

### 3.2 Lệnh 2 — `npm run submission:check`

```powershell
npm run submission:check
```

Chạy **~6 giây**. Cổng này kiểm tra riêng bộ 4 tài liệu nộp: số trong Markdown khớp số trong Excel, đủ 9 sheet, đúng 18 cột, bảng Markdown đúng định dạng.

### 3.3 Lệnh 3 — `npm run rtm:check` (dự phòng, nếu giảng viên hỏi sâu)

```powershell
npm run rtm:check
```

Mở thêm `docs/rtm.csv` để chỉ ra một yêu cầu cụ thể → các test case của nó → defect tương ứng.

### 3.4 Câu nói kèm (dựng sẵn)

> "Cổng này không kiểm tra code — nó kiểm tra **tính nhất quán của hồ sơ**. Nó đọc số liệu từ một nguồn duy nhất `scripts/lib/canonical.mjs`, rồi so với từng con số trong 4 tài liệu nộp và trong file Excel. Nếu anh/chị sửa một con số trong báo cáo mà không sửa nguồn, cổng sẽ đỏ."

---

## 4. Phần 3 — Bằng chứng máy: Playwright tái hiện lỗi Critical (5 phút) ★★ mạnh nhất

### 4.1 Lệnh demo

Chạy **một test case duy nhất** để demo nhanh (~17 giây):

```powershell
npx playwright test --project=t1 tests/e2e/t1/m6-surcharge.spec.ts -g "TC-T1-M6-019" --reporter=list
```

Kết quả thật em đã chạy lúc 2026-11-30:

```
1 failed
  [t1] › tests\e2e\t1\m6-surcharge.spec.ts:236:3 › T1 Pet NGON — M6 Phụ thu tại nhà ›
  TC-T1-M6-019: Nhập địa chỉ xa khoảng 20 km không hiển thị con số phụ thu cố định
```

> **Không cần sửa gì cả** — Fail ở đây là **kết quả đúng**. Đây chính là điểm demo cần nói rõ.

### 4.2 Kịch bản nói khi lỗi hiện ra (đây là phần quan trọng nhất)

Giảng viên sẽ thấy màn hình đỏ. Anh **đừng vội sửa**. Hãy nói:

> "Đây chính là lỗi **Critical `DEF-043`** mà nhóm phát hiện ngày 29/11. Yêu cầu `FR-M6-06` quy định: trên 15 km thì phải hiện *'Liên hệ — Báo giá riêng'* thay vì một con số phụ thu cố định. Nhưng site **vẫn tính công thức** và hiện **'+ 88.000₫'** cho địa chỉ cách 15,7 km. Test tự động của chúng em phát hiện đúng điều đó."

Rồi chỉ vào phần log Playwright in ra:

```
+ Phụ thu tận nhà
+ 50.000₫
+ Phí di chuyển (15.7km)
+ 88.000₫
Tạm tính
293.000₫
```

> "Đây là **ảnh chụp màn hình thật** của site lúc test chạy — Playwright tự lưu lại khi Fail. Nhóm không có quyền sửa site của bên thứ ba, nên chúng em ghi nhận lỗi và báo cáo, **không hạ tiêu chí để làm xanh**."

### 4.3 Mở rộng (nếu còn thời gian): chạy cả spec

```powershell
npx playwright test --project=t1 tests/e2e/t1/m6-surcharge.spec.ts --reporter=list
```

Kết quả thật: **13 passed · 2 failed** (1.7 phút). Câu nói:

> "Cùng một file test có **13 ca Pass** và **2 ca Fail**. Các ca Fail là lỗi thật của site, không phải script hỏng — vì 13 ca còn lại cùng chạy trên cùng trang mà vẫn xanh."

### 4.4 Có thể thay bằng: demo lỗi wizard `DEF-042`

```powershell
npx playwright test --project=t1 tests/e2e/t1/m4-booking.spec.ts -g "TC-T1-M4-004" --reporter=list
```

Lỗi: nút "Tiếp tục" ở bước 1 **luôn bật** dù chưa chọn dịch vụ → người dùng bỏ qua được bước chọn loài/cân nặng (vi phạm `FR-M4-06`).

> **Lưu ý an toàn:** script chỉ đọc và điền form, **không bấm "Xác nhận đặt lịch"** → không tạo đơn thật trên production. Điều này tuân thủ ADR-11 (kiểm thử không phá hại) mà anh có thể nhắc lại.

---

## 5. Phần 4 — Từ lỗi đến báo cáo lỗi (4 phút)

### 5.1 Mở bảng defect

```powershell
code docs/defects/defects.csv
```

Chỉ vào **cột `Defect_ID`, `TC_ID`, `Requirement_ID`, `Priority`, `Steps`, `Expected`, `Actual`, `Evidence`, `Status`** và nói:

> "Mỗi lỗi đều có **đủ 10 trường**: mã lỗi, test case sinh ra nó, yêu cầu bị vi phạm, mức độ, các bước tái hiện, kết quả mong đợi, kết quả thực tế, **đường dẫn bằng chứng máy**, trạng thái, và ghi chú xử lý."

### 5.2 Trả lời câu hỏi khó: "Vì sao các lỗi vẫn `Open`?"

Đây là câu hỏi **rất dễ** được hỏi. Trả lời:

> "Vì đây là site của bên thứ ba đang vận hành thật, nhóm không có quyền sửa. Theo vòng đời lỗi trong `docs/design/usecase-workflow.md` §5.2, lỗi chỉ chuyển sang `Closed` khi chủ site sửa và nhóm re-test xác nhận. Nhóm đã re-test **22 lỗi** vào ngày 22/11: **cả 22 đều vẫn tái hiện, 0 đóng được**. Nhóm cũng **không sửa test case để làm xanh** — mọi số liệu trong báo cáo đều truy được về bản ghi thực thi."

### 5.3 Mở bằng chứng thô

Mở `reports/raw/probe-t1-km-2026-11-22.json` — file probe đo trực tiếp 5 địa chỉ >15 km. Nói:

> "Đây là **bằng chứng gốc**, không phải báo cáo. Chúng em lưu JSON kết quả đo DOM thật. Mọi con số trong báo cáo cuối đều đọc lại từ các file như thế này — không có con số ước lượng."

---

## 6. Phần 5 — Sản phẩm nộp: Excel + 4 tài liệu (3 phút)

### 6.1 Mở file Excel

```
submission/03-Thiet-ke-va-mo-ta-test-case.xlsx
```

Chỉ vào **9 sheet**:

| Sheet | Nội dung |
|---|---|
| Tong quan | Dashboard: số ca, số lỗi, coverage |
| T1 / T2 / T3 | Test case theo từng hệ thống |
| NFR | 44 ca phi chức năng (perf, a11y, security, responsive) |
| UAT | 8 kịch bản UAT |
| RTM | Ma trận truy vết 60 yêu cầu |
| Defects | 46 lỗi |
| Bang gia chuan | Bảng giá chuẩn dùng làm baseline |

Chỉ vào **18 cột chuẩn** của sheet T1: `TC_ID · Requirement_ID · System · Title · Priority · Type · Technique · Precondition · Steps · Test_Data · Expected_Result · Actual_Result · Status · Defect_ID · Owner · Environment · Evidence · Notes`.

### 6.2 Mở 4 tài liệu (nói nhanh, chỉ mở 1)

Mở `submission/01-Dac-ta-yeu-cau-phan-mem-tom-tat.md` — đây là tài liệu **quan trọng nhất** vì nó thể hiện yêu cầu H2-1 của đề bài (mô tả chi tiết lại yêu cầu). Chỉ vào:

- Bảng yêu cầu chức năng theo module (M1–M7) với tiêu chí nghiệm thu định lượng
- Bảng business rule
- 4 bảng quyết định
- Use case

> "Đây là **đặc tả đích** của chúng em — viết bằng phương pháp **phân tích ngược**: quan sát hành vi thật của site, đối chiếu giá hiển thị với hành vi, rồi mới viết yêu cầu. Mỗi yêu cầu đều có **tiêu chí nghiệm thu định lượng** để test được."

---

## 7. Phần 6 — Thiết kế test & McCabe (2 phút, dự phòng)

Mở `docs/slides/slide-08-mccabe.md`. Nói:

> "Vì site đích không có mã nguồn, McCabe — vốn là kỹ thuật hộp trắng — không áp dụng trực tiếp được. Chúng em dựng **CFG từ 4 bảng quyết định trong SRS §8**, vì bảng quyết định chính là CFG rút gọn. Kết quả: \(V(G)\) tổng = **21** là số ca tối thiểu; bộ test có **33 ca** thuộc 4 bảng này → đạt 4/4. Độ bao phủ đo trên bộ test thật: **Statement 100% · Branch 94,3% · Condition 100%**."

Rồi nói thêm 1 câu về điểm mạnh của phương pháp:

> "Kỹ thuật này bắt được lỗi mà *chạy test* không bắt được: ca `TC-T1-M6-010` ban đầu kỳ vọng thu 120.000₫ theo công thức suy luận, nhưng `BR-05` quy định trên 15 km phải *báo giá riêng* → mâu thuẫn SRS ↔ test case được phát hiện và sửa **trước khi** chạy."

---

## 8. Phần 7 — Hạn chế và việc còn nợ (1 phút) ★ nói chủ động

Giảng viên sẽ đánh giá cao việc nhóm **tự nói ra giới hạn** thay vì để giảng viên phát hiện.

Nói:

> "Về exit criteria: **3/8 đạt**. 5 tiêu chí chưa đạt là EC-2, EC-3, EC-5, EC-6 — nguyên nhân là lỗi **của site đích** mà nhóm không có quyền sửa; và EC-7 là UAT với người dùng ngoài nhóm, chưa thực hiện được. Chúng em chọn **báo cáo trung thực** thay vì hạ tiêu chí để xanh — đó là nguyên tắc của kiểm thử."

Và nói rõ việc còn nợ (từ `reports/handoff-checklist.md`):

| # | Việc còn nợ | Người |
|---|---|---|
| 1 | Thực hiện UAT với 5–8 người ngoài nhóm (đóng EC-7) | Lộc |
| 2 | Chạy 44 ca chức năng còn "Chưa thực thi" (Tài 20 · Mạnh 9 · Lộc 9 · Ngân 6), trong đó **39 ca Critical/High** | Tất cả |
| 3 | Chạy `npm run lh:scan` + `lh:scan:booking` lần cuối (re-test `DEF-019`/`DEF-020`/`DEF-046`) | Mạnh |
| 4 | Chạy 2 ca tương thích Safari + Edge (`TC-NFR-04-003`, `-004`) | Tài |
| 5 | Bàn giao dossier 46 defect cho chủ site kèm khuyến nghị ưu tiên | Mạnh |
| 6 | Chốt `BR-06` (thiếu gói "Combo Tắm + Vệ sinh" +70.000₫) + FAQ T1 ghi nhầm 70k cho Tắm | Test Lead |
| 7 | Re-test `DEF-028` cần SĐT khách hàng thật | Cần phép chủ site |

---

## 9. Danh sách câu hỏi khó dựng sẵn + cách trả lời

| # | Câu hỏi của giảng viên | Cách trả lời |
|---|---|---|
| 1 | **"Sao test tự động mà Fail? Script có đúng không?"** | "13 ca cùng file vẫn Pass. Fail là **lỗi thật của site**, có bằng chứng máy kèm theo: ảnh chụp màn hình + `error-context.md` + probe JSON đo DOM. Đối chiếu với `FR-M6-06` và `BR-05` là lỗi sản phẩm, không phải lỗi kỳ vọng." |
| 2 | **"Không có mã nguồn thì kiểm thử kiểu gì?"** | "Đặc tả đích bằng **phân tích ngược**; kiểm thử **hộp đen + hộp xám**: hộp đen bằng Playwright/axe/Lighthouse/k6, hộp xám bằng **truy vết yêu cầu** — RTM nối từng yêu cầu với test case và lỗi. Việc này được ghi trong ADR-09/11/13/15." |
| 3 | **"Chứng minh test case đủ bao phủ yêu cầu?"** | "`npm run rtm:check` → truy xuất 2 chiều 100%, 60/60 yêu cầu có test. Về **số lượng** tối thiểu: McCabe V(G) = 21 ca tối thiểu cho 4 bảng quyết định, bộ test có 33 ca. Về **chất lượng** kỳ vọng: 9 kỹ thuật EP/BVA/DT/ST/UC." |
| 4 | **"Vì sao 5/8 exit criteria không đạt?"** | "EC-2/5/6 fail vì lỗi site đích (nhóm không có quyền sửa — ADR-13). EC-7 = HUMAN-PENDING vì UAT cần người dùng ngoài nhóm. Chúng em **không hạ tiêu chí**: đã có 1 lần script báo đạt chỉ vì *file báo cáo tồn tại* — em sửa **công thức đo** chứ không sửa kết quả, xem `reports/gates/day-14.md` §3.1." |
| 5 | **"Có tự ý sửa test case để làm xanh không?"** | "Không. Quy tắc: **không sửa ca đã Fail**; chỉ sửa ca *chưa thực thi* khi giả định sai về hành vi thật (có ghi trong `docs/PROGRESS.md` ngày 11). Ngoài ra chúng em còn sửa **công thức đo** EC-7 và bảng tổng hợp khi phát hiện sai lệch số liệu." |
| 6 | **"Có thật sự chạy test trên site production không?"** | "Có, nhưng theo ranh giới ADR-11: tần suất thấp (`workers: 1`, `retries: 0`), chỉ đọc và điền form, **không bấm xác nhận đặt lịch** → không tạo đơn thật. Chúng em có telemetry đo 780 request / 107 XHR / **0 request ghi dữ liệu** để chứng minh." |
| 7 | **"Phạm vi nào của hệ thống bị bỏ sót?"** | "Có, và chúng em ghi rõ: McCabe chỉ dựng CFG từ **4 bảng quyết định** trong SRS, không phải toàn bộ logic 3 site; 2 nhánh chưa đi được là hệ quả của kiểm thử không phá hại; UAT chưa chạy. Chi tiết ở `docs/design/mccabe-coverage.md` §4." |
| 8 | **"Có làm được báo cáo lỗi kiểu Jira không?"** | "Không dùng Jira vì không được cấp quyền truy cập hệ thống của nhóm. Thay vào đó nhóm dùng **defect log có cấu trúc** (`docs/defects/defects.csv`) + **bằng chứng máy** + **vòng đời lỗi** theo `docs/design/usecase-workflow.md` §5.2 — mỗi lỗi có Status, Priority, bước tái hiện, kết quả mong đợi/thực tế, đường dẫn bằng chứng." |
| 9 | **"Chứng minh công việc chia đều?"** | "`npm run assign:check` → 4/4 nguyên tắc phân công đạt, chênh lệch khối lượng 6 ca ≤ ngưỡng 7 (Tài 55 · Mạnh 56 · Lộc 58 · Ngân 61); kèm `docs/ASSIGNMENT.md` và biên bản review chéo." |
| 10 | **"Vì sao 238 ca mà chỉ 186 ca chạy?"** | "44 ca còn lại là ca **mở rộng** (biên bản giá, nhiều khung giờ, kịch bản UAT). Về nhóm **Critical/High** có 207 ca, đã thực thi **168 ca (81,2%)**, còn **39 ca Critical/High chưa thực thi** — đây là việc còn nợ đã ghi ở `reports/handoff-checklist.md` và `reports/final-test-report.md` §10. Nhóm không tự hạ tiêu chí EC-2 (đòi 100%) cho xanh." |

---

## 10. Checklist trước buổi bảo vệ

### 10.1 Kiểm tra môi trường (1 giờ trước)

- [ ] `npm install` đã chạy, `node_modules` đầy đủ
- [ ] `npm run gate` → exit 0
- [ ] `npm run submission:check` → exit 0
- [ ] `npm run lint` → 0 error · `npm run typecheck` → sạch
- [ ] Chạy thử **1 lần** lệnh demo chính: `npx playwright test --project=t1 tests/e2e/t1/m6-surcharge.spec.ts -g "TC-T1-M6-019"` — phải ra **1 failed** (Fail ở đây là đúng)
- [ ] Mở được Excel `submission/03-Thiet-ke-va-mo-ta-test-case.xlsx`
- [ ] Mở VS Code với `docs/defects/defects.csv`, `reports/execution-log.csv`, `reports/final-test-report.md`
- [ ] Đã bật sẵn 4 tab: **Terminal** · **VS Code** · **Excel** · **Trình duyệt** (mở sẵn petngon.vn)
- [ ] Tắt thông báo email/slack, tắt chế độ ngủ máy
- [ ] Có sẵn **bản in** 4 tài liệu nộp (phòng máy hỏng)

### 10.2 Lưu ý về site đích

- Site đích là production → **có thể đã thay đổi** kể từ 29/11.
- Nếu ca demo **không còn Fail** (site đã sửa): đừng hoảng. Nói: *"Lỗi này đã được chủ site sửa — bằng chứng lịch sử vẫn còn trong `reports/raw/`"*, rồi chuyển sang demo lỗi khác hoặc demo `npm run gate`.
- Nếu site **chậm/lỗi tải**: chuyển ngay sang phần 2 (gate) và phần 5 (sản phẩm nộp) — 2 phần này không phụ thuộc mạng.

### 10.3 Phương án dự phòng

| Rủi ro | Phương án |
|---|---|
| Internet chậm / site không tải | Bỏ phần 3, dùng **ảnh chụp đã lưu** trong `reports/playwright/` + mở `reports/raw/playwright-report.json` |
| `npm run gate` báo đỏ | Kiểm tra `git status` — có thể có file chưa commit. Dự phòng: mở `docs/rtm.csv` để trình bày truy vết bằng tay |
| Máy tính bị treo | Có **bản in** + ảnh chụp màn hình từng bước (chụp sẵn 1 vòng demo trước 1 ngày) |

---

## 11. Phụ lục — Lệnh demo đầy đủ theo thứ tự

```powershell
# 0. Chuẩn bị
git pull                                   # đảm bảo code mới nhất
npm install

# 1. Cổng kiểm tra (3 giây) — MỞ ĐẦU BUỔI DEMO
npm run gate
npm run submission:check

# 2. Bằng chứng máy (17 giây cho 1 ca, 1.7 phút cho cả spec)
npx playwright test --project=t1 tests/e2e/t1/m6-surcharge.spec.ts -g "TC-T1-M6-019" --reporter=list
npx playwright test --project=t1 tests/e2e/t1/m4-booking.spec.ts -g "TC-T1-M4-004" --reporter=list

# 3. Tùy chọn: chạy NFR tự động
npm run test:a11y                          # axe-core
npm run security:scan                      # header bảo mật + TLS + cookie + rò rỉ key

# 4. Mở tài liệu
code docs/defects/defects.csv
code reports/execution-log.csv
code reports/final-test-report.md
code reports/raw/probe-t1-km-2026-11-22.json
start submission\03-Thiet-ke-va-mo-ta-test-case.xlsx
```

---

## 12. Bốn câu tóm tắt để kết thúc buổi demo

Nếu giảng viên hỏi "Tóm tắt lại đi", trả lời đúng 4 câu:

1. **Đặc tả**: chúng em **phân tích ngược** 3 site đang vận hành thật → SRS-01 với **60 yêu cầu** có tiêu chí nghiệm thu định lượng.
2. **Thiết kế test**: **238 ca** theo 9 kỹ thuật, có **McCabe V(G)** chứng minh đủ số ca tối thiểu (21 → 33 ca thực tế).
3. **Thực thi**: **186/238 ca** đã chạy bằng **bằng chứng máy** (Playwright · axe · Lighthouse · k6) → phát hiện **46 lỗi**, trong đó có lỗi **Critical** về tính phụ thu và luồng đặt lịch.
4. **Truy vết & báo cáo**: **RTM 100%** (60/60), **3/8 exit criteria đạt**, và **5/8 không đạt vì lỗi site đích — báo cáo trung thực thay vì hạ tiêu chí**.
