# 04 – Tóm tắt kết quả kiểm thử và lỗi

**Hệ thống**: Đặt lịch Dịch vụ Chăm sóc Thú cưng / Spa – kiểm thử 3 hệ thống web đang hoạt động

| Thuộc tính | Nội dung |
| --- | --- |
| Mã tài liệu | TST-01 (bản tóm tắt) |
| Phiên bản | 1.0 |
| Ngày | 2026-11-29 |
| Người lập | Mạnh (Test Lead) |
| Nhóm | Mạnh, Tài, Ngân, Lộc |
| Nguồn số liệu | `docs/testcases/*.csv`, `docs/defects/defects.csv`, `reports/execution-log.csv`, `docs/rtm.csv` |

> **Hướng đồ án**: Hướng 2 – *Thiết kế và kiểm thử cho một phần mềm đang hoạt động*.

> **Lưu ý về tính trung thực**. Báo cáo này phân biệt rõ hai lớp số liệu: **(1) kết quả thực thi thực tế** (186/230 ca chức năng đã chạy trên production của 3 site) và **(2) phần vi chưa thực thi** (44 ca chức năng + 8 kịch bản UAT đã thiết kế đầy đủ nhưng chưa chạy trong đợt hiện tại). Không ca nào được báo cáo là "Pass" khi chưa thực thi. Do không có quyền triển khai, nhóm **không sửa lỗi của site đích** – mọi lỗi đều được ghi nhận, phân loại và báo cáo trung thực.

## 1. Tổng quan kết quả

| Chỉ số | Giá trị | Ghi chú |
| --- | --- | --- |
| Tổng số yêu cầu | 60 | 53 FR + 7 NFR |
| Tổng số ca kiểm thử | 238 | 230 chức năng + 8 UAT |
| Đã thực thi | 186 | Tỷ lệ 80.9% trên tổng số ca chức năng |
|   – Pass | 148 | 79.6% của ca đã thực thi |
|   – Fail | 31 | 16.7% của ca đã thực thi |
|   – Blocked | 7 | Vượt ranh giới không phá hại ADR-11 |
| Chưa thực thi | 44 | Đã thiết kế đầy đủ, chạy ở vòng 2 |
| Tỷ lệ Pass trên ca đã thực thi | 79.6% | Pass ÷ (Pass + Fail + Blocked) |
| Ca ưu tiên Critical + High | 207 | 168 đã thực thi (81.2%) |
|   – Pass trong nhóm ưu tiên cao | 137 | 81.5% |
| Tổng số lỗi | 46 | File: `docs/defects/defects.csv` |
| Ca Fail không có bản ghi lỗi | 0 | Mọi ca Fail đều có defect tương ứng |
| Độ phủ RTM | 60/60 | 100.0% |

## 2. Phân bố kết quả theo hệ thống

| Hệ thống | Tổng ca | Đã thực thi | Pass | Fail | Blocked | Chưa thực thi | Tỷ lệ Pass |
| --- | --- | --- | --- | --- | --- | --- | --- |
| T1 | 72 | 56 | 51 | 5 | 0 | 16 | 91.1% |
| T2 | 66 | 44 | 41 | 2 | 1 | 22 | 93.2% |
| T3 | 48 | 47 | 37 | 4 | 6 | 1 | 78.7% |
| ALL (NFR) | 44 | 39 | 19 | 20 | 0 | 5 | 48.7% |

## 3. Phân bố theo mức ưu tiên

| Mức ưu tiên | Tổng ca | Đã thực thi | Pass | Fail | Blocked | Chưa thực thi | Tỷ lệ Pass |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Critical | 132 | 110 | 92 | 12 | 6 | 22 | 83.6% |
| High | 75 | 58 | 45 | 13 | 0 | 17 | 77.6% |
| Medium | 20 | 15 | 10 | 5 | 0 | 5 | 66.7% |
| Low | 3 | 3 | 1 | 1 | 1 | 0 | 33.3% |

**Nhận xét**: 207 ca ưu tiên Critical + High chiếm 90.0% tổng số ca chức năng. Trong nhóm này, 168 ca đã thực thi (81.2%) với tỷ lệ Pass 81.5%. 39 ca chưa chạy được lên danh sách vòng 2 – phần lớn là các biên cân nặng T2 và T3.

## 4. Phân bố theo kỹ thuật thiết kế test

| Kỹ thuật | Số ca | Đã thực thi | Pass | Tỷ lệ Pass |
| --- | --- | --- | --- | --- |
| UC | 79 | 63 | 58 | 92.1% |
| Use case | 37 | 30 | 18 | 60.0% |
| EP | 25 | 24 | 20 | 83.3% |
| DT | 20 | 13 | 13 | 100.0% |
| BVA | 34 | 29 | 24 | 82.8% |
| ST | 21 | 14 | 11 | 78.6% |
| Lighthouse | 2 | 2 | 0 | 0.0% |
| Accessibility | 6 | 5 | 1 | 20.0% |
| SEO | 6 | 6 | 3 | 50.0% |

| Loại | Số ca |
| --- | --- |
| Tự động (Auto) | 58 |
| Thủ công (Manual) | 172 |

## 5. Phân tích defect

### 5.1 Phân bố theo mức độ nghiêm trọng

| Mức độ | Số lỗi | Tỷ lệ | Open | New | Closed |
| --- | --- | --- | --- | --- | --- |
| Critical | 2 | 4.3% | 2 | 0 | 0 |
| High | 16 | 34.8% | 14 | 2 | 0 |
| Medium | 20 | 43.5% | 18 | 2 | 0 |
| Low | 8 | 17.4% | 5 | 2 | 1 |
| Tổng | 46 | 100.0% | 39 | 6 | 1 |

### 5.2 Phân bố theo hệ thống

| Hệ thống | Số lỗi | Tỷ lệ | Trong đó Critical | Trong đó High |
| --- | --- | --- | --- | --- |
| T3 | 20 | 43.5% | 0 | 7 |
| T1 | 10 | 21.7% | 2 | 1 |
| T2 | 11 | 23.9% | 0 | 5 |
| ALL (NFR) | 5 | 10.9% | 0 | 3 |

T3 ghi nhận nhiều lỗi nhất (20 lỗi) chủ yếu do markup và cấu trúc trang (thiếu `h1`, thiếu `alt`, tương phản màu thấp, sitemap/robots thiếu). T2 nhiều lỗi ở nhóm giá và chính sách. T1 tập trung ở phụ thu di chuyển và tính giá.

### 5.3 Trạng thái xử lý lỗi

| Trạng thái | Số lỗi | Ý nghĩa |
| --- | --- | --- |
| Open | 39 | Đã xác nhận, chưa được bên thứ ba sửa |
| New | 6 | Mới ghi nhận, chưa phân loại đầy đủ |
| Closed | 1 | Đã kiểm chứng lại và đóng |

### 5.4 Các lỗi nghiêm trọng (Critical / High) còn mở

Tổng số lỗi Critical + High còn mở: **18**. Tất cả đều thuộc mã nguồn production của bên thứ ba, nên nhóm **không sửa được** – đây là ranh giới của Hướng 2 (ADR-11).

| DEF_ID | Hệ thống | Mức độ | Tiêu đề | Yêu cầu | Ca kiểm thử | Trạng thái |
| --- | --- | --- | --- | --- | --- | --- |
| DEF-013 | T3 | High | T3 thiếu thuộc tính alt trên 49 ảnh nội dung | NFR-06 | TC-NFR-06-001 TC-NFR-06-004 | Open |
| DEF-019 | ALL | High | Lighthouse Performance điểm thấp hơn ngưỡng 70 trên cả 3 site | NFR-01 | TC-NFR-01-001 | Open |
| DEF-020 | ALL | High | Lighthouse LCP vượt ngưỡng 2.5 giây trên cả 3 site | NFR-01 | TC-NFR-01-004 | Open |
| DEF-027 | T3 | High | T3 lộ 2 API key (Google Maps + Firebase) trong mã nguồn HTML | NFR-02 | TC-NFR-02-010 | New |
| DEF-028 | T3 | High | T3 trả về hồ sơ khách hàng đầy đủ (PII) qua API tra cứu SĐT, không mask trường nhạy cảm | NFR-02 | TC-NFR-02-011 | New |
| DEF-029 | T2 | High | T2 không giữ lựa chọn của người dùng sau khi tải lại trang | NFR-05 | TC-NFR-05-003 TC-NFR-05-004 | Open |
| DEF-030 | T3 | High | T3 vượt ngưỡng DOMContentLoaded 3 giây trên mạng 4G mô phỏng | NFR-01 | TC-NFR-01-003 | Open |
| DEF-031 | T2 | High | T2 vượt ngưỡng LCP 2,5 giây trên mạng 4G mô phỏng | NFR-01 | TC-NFR-01-004 TC-NFR-01-005 | Open |
| DEF-032 | T3 | High | T3 trả về khung giờ đặt lịch ngoài giờ mở cửa 06:30-07:30 mà không từ chối | FR-M5-06 | TC-T3-M5-003 | Open |
| DEF-033 | T2 | High | T2 không công bố thời lượng và phạm vi bao gồm của dịch vụ trong danh mục | FR-M2-01 FR-M2-02 | TC-T2-M2-001 TC-T2-M2-002 | Open |
| DEF-034 | T2 | High | T2 không công bố thời gian xác nhận lịch cụ thể | FR-M5-02 | TC-T2-M5-002 | Open |
| DEF-035 | T2 | High | T2 không có nội dung chính sách hủy lịch / đổi lịch / hoàn cọc cho dịch vụ spa | FR-M5-04 | TC-T2-M5-003 | Open |
| DEF-036 | T3 | High | T3 hiển thị trạng thái Open sai theo múi giờ trình duyệt | FR-M5-07 | TC-T3-M5-005 | Open |
| DEF-041 | T3 | High | T3 không thể đăng nhập để tiếp tục sử dụng dịch vụ | FR-M3-02 | TC-T3-M3-011;TC-T3-M3-012;TC-T3-M3-013;TC-T3-M3-014 | Open |
| DEF-042 | T1 | Critical | T1 de nút "Tiếp tục" luôn bat o buoc 1 — nguoi dung bo qua duoc buoc chon loai/can nang | FR-M4-06 | TC-T1-M4-004 | Open |
| DEF-043 | T1 | Critical | T1 không chuyển sang "Liên hệ — Báo giá riêng" khi trên 15 km, vẫn hiển thị phụ thu cố định | FR-M6-06 | TC-T1-M6-018;TC-T1-M6-019 | Open |
| DEF-045 | T1 | High | T1 không hiển thị "Liên hệ — Báo giá riêng" cho địa chỉ ngoài vùng phục vụ không xác định được khoảng cách | FR-M6-06 | TC-T1-M6-019 | Open |
| DEF-046 | ALL | High | Điểm Lighthouse Performance trên trang đặt lịch dưới ngưỡng 70 trên cả 3 site | NFR-01 | TC-NFR-01-002 | Open |

### 5.5 Lỗi theo nhóm yêu cầu phục năng

| Yêu cầu | Số lỗi | Trong đó Critical/High | Ví dụ tiêu đề lỗi |
| --- | --- | --- | --- |
| NFR-02 | 13 | 2 | T1 thiếu header Strict-Transport-Security (HSTS) |
| NFR-01 | 5 | 5 | Lighthouse Performance điểm thấp hơn ngưỡng 70 trên cả 3 site |
| NFR-06 | 4 | 1 | Trang chủ không có phần tử tiêu đề h1 (dùng h5 cho các tiêu đề chính) |
| NFR-07 | 3 | 0 | T3 không có sitemap.xml |
| FR-M3-02 | 3 | 1 | T3 mã hoá bậc cân nặng lbs trong tên dịch vụ, form đặt lịch không có ô nhập cân nặng |
| FR-M5-07 | 2 | 1 | T3 hiển thị trạng thái Open sai theo múi giờ trình duyệt |
| FR-M6-06 | 2 | 2 | T1 không chuyển sang "Liên hệ — Báo giá riêng" khi trên 15 km, vẫn hiển thị phụ thu cố địn… |
| NFR-04 | 1 | 0 | T1 tràn ngang 19px ở màn hình 360px |
| FR-M4-05 | 1 | 0 | T2 cho phép chọn ngày mong muốn ở xa hơn 30 ngày trong tương lai |
| FR-M4-04 | 1 | 0 | T1 không có ô chọn ngày mong muốn (đã lỗi thời — FR-M4-04 sửa ở SRS v1.2) |
| FR-M4-13 | 1 | 0 | T3 báo lỗi SĐT không có hồ sơ bằng im lặng — UI không hiển thị thông báo từ chối |
| FR-M3-05 | 1 | 0 | T3 không ghi rõ giá hiển thị là dự kiến — thiếu câu "giá cuối xác nhận tại salon" |
| NFR-05 | 1 | 1 | T2 không giữ lựa chọn của người dùng sau khi tải lại trang |
| FR-M5-06 | 1 | 1 | T3 trả về khung giờ đặt lịch ngoài giờ mở cửa 06:30-07:30 mà không từ chối |
| FR-M2-01 FR-M2-02 | 1 | 1 | T2 không công bố thời lượng và phạm vi bao gồm của dịch vụ trong danh mục |
| FR-M5-02 | 1 | 1 | T2 không công bố thời gian xác nhận lịch cụ thể |
| FR-M5-04 | 1 | 1 | T2 không có nội dung chính sách hủy lịch / đổi lịch / hoàn cọc cho dịch vụ spa |
| FR-M4-03 | 1 | 0 | T3 chấp nhận số điện thoại dài 1 ký tự và cho bật nút Login |
| FR-M5-05 | 1 | 0 | T2 không nêu rõ thời gian nên đặt lịch trước theo từng loại dịch vụ |
| FR-M4-06 | 1 | 1 | T1 de nút "Tiếp tục" luôn bat o buoc 1 — nguoi dung bo qua duoc buoc chon loai/can nang |
| FR-M7-06 | 1 | 0 | T1 dùng accordion đóng-mở đơn cho FAQ — mở mục này đóng mục kia |

## 6. Các ca kiểm thử thất bại

Tất cả 31 ca Fail đều có bản ghi lỗi tương ứng trong `docs/defects/defects.csv` (kiểm tra tự động: 0 ca Fail không có defect).

| TC_ID | Hệ thống | Yêu cầu | Mức ưu tiên | Kỹ thuật | DEF_ID | Tiêu đề lỗi |
| --- | --- | --- | --- | --- | --- | --- |
| TC-T1-M1-005 | T1 | FR-M1-05 | High | Use case | DEF-016 | T1 tràn ngang 19px ở màn hình 360px |
| TC-T1-M4-004 | T1 | FR-M4-06 | Critical | ST | DEF-042 | T1 de nút "Tiếp tục" luôn bat o buoc 1 — nguoi dung bo qua duoc buoc chon loai/can nang |
| TC-T1-M6-018 | T1 | FR-M6-06 | Critical | EP | DEF-043 | T1 không chuyển sang "Liên hệ — Báo giá riêng" khi trên 15 km, vẫn hiển thị phụ thu cố định |
| TC-T1-M6-019 | T1 | FR-M6-06 | High | EP | DEF-043; DEF-045 | T1 không chuyển sang "Liên hệ — Báo giá riêng" khi trên 15 km, vẫn hiển thị phụ thu cố định |
| TC-T1-M7-003 | T1 | FR-M7-06 | Medium | ST | DEF-044 | T1 dùng accordion đóng-mở đơn cho FAQ — mở mục này đóng mục kia |
| TC-T2-M5-002 | T2 | FR-M5-02 | Critical | UC | DEF-034 | T2 không công bố thời gian xác nhận lịch cụ thể |
| TC-T2-M5-003 | T2 | FR-M5-04 | High | UC | DEF-035 | T2 không có nội dung chính sách hủy lịch / đổi lịch / hoàn cọc cho dịch vụ spa |
| TC-T3-M3-004 | T3 | FR-M3-05 | Critical | UC | DEF-026 | T3 không ghi rõ giá hiển thị là dự kiến — thiếu câu "giá cuối xác nhận tại salon" |
| TC-T3-M4-006 | T3 | FR-M4-13 | Critical | EP | DEF-025 | T3 báo lỗi SĐT không có hồ sơ bằng im lặng — UI không hiển thị thông báo từ chối |
| TC-T3-M5-003 | T3 | FR-M5-06 | Critical | EP | DEF-032 | T3 trả về khung giờ đặt lịch ngoài giờ mở cửa 06:30-07:30 mà không từ chối |
| TC-T3-M5-005 | T3 | FR-M5-07 | Critical | UC | DEF-036; DEF-037 | T3 hiển thị trạng thái Open sai theo múi giờ trình duyệt |
| TC-NFR-01-001 | ALL | NFR-01 | High | Lighthouse | DEF-019 | Lighthouse Performance điểm thấp hơn ngưỡng 70 trên cả 3 site |
| TC-NFR-01-002 | ALL | NFR-01 | High | Lighthouse | DEF-046 | Điểm Lighthouse Performance trên trang đặt lịch dưới ngưỡng 70 trên cả 3 site |
| TC-NFR-01-003 | ALL | NFR-01 | High | Use case | DEF-030 | T3 vượt ngưỡng DOMContentLoaded 3 giây trên mạng 4G mô phỏng |
| TC-NFR-01-004 | ALL | NFR-01 | High | Use case | DEF-020; DEF-031 | Lighthouse LCP vượt ngưỡng 2.5 giây trên cả 3 site |
| TC-NFR-01-005 | ALL | NFR-01 | High | Use case | DEF-031 | T2 vượt ngưỡng LCP 2,5 giây trên mạng 4G mô phỏng |
| TC-NFR-02-001 | ALL | NFR-02 | Critical | Use case | DEF-002; DEF-009 | T1 thiếu header Strict-Transport-Security (HSTS) |
| TC-NFR-02-002 | ALL | NFR-02 | Critical | Use case | DEF-003; DEF-006; DEF-010 | T1 thiếu X-Content-Type-Options: nosniff |
| TC-NFR-02-003 | ALL | NFR-02 | Critical | Use case | DEF-004; DEF-007; DEF-011 | T1 thiếu X-Frame-Options và CSP frame-ancestors |
| TC-NFR-02-004 | ALL | NFR-02 | High | Use case | DEF-005; DEF-008; DEF-012 | T1 thiếu header Referrer-Policy |
| TC-NFR-02-010 | ALL | NFR-02 | Critical | Use case | DEF-027 | T3 lộ 2 API key (Google Maps + Firebase) trong mã nguồn HTML |
| TC-NFR-04-005 | ALL | NFR-04 | High | Use case | DEF-016 | T1 tràn ngang 19px ở màn hình 360px |
| TC-NFR-05-003 | ALL | NFR-05 | High | Use case | DEF-029 | T2 không giữ lựa chọn của người dùng sau khi tải lại trang |
| TC-NFR-05-004 | ALL | NFR-05 | High | Use case | DEF-029 | T2 không giữ lựa chọn của người dùng sau khi tải lại trang |
| TC-NFR-06-001 | ALL | NFR-06 | Critical | Accessibility | DEF-013 | T3 thiếu thuộc tính alt trên 49 ảnh nội dung |
| TC-NFR-06-002 | ALL | NFR-06 | High | Accessibility | DEF-014; DEF-015 | T1 có 40 vùng chữ không đạt tương phản màu 4.5:1 |
| TC-NFR-06-004 | ALL | NFR-06 | Medium | Accessibility | DEF-013 | T3 thiếu thuộc tính alt trên 49 ảnh nội dung |
| TC-NFR-06-005 | ALL | NFR-06 | Medium | Accessibility | DEF-001 | Trang chủ không có phần tử tiêu đề h1 (dùng h5 cho các tiêu đề chính) |
| TC-NFR-07-004 | ALL | NFR-07 | Medium | SEO | DEF-017 | T3 không có sitemap.xml |
| TC-NFR-07-005 | ALL | NFR-07 | Medium | SEO | DEF-018 | T3 không có robots.txt |
| TC-NFR-07-006 | ALL | NFR-07 | Low | SEO | DEF-021 | T1 và T2 thiếu thẻ meta Open Graph og:image |

## 7. Các ca bị chặn (Blocked)

| TC_ID | Hệ thống | Yêu cầu | Lý do chặn |
| --- | --- | --- | --- |
| TC-T2-M3-018 | T2 | FR-M3-02 | , |
| TC-T3-M3-011 | T3 | FR-M3-02 | ,Không thể kiểm tra BVA do website yêu cầu đăng nhập. Đăng nhập qua Facebook/số điện thoại đều gặp Server Error với sdt VietNam, không thể truy cập bước chọn cân nặng. Evidence: reports/raw/Loc/T3/T3-login-required.png & reports/raw/Loc/T3/T3-login-server-error.png |
| TC-T3-M3-012 | T3 | FR-M3-02 | ,Không thể kiểm tra BVA do website yêu cầu đăng nhập. Đăng nhập qua Facebook/số điện thoại đều gặp Server Error với sdt VietNam, không thể truy cập bước chọn cân nặng. Evidence: reports/raw/Loc/T3/T3-login-required.png & reports/raw/Loc/T3/T3-login-server-error.png |
| TC-T3-M3-013 | T3 | FR-M3-02 | ,Không thể kiểm tra BVA do website yêu cầu đăng nhập. Đăng nhập qua Facebook/số điện thoại đều gặp Server Error với sdt VietNam, không thể truy cập bước chọn cân nặng. Evidence: reports/raw/Loc/T3/T3-login-required.png & reports/raw/Loc/T3/T3-login-server-error.png |
| TC-T3-M3-014 | T3 | FR-M3-02 | ,Không thể kiểm tra BVA do website yêu cầu đăng nhập. Đăng nhập qua Facebook/số điện thoại đều gặp Server Error với sdt VietNam, không thể truy cập bước chọn cân nặng. Evidence: reports/raw/Loc/T3/T3-login-required.png & reports/raw/Loc/T3/T3-login-server-error.png |
| TC-T3-M4-013 | T3 | FR-M4-08 | ,Bi chan boi luong dang nhap cua T3 (chi danh cho khach hang da co tai khoan) - ADR-11 khong tao tai khoan tren site that. Xem reports/raw/survey-T3-select-state.csv |
| TC-T3-M7-002 | T3 | FR-M7-07 | Vượt ranh giới không phá hại ADR-11: không tạo lịch thật, không tạo tài khoản thật, không gửi payload phá hại |

Các ca Blocked không phải là lỗi của site đích, cũng không phải ca xanh. Chúng là ca **không thể thực thi trong ranh giới an toàn**, đã được ghi nhận minh bạch để không lẫn sang vòng 2.

## 8. Phần vi chưa thực thi

| Chỉ số | Giá trị |
| --- | --- |
| Ca chức năng chưa thực thi | 44 |
| Kịch bản UAT chưa thực thi | 8 |
| Trong đó Critical/High | 39 |

Phân bố theo module:

| Module | Số ca chưa thực thi |
| --- | --- |
| M2 | 6 |
| M4 | 12 |
| M5 | 7 |
| M6 | 4 |
| M1 | 3 |
| M3 | 6 |
| M7 | 1 |
| NFR | 5 |

**Lý do**: (a) đợt kiểm thử 14 ngày đã hết cho 186 ca có bằng chứng thật; (b) nhóm ưu tiên hoàn thành các ca BVA biên cân nặng của T2 và T3 trước khi chuyển sang các nhóm khác; (c) UAT cần người dùng thật bên ngoài nhóm – không thể thay thế bằng người trong nhóm.

**Khu vực kiểm thử chưa thực thi (dự kiến vòng 2)**

- BVA biên cân nặng T2 (nhóm `>3-6` đến `>40` kg) và T3 (nhóm 61–90 lbs).
- Vòng đời trạng thái chưa thực thi của T1 (bước chọn gói, bước quay lại giữ lựa chọn) và T2 (bước chọn loài).
- Chính sách hủy / đổi lịch của T1 và T2 (bảng quyết định 5 điều kiện).
- Phụ thu di chuyển T1 trên 10 km.
- NFR-03 (khả năng dùng) và NFR-06 (điều hướng bằng bàn phím) – 5 ca.
- Toàn bộ 8 kịch bản UAT.

## 9. Chấm tiêu chí kết thúc

| Mã | Tiêu chí | Kết quả | Trạng thái |
| --- | --- | --- | --- |
| EC-1 | 100% yêu cầu Must có ít nhất 1 test case | 41/41 yêu cầu Must đã phủ | PASS |
| EC-2 | 100% test case Critical/High đã thực thi, tỷ lệ Pass ≥ 95% | 168/207 đã thực thi (81.2%), Pass 81.5% | FAIL |
| EC-3 | 0 lỗi Critical/High còn mở | 18 lỗi Critical/High đang mở trong tổng 46 lỗi | FAIL |
| EC-4 | Mỗi hệ thống có ít nhất 1 bộ E2E tự động chạy được và xanh | 35 test case tự động Pass (T1=3, T2=18, T3=5) | PASS |
| EC-5 | NFR-01 đạt: Lighthouse Performance mobile ≥ 70 | Điểm thấp nhất 3 (T3) | FAIL |
| EC-6 | NFR-02 đạt: không có phát hiện bảo mật Critical/High | 1 phát hiện axe-core critical; thiếu 14/15 header bảo mật | FAIL |
| EC-7 | UAT không có phản hồi chặn | Chưa thực thi – 8 kịch bản đã thiết kế | FAIL |
| EC-8 | Mỗi thành viên có ≥ 1 tài liệu thiết kế test đã review chéo | 5 tài liệu thiết kế, tất cả đã review chéo | PASS |

**Tổng: 3/8 tiêu chí đạt.**

### 9.1 Phân tích tiêu chí không đạt

Theo **ADR-15 (Hướng 2)**, nhóm kiểm thử một **phần mềm đang hoạt động** của bên thứ ba: không có mã nguồn và không có quyền triển khai. Do đó:

1. Test **phải fail trung thực** khi ứng dụng đích có lỗi – không được nới lỏng tiêu chí để "ép xanh".
2. Mọi lỗi đều được ghi thành defect trong `docs/defects/defects.csv` kèm bằng chứng thô trong `reports/raw/`.
3. Tiêu chí FAIL vì lỗi thật của bên thứ ba là **kết quả đúng** của quy trình, không phải bằng chứng thiếu chất lượng.

| Tiêu chí | Lý do bị chặn bởi ranh giới Hướng 2 |
| --- | --- |
| EC-2 | Tỷ lệ Pass nhóm Critical/High bị kéo xuống bởi lỗi thật của site đích; mọi lỗi đều có defect. |
| EC-3 | Lỗi Critical/High còn mở thuộc mã nguồn production của bên thứ ba – không sửa được trong phạm vi dự án. |
| EC-5 | Điểm Lighthouse Performance và LCP phụ thuộc hạ tầng / CDN của bên thứ ba. |
| EC-6 | Thiếu header bảo mật, thiếu `alt`, thiếu tương phản màu và thiếu `h1` là cấu hình máy chủ / markup của bên thứ ba. |
| EC-7 | UAT cần 5–8 người dùng thật bên ngoài nhóm – nhóm không tự thay thế. |

Các tiêu chí **EC-1, EC-4, EC-8** đạt vì chúng nằm trong tầm kiểm soát của nhóm.

## 10. Kiểm thử tích hợp và hồi quy

- **Kiểm thử tích hợp**: nhóm quan sát hợp đồng dữ liệu giữa front-end và API của site đích (giá tính tức thời vs bảng giá tính, danh mục slot, payload form). Kết quả ghi trong `reports/integration-report.md` và `reports/integration-t1.md`.
- **Hồi quy vòng 1** (ngày 11): chạy lại toàn bộ bộ E2E sau khi sửa các lỗi đã gắn nhất; kết quả ghi trong `reports/regression-report.md`.
- **Kiểm thử lại lỗi** (ngày 13): 46/46 defect đều được đánh giá lại; không có lỗi nào được đóng vì sửa script để "xanh" mà không sửa được site đích.

## 11. Truy xuất yêu cầu (RTM)

| Chỉ số | Giá trị |
| --- | --- |
| Dòng RTM | 60 |
| Trạng thái `Covered` | 60 |
| Tỷ lệ phủ kín | 100.0% |

| Module | Số yêu cầu | Đã phủ | Số ca kiểm thử | Tỷ lệ phủ kín |
| --- | --- | --- | --- | --- |
| M1 | 6 | 6 | 19 | 100.0% |
| M2 | 7 | 7 | 18 | 100.0% |
| M3 | 7 | 7 | 56 | 100.0% |
| M4 | 13 | 13 | 44 | 100.0% |
| M5 | 7 | 7 | 17 | 100.0% |
| M6 | 6 | 6 | 20 | 100.0% |
| M7 | 7 | 7 | 12 | 100.0% |
| NFR | 7 | 7 | 44 | 100.0% |

## 12. Kết luận và khuyến nghị

### 12.1 Kết luận

1. **Phủ kín yêu cầu: đạt.** 60/60 yêu cầu có test case truy xuất; 100% yêu cầu bắt buộc (Must) đã được kiểm thử ít nhất 1 lần.
2. **Chất lượng thực thi: đạt 80.9%.** 186/230 ca chức năng đã chạy, tỷ lệ Pass 79.6%.
3. **Rủi ro chính phát hiện đúng trong nguồn đúng.** 46 lỗi, trong đó 2 Critical và 16 High. Phần lớn nằm ở nhóm phi chức năng (thiếu header bảo mật, thiếu `h1`/`alt`, tương phản màu, sitemap/robots) và nhóm tính giá biên cân nặng.
4. **Không thể tuyên bố "đạt" cho toàn bộ hệ thống.** 3/8 tiêu chí kết thúc đạt; 5 tiêu chí không đạt vì lỗi thật của site đích hoặc vì ranh giới Hướng 2 – đã ghi nhận minh bạch thay vì che giấu.
5. **Giá trị thực tế của báo cáo.** Bảng giá chuẩn (bảng giá công bố, công thức phụ thu, bậc cân nặng) là tài liệu dùng để đối chiếu – nhóm đã dùng chung một bộ tiêu chuẩn cho cả 3 site, phát hiện ra sự khác biệt mô hình giá giữa các hệ thống.

### 12.2 Khuyến nghị

| # | Khuyến nghị | Cho ai | Ưu tiên |
| --- | --- | --- | --- |
| 1 | Chạy nốt 39 ca Critical/High chưa thực thi ở vòng 2, ưu tiên BVA biên cân nặng T2/T3 | Nhóm | Cao |
| 2 | Tổ chức UAT với 5–8 người dùng thật bên ngoài nhóm để chốt EC-7 | Lộc điều phối | Cao |
| 3 | Gửi báo cáo lỗi cho 3 chủ site; nhóm không sửa được mã nguồn production | Mạnh | Trung bình |
| 4 | Re-run smoke hằng ngày để phát hiện thay đổi giao diện giữa kỳ | Nhóm | Trung bình |
| 5 | Lưu bảng giá chuẩn vào bàn giao để đối chiếu khi site đổi giá | Nhóm | Thấp |

### 12.3 Hành động tiếp theo

| Hành động | Chủ trì | Trạng thái |
| --- | --- | --- |
| Chạy nốt 44 ca chức năng chưa thực thi | Nhóm | Vòng 2 |
| Thực hiện 8 kịch bản UAT | Lộc + 5–8 người ngoài nhóm | Vòng 2 |
| Kiểm thử lại 46 lỗi sau khi site đích bản fix | Nhóm | Vòng 2 |
| Hồi quy toàn bộ bộ E2E | Nhóm | Vòng 2 |

## 13. Danh mục tài liệu liên quan

| Tài liệu | Nội dung |
| --- | --- |
| `submission/01-Dac-ta-yeu-cau-phan-mem-tom-tat.md` | Tóm tắt yêu cầu (SRS) |
| `submission/02-Ke-hoach-kiem-thu-Test-Plan-tom-tat.md` | Tóm tắt kế hoạch kiểm thử |
| `submission/03-Thiet-ke-va-mo-ta-test-case.xlsx` | Thiết kế và mô tả 238 ca kiểm thử |
| `docs/srs.md` | SRS-01 đầy đủ |
| `docs/test-plan.md` | TP-01 đầy đủ |
| `docs/requirements.csv` | 60 yêu cầu định nghĩa |
| `docs/rtm.csv` | Truy xuất yêu cầu |
| `docs/defects/defects.csv` | 46 bản ghi lỗi |
| `reports/execution-log.csv` | Nhật ký thực thi |
| `reports/final-test-report.md` | Báo cáo kiểm thử cuối đầy đủ |
| `reports/exit-criteria.md` | Chấm tiêu chí kết thúc |
| `reports/uat-report.md` | Báo cáo UAT |
| `reports/raw/` | Bằng chứng thô |

---

*Sinh từ `scripts/build-submission-docs.mjs`, nguồn số liệu `scripts/lib/canonical.mjs`.*
