# Hồ sơ nộp bài — Hướng 2

Bốn tài liệu giảng viên yêu cầu, sinh tự động từ nguồn sự thật trong repo.

## Tài liệu nộp

| # | File | Nội dung |
| --- | --- | --- |
| 1 | `01-Dac-ta-yeu-cau-phan-mem-tom-tat.md` | Tóm tắt đặc tả yêu cầu phần mềm (phân tích ngược): 60 yêu cầu (53 FR + 7 NFR), 18 quy tắc nghiệp vụ, 8 use case, ràng buộc dữ liệu, vòng đời lịch hẹn |
| 2 | `02-Ke-hoach-kiem-thu-Test-Plan-tom-tat.md` | Tóm tắt kế hoạch kiểm thử theo mẫu IEEE 829: mục đích, phạm vi, phân tích rủi ro, chiến lược 4 mức, kỹ thuật thiết kế test, entry/exit criteria, công cụ, lịch, vai trò |
| 3 | `03-Thiet-ke-va-mo-ta-test-case.xlsx` | Thiết kế và mô tả 238 ca kiểm thử theo file Excel mẫu (9 sheet, có Pre-condition / Steps / Test Data / Expected Result) |
| 4 | `04-Bao-cao-tom-tat-ket-qua-kiem-thu-va-loi.md` | Báo cáo tóm tắt kết quả kiểm thử và lỗi: phân bố kết quả, phân tích defect, chấm exit criteria, kết luận và khuyến nghị |

Kèm theo: `03-Thiet-ke-va-mo-ta-test-case.md` (mô tả nội dung từng sheet của file Excel).

## Cách sinh lại

```bash
npm run submission:docs   # 3 file markdown (01, 02, 04)
npm run submission:xlsx   # file Excel (03)
npm run submission:all    # cả 4
```

Nguồn số liệu duy nhất: `scripts/lib/canonical.mjs` đọc từ
`docs/requirements.csv`, `docs/testcases/*.csv`, `docs/defects/defects.csv`,
`reports/execution-log.csv`, `docs/rtm.csv`.

## Nguyên tắc

- Số liệu trong cả 4 tài liệu luôn được tính tự động, không gõ tay → không thể lệch nhau.
- Ca kiểm thử chưa thực thi được ghi rõ là "Chưa thực thi" / "Blocked", không bao giờ báo cáo là Pass.
- Lỗi của site đích không được sửa (ADR-11): ghi nhận, phân loại, báo cáo trung thực.

## Hồ sơ phụ

Các thư mục `docs/` và `reports/` trong `submission/` là bản sao đầy đủ của tài liệu làm việc,
được gom bởi `npm run docs:sync` (script `scripts/export-docs.mjs`).
