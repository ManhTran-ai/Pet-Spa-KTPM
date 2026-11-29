// Sinh tài liệu 01: Tóm tắt yêu cầu phần mềm (SRS summary) cho Hướng 2.
// Nguồn: docs/requirements.csv, docs/srs.md, docs/rtm.csv, docs/reference/*.csv
import { table, pct } from './doc-utils.mjs';

const MODULE_NAME = {
  M1: 'M1 – Truy cập, điều hướng, thông tin cơ bản',
  M2: 'M2 – Danh mục dịch vụ',
  M3: 'M3 – Bảng giá theo cân nặng và tính giá',
  M4: 'M4 – Form giữ chỗ / đặt lịch',
  M5: 'M5 – Vòng đời lịch hẹn và chính sách',
  M6: 'M6 – Dịch vụ tận nhà và phụ thu di chuyển',
  M7: 'M7 – Tìm kiếm, ngôn ngữ, nội dung, liên kết',
};

const UC_TABLE = [
  ['UC-01', 'Xem danh mục dịch vụ và bảng giá', 'T1, T2, T3', 'FR-M2-01…03, FR-M3-01'],
  ['UC-02', 'Tính giá dự kiến bằng calculator', 'T2, T3', 'FR-M3-02…05'],
  ['UC-03', 'Giữ chỗ / đặt lịch', 'T1, T2, T3', 'FR-M4-01…08'],
  ['UC-04', 'Gửi thông tin giữ chỗ qua form', 'T1, T2', 'FR-M4-01…04'],
  ['UC-05', 'Xem chính sách lịch (hủy / đổi)', 'T1, T2, T3', 'FR-M5-01…07'],
  ['UC-06', 'Tìm kiếm nội dung', 'T2', 'FR-M7-01…02'],
  ['UC-07', 'Chuyển đổi ngôn ngữ', 'T1, T2', 'FR-M7-03'],
  ['UC-08', 'Liên hệ tiệm qua kênh công khai', 'T1, T2, T3', 'FR-M7-04…05'],
];

export function buildRequirementsDoc(c) {
  const { metrics, requirements } = c;
  const byModule = new Map();
  for (const r of requirements) {
    if (!byModule.has(r.module)) byModule.set(r.module, []);
    byModule.get(r.module).push(r);
  }

  const lines = [];
  lines.push('# 01 – Tóm tắt yêu cầu phần mềm');
  lines.push('');
  lines.push('**Hệ thống**: Đặt lịch Dịch vụ Chăm sóc Thú cưng / Spa – kiểm thử 3 hệ thống web đang hoạt động');
  lines.push('');
  lines.push('**Hướng đồ án**: Hướng 2 – *Thiết kế và kiểm thử cho một phần mềm đang hoạt động; các bạn phải mô tả chi tiết lại các yêu cầu và tính năng của phần mềm cần kiểm thử*.');
  lines.push('');
  lines.push('**Nhóm**: Mạnh (Test Lead), Tài, Ngân, Lộc');
  lines.push('');
  lines.push('| Thuộc tính | Nội dung |');
  lines.push('| --- | --- |');
  lines.push('| Mã tài liệu | SRS-01 (bản tóm tắt) |');
  lines.push('| Phiên bản | 1.0 |');
  lines.push('| Ngày | 2026-11-29 |');
  lines.push('| Nguồn sự thật | `docs/requirements.csv`, `docs/srs.md`, `docs/rtm.csv` |');
  lines.push('');
  lines.push('> Tài liệu này là **bản tóm tắt** của SRS-01. Do không có mã nguồn của hệ thống đích, toàn bộ yêu cầu được **phân tích ngược** (reverse engineering) từ hành vi quan sát trên production: khảo sát DOM bằng Playwright, đọc nội dung công bố, và đối chiếu bảng giá. Mỗi yêu cầu đều có tiêu chuẩn chấp nhận định lượng để kiểm chứng được.');
  lines.push('');

  lines.push('## 1. Tổng quan hệ thống');
  lines.push('');
  lines.push('| Mã | Hệ thống | Địa chỉ | Nhận dạng kiểu lều |');
  lines.push('| --- | --- | --- | --- |');
  lines.push('| T1 | Pet NGON – Spa & Grooming Tận Nhà | `https://petngon.vn/vi` | Next.js, render server-side, modal đặt lịch 4 bước, phụ thu theo km, có chuyển đổi Việt/Anh |');
  lines.push('| T2 | Mật Pet Family | `https://matpet.vn/spa` | WordPress, calculator giá 3 bước, form giữ chỗ, bảng giá tham khảo, tìm kiếm toàn site, Việt/Anh |');
  lines.push('| T3 | Pretty Paws Cat and Dog Grooming | `https://prettypawscatanddoggrooming.groomore.com/` | Nền tảng SaaS Groomore, danh mục 41 dịch vụ / 5 nhóm, nút Book Now 24/7, chỉ tiếng Anh |');
  lines.push('');
  lines.push('### 1.1 Mô hình nghiệp vụ chung');
  lines.push('');
  lines.push('Ba hệ thống cùng phục vụ một mô hình: **khách xem danh mục dịch vụ và bảng giá → chọn loài / cân nặng / dịch vụ để xem giá → điền thông tin liên hệ → giữ chỗ → nhân viên gọi xác nhận**. Không hệ thống nào bắt buộc tạo tài khoản để đặt lịch; không hệ thống nào bắt buộc thanh toán trực tiếp.');
  lines.push('');
  lines.push('### 1.2 Vai trò người dùng');
  lines.push('');
  lines.push(table(
    ['Vai trò', 'Mô tả', 'Quyền thực tế trên hệ thống đích'],
    [
      ['Khách vãng lai', 'Chưa đăng nhập', 'Xem dịch vụ, xem bảng giá, dùng calculator giá, giữ chỗ, tìm kiếm, đổi ngôn ngữ'],
      ['Chủ thú cưng (KH)', 'Người điền thông tin giữ chỗ', 'Nhận xác nhận qua điện thoại / Zalo; theo dõi lịch qua kênh liên hệ của tiệm'],
    ]
  ));
  lines.push('');
  lines.push('Không tồn tại vai trò nhân viên hay quản trị trên giao diện công khai của cả 3 hệ thống – đây là khác biệt quan trọng so với mô hình RBAC, và là lý do nhóm không thể kiểm thúc vai trò phân quyền.');
  lines.push('');
  lines.push('### 1.3 Ranh giới kiểm thử không phá hại (ADR-11)');
  lines.push('');
  lines.push('- Không đặt lịch thật, không tạo tài khoản thật, không gửi payload phá hại.');
  lines.push('- Không có môi trường staging do nhóm kiểm soát; mọi kiểm thử diễn ra trên production của chủ site.');
  lines.push('- Mọi thao tác ghi lại đều đọc (GET) hoặc dùng payload vô hại.');
  lines.push('');

  lines.push('## 2. Tổng hợp yêu cầu');
  lines.push('');
  lines.push(table(
    ['Chỉ số', 'Giá trị', 'Ghi chú'],
    [
      ['Tổng số yêu cầu', metrics.reqTotal, 'Tất cả được truy xuất ít nhất 1 test case trong RTM'],
      ['Yêu cầu chức năng (FR)', metrics.reqFR, 'Module M1–M7 × 3 hệ thống'],
      ['Yêu cầu phi chức năng (NFR)', metrics.reqNFR, 'NFR-01 đến NFR-07'],
      ['Yêu cầu bắt buộc (Must)', metrics.reqMust, 'Không được giảm quyền khi chốt phát hành'],
      ['Quy tắc nghiệp vụ (BR)', 18, 'BR-01 đến BR-18 – đọc được từ nội dung công bố của site'],
      ['Use case', 8, 'UC-01 đến UC-08'],
      ['Độ phủ RTM', metrics.rtmCovered + '/' + metrics.rtmTotal, '100% yêu cầu có test case truy xuất'],
      ['Tổng số ca kiểm thử đã thiết kế', metrics.tcTotal, metrics.tcFunctional + ' ca chức năng + ' + metrics.tcUat + ' kích bản UAT – xem tài liệu 03'],
      ['Lỗi phát hiện khi đối chiếu', metrics.defectsTotal, 'Ghi nhận trung thực trong `docs/defects/defects.csv` – xem tài liệu 04'],
    ]
  ));
  lines.push('');

  lines.push('## 3. Yêu cầu chức năng chi tiết');
  lines.push('');
  lines.push('Bảng dưới đây là **nội dung tóm tắt** của SRS-01. Cột "Tiêu chuẩn chấp nhận" là điều kiện kiểm chứng, dùng nguyên văn làm kỳ vọng của từng ca kiểm thử trong tài liệu 03.');
  lines.push('');
  for (const mod of ['M1', 'M2', 'M3', 'M4', 'M5', 'M6', 'M7']) {
    const list = byModule.get(mod) ?? [];
    if (!list.length) continue;
    lines.push('### 3.' + mod.slice(1) + ' ' + MODULE_NAME[mod]);
    lines.push('');
    lines.push(table(
      ['ID', 'Hệ thống', 'Ưu tiên', 'Yêu cầu', 'Tiêu chuẩn chấp nhận'],
      list.map((r) => [r.id, r.systems, r.priority, r.title, r.acceptance_criteria])
    ));
    lines.push('');
  }

  lines.push('## 4. Yêu cầu phi chức năng');
  lines.push('');
  const nfrs = byModule.get('NFR') ?? [];
  lines.push(table(
    ['ID', 'Hệ thống', 'Ưu tiên', 'Yêu cầu', 'Tiêu chuẩn chấp nhận'],
    nfrs.map((r) => [r.id, r.systems, r.priority, r.title, r.acceptance_criteria])
  ));
  lines.push('');

  lines.push('## 5. Use case');
  lines.push('');
  lines.push(table(['Mã', 'Use case', 'Hệ thống', 'Yêu cầu chức năng liên quan'], UC_TABLE));
  lines.push('');

  lines.push('## 6. Quy tắc nghiệp vụ (BR) – chuẩn đối chiếu');
  lines.push('');
  lines.push('| ID | Hệ thống | Nội dung quy tắc (rút gọn) |');
  lines.push('| --- | --- | --- |');
  lines.push('| BR-01 | T1 | 7 bậc cân nặng chó (`<3` đến `25-30` kg); mèo bậc đầu là `<=3` |');
  lines.push('| BR-02 | T2 | 7 bậc cân nặng (`<3` đến `>40` kg) |');
  lines.push('| BR-03 | T3 | Bậc cân nặng tính theo **lbs**, khác nhau theo từng dòng sản phẩm; chỉ áp dụng nhóm `Dog (bath included)`; nhóm `Cat` có giá cố định; T3 **không có ô nhập cân nặng** |');
  lines.push('| BR-04 | T1 | Phụ thu di chuyển = `max(0, km − 5) × 8.000₫`; 5 km đầu miễn phí |');
  lines.push('| BR-05 | T1 | 4 dải phụ thu: 0–5 / 5–10 / 10–15 / trên 15 km |');
  lines.push('| BR-06 | T1 | Phụ thu gói tại nhà cố định: Tắm +50.000 / Cạo +80.000 / Combo Tắm+Cạo +100.000₫ |');
  lines.push('| BR-07 | T2 | 6 dịch vụ "báo giá riêng" không có giá cố định |');
  lines.push('| BR-08 | T2 | Giá cuối xác nhận tại spa sau khi cân và kiểm tra lông |');
  lines.push('| BR-09 | T1 | Quy trình 4 bước; xác nhận trong 5 phút qua Zalo |');
  lines.push('| BR-10 | T2 | Quy trình 4 bước: tiếp nhận → kiểm tra → grooming → bàn giao |');
  lines.push('| BR-11 | T2 | 6 dịch vụ lẻ: cắt dũa + móng, vệ sinh tai, cạo bụng, tắm sấy, cạo lông, cắt lông |');
  lines.push('| BR-12 | T3 | Không có "phí lễ tân" riêng; rẻ nhất là Dog Bath 0-20lbs = 52 USD |');
  lines.push('| BR-13 | T3 | Đặt lịch 24/7, giờ mở cửa 08:00–20:00 |');
  lines.push('| BR-14 | T1, T2 | T1 mở cửa 07:00–22:00; T2 mở cửa 08:00–22:00 |');
  lines.push('| BR-15 | T2 | Bảng giá không bao gồm phí gỡ rối, tẩy ố, tắm trắng |');
  lines.push('| BR-16 | T1 | Chỉ dịch vụ tại nhà mới phát sinh phụ thu di chuyển |');
  lines.push('| BR-17 | T3 | 2 khoản phụ thu riêng: `*HOLIDAY FEE*` 27 USD, `Emergency appointment fee` 25 USD |');
  lines.push('| BR-18 | T1 | Giá trong cùng một cột dịch vụ tăng dần theo bậc cân nặng (đơn điệu tăng) |');
  lines.push('');

  lines.push('## 7. Vòng đời lịch hẹn và chính sách');
  lines.push('');
  lines.push('### 7.1 Wizard T2 (S0…S5)');
  lines.push('');
  lines.push('| Từ | Chọn loài | Chọn bậc cân nặng | Chọn dịch vụ | Quay lại | Gửi form |');
  lines.push('| --- | --- | --- | --- | --- | --- |');
  lines.push('| S0 | → S1 | ✗ | ✗ | ✗ | ✗ |');
  lines.push('| S1 | — | → S2 | ✗ | → S0 | ✗ |');
  lines.push('| S2 | — | — | → S3 | → S1 | ✗ |');
  lines.push('| S3 | — | — | — | → S2 | ✗ (còn thiếu SĐT) |');
  lines.push('| S4 | — | — | — | → S3 | → S5 |');
  lines.push('| S5 | ✗ | ✗ | ✗ | ✗ | ✗ |');
  lines.push('');
  lines.push('### 7.2 Wizard T1 (W0…W7)');
  lines.push('');
  lines.push('| Từ | Chọn loài | Chọn gói | Quay lại | Xác nhận |');
  lines.push('| --- | --- | --- | --- | --- |');
  lines.push('| W0 | → W1 | ✗ | ✗ | ✗ |');
  lines.push('| W1 | — | → W2 | → W0 | ✗ |');
  lines.push('| W2 | — | — | → W1 | ✗ |');
  lines.push('| W3..W6 | — | — | → bước trước | → W7 |');
  lines.push('| W7 | ✗ | ✗ | ✗ | ✗ |');
  lines.push('');
  lines.push('### 7.3 Luồng T3 (P0…P4) – KHÔNG phải wizard');
  lines.push('');
  lines.push('| Từ | Mở drawer | Nhập SĐT | Bấm `Login` |');
  lines.push('| --- | --- | --- | --- |');
  lines.push('| P0 | → P1 | ✗ | ✗ |');
  lines.push('| P1 | — | → P2 | ✗ (nút `Login` bị khóa) |');
  lines.push('| P2 | — | — | → P3 (SĐT có hồ sơ) hoặc → P4 (bị từ chối) |');
  lines.push('| P3, P4 | ✗ | ✗ | ✗ |');
  lines.push('');
  lines.push('T3 không có bước chọn loài, cân nặng, dịch vụ, ngày, khung giờ; cũng không có nút "Tiếp tục" hay quay lại. Đây là lý do nhóm không viết ca test cho các bước không tồn tại trên T3.');
  lines.push('');
  lines.push('### 7.4 Bảng quyết định chính sách hủy / đổi lịch');
  lines.push('');
  lines.push('Điều kiện đạt cho mỗi ô: nội dung tồn tại **và tìm thấy được trong ≤ 2 lần click** từ trang đặt lịch; nội dung có con số cụ thể, không chỉ "liên hệ tiệm".');
  lines.push('');
  lines.push('| Hệ thống | Q1 Đã công bố | Q2 Điều kiện thời gian | Q3 Hệ quả tài chính | Q4 Cách hủy | Q5 Chính sách đổi lịch |');
  lines.push('| --- | --- | --- | --- | --- | --- |');
  lines.push('| T1 | Y | Y | Y | Y | Y |');
  lines.push('| T2 | Y | Y | Y | Y | Y |');
  lines.push('| T3 | Y | Y | Y | Y | Y |');
  lines.push('');
  lines.push('### 7.5 Bảng quyết định phụ thu di chuyển T1');
  lines.push('');
  lines.push('| | R1 | R2 | R3 | R4 |');
  lines.push('| --- | --- | --- | --- | --- |');
  lines.push('| C1 Khoảng cách (km) | ≤5 | 6 | 12 | 20 |');
  lines.push('| C2 Hình thức | Tại nhà | Tại nhà | Tại nhà | Tại nhà |');
  lines.push('| Phụ thu di chuyển | 0₫ | 8.000₫ | 56.000₫ | Liên hệ báo giá riêng |');
  lines.push('| Phụ thu gói tại nhà (Tắm) | +50.000₫ | +50.000₫ | +50.000₫ | +50.000₫ |');
  lines.push('');

  lines.push('## 8. Ràng buộc dữ liệu');
  lines.push('');
  lines.push(table(
    ['Trường', 'Hệ thống', 'Kiểu', 'Bắt buộc', 'Min', 'Max', 'Định dạng / ghi chú'],
    [
      ['Số điện thoại / Zalo', 'T2, T3', 'Chuỗi số', 'Có', '10 chữ số (T2)', '15 chữ số (T2)', 'Bắt đầu bằng 0; T3 chỉ chứa chữ số, không kiểm tra độ dài tối thiểu'],
      ['Tên bé', 'T1, T2', 'Chuỗi', 'Không (T2)', '1 ký tự', '50 ký tự', 'T2 có placeholder "Vd: Mochi"'],
      ['Ngày mong muốn', 'T1, T2', 'Ngày', 'Có', 'Hôm nay', '+30 ngày (T2)', 'T2 có 5 nút ngày nhanh + ô "Ngày khác"'],
      ['Loài thú cưng', 'T1, T2', 'Liên kết', 'Có', '—', '—', 'Chó hoặc Mèo'],
      ['Bậc cân nặng', 'T1, T2', 'Liên kết', 'Có', '—', '—', 'Xem BR-01, BR-02; T3 không có ô nhập cân nặng'],
      ['Dịch vụ', 'T1, T2, T3', 'Liên kết', 'Có', '—', '—', 'T1: 6 gói; T2: 4 combo + 6 lẻ + 3 nhuộm + 6 báo giá riêng; T3: 41 dịch vụ / 5 nhóm'],
      ['Địa chỉ (tại nhà)', 'T1', 'Chuỗi', 'Có khi chọn tại nhà', '5 ký tự', '200 ký tự', 'Dùng để tính phụ thu km'],
      ['Từ khóa tìm kiếm', 'T2', 'Chuỗi', 'Không', '0 ký tự', '100 ký tự', 'Không phân biệt hoa thường'],
      ['Số tiền', 'T1, T2, T3', 'Số nguyên', '—', '—', '—', 'VNĐ (T1, T2) hoặc USD (T3)'],
    ]
  ));
  lines.push('');

  lines.push('## 9. Truy xuất yêu cầu (RTM)');
  lines.push('');
  lines.push('| Chỉ số | Giá trị |');
  lines.push('| --- | --- |');
  lines.push('| Tổng số dòng RTM | ' + metrics.rtmTotal + ' |');
  lines.push('| Dòng trạng thái `Covered` | ' + metrics.rtmCovered + ' |');
  lines.push('| Tỷ lệ phủ kín yêu cầu | ' + pct(metrics.rtmCovered, metrics.rtmTotal) + ' |');
  lines.push('');
  lines.push('Bảng RTM đầy đủ (' + metrics.rtmTotal + ' dòng) nằm trong sheet `RTM` của tài liệu 03 và trong `docs/rtm.csv`.');
  lines.push('');

  lines.push('## 10. Ghi chú về phương pháp phân tích ngược');
  lines.push('');
  lines.push('1. **Không có mã nguồn** của hệ thống đích, nên mọi yêu cầu được suy ra từ hành vi quan sát, không phải đọc mã nguồn.');
  lines.push('2. **Không suy ra quy tắc nghiệp vụ nào mà quan sát không thấy**. Mọi suy luận được ghi rõ là suy luận và cần nhóm xác nhận.');
  lines.push('3. **Yêu cầu có mẫu mẫu** được đối chiếu ngược sau khi Inspection SRS ngày 3 (minh họa: `TC-T2-M3-003` – T2 công bố một bảng giá dùng chung cho Chó và Mèo, nên yêu cầu "giá Chó khác Mèo" chỉ áp dụng cho T1 và T3).');
  lines.push('4. **Thay đổi không thông báo** của site đích trong kỳ kiểm thử được xem là kết quả kiểm thử, không phải lỗi của nhóm.');
  lines.push('');
  lines.push('---');
  lines.push('');
  lines.push('*Tài liệu này được sinh từ `scripts/build-submission-docs.mjs`, nguồn số liệu `scripts/lib/canonical.mjs`.*');
  lines.push('');
  return lines.join('\n');
}
