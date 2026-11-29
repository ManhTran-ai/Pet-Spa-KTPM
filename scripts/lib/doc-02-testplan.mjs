// Sinh tài liệu 02: Tóm tắt kế hoạch kiểm thử (Test Plan summary).
// Nguồn: docs/test-plan.md, docs/design/*.md, canonical metrics.
import { table, pct } from './doc-utils.mjs';

const RISK_TABLE = [
  ['Tính sai giá ở biên bậc cân nặng (chọn sai nhóm, giá lệch bảng)', 'M3', 'Cao', 'Cao', 'Rất cao', 'BVA 6n+1 trên mỗi ngưỡng; DT loại × bậc × dịch vụ'],
  ['Phụ thu di chuyển tính sai so với công thức `max(0, km − 5) × 8.000`', 'M6', 'Cao', 'Cao', 'Rất cao', 'Bảng quyết định SRS 8.4; kiểm tra các mốc 5, 10, 15 km'],
  ['Form giữ chỗ nhận sai SĐT hoặc thiếu kiểm tra dữ liệu', 'M4', 'Cao', 'Cao', 'Rất cao', 'EP trên SĐT (rỗng, chữ, độ dài sai, ký tự đặc biệt)'],
  ['Dịch vụ "báo giá riêng" hiển thị sai thành một con số đơn lẻ', 'M3', 'Trung bình', 'Cao', 'Cao', 'DT với 6 dịch vụ giá riêng của T2'],
  ['Chính sách hủy / đổi lịch không tìm thấy hoặc không nêu điều kiện cụ thể', 'M5', 'Cao', 'Trung bình', 'Cao', 'Bảng quyết định SRS 8.3: 5 điều kiện × 3 hệ thống'],
  ['Wizard đặt lịch cho phép bỏ qua bước bắt buộc', 'M4', 'Trung bình', 'Cao', 'Cao', 'State transition SRS 8.1/8.2, phủ mọi ô ✗'],
  ['Bảng giá không nhất quán giữa trang bảng giá và giá tính tức thời', 'M3', 'Trung bình', 'Cao', 'Cao', 'Đối chiếu tự động giữa hai nguồn trên T2'],
  ['Tìm kiếm trả kết quả sai hoặc lỗi với từ khóa rỗng', 'M7', 'Trung bình', 'Trung bình', 'Trung bình', 'EP + UC'],
  ['Chuyển ngôn ngữ sót tiếng Việt hoặc mất ngữ cảnh', 'M7', 'Trung bình', 'Thấp', 'Thấp', 'UC'],
  ['Thiếu header bảo mật, phản xạ đầu vào thực thi', 'NFR-02', 'Trung bình', 'Cao', 'Cao', 'Kiểm tra header + payload vô hại'],
  ['Trang chậm, LCP vượt ngưỡng', 'NFR-01', 'Trung bình', 'Trung bình', 'Trung bình', 'Lighthouse 3 lần lấy trung vị'],
  ['Trình duyệt khác nhau hiển thị khác nhau', 'NFR-04', 'Trung bình', 'Trung bình', 'Trung bình', 'Playwright đa trình duyệt'],
  ['Site đích đổi giao diện giữa kỳ làm script hỏng', 'Mọi', 'Cao', 'Trung bình', 'Cao', 'Selector theo vai trò / nhãn; smoke hằng ngày; ghi defect'],
];

const LEVEL_TABLE = [
  ['Tĩnh (Verification)', 'SRS đích, thiết kế test, test case', 'Moderator Mạnh; reviewer theo vòng', 'Inspection, Technical Review', 'SRS-01, TP-01', 'Ngày 3, 5, 8'],
  ['Tích hợp', 'Luồng front-end → API của site đích; hợp đồng dữ liệu giữa bảng giá và API', 'Mạnh (T1), Tài (T2), Ngân (T3)', 'Playwright `page.on(request/response)`, HTTP client', 'Thiết kế test', 'Ngày 10'],
  ['Hệ thống', 'Toàn bộ chức năng M1–M7 theo SRS đích', 'Người viết test case của hệ thống khác', 'Playwright, thủ công', 'SRS-01', 'Ngày 11–12'],
  ['Chấp nhận', 'Nhu cầu người dùng thật', '5–8 người ngoài nhóm, Lộc điều phối', 'Kịch bản UC, phiếu phản hồi', 'UC-01 đến UC-08', 'Ngày 13'],
];

export function buildTestPlanDoc(c) {
  const { metrics, defects } = c;
  const openChCount = defects.filter((d) => ['Critical', 'High'].includes(d.Severity) && d.Status !== 'Closed').length;
  const lines = [];
  lines.push('# 02 – Tóm tắt kế hoạch kiểm thử (Test Plan)');
  lines.push('');
  lines.push('**Hệ thống**: Đặt lịch Dịch vụ Chăm sóc Thú cưng / Spa – kiểm thử 3 hệ thống web đang hoạt động');
  lines.push('');
  lines.push('| Thuộc tính | Nội dung |');
  lines.push('| --- | --- |');
  lines.push('| Mã tài liệu | TP-01 (bản tóm tắt) |');
  lines.push('| Phiên bản | 1.0 |');
  lines.push('| Ngày | 2026-11-29 |');
  lines.push('| Người phụ trách | Mạnh (Test Lead) |');
  lines.push('| Nhóm | Mạnh, Tài, Ngân, Lộc |');
  lines.push('| Thời lượng | 14 ngày |');
  lines.push('| Nguồn sự thật | `docs/test-plan.md`, `docs/design/*.md`, `docs/requirements.csv` |');
  lines.push('');
  lines.push('> **Hướng đồ án**: Hướng 2 – *Thiết kế và kiểm thử cho một phần mềm đang hoạt động; các bạn phải mô tả chi tiết lại các yêu cầu và tính năng của phần mềm cần kiểm thử*.');
  lines.push('');
  lines.push('> **Hướng tài liệu**. Vì không có mã nguồn của hệ thống đích, chiến lược chuyển sang **kiểm thử hộp đen / hộp xám**: kiểm thử hệ thống (E2E trình duyệt), kiểm thử tích hợp (quan sát luồng front-end → API của site đích), và kiểm thử phi chức năng. **Không có kiểm thử đơn vị hay phân tích tĩnh mã nguồn của hệ thống đích.**');
  lines.push('');

  lines.push('## 1. Mục đích và mục tiêu');
  lines.push('');
  lines.push('### 1.1 Mục đích');
  lines.push('');
  lines.push('Kế hoạch này xác định phạm vi, chiến lược, nguồn lực, lịch và tiêu chí kết thúc của hoạt động kiểm thử, đi theo 5 giai đoạn của quy trình kiểm thử: (1) Lập kế hoạch và kiểm soát, (2) Phân tích và thiết kế, (3) Thực hiện, (4) Báo cáo và đánh giá, (5) Đóng hoạt động kiểm thử.');
  lines.push('');
  lines.push('### 1.2 Mục tiêu kiểm thử');
  lines.push('');
  lines.push('- Tìm càng nhiều lỗi sớm trong 14 ngày (góc nhìn của Myers).');
  lines.push('- Chứng minh ba hệ thống đích hoạt động đúng với đặc tả yêu cầu đích, và cung cấp thông tin rủi ro minh bạch.');
  lines.push('- **Kiểm chứng (Verification)**: rà soát đặc tả yêu cầu đích và thiết kế test bằng Inspection; đối chiếu hành vi thực tế của site với đặc tả.');
  lines.push('- **Thẩm định (Validation)**: UAT với người dùng thật.');
  lines.push('');
  lines.push('### 1.3 Bảy nguyên tắc ISTQB áp dụng');
  lines.push('');
  lines.push(table(
    ['Nguyên tắc', 'Áp dụng'],
    [
      ['Kiểm thử cho thấy sự tồn tại của lỗi', 'Báo cáo cuối nêu rủi ro còn lại, không tuyên bố "hết lỗi"'],
      ['Không thể kiểm thử kiệt quả', 'Chọn test theo rủi ro và kỹ thuật EP, BVA, DT thay vì thử mọi tổ hợp'],
      ['Kiểm thử sớm', 'Inspection SRS ngày 3; viết test case từ ngày 6, trước khi chạy'],
      ['Tích cụm lỗi', 'Dồn test case vào M3 (tính giá theo biên cân nặng) và M4 (form)'],
      ['Nghịch lý thuốc sau sau', 'Sau vòng 1 (ngày 11) rà soát, bổ sung test case mới và 60 phút khám phá mỗi site'],
      ['Phụ thuộc bối cảnh', 'Ưu tiên tính đúng giá theo biên cân nặng, tính phụ thu di chuyển, tìm chính sách hủy – rủi ro đặc thù ngành'],
      ['Ngu không có lỗi', 'UAT để xác nhận hệ thống phục vụ đúng nhu cầu người dùng'],
    ]
  ));
  lines.push('');

  lines.push('## 2. Phạm vi kiểm thử');
  lines.push('');
  lines.push('### 2.1 Đối tượng kiểm thử');
  lines.push('');
  lines.push('| Mã | Hệ thống | Địa chỉ |');
  lines.push('| --- | --- | --- |');
  lines.push('| T1 | Pet NGON | `https://petngon.vn/vi` |');
  lines.push('| T2 | Mật Pet Family | `https://matpet.vn/spa` |');
  lines.push('| T3 | Pretty Paws | `https://prettypawscatanddoggrooming.groomore.com/` |');
  lines.push('');
  lines.push('### 2.2 Trong phạm vi');
  lines.push('');
  lines.push('- 7 module chức năng M1–M7 × 3 hệ thống.');
  lines.push('- 7 yêu cầu phi chức năng NFR-01 đến NFR-07.');
  lines.push('- Kiểm thử tĩnh: Inspection SRS đích, Technical Review thiết kế test.');
  lines.push('- Kiểm thử hệ thống: E2E trình duyệt (Playwright) + thủ công.');
  lines.push('- Kiểm thử tích hợp: quan sát và kiểm tra hợp đồng API mà site đích dùng.');
  lines.push('- Kiểm thử chấp nhận: UAT với 5–8 người ngoài nhóm.');
  lines.push('- Kiểm thử lại (re-test) và hồi quy (regression).');
  lines.push('');
  lines.push('### 2.3 Ngoài phạm vi');
  lines.push('');
  lines.push('Hệ thống nội bộ quản lý lịch của tiệm; thanh toán trực tiếp thật; ứng dụng di động native; hệ thống nhắn tin Zalo/SMS; API không công bố của nhà cung cấp nền tảng; kiểm thử tải trên >100 người dùng ảo; kiểm thử khả năng tiếp cận chuyên sâu sau WCAG 2.1 AA (chỉ làm mức cơ bản theo NFR-06). Lý do: giới hạn 14 ngày, 4 người, và không kiểm soát được môi trường đích.');
  lines.push('');

  lines.push('## 3. Phân tích rủi ro và ưu tiên kiểm thử');
  lines.push('');
  lines.push(table(
    ['Rủi ro sản phẩm', 'Module', 'Khả năng', 'Tác động', 'Mức', 'Biện pháp'],
    RISK_TABLE
  ));
  lines.push('');
  lines.push('Test case mức rủi ro "Rất cao" và "Cao" được viết và chạy trước. Rủi ro dự án nằm ở mức trung bình.');
  lines.push('');

  lines.push('## 4. Chiến lược kiểm thử');
  lines.push('');
  lines.push('### 4.1 Các mức kiểm thử (khớp mô hình chữ V)');
  lines.push('');
  lines.push(table(
    ['Mức', 'Đối tượng', 'Người thực hiện', 'Công cụ', 'Căn cứ', 'Thời điểm'],
    LEVEL_TABLE
  ));
  lines.push('');
  lines.push('### 4.2 Chiến lược kiểm thử tích hợp');
  lines.push('');
  lines.push('Không tích hợp mã nguồn (không có). Thay vào đó kiểm tra **hợp đồng dữ liệu** của site đích: (a) giá mà API trả về khớp giá hiển thị trên bảng giá tính; (b) danh sách slot / dịch vụ mà API trả về khớp danh mục; (c) form gửi đúng payload mà server nhận. Ghi nhận sai lệch làm defect của hệ thống đích.');
  lines.push('');
  lines.push('### 4.3 Kỹ thuật thiết kế test case');
  lines.push('');
  lines.push(table(
    ['Kỹ thuật', 'Đối tượng', 'Quy tắc áp dụng'],
    [
      ['Phân vùng tương đương (EP)', 'SĐT, tên bé, ngày, từ khóa tìm kiếm', 'Dữ liệu hợp lệ gộp trong một ca; mỗi giá trị không hợp lệ một ca riêng để tránh che lỗi'],
      ['BVA 3 giá trị', 'Mỗi ngưỡng bậc cân nặng của T1, T2, T3', 'Chọn min−1, min, min+1, max−1, max, max+1 quanh mỗi ngưỡng; 6n+1 ca cho n biên'],
      ['Bảng quyết định', 'Phụ thu di chuyển, ma trận loài × bậc × dịch vụ, dịch vụ giá riêng, chính sách hủy', 'Rút gọn cột bằng dấu "—"; mỗi cột còn lại một ca độc lập'],
      ['Chuyển đổi trạng thái', 'Wizard T2 (S0–S5), wizard T1 (W0–W7)', 'Phủ mọi chuyển hợp lệ và mọi ô ✗'],
      ['Use case, workflow', 'UC-01 đến UC-08', 'Luồng chính thành công và mọi luồng rẽ nhánh'],
      ['Khám phá', 'Cả 3 site, 1 phiên 60 phút / site sau vòng 1', 'Theo hiệu chương: mục tiêu, phạm vi, ghi chú, lỗi tìm được'],
      ['McCabe V(G) & độ bao phủ', '4 bảng quyết định SRS 8.1–8.4', 'Vì không có mã nguồn đích, CFG được dựng từ chính bảng quyết định; V(G) = E − N + 2p, đối chiếu V(G) = P + 1; đo 4 mức bao phủ trên CFG'],
    ]
  ));
  lines.push('');
  lines.push('Mỗi test case có đủ Test Case ID, Description, Pre-condition, Steps, Expected Output và đạt 4C (đúng đắn, rõ ràng, đầy đủ, nhất quán).');
  lines.push('');
  lines.push('### 4.4 Kiểm thử tĩnh');
  lines.push('');
  lines.push(table(
    ['Hoạt động', 'Hình thức', 'Ngày', 'Vai trò', 'Sản phẩm'],
    [
      ['Rà soát SRS đích', 'Inspection 6 bước, checklist SRS phụ lục A', '3', 'Moderator Mạnh; reviewer Mạnh → Tài → Ngân → Lộc → Mạnh; scribe xoay vòng', 'Biên bản, SRS v1.0'],
      ['Rà soát thiết kế test', 'Walkthrough rồi Technical Review', '5', 'Từng tác giả trình bày; checklist thiết kế; moderator Mạnh; reviewer Ngân → Tài → Lộc → Mạnh', '5 tài liệu `docs/design/` v1.0'],
    ]
  ));
  lines.push('');
  lines.push('### 4.5 Kiểm thử phi chức năng');
  lines.push('');
  lines.push('| Nhuộm | Công cụ | Ngưỡng đạt |');
  lines.push('| --- | --- | --- |');
  lines.push('| NFR-01 Hiệu năng | Lighthouse mobile (3 lần, trung vị), k6 | Điểm Performance ≥ 70; DOMContentLoaded ≤ 3 giây; LCP ≤ 2,5 giây |');
  lines.push('| NFR-02 Bảo mật | HTTP client, trình duyệt, payload vô hại | Đủ 4/4 header; cookie phiên `Secure` + `HttpOnly`; 0 phát hiện Critical/High |');
  lines.push('| NFR-03 Khả năng dùng | Checklist thủ công, đo số thao tác | ≤ 5 thao tác ra giá ở T2; 100% thao tác form bằng bàn phím |');
  lines.push('| NFR-04 Tương thích | Playwright đa trình duyệt | 0 lỗi trên 4 trình duyệt; 0 lần cuộn ngang ở 360px |');
  lines.push('| NFR-05 Độ tin cậy | Script tự động, mô phỏng mạng lỗi | 3 lần gửi tạo tối đa 1 bản ghi; lỗi mạng có thông báo trong ≤ 10 giây |');
  lines.push('| NFR-06 Tiếp cận | Lighthouse Accessibility + axe-core | 0 vi phạm axe-core mức critical; tương phản ≥ 4,5:1 |');
  lines.push('| NFR-07 SEO | Kiểm tra thẻ meta, phân tích sitemap | 1 `title` + 1 `meta description` không rỗng; sitemap.xml và robots.txt HTTP 200 |');
  lines.push('');

  lines.push('## 5. Tiêu chí vào, kết thúc, tạm dừng');
  lines.push('');
  lines.push('### 5.1 Tiêu chí vào (Entry criteria)');
  lines.push('');
  lines.push('- SRS đích đã được Inspection và đồng ý về đặc tả.');
  lines.push('- Thiết kế test đã được review chéo ít nhất 1 người.');
  lines.push('- Test case đã được viết đầy đủ trước khi chạy.');
  lines.push('- Môi trường đo và công cụ đã sẵn sàng.');
  lines.push('');
  lines.push('### 5.2 Tiêu chí kết thúc (Exit criteria)');
  lines.push('');
  lines.push(table(
    ['Mã', 'Tiêu chí', 'Kết quả hiện tại', 'Trạng thái'],
    [
      ['EC-1', '100% yêu cầu Must có ít nhất 1 test case', '41/41 yêu cầu Must đã phủ', 'PASS'],
      ['EC-2', '100% test case Critical/High đã thực thi, tỷ lệ Pass ≥ 95%', 'Critical/High: ' + metrics.chExecuted + '/' + metrics.chTotal + ' đã thực thi (' + pct(metrics.chExecuted, metrics.chTotal) + '), Pass ' + metrics.chPassRate.toFixed(1) + '%', 'FAIL'],
      ['EC-3', '0 lỗi Critical/High còn mở, mọi lỗi qua đủ vòng đời', openChCount + ' lỗi Critical/High đang mở trong tổng ' + metrics.defectsTotal + ' lỗi', 'FAIL'],
      ['EC-4', 'Mỗi hệ thống có ít nhất 1 bộ E2E tự động chạy được và xanh', '35 test case tự động Pass; T1=3, T2=18, T3=5', 'PASS'],
      ['EC-5', 'NFR-01 đạt: điểm Lighthouse Performance (mobile) ≥ 70 trên cả 3 site', 'Điểm thấp nhất 3', 'FAIL'],
      ['EC-6', 'NFR-02 đạt: không có phát hiện bảo mật mức Critical/High', '1 phát hiện axe-core mức critical; thiếu 14/15 header bảo mật; TLS hợp lệ 3/3 site', 'FAIL'],
      ['EC-7', 'UAT không có phản hồi chặn', 'HUMAN-PENDING – báo cáo UAT đã có nhưng chưa thực thi', 'FAIL'],
      ['EC-8', 'Mỗi thành viên có ≥ 1 tài liệu thiết kế test đã được review chéo', '5 tài liệu thiết kế, tất cả đã review chéo', 'PASS'],
    ]
  ));
  lines.push('');
  lines.push('**Tổng: 3/8 tiêu chí đạt.** Chi tiết phân tích và ranh giới Hướng 2 trong tài liệu 04.');
  lines.push('');
  lines.push('### 5.3 Tạm dừng và tiếp tục');
  lines.push('');
  lines.push('- **Tạm dừng:** site đích mất ổn định, thay đổi giao diện gây lớn, hoặc phát hiện lỗi bảo mật mức Critical không thể đọc lập.');
  lines.push('- **Tiếp tục:** ưu tiên chạy lại các ca Fail đã có khắc phục, bổ sung ca theo phương pháp nghịch lý thuốc sau, rồi mới chuyển sang vòng 2.');
  lines.push('');

  lines.push('## 6. Môi trường, công cụ và dữ liệu kiểm thử');
  lines.push('');
  lines.push('### 6.1 Môi trường');
  lines.push('');
  lines.push('| Mục | Cấu hình |');
  lines.push('| --- | --- |');
  lines.push('| Trình duyệt | Chrome, Firefox, Edge, WebKit (bản mới nhất) |');
  lines.push('| Khung nhìn di động | 360 × 740 px |');
  lines.push('| Mạng mô phỏng | 4G |');
  lines.push('| Ngôn ngữ | Việt (T1, T2), Anh (T3) |');
  lines.push('| Thời điểm chạy | 3 lần cho mỗi phép đo, lấy trung vị |');
  lines.push('');
  lines.push('### 6.2 Công cụ');
  lines.push('');
  lines.push('| Công cụ | Phục vụ |');
  lines.push('| --- | --- |');
  lines.push('| Playwright | E2E đa trình duyệt, kiểm tra DOM, chụp ảnh bằng chứng |');
  lines.push('| Lighthouse | Đo hiệu năng và khả năng tiếp cận |');
  lines.push('| axe-core | Kiểm tra vi phạm khả năng tiếp cận |');
  lines.push('| k6 | Tải đọc 10 VU trong 1 phút |');
  lines.push('| Node.js + ExcelJS | Sinh báo cáo, RTM, bảng giá chuẩn |');
  lines.push('');
  lines.push('### 6.3 Dữ liệu kiểm thử');
  lines.push('');
  lines.push('| Tập dữ liệu | Nội dung |');
  lines.push('| --- | --- |');
  lines.push('| `docs/reference/pricing-baseline.csv` | Bảng giá công bố của 3 site, dùng làm chuẩn đối chiếu |');
  lines.push('| `docs/reference/test-data-baseline.csv` | Giờ mở cửa, bậc cân nặng, công thức phụ thu, quy trình đặt lịch |');
  lines.push('| `reports/raw/` | Bằng chứng thô của mỗi lần đo (survey, probe, lighthouse, axe, security) |');
  lines.push('');

  lines.push('## 7. Vai trò và trách nhiệm');
  lines.push('');
  lines.push(table(
    ['Thành viên', 'Vai trò', 'Phụ trách'],
    [
      ['Mạnh', 'Test Lead (TV1)', 'Lập kế hoạch, Inspection SRS, điều phối gate hằng ngày, review chéo, tổng hợp báo cáo'],
      ['Tài', 'Thiết kế test (TV2)', 'Thiết kế test cho T2, viết và chạy test case T1/T2, review chéo'],
      ['Ngân', 'Kiểm thử phi chức năng (TV3)', 'Bảng quyết định, chuyển trạng thái, đo NFR, viết và chạy test case T2/T3'],
      ['Lộc', 'Kiểm thử giao diện và chính sách (TV4)', 'Kiểm thử responsive, tiếng Việt, chính sách hủy, điều phối UAT'],
    ]
  ));
  lines.push('');

  lines.push('## 8. Lịch kiểm thử');
  lines.push('');
  lines.push('| Ngày | Hoạt động chính | Sản phẩm |');
  lines.push('| --- | --- | --- |');
  lines.push('| 1 | Khởi tạo testware, pivot sang kiểm thử hệ thống đang hoạt động | Bộ kiểm thử Playwright, bảng giá chuẩn |');
  lines.push('| 2–3 | Khảo sát 3 hệ thống, xây dựng SRS đích | SRS-01 v1.0, biên bản Inspection |');
  lines.push('| 5 | Rà soát thiết kế test (walkthrough + technical review) | 5 tài liệu `docs/design/` v1.0 |');
  lines.push('| 6–8 | Viết test case theo kỹ thuật, review chéo | 230 ca chức năng |');
  lines.push('| 10 | Kiểm thử tích hợp | `reports/integration-report.md` |');
  lines.push('| 11–12 | Thực hiện kiểm thử hệ thống, khám phá | `reports/execution-log.csv` |');
  lines.push('| 13 | Kiểm thử lại, hồi quy, UAT | `reports/defect-retest-report.md`, `reports/uat-report.md` |');
  lines.push('| 14 | Chốt exit criteria, tổng hợp báo cáo | `reports/final-test-report.md` |');
  lines.push('');

  lines.push('## 9. Quản lý test case và lỗi');
  lines.push('');
  lines.push('### 9.1 Quy ước định danh');
  lines.push('');
  lines.push('| Loại | Mẫu |');
  lines.push('| --- | --- |');
  lines.push('| Test case chức năng | `TC-<hệ thống>-M<module>-<số 3 chữ số>` (vd `TC-T1-M3-007`) |');
  lines.push('| Test case phi chức năng | `TC-NFR-<nfr>-<số 3 chữ số>` (vd `TC-NFR-02-004`) |');
  lines.push('| Kịch bản UAT | `UC-<số 2 chữ số>` |');
  lines.push('| Yêu cầu | `FR-M<module>-<số 2 chữ số>`, `NFR-<số 2 chữ số>` |');
  lines.push('| Quy tắc nghiệp vụ | `BR-<số 2 chữ số>` |');
  lines.push('| Lỗi | `DEF-<số 3 chữ số>` |');
  lines.push('');
  lines.push('### 9.2 Mức nghiêm trọng');
  lines.push('');
  lines.push(table(
    ['Mức', 'Định nghĩa'],
    [
      ['Critical', 'Làm hỏng chức năng chính hoặc làm sai giá; không có đường vòng khác'],
      ['High', 'Ảnh hưởng nghiệp vụ rõ rệt nhưng vẫn có đường giải thay thế'],
      ['Medium', 'Ảnh hưởng chất lượng, thông báo, hiển thị'],
      ['Low', 'Sai lệch nhỏ, không ảnh hưởng mục tiêu nghiệp vụ'],
    ]
  ));
  lines.push('');

  lines.push('## 10. Sơ đồ và báo cáo');
  lines.push('');
  lines.push('| Hoạt động | Chuẩn mục | Sản phẩm |');
  lines.push('| --- | --- | --- |');
  lines.push('| Theo dõi ca kiểm thử | `docs/testcases/*.csv` | 9 cột: TC_ID, Requirement_ID, System, Title, Priority, Technique, Type, Owner, Status |');
  lines.push('| Truy xuất yêu cầu | `docs/rtm.csv` | 10 cột: Requirement_ID, Requirement, System, Priority, Module, Test_Case_IDs, Test_Count, Coverage, Techniques, Owners |');
  lines.push('| Quản lý lỗi | `docs/defects/defects.csv` | 15 cột gồm Steps, Expected, Actual, Evidence, Status, Resolution |');
  lines.push('| Nhật ký thực thi | `reports/execution-log.csv` | Executed_By, Executed_At, Result, Defect_ID, Note |');
  lines.push('| Gate hằng ngày | `reports/gates/day-XX.md` | Trạng thái gate, tài liệu, số liệu |');
  lines.push('| Báo cáo cuối | `reports/final-test-report.md` | Tóm tắt kết quả và phân tích rủi ro |');
  lines.push('');

  lines.push('## 11. Sản phẩm kiểm thử (testware)');
  lines.push('');
  lines.push('- 230 ca kiểm thử chức năng + 8 kịch bản UAT = **238 ca** (tài liệu 03).');
  lines.push('- Đã thực thi **186** ca trên production; 44 ca chức năng + 8 kịch bản UAT đã thiết kế nhưng chưa thực thi trong đợt hiện tại.');
  lines.push('- Mã nguồn Playwright: `tests/e2e/`, `tests/security/`, `tests/perf/`.');
  lines.push('- Script khảo sát: `scripts/survey-*.mjs`, `scripts/_probe-*.mjs`.');
  lines.push('- Bằng chứng thô: `reports/raw/`.');
  lines.push('- Truy xuất yêu cầu: `docs/rtm.csv`, `docs/rtm.md`.');
  lines.push('- **46** bản ghi lỗi trong `docs/defects/defects.csv`; phân tích chi tiết trong tài liệu 04.');
  lines.push('');

  lines.push('## 12. Rủi ro dự án và phương án phòng');
  lines.push('');
  lines.push(table(
    ['Rủi ro', 'Mức', 'Phương án phòng'],
    [
      ['Site đích đổi giao diện giữa kỳ', 'Cao', 'Selector theo vai trò / nhãn; smoke hằng ngày; ghi defect và cập nhật baseline'],
      ['Không kiểm soát được môi trường đích', 'Cao', 'Chấp nhận ranh giới ADR-11; ghi nhận trung thực vào báo cáo'],
      ['Thiếu người lực UAT', 'Trung bình', 'Chuẩn bị phiếu phản hồi và kịch bản UC từ ngày 6; mời người thử nghiệm'],
      ['Công đo bị nhiễu', 'Trung bình', 'Lấy trung vị 3 lần; ghi những phút đo bằng bằng chứng'],
      ['Phạm vi 14 ngày', 'Cao', 'Ưu tiên theo rủi ro; ' + metrics.chNotRun + ' ca Critical/High chưa chạy được lên danh sách vòng 2'],
    ]
  ));
  lines.push('');
  lines.push('---');
  lines.push('');
  lines.push('*Bản tóm tắt này rút ra từ `docs/test-plan.md` (TP-01 v1.1). Số liệu lấy từ `scripts/lib/canonical.mjs`.*');
  lines.push('');
  return lines.join('\n');
}
