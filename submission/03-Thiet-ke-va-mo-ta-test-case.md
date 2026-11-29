# 03 – Tài liệu thiết kế và mô tả các ca kiểm thử

**File chính**: `03-Thiet-ke-va-mo-ta-test-case.xlsx` – 9 sheet, 238 ca kiểm thử.

## Danh mục sheet

| Sheet | Nội dung | Số dòng dữ liệu |
|---|---|---|
| `Tong quan` | Dashboard tổng hợp: yêu cầu, ca kiểm thử, phân bố theo hệ thống / ưu tiên / kỹ thuật, thống kê lỗi | – |
| `T1 - Pet NGON` | Ca kiểm thử chức năng của T1 (`petngon.vn/vi`) | 72 |
| `T2 - Mật Pet Family` | Ca kiểm thử chức năng của T2 (`matpet.vn/spa`) | 66 |
| `T3 - Pretty Paws` | Ca kiểm thử chức năng của T3 (`prettypawscatanddoggrooming.groomore.com`) | 48 |
| `NFR - Phi chứ nang` | Ca kiểm thử phi chức năng NFR-01…NFR-07 trên cả 3 site | 44 |
| `UAT` | Kịch bản người dùng thật (UC-01…UC-08) | 8 |
| `RTM` | Truy xuất yêu cầu: mỗi yêu cầu → các ca kiểm thử phủ | 60 |
| `Defects` | Bản ghi lỗi đầy đủ (Steps / Expected / Actual / Evidence / Status) | 46 |
| `Bang gia chuan` | Bảng giá công bố của 3 site – chuẩn đối chiếu giá | 213 |

## Cột dữ liệu của các sheet ca kiểm thử

Mỗi sheet `T1` / `T2` / `T3` / `NFR - Phi chứ nang` gồm 18 cột:

| # | Cột | Ý nghĩa |
|---|---|---|
| 1 | `TC_ID` | Mã định danh ca kiểm thử, duy nhất toàn hồ sơ |
| 2 | `System` | Hệ thống đích: T1 / T2 / T3 / ALL |
| 3 | `Module` | Module nghiệp vụ M1–M7 |
| 4 | `Title` | Tên ca kiểm thử |
| 5 | `Pre_condition` | Điều kiện tiên quyết |
| 6 | `Steps` | Các bước thực hiện, đánh số |
| 7 | `Test_Data` | Dữ liệu đầu vào cụ thể của ca |
| 8 | `Expected_Result` | Kết quả mong đợi |
| 9 | `Requirement_ID` | Yêu cầu được truy xuất |
| 10 | `Priority` | Critical / High / Medium / Low |
| 11 | `Technique` | Kỹ thuật thiết kế: EP, BVA, DT, ST, UC, Lighthouse, Accessibility, SEO |
| 12 | `Type` | Auto / Manual |
| 13 | `Owner` | Thành viên phụ trách |
| 14 | `Status` | Pass / Fail / Blocked / Chưa thực thi |
| 15 | `Executed_By` | Người thực thi |
| 16 | `Executed_At` | Ngày thực thi |
| 17 | `Defect_ID` | Mã lỗi (nhiều lỗi phân tách bằng dấu `;`) |
| 18 | `Note` | Ghi chú / lý do chặn |

## Quy ước trạng thái

| Trạng thái | Ý nghĩa |
|---|---|
| Pass | Đã thực thi và đạt tiêu chuẩn chấp nhận |
| Fail | Đã thực thi và không đạt – **luôn** kèm `Defect_ID` hợp lệ |
| Blocked | Không thể thực thi trong ranh giới không phá hại ADR-11 |
| Chưa thực thi | Đã thiết kế đầy đủ, dự kiến chạy ở vòng 2 |

*Sinh từ: `scripts/build-submission-excel.mjs` (nguồn số liệu: `scripts/lib/canonical.mjs`)*
