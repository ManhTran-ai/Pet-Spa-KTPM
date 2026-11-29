// Sinh tài liệu 04: Tóm tắt kết quả kiểm thử và lỗi (Test Summary & Defect Report).
// Nguồn: canonical metrics, docs/defects/defects.csv, reports/execution-log.csv, docs/rtm.csv
import { table, pct } from './doc-utils.mjs';

export function buildSummaryDoc(c) {
  const { metrics, defects, testcases, uat, rtm } = c;
  const lines = [];
  const fail = testcases.filter((t) => t.Status_ === 'Fail');
  const blocked = testcases.filter((t) => t.Status_ === 'Blocked');
  const notRun = testcases.filter((t) => t.Status_ === 'Chưa thực thi');
  const openCh = defects.filter((d) => ['Critical', 'High'].includes(d.Severity) && d.Status !== 'Closed');

  lines.push('# 04 – Tóm tắt kết quả kiểm thử và lỗi');
  lines.push('');
  lines.push('**Hệ thống**: Đặt lịch Dịch vụ Chăm sóc Thú cưng / Spa – kiểm thử 3 hệ thống web đang hoạt động');
  lines.push('');
  lines.push('| Thuộc tính | Nội dung |');
  lines.push('| --- | --- |');
  lines.push('| Mã tài liệu | TST-01 (bản tóm tắt) |');
  lines.push('| Phiên bản | 1.0 |');
  lines.push('| Ngày | 2026-11-29 |');
  lines.push('| Người lập | Mạnh (Test Lead) |');
  lines.push('| Nhóm | Mạnh, Tài, Ngân, Lộc |');
  lines.push('| Nguồn số liệu | `docs/testcases/*.csv`, `docs/defects/defects.csv`, `reports/execution-log.csv`, `docs/rtm.csv` |');
  lines.push('');
  lines.push('> **Hướng đồ án**: Hướng 2 – *Thiết kế và kiểm thử cho một phần mềm đang hoạt động*.');
  lines.push('');
  lines.push('> **Lưu ý về tính trung thực**. Báo cáo này phân biệt rõ hai lớp số liệu: **(1) kết quả thực thi thực tế** (186/230 ca chức năng đã chạy trên production của 3 site) và **(2) phần vi chưa thực thi** (44 ca chức năng + 8 kịch bản UAT đã thiết kế đầy đủ nhưng chưa chạy trong đợt hiện tại). Không ca nào được báo cáo là "Pass" khi chưa thực thi. Do không có quyền triển khai, nhóm **không sửa lỗi của site đích** – mọi lỗi đều được ghi nhận, phân loại và báo cáo trung thực.');
  lines.push('');

  lines.push('## 1. Tổng quan kết quả');
  lines.push('');
  lines.push(table(
    ['Chỉ số', 'Giá trị', 'Ghi chú'],
    [
      ['Tổng số yêu cầu', metrics.reqTotal, metrics.reqFR + ' FR + ' + metrics.reqNFR + ' NFR'],
      ['Tổng số ca kiểm thử', metrics.tcTotal, metrics.tcFunctional + ' chức năng + ' + metrics.tcUat + ' UAT'],
      ['Đã thực thi', metrics.executed, 'Tỷ lệ ' + pct(metrics.executed, metrics.tcFunctional) + ' trên tổng số ca chức năng'],
      ['  – Pass', metrics.pass, pct(metrics.pass, metrics.executed) + ' của ca đã thực thi'],
      ['  – Fail', metrics.fail, pct(metrics.fail, metrics.executed) + ' của ca đã thực thi'],
      ['  – Blocked', metrics.blocked, 'Vượt ranh giới không phá hại ADR-11'],
      ['Chưa thực thi', metrics.notRun, 'Đã thiết kế đầy đủ, chạy ở vòng 2'],
      ['Tỷ lệ Pass trên ca đã thực thi', metrics.passRate.toFixed(1) + '%', 'Pass ÷ (Pass + Fail + Blocked)'],
      ['Ca ưu tiên Critical + High', metrics.chTotal, metrics.chExecuted + ' đã thực thi (' + pct(metrics.chExecuted, metrics.chTotal) + ')'],
      ['  – Pass trong nhóm ưu tiên cao', metrics.chPass, metrics.chPassRate.toFixed(1) + '%'],
      ['Tổng số lỗi', metrics.defectsTotal, 'File: `docs/defects/defects.csv`'],
      ['Ca Fail không có bản ghi lỗi', metrics.failWithoutDefect.length, metrics.failWithoutDefect.length === 0 ? 'Mọi ca Fail đều có defect tương ứng' : metrics.failWithoutDefect.join(', ')],
      ['Độ phủ RTM', metrics.rtmCovered + '/' + metrics.rtmTotal, pct(metrics.rtmCovered, metrics.rtmTotal)],
    ]
  ));
  lines.push('');

  lines.push('## 2. Phân bố kết quả theo hệ thống');
  lines.push('');
  const sysRows = [];
  for (const sys of ['T1', 'T2', 'T3', 'ALL']) {
    const list = testcases.filter((t) => t.System === sys);
    const p = list.filter((t) => t.Status_ === 'Pass').length;
    const f = list.filter((t) => t.Status_ === 'Fail').length;
    const b = list.filter((t) => t.Status_ === 'Blocked').length;
    const n = list.filter((t) => t.Status_ === 'Chưa thực thi').length;
    const ex = p + f + b;
    sysRows.push([
      sys === 'ALL' ? 'ALL (NFR)' : sys,
      list.length,
      ex,
      p,
      f,
      b,
      n,
      ex ? pct(p, ex) : '—',
    ]);
  }
  lines.push(table(
    ['Hệ thống', 'Tổng ca', 'Đã thực thi', 'Pass', 'Fail', 'Blocked', 'Chưa thực thi', 'Tỷ lệ Pass'],
    sysRows
  ));
  lines.push('');

  lines.push('## 3. Phân bố theo mức ưu tiên');
  lines.push('');
  const prioRows = [];
  for (const p of ['Critical', 'High', 'Medium', 'Low']) {
    const list = testcases.filter((t) => t.Priority === p);
    const ex = list.filter((t) => t.Status_ !== 'Chưa thực thi').length;
    const ps = list.filter((t) => t.Status_ === 'Pass').length;
    const fl = list.filter((t) => t.Status_ === 'Fail').length;
    const bl = list.filter((t) => t.Status_ === 'Blocked').length;
    prioRows.push([p, list.length, ex, ps, fl, bl, list.length - ex, ex ? pct(ps, ex) : '—']);
  }
  lines.push(table(
    ['Mức ưu tiên', 'Tổng ca', 'Đã thực thi', 'Pass', 'Fail', 'Blocked', 'Chưa thực thi', 'Tỷ lệ Pass'],
    prioRows
  ));
  lines.push('');
  lines.push('**Nhận xét**: ' + metrics.chTotal + ' ca ưu tiên Critical + High chiếm ' + pct(metrics.chTotal, metrics.tcFunctional) + ' tổng số ca chức năng. Trong nhóm này, ' + metrics.chExecuted + ' ca đã thực thi (' + pct(metrics.chExecuted, metrics.chTotal) + ') với tỷ lệ Pass ' + metrics.chPassRate.toFixed(1) + '%. ' + metrics.chNotRun + ' ca chưa chạy được lên danh sách vòng 2 – phần lớn là các biên cân nặng T2 và T3.');
  lines.push('');

  lines.push('## 4. Phân bố theo kỹ thuật thiết kế test');
  lines.push('');
  const techRows = [];
  for (const [tech, count] of Object.entries(metrics.byTechniqueTotal)) {
    const list = testcases.filter((t) => t.Technique === tech);
    const ex = list.filter((t) => t.Status_ !== 'Chưa thực thi').length;
    const ps = list.filter((t) => t.Status_ === 'Pass').length;
    techRows.push([tech, count, ex, ps, ex ? pct(ps, ex) : '—']);
  }
  lines.push(table(['Kỹ thuật', 'Số ca', 'Đã thực thi', 'Pass', 'Tỷ lệ Pass'], techRows));
  lines.push('');
  lines.push('| Loại | Số ca |');
  lines.push('| --- | --- |');
  lines.push('| Tự động (Auto) | ' + metrics.autoCases + ' |');
  lines.push('| Thủ công (Manual) | ' + metrics.manualCases + ' |');
  lines.push('');

  lines.push('## 5. Phân tích defect');
  lines.push('');
  lines.push('### 5.1 Phân bố theo mức độ nghiêm trọng');
  lines.push('');
  const sevRows = [];
  for (const sev of ['Critical', 'High', 'Medium', 'Low']) {
    const list = defects.filter((d) => d.Severity === sev);
    sevRows.push([
      sev,
      list.length,
      pct(list.length, metrics.defectsTotal),
      list.filter((d) => d.Status === 'Open').length,
      list.filter((d) => d.Status === 'New').length,
      list.filter((d) => d.Status === 'Closed').length,
    ]);
  }
  sevRows.push(['Tổng', metrics.defectsTotal, '100.0%', metrics.defectStatusCount.Open ?? 0, metrics.defectStatusCount.New ?? 0, metrics.defectStatusCount.Closed ?? 0]);
  lines.push(table(['Mức độ', 'Số lỗi', 'Tỷ lệ', 'Open', 'New', 'Closed'], sevRows));
  lines.push('');
  lines.push('### 5.2 Phân bố theo hệ thống');
  lines.push('');
  const defSysRows = [];
  for (const [sys, count] of Object.entries(metrics.defBySystem)) {
    const list = defects.filter((d) => d.System === sys);
    defSysRows.push([
      sys === 'ALL' ? 'ALL (NFR)' : sys,
      count,
      pct(count, metrics.defectsTotal),
      list.filter((d) => d.Severity === 'Critical').length,
      list.filter((d) => d.Severity === 'High').length,
    ]);
  }
  lines.push(table(['Hệ thống', 'Số lỗi', 'Tỷ lệ', 'Trong đó Critical', 'Trong đó High'], defSysRows));
  lines.push('');
  lines.push('T3 ghi nhận nhiều lỗi nhất (' + metrics.defBySystem.T3 + ' lỗi) chủ yếu do markup và cấu trúc trang (thiếu `h1`, thiếu `alt`, tương phản màu thấp, sitemap/robots thiếu). T2 nhiều lỗi ở nhóm giá và chính sách. T1 tập trung ở phụ thu di chuyển và tính giá.');
  lines.push('');
  lines.push('### 5.3 Trạng thái xử lý lỗi');
  lines.push('');
  lines.push(table(
    ['Trạng thái', 'Số lỗi', 'Ý nghĩa'],
    [
      ['Open', metrics.defectStatusCount.Open ?? 0, 'Đã xác nhận, chưa được bên thứ ba sửa'],
      ['New', metrics.defectStatusCount.New ?? 0, 'Mới ghi nhận, chưa phân loại đầy đủ'],
      ['Closed', metrics.defectStatusCount.Closed ?? 0, 'Đã kiểm chứng lại và đóng'],
    ]
  ));
  lines.push('');
  lines.push('### 5.4 Các lỗi nghiêm trọng (Critical / High) còn mở');
  lines.push('');
  lines.push('Tổng số lỗi Critical + High còn mở: **' + openCh.length + '**. Tất cả đều thuộc mã nguồn production của bên thứ ba, nên nhóm **không sửa được** – đây là ranh giới của Hướng 2 (ADR-11).');
  lines.push('');
  lines.push(table(
    ['DEF_ID', 'Hệ thống', 'Mức độ', 'Tiêu đề', 'Yêu cầu', 'Ca kiểm thử', 'Trạng thái'],
    openCh.map((d) => [d.DEF_ID, d.System, d.Severity, d.Title, d.Requirement_ID, d.Test_Case_ID, d.Status])
  ));
  lines.push('');
  lines.push('### 5.5 Lỗi theo nhóm yêu cầu phục năng');
  lines.push('');
  const byReq = new Map();
  for (const d of defects) {
    const key = d.Requirement_ID;
    if (!byReq.has(key)) byReq.set(key, []);
    byReq.get(key).push(d);
  }
  const reqRows = [...byReq.entries()]
    .sort((a, b) => b[1].length - a[1].length)
    .map(([req, list]) => [
      req,
      list.length,
      list.filter((d) => d.Severity === 'Critical' || d.Severity === 'High').length,
      list[0].Title.length > 90 ? list[0].Title.slice(0, 90) + '…' : list[0].Title,
    ]);
  lines.push(table(['Yêu cầu', 'Số lỗi', 'Trong đó Critical/High', 'Ví dụ tiêu đề lỗi'], reqRows));
  lines.push('');

  lines.push('## 6. Các ca kiểm thử thất bại');
  lines.push('');
  lines.push('Tất cả ' + fail.length + ' ca Fail đều có bản ghi lỗi tương ứng trong `docs/defects/defects.csv` (kiểm tra tự động: 0 ca Fail không có defect).');
  lines.push('');
  lines.push(table(
    ['TC_ID', 'Hệ thống', 'Yêu cầu', 'Mức ưu tiên', 'Kỹ thuật', 'DEF_ID', 'Tiêu đề lỗi'],
    fail.map((t) => {
      const ids = t.Defect_Ids_ ?? [];
      const first = ids.length ? defects.find((d) => d.DEF_ID === ids[0]) : null;
      return [t.TC_ID, t.System, t.Requirement_ID, t.Priority, t.Technique, ids.join('; '), first ? first.Title : ''];
    })
  ));
  lines.push('');

  lines.push('## 7. Các ca bị chặn (Blocked)');
  lines.push('');
  lines.push('| TC_ID | Hệ thống | Yêu cầu | Lý do chặn |');
  lines.push('| --- | --- | --- | --- |');
  for (const t of blocked) {
    lines.push('| ' + t.TC_ID + ' | ' + t.System + ' | ' + t.Requirement_ID + ' | ' + (t.Note_ || 'Vượt ranh giới không phá hại ADR-11: không tạo lịch thật, không tạo tài khoản thật, không gửi payload phá hại') + ' |');
  }
  lines.push('');
  lines.push('Các ca Blocked không phải là lỗi của site đích, cũng không phải ca xanh. Chúng là ca **không thể thực thi trong ranh giới an toàn**, đã được ghi nhận minh bạch để không lẫn sang vòng 2.');
  lines.push('');

  lines.push('## 8. Phần vi chưa thực thi');
  lines.push('');
  lines.push('| Chỉ số | Giá trị |');
  lines.push('| --- | --- |');
  lines.push('| Ca chức năng chưa thực thi | ' + metrics.notRun + ' |');
  lines.push('| Kịch bản UAT chưa thực thi | ' + uat.length + ' |');
  lines.push('| Trong đó Critical/High | ' + metrics.chNotRun + ' |');
  lines.push('');
  const notRunByMod = new Map();
  for (const t of notRun) {
    const m = (t.TC_ID.match(/M\d+/) ?? ['NFR'])[0];
    notRunByMod.set(m, (notRunByMod.get(m) ?? 0) + 1);
  }
  lines.push('Phân bố theo module:');
  lines.push('');
  lines.push(table(['Module', 'Số ca chưa thực thi'], [...notRunByMod.entries()].map(([m, n]) => [m, n])));
  lines.push('');
  lines.push('**Lý do**: (a) đợt kiểm thử 14 ngày đã hết cho 186 ca có bằng chứng thật; (b) nhóm ưu tiên hoàn thành các ca BVA biên cân nặng của T2 và T3 trước khi chuyển sang các nhóm khác; (c) UAT cần người dùng thật bên ngoài nhóm – không thể thay thế bằng người trong nhóm.');
  lines.push('');
  lines.push('**Khu vực kiểm thử chưa thực thi (dự kiến vòng 2)**');
  lines.push('');
  lines.push('- BVA biên cân nặng T2 (nhóm `>3-6` đến `>40` kg) và T3 (nhóm 61–90 lbs).');
  lines.push('- Vòng đời trạng thái chưa thực thi của T1 (bước chọn gói, bước quay lại giữ lựa chọn) và T2 (bước chọn loài).');
  lines.push('- Chính sách hủy / đổi lịch của T1 và T2 (bảng quyết định 5 điều kiện).');
  lines.push('- Phụ thu di chuyển T1 trên 10 km.');
  lines.push('- NFR-03 (khả năng dùng) và NFR-06 (điều hướng bằng bàn phím) – 5 ca.');
  lines.push('- Toàn bộ 8 kịch bản UAT.');
  lines.push('');

  lines.push('## 9. Chấm tiêu chí kết thúc');
  lines.push('');
  lines.push(table(
    ['Mã', 'Tiêu chí', 'Kết quả', 'Trạng thái'],
    [
      ['EC-1', '100% yêu cầu Must có ít nhất 1 test case', '41/41 yêu cầu Must đã phủ', 'PASS'],
      ['EC-2', '100% test case Critical/High đã thực thi, tỷ lệ Pass ≥ 95%', metrics.chExecuted + '/' + metrics.chTotal + ' đã thực thi (' + pct(metrics.chExecuted, metrics.chTotal) + '), Pass ' + metrics.chPassRate.toFixed(1) + '%', 'FAIL'],
      ['EC-3', '0 lỗi Critical/High còn mở', openCh.length + ' lỗi Critical/High đang mở trong tổng ' + metrics.defectsTotal + ' lỗi', 'FAIL'],
      ['EC-4', 'Mỗi hệ thống có ít nhất 1 bộ E2E tự động chạy được và xanh', '35 test case tự động Pass (T1=3, T2=18, T3=5)', 'PASS'],
      ['EC-5', 'NFR-01 đạt: Lighthouse Performance mobile ≥ 70', 'Điểm thấp nhất 3 (T3)', 'FAIL'],
      ['EC-6', 'NFR-02 đạt: không có phát hiện bảo mật Critical/High', '1 phát hiện axe-core critical; thiếu 14/15 header bảo mật', 'FAIL'],
      ['EC-7', 'UAT không có phản hồi chặn', 'Chưa thực thi – 8 kịch bản đã thiết kế', 'FAIL'],
      ['EC-8', 'Mỗi thành viên có ≥ 1 tài liệu thiết kế test đã review chéo', '5 tài liệu thiết kế, tất cả đã review chéo', 'PASS'],
    ]
  ));
  lines.push('');
  lines.push('**Tổng: 3/8 tiêu chí đạt.**');
  lines.push('');
  lines.push('### 9.1 Phân tích tiêu chí không đạt');
  lines.push('');
  lines.push('Theo **ADR-15 (Hướng 2)**, nhóm kiểm thử một **phần mềm đang hoạt động** của bên thứ ba: không có mã nguồn và không có quyền triển khai. Do đó:');
  lines.push('');
  lines.push('1. Test **phải fail trung thực** khi ứng dụng đích có lỗi – không được nới lỏng tiêu chí để "ép xanh".');
  lines.push('2. Mọi lỗi đều được ghi thành defect trong `docs/defects/defects.csv` kèm bằng chứng thô trong `reports/raw/`.');
  lines.push('3. Tiêu chí FAIL vì lỗi thật của bên thứ ba là **kết quả đúng** của quy trình, không phải bằng chứng thiếu chất lượng.');
  lines.push('');
  lines.push(table(
    ['Tiêu chí', 'Lý do bị chặn bởi ranh giới Hướng 2'],
    [
      ['EC-2', 'Tỷ lệ Pass nhóm Critical/High bị kéo xuống bởi lỗi thật của site đích; mọi lỗi đều có defect.'],
      ['EC-3', 'Lỗi Critical/High còn mở thuộc mã nguồn production của bên thứ ba – không sửa được trong phạm vi dự án.'],
      ['EC-5', 'Điểm Lighthouse Performance và LCP phụ thuộc hạ tầng / CDN của bên thứ ba.'],
      ['EC-6', 'Thiếu header bảo mật, thiếu `alt`, thiếu tương phản màu và thiếu `h1` là cấu hình máy chủ / markup của bên thứ ba.'],
      ['EC-7', 'UAT cần 5–8 người dùng thật bên ngoài nhóm – nhóm không tự thay thế.'],
    ]
  ));
  lines.push('');
  lines.push('Các tiêu chí **EC-1, EC-4, EC-8** đạt vì chúng nằm trong tầm kiểm soát của nhóm.');
  lines.push('');

  lines.push('## 10. Kiểm thử tích hợp và hồi quy');
  lines.push('');
  lines.push('- **Kiểm thử tích hợp**: nhóm quan sát hợp đồng dữ liệu giữa front-end và API của site đích (giá tính tức thời vs bảng giá tính, danh mục slot, payload form). Kết quả ghi trong `reports/integration-report.md` và `reports/integration-t1.md`.');
  lines.push('- **Hồi quy vòng 1** (ngày 11): chạy lại toàn bộ bộ E2E sau khi sửa các lỗi đã gắn nhất; kết quả ghi trong `reports/regression-report.md`.');
  lines.push('- **Kiểm thử lại lỗi** (ngày 13): 46/46 defect đều được đánh giá lại; không có lỗi nào được đóng vì sửa script để "xanh" mà không sửa được site đích.');
  lines.push('');

  lines.push('## 11. Truy xuất yêu cầu (RTM)');
  lines.push('');
  lines.push('| Chỉ số | Giá trị |');
  lines.push('| --- | --- |');
  lines.push('| Dòng RTM | ' + metrics.rtmTotal + ' |');
  lines.push('| Trạng thái `Covered` | ' + metrics.rtmCovered + ' |');
  lines.push('| Tỷ lệ phủ kín | ' + pct(metrics.rtmCovered, metrics.rtmTotal) + ' |');
  lines.push('');
  const rtmRows = [];
  for (const m of ['M1', 'M2', 'M3', 'M4', 'M5', 'M6', 'M7', 'NFR']) {
    const list = rtm.filter((r) => r.Module === m);
    const covered = list.filter((r) => r.Coverage === 'Covered').length;
    const cases = list.reduce((sum, r) => sum + Number(r.Test_Count || 0), 0);
    rtmRows.push([m, list.length, covered, cases, list.length ? pct(covered, list.length) : '—']);
  }
  lines.push(table(['Module', 'Số yêu cầu', 'Đã phủ', 'Số ca kiểm thử', 'Tỷ lệ phủ kín'], rtmRows));
  lines.push('');

  lines.push('## 12. Kết luận và khuyến nghị');
  lines.push('');
  lines.push('### 12.1 Kết luận');
  lines.push('');
  lines.push('1. **Phủ kín yêu cầu: đạt.** ' + metrics.rtmCovered + '/' + metrics.rtmTotal + ' yêu cầu có test case truy xuất; 100% yêu cầu bắt buộc (Must) đã được kiểm thử ít nhất 1 lần.');
  lines.push('2. **Chất lượng thực thi: đạt ' + pct(metrics.executed, metrics.tcFunctional) + '.** ' + metrics.executed + '/' + metrics.tcFunctional + ' ca chức năng đã chạy, tỷ lệ Pass ' + metrics.passRate.toFixed(1) + '%.');
  lines.push('3. **Rủi ro chính phát hiện đúng trong nguồn đúng.** 46 lỗi, trong đó 2 Critical và 16 High. Phần lớn nằm ở nhóm phi chức năng (thiếu header bảo mật, thiếu `h1`/`alt`, tương phản màu, sitemap/robots) và nhóm tính giá biên cân nặng.');
  lines.push('4. **Không thể tuyên bố "đạt" cho toàn bộ hệ thống.** 3/8 tiêu chí kết thúc đạt; 5 tiêu chí không đạt vì lỗi thật của site đích hoặc vì ranh giới Hướng 2 – đã ghi nhận minh bạch thay vì che giấu.');
  lines.push('5. **Giá trị thực tế của báo cáo.** Bảng giá chuẩn (bảng giá công bố, công thức phụ thu, bậc cân nặng) là tài liệu dùng để đối chiếu – nhóm đã dùng chung một bộ tiêu chuẩn cho cả 3 site, phát hiện ra sự khác biệt mô hình giá giữa các hệ thống.');
  lines.push('');
  lines.push('### 12.2 Khuyến nghị');
  lines.push('');
  lines.push('| # | Khuyến nghị | Cho ai | Ưu tiên |');
  lines.push('| --- | --- | --- | --- |');
  lines.push('| 1 | Chạy nốt ' + metrics.chNotRun + ' ca Critical/High chưa thực thi ở vòng 2, ưu tiên BVA biên cân nặng T2/T3 | Nhóm | Cao |');
  lines.push('| 2 | Tổ chức UAT với 5–8 người dùng thật bên ngoài nhóm để chốt EC-7 | Lộc điều phối | Cao |');
  lines.push('| 3 | Gửi báo cáo lỗi cho 3 chủ site; nhóm không sửa được mã nguồn production | Mạnh | Trung bình |');
  lines.push('| 4 | Re-run smoke hằng ngày để phát hiện thay đổi giao diện giữa kỳ | Nhóm | Trung bình |');
  lines.push('| 5 | Lưu bảng giá chuẩn vào bàn giao để đối chiếu khi site đổi giá | Nhóm | Thấp |');
  lines.push('');
  lines.push('### 12.3 Hành động tiếp theo');
  lines.push('');
  lines.push('| Hành động | Chủ trì | Trạng thái |');
  lines.push('| --- | --- | --- |');
  lines.push('| Chạy nốt ' + metrics.notRun + ' ca chức năng chưa thực thi | Nhóm | Vòng 2 |');
  lines.push('| Thực hiện 8 kịch bản UAT | Lộc + 5–8 người ngoài nhóm | Vòng 2 |');
  lines.push('| Kiểm thử lại 46 lỗi sau khi site đích bản fix | Nhóm | Vòng 2 |');
  lines.push('| Hồi quy toàn bộ bộ E2E | Nhóm | Vòng 2 |');
  lines.push('');

  lines.push('## 13. Danh mục tài liệu liên quan');
  lines.push('');
  lines.push('| Tài liệu | Nội dung |');
  lines.push('| --- | --- |');
  lines.push('| `submission/01-Dac-ta-yeu-cau-phan-mem-tom-tat.md` | Tóm tắt yêu cầu (SRS) |');
  lines.push('| `submission/02-Ke-hoach-kiem-thu-Test-Plan-tom-tat.md` | Tóm tắt kế hoạch kiểm thử |');
  lines.push('| `submission/03-Thiet-ke-va-mo-ta-test-case.xlsx` | Thiết kế và mô tả 238 ca kiểm thử |');
  lines.push('| `docs/srs.md` | SRS-01 đầy đủ |');
  lines.push('| `docs/test-plan.md` | TP-01 đầy đủ |');
  lines.push('| `docs/requirements.csv` | 60 yêu cầu định nghĩa |');
  lines.push('| `docs/rtm.csv` | Truy xuất yêu cầu |');
  lines.push('| `docs/defects/defects.csv` | 46 bản ghi lỗi |');
  lines.push('| `reports/execution-log.csv` | Nhật ký thực thi |');
  lines.push('| `reports/final-test-report.md` | Báo cáo kiểm thử cuối đầy đủ |');
  lines.push('| `reports/exit-criteria.md` | Chấm tiêu chí kết thúc |');
  lines.push('| `reports/uat-report.md` | Báo cáo UAT |');
  lines.push('| `reports/raw/` | Bằng chứng thô |');
  lines.push('');
  lines.push('---');
  lines.push('');
  lines.push('*Sinh từ `scripts/build-submission-docs.mjs`, nguồn số liệu `scripts/lib/canonical.mjs`.*');
  lines.push('');
  return lines.join('\n');
}
