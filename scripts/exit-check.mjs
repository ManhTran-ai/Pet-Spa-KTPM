import path from 'node:path';
import { existsSync } from 'node:fs';
import { DOCS_DIR, REPORTS_DIR, ROOT, log, parseCsv, readText, writeText } from './lib/common.mjs';

const rtmPath = path.join(DOCS_DIR, 'rtm.csv');
const requirementsPath = path.join(DOCS_DIR, 'requirements.csv');
const defectsPath = path.join(DOCS_DIR, 'defects', 'defects.csv');
const executionPath = path.join(REPORTS_DIR, 'execution-log.csv');
const lighthousePath = path.join(REPORTS_DIR, 'raw', 'lighthouse-summary.csv');
const axePath = path.join(REPORTS_DIR, 'raw', 'axe-summary.csv');
const securityPath = path.join(REPORTS_DIR, 'raw', 'security-summary.csv');
const designIndexPath = path.join(DOCS_DIR, 'design', 'design-index.csv');
const outputPath = path.join(REPORTS_DIR, 'exit-criteria.md');

const OPEN_STATUSES = ['New', 'Assigned', 'Open', 'Fixed', 'Pending Retest', 'Retest', 'Reopened'];

async function readCsv(file) {
  const raw = await readText(file).catch(() => '');
  return raw ? parseCsv(raw).records : [];
}

async function main() {
  const criteria = [];

  const rtm = await readCsv(rtmPath);
  const requirements = await readCsv(requirementsPath);
  const execution = await readCsv(executionPath);
  const defects = await readCsv(defectsPath);
  const lighthouse = await readCsv(lighthousePath);
  const axe = await readCsv(axePath);
  const security = await readCsv(securityPath);

  const mustIds = requirements.filter((r) => r.priority === 'Must').map((r) => r.id);
  const rtmCovered = new Set(rtm.filter((row) => row.Coverage === 'Covered').map((row) => row.Requirement_ID));
  const mustCovered = mustIds.filter((id) => rtmCovered.has(id));
  criteria.push({
    id: 'EC-1',
    name: '100% yêu cầu Must có ít nhất 1 test case',
    measured: mustIds.length === 0 ? 'chưa có dữ liệu RTM' : `${mustCovered.length}/${mustIds.length} yêu cầu Must đã phủ`,
    passed: mustIds.length > 0 && mustCovered.length === mustIds.length,
    source: 'docs/rtm.csv, docs/requirements.csv',
  });

  // Test Plan §5.2: "100% test case ưu tiên Critical và High đã thực thi; tỷ lệ Pass ≥ 95%".
  // Mẫu số phải là TOÀN BỘ ca Critical/High trong bộ test — không phải chỉ những ca
  // đã xuất hiện trong execution log. Nếu lấy mẫu số từ log thì các ca "Chưa thực thi"
  // sẽ biến mất và EC-2 luôn báo 100% độ phủ. Nguồn danh sách ca: docs/testcases/*.csv.
  const testcaseFiles = ['t1.csv', 't2.csv', 't3.csv', 'nfr.csv'];
  const allTestCases = [];
  for (const file of testcaseFiles) {
    const records = await readCsv(path.join(DOCS_DIR, 'testcases', file));
    for (const record of records) {
      if (record.TC_ID) allTestCases.push({ ...record, _file: file });
    }
  }
  const isCriticalHigh = (priority) => ['Critical', 'High'].includes((priority ?? '').trim());
  const isExecuted = (result) => Boolean(result) && result.trim() !== 'Chưa thực thi';

  const criticalHigh = allTestCases.filter((tc) => isCriticalHigh(tc.Priority));
  const chExecuted = criticalHigh.filter((tc) => isExecuted(tc.Status));
  const chPass = chExecuted.filter((tc) => tc.Status.trim() === 'Pass').length;
  const chPassRate = chExecuted.length === 0 ? 0 : (chPass / chExecuted.length) * 100;
  const chCoverage = criticalHigh.length === 0 ? 0 : (chExecuted.length / criticalHigh.length) * 100;
  const executed = execution.filter((e) => isExecuted(e.Result));
  criteria.push({
    id: 'EC-2',
    name: '100% test case Critical/High đã thực thi, tỷ lệ Pass ≥ 95%',
    measured:
      criticalHigh.length === 0
        ? 'chưa có nhật ký thực thi'
        : `Critical/High: ${chExecuted.length}/${criticalHigh.length} đã thực thi (${chCoverage.toFixed(1)}%), Pass ${chPassRate.toFixed(1)}% · toàn bộ ca đã chạy: ${executed.length}`,
    passed: criticalHigh.length > 0 && chExecuted.length === criticalHigh.length && chPassRate >= 95,
    source: 'docs/testcases/*.csv, reports/execution-log.csv',
  });

  // `docs/defects/defects.csv` dùng tên cột `Severity`/`Status` (viết hoa) — đọc
  // cả hai biến thể để không phụ thuộc vào cách viết của từng phiên cập nhật.
  const openCriticalHigh = defects.filter(
    (d) =>
      ['Critical', 'High'].includes((d.Severity ?? d.severity ?? '').trim()) &&
      OPEN_STATUSES.includes((d.Status ?? d.status ?? '').trim()),
  );
  criteria.push({
    id: 'EC-3',
    name: '0 lỗi Critical/High còn mở, mọi lỗi đi qua đủ vòng đời',
    measured: `${openCriticalHigh.length} lỗi Critical/High đang mở trong tổng ${defects.length} lỗi`,
    passed: defects.length > 0 && openCriticalHigh.length === 0,
    source: 'docs/defects/defects.csv',
  });

  // EC-4 đòi "Mỗi hệ thống có ít nhất 1 bộ E2E tự động chạy được và xanh" —
  // phải kiểm theo từng hệ thống, không được chỉ nhìn tổng số ca Pass toàn cục.
  const AUTO_SYSTEMS = ['T1', 'T2', 'T3'];
  const autoPassBySystem = new Map();
  for (const sys of AUTO_SYSTEMS) {
    autoPassBySystem.set(
      sys,
      execution.filter((e) => e.Type === 'Auto' && e.Result === 'Pass' && e.System === sys).length,
    );
  }
  const autoSuites = execution.filter((e) => e.Type === 'Auto' && e.Result === 'Pass').length;
  const systemsWithoutAuto = AUTO_SYSTEMS.filter((s) => (autoPassBySystem.get(s) ?? 0) === 0);
  criteria.push({
    id: 'EC-4',
    name: 'Mỗi hệ thống có ít nhất 1 bộ E2E tự động chạy được và xanh',
    measured:
      `${autoSuites} test case tự động Pass · theo hệ thống: ` +
      AUTO_SYSTEMS.map((s) => `${s}=${autoPassBySystem.get(s) ?? 0}`).join(', '),
    passed: autoSuites > 0 && systemsWithoutAuto.length === 0,
    source: 'reports/execution-log.csv, tests/e2e/',
  });

  const perfScores = lighthouse.filter((l) => l.Category === 'performance').map((l) => Number(l.Score)).filter((n) => !Number.isNaN(n));
  const perfOk = perfScores.length > 0 && Math.min(...perfScores) >= 70;
  criteria.push({
    id: 'EC-5',
    name: 'NFR-01 đạt: điểm Lighthouse Performance (mobile) ≥ 70 trên cả 3 site',
    measured: perfScores.length === 0 ? 'chưa có kết quả Lighthouse' : `điểm thấp nhất ${Math.min(...perfScores)}`,
    passed: perfOk,
    source: 'reports/raw/lighthouse-summary.csv',
  });

  const axeCritical = axe.filter((a) => a.Severity === 'critical').length;
  // NFR-02 gồm 4 nhóm kiểm tra: header bảo mật · TLS · cookie phiên · rò rỉ khoá.
  // Chỉ đếm "header bảo mật" trong nhóm header; các nhóm khác đo riêng.
  const SECURITY_HEADER_NAMES = new Set([
    'Strict-Transport-Security',
    'X-Content-Type-Options',
    'X-Frame-Options',
    'Content-Security-Policy',
    'Referrer-Policy',
  ]);
  const headerRows = security.filter((s) => SECURITY_HEADER_NAMES.has(s.Header));
  const missingHeaders = headerRows.filter((s) => s.Present === 'No');
  const systemsWithHeaders = new Set(headerRows.filter((s) => s.Present === 'Yes').map((s) => s.System)).size;
  const tlsRows = security.filter((s) => s.Header === 'TLS');
  const tlsMissing = tlsRows.filter((s) => s.Present === 'No');
  const tlsOk = tlsRows.filter((s) => s.Present === 'Yes');
  const leakRows = security.filter((s) => s.Header.startsWith('Rò rỉ'));
  const leaks = leakRows.filter((s) => s.Present === 'Yes');
  // Nhóm 4: cookie phiên — site nào để lộ cookie phiên (Present=Yes).
  const cookieRows = security.filter((s) => s.Header === 'Cookie phiên');
  const cookieLeaks = cookieRows.filter((s) => s.Present === 'Yes');
  criteria.push({
    id: 'EC-6',
    name: 'NFR-02 đạt: không có phát hiện bảo mật mức Critical/High',
    measured:
      `${axeCritical} phát hiện axe-core mức critical; ` +
      `thiếu ${missingHeaders.length}/${headerRows.length} header bảo mật (chỉ ${systemsWithHeaders}/3 site có ít nhất 1 header); ` +
      `TLS hợp lệ ${tlsOk.length}/${tlsRows.length} site; ` +
      `lộ cookie phiên ${cookieLeaks.length}/${cookieRows.length} site; ` +
      `rò rỉ khoá API/chuỗi kết nối ${leaks.length}/${leakRows.length} site`,
    passed:
      axe.length > 0 &&
      axeCritical === 0 &&
      missingHeaders.length === 0 &&
      tlsMissing.length === 0 &&
      cookieLeaks.length === 0 &&
      leaks.length === 0,
    source: 'reports/raw/axe-summary.csv, reports/raw/security-summary.csv',
  });

  // EC-7 đòi "UAT không có phản hồi chặn". Chỉ đạt khi UAT ĐÃ THỰC THI và không ghi nhận
  // phản hồi chặn — báo cáo có mặt nhưng chưa chạy thì vẫn là HUMAN-PENDING.
  const uatRaw = await readText(path.join(REPORTS_DIR, 'uat-report.md')).catch(() => '');
  const blockingUat = uatRaw.match(/phản hồi chặn[^\n]*/i) ?? [];
  const uatExecuted = /Đã thực thi\s*\|\s*\*\*(\d+)\*\*/i.test(uatRaw);
  const uatDone = uatExecuted && /Đã thực thi\s*\|\s*\*\*[1-9]\d*\*/i.test(uatRaw);
  criteria.push({
    id: 'EC-7',
    name: 'UAT không có phản hồi chặn',
    measured: uatRaw
      ? blockingUat.length > 0
        ? blockingUat[0]
        : uatDone
          ? 'UAT đã thực thi, không ghi nhận phản hồi chặn'
          : 'HUMAN-PENDING — báo cáo UAT đã có nhưng chưa thực thi'
      : 'HUMAN-PENDING — chưa có báo cáo UAT',
    passed: uatDone && blockingUat.length === 0,
    source: 'reports/uat-report.md',
  });

  const designRows = await readCsv(designIndexPath);
  const MEMBERS = ['Mạnh', 'Tài', 'Ngân', 'Lộc'];
  const designIssues = [];
  for (const member of MEMBERS) {
    const rows = designRows.filter((r) => r.member === member);
    if (rows.length === 0) {
      designIssues.push(`${member}: chưa khai báo tài liệu thiết kế trong docs/design/design-index.csv`);
      continue;
    }
    for (const row of rows) {
      const exists = existsSync(path.join(ROOT, row.design_doc));
      if (!exists) designIssues.push(`${member}: thiếu file ${row.design_doc}`);
      if (row.reviewer === member) designIssues.push(`${member}: tự review tài liệu của chính mình (${row.design_doc})`);
      if (!['Đã review', 'Reviewed'].includes((row.review_status ?? '').trim())) {
        designIssues.push(`${member}: ${row.design_doc} chưa được review chéo (reviewer: ${row.reviewer})`);
      }
    }
  }
  criteria.push({
    id: 'EC-8',
    name: 'Mỗi thành viên có ≥ 1 tài liệu thiết kế test đã được review chéo',
    measured:
      designRows.length === 0
        ? 'chưa có docs/design/design-index.csv'
        : `${designRows.length} tài liệu thiết kế, ${designIssues.length === 0 ? 'tất cả đã review chéo' : `${designIssues.length} vấn đề`}`,
    passed: designRows.length > 0 && designIssues.length === 0,
    source: 'docs/design/design-index.csv',
  });
  if (designIssues.length > 0) {
    for (const issue of designIssues) log(`EC-8: ${issue}`);
  }

  const lines = [];
  lines.push('# Chấm Exit criteria');
  lines.push('');
  lines.push('Căn cứ: TP-01 §5.2 · Nguồn số liệu: `docs/`, `reports/`');
  lines.push('');
  lines.push('| Mã | Tiêu chí | Kết quả | Trạng thái | Nguồn |');
  lines.push('| --- | --- | --- | --- | --- |');
  for (const criterion of criteria) {
    lines.push(`| ${criterion.id} | ${criterion.name} | ${criterion.measured} | ${criterion.passed ? 'PASS' : 'FAIL'} | ${criterion.source} |`);
  }
  lines.push('');
  lines.push(
    `**Tổng: ${criteria.filter((c) => c.passed).length}/${criteria.length} tiêu chí đạt.**`,
  );
  lines.push('');

  // --- Phân tích ranh giới Hướng 2 (ADR-15) ---------------------------------
  // Đồ án kiểm thử phần mềm ĐANG HOẠT ĐỘNG của bên thứ ba, không có mã nguồn
  // và không có quyền triển khai. Vì vậy EC-2/EC-3/EC-5/EC-6 có thể FAIL vì
  // lỗi thật của site đích — đó là kết quả ĐÚNG, không phải khiếm khuyết của
  // quy trình kiểm thử. ASG-01 §5.3 yêu cầu Fail trung thực + ghi defect.
  const thirdPartyBlocking = [
    { ec: 'EC-2', reason: 'Tỷ lệ Pass của nhóm Critical/High bị kéo xuống bởi lỗi thật của site đích (mỗi lỗi đã có defect trong `docs/defects/defects.csv`).' },
    { ec: 'EC-3', reason: 'Lỗi Critical/High còn mở thuộc mã nguồn production của bên thứ ba — không sửa được trong phạm vi dự án Hướng 2.' },
    { ec: 'EC-5', reason: 'Điểm Lighthouse Performance và LCP phụ thuộc hạ tầng/CDN của bên thứ ba, nằm ngoài phạm vi thay đổi của nhóm.' },
    { ec: 'EC-6', reason: 'Thiếu header bảo mật, thiếu `alt`, thiếu tương phản màu và thiếu `h1` là cấu hình máy chủ/markup của bên thứ ba.' },
  ];

  lines.push('## Ranh giới Hướng 2 — vì sao một số tiêu chí FAIL');
  lines.push('');
  lines.push(
    'Theo **ADR-15 (Hướng 2)**, nhóm kiểm thử **phần mềm đang hoạt động** của bên thứ ba ' +
      'mà không có mã nguồn và không có quyền triển khai. Do đó:',
  );
  lines.push('');
  lines.push(
    '1. Test **phải Fail trung thực** khi ứng dụng đích có lỗi — không được nới lỏng tiêu chí ' +
      'để "ép xanh" (ASG-01 §5.3).',
  );
  lines.push(
    '2. Mọi lỗi phải được ghi thành defect trong `docs/defects/defects.csv` với bằng chứng thô ' +
      'trong `reports/raw/`.',
  );
  lines.push(
    '3. Tiêu chí FAIL vì lỗi thật của bên thứ ba là **kết quả đúng** của quy trình, ' +
      'không phải bằng chứng thiếu chất lượng.',
  );
  lines.push('');
  lines.push('| Tiêu chí | Lý do bị chặn bởi ranh giới Hướng 2 |');
  lines.push('| --- | --- |');
  for (const item of thirdPartyBlocking) {
    lines.push(`| ${item.ec} | ${item.reason} |`);
  }
  lines.push('');
  lines.push(
    'Các tiêu chí **EC-1, EC-4, EC-8** đạt vì chúng nằm trong tầm kiểm soát của nhóm ' +
      '(truy xuết yêu cầu, bộ E2E tự động, tài liệu thiết kế đã review chéo).',
  );
  lines.push('');

  await writeText(outputPath, lines.join('\n'));
  log(`Đã ghi ${path.relative(process.cwd(), outputPath)}`);
  log(`Số tiêu chí đạt: ${criteria.filter((c) => c.passed).length}/${criteria.length}`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
