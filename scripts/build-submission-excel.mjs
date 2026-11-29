// Sinh file Excel "Thiet ke va mo ta ca kiem thu" theo mau chuan.
// Output: submission/03-Thiet-ke-va-mo-ta-test-case.xlsx
import path from 'node:path';
import ExcelJS from 'exceljs';
import { ROOT, ensureDir, writeText } from './lib/common.mjs';
import { loadCanonical } from './lib/canonical.mjs';
import { buildSpec, moduleOf } from './lib/tc-spec.mjs';

const OUT_DIR = path.join(ROOT, 'submission');
const OUT_FILE = path.join(OUT_DIR, '03-Thiet-ke-va-mo-ta-test-case.xlsx');

const HEADER_FILL = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FF1F4E79' } };
const TITLE_FILL = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFDDEBF7' } };
const BORDER = {
  top: { style: 'thin', color: { argb: 'FFBFBFBF' } },
  left: { style: 'thin', color: { argb: 'FFBFBFBF' } },
  bottom: { style: 'thin', color: { argb: 'FFBFBFBF' } },
  right: { style: 'thin', color: { argb: 'FFBFBFBF' } },
};

const STATUS_FILL = {
  Pass: 'FFC6EFCE',
  Fail: 'FFFFC7CE',
  Blocked: 'FFFFEB9C',
  'Chưa thực thi': 'FFE7E6E6',
};

const PRIORITY_FILL = {
  Critical: 'FFF8CBAD',
  High: 'FFFCE4D6',
  Medium: 'FFFFF2CC',
  Low: 'FFEDEDED',
};

const TC_HEADERS = [
  { header: 'TC_ID', key: 'TC_ID', width: 20 },
  { header: 'System', key: 'System', width: 12 },
  { header: 'Module', key: 'Module', width: 10 },
  { header: 'Title', key: 'Title', width: 52 },
  { header: 'Pre_condition', key: 'Pre_condition', width: 46 },
  { header: 'Steps', key: 'Steps', width: 52 },
  { header: 'Test_Data', key: 'Test_Data', width: 40 },
  { header: 'Expected_Result', key: 'Expected_Result', width: 60 },
  { header: 'Requirement_ID', key: 'Requirement_ID', width: 15 },
  { header: 'Priority', key: 'Priority', width: 11 },
  { header: 'Technique', key: 'Technique', width: 13 },
  { header: 'Type', key: 'Type', width: 9 },
  { header: 'Owner', key: 'Owner', width: 9 },
  { header: 'Status', key: 'Status', width: 14 },
  { header: 'Executed_By', key: 'Executed_By', width: 16 },
  { header: 'Executed_At', key: 'Executed_At', width: 13 },
  { header: 'Defect_ID', key: 'Defect_ID', width: 12 },
  { header: 'Note', key: 'Note', width: 40 },
];

function styleHeader(row) {
  row.eachCell((cell) => {
    cell.fill = HEADER_FILL;
    cell.font = { bold: true, color: { argb: 'FFFFFFFF' }, size: 10 };
    cell.alignment = { vertical: 'middle', horizontal: 'center', wrapText: true };
    cell.border = BORDER;
  });
  row.height = 30;
}

function addTcSheet(wb, name, testcases, reqById, defectsById) {
  const ws = wb.addWorksheet(name, {
    views: [{ state: 'frozen', ySplit: 1, xSplit: 1 }],
    pageSetup: { orientation: 'landscape', fitToPage: true, fitToWidth: 1, fitToHeight: 0 },
  });
  ws.columns = TC_HEADERS;

  for (const tc of testcases) {
    const spec = buildSpec(tc, reqById.get(tc.Requirement_ID));
    const defect = defectsById.get(tc.Defect_);
    const row = ws.addRow({
      TC_ID: tc.TC_ID,
      System: tc.System,
      Module: moduleOf(tc),
      Title: tc.Title,
      Pre_condition: spec.Pre_condition,
      Steps: spec.Steps,
      Test_Data: spec.Test_Data,
      Expected_Result: spec.Expected_Result,
      Requirement_ID: tc.Requirement_ID,
      Priority: tc.Priority,
      Technique: tc.Technique,
      Type: tc.Type,
      Owner: tc.Owner,
      Status: tc.Status_,
      Executed_By: tc.Executor_ || '',
      Executed_At: tc.Executed_At_ || '',
      Defect_ID: tc.Defect_Ids_.join('; '),
      Note: tc.Note_ || (defect ? defect.Resolution : ''),
    });
    row.alignment = { vertical: 'top', wrapText: true };
    row.font = { size: 9 };
    row.border = BORDER;
    const statusCell = row.getCell('Status');
    if (STATUS_FILL[tc.Status_]) statusCell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: STATUS_FILL[tc.Status_] } };
    const priorityCell = row.getCell('Priority');
    if (PRIORITY_FILL[tc.Priority]) priorityCell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: PRIORITY_FILL[tc.Priority] } };
  }

  styleHeader(ws.getRow(1));
  ws.autoFilter = { from: { row: 1, column: 1 }, to: { row: 1, column: TC_HEADERS.length } };
  return ws;
}

export async function buildSubmissionExcel() {
  const { metrics, testcases, uat, requirements, reqById, defects } = await loadCanonical();
  const defectsById = new Map(defects.map((d) => [d.DEF_ID, d]));

  const wb = new ExcelJS.Workbook();
  wb.creator = 'Nhom KTPM - Pet Spa';
  wb.created = new Date('2026-11-29T00:00:00Z');

  // ---- Sheet 1: Tong quan / Dashboard ----
  const dash = wb.addWorksheet('Tong quan');
  dash.columns = [{ width: 34 }, { width: 20 }, { width: 20 }, { width: 46 }];
  const r0 = dash.addRow(['BẢNG TỔNG QUAN KẾT QUẢ KIỂM THỬ']);
  dash.mergeCells('A1:D1');
  r0.font = { bold: true, size: 14, color: { argb: 'FFFFFFFF' } };
  r0.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FF1F4E79' } };
  r0.alignment = { horizontal: 'center' };
  dash.addRow(['Dự án', 'Hướng nghiệm Thiết kế và Kiểm thử Phần mềm - Hướng 2', '', '3 hệ thống web đang hoạt động']);
  dash.addRow(['Nhóm', 'Mạnh (Test Lead), Tài, Ngân, Lộc', '', 'Thời gian: 14 ngày']);
  dash.addRow(['Nguồn số liệu', 'docs/requirements.csv, docs/testcases/*.csv, docs/defects/defects.csv, reports/execution-log.csv', '', 'Sinh từ scripts/lib/canonical.mjs']);
  dash.addRow([]);

  const sec = dash.addRow(['1. YÊU CẦU']);
  dash.mergeCells(`A${sec.number}:D${sec.number}`);
  sec.font = { bold: true, size: 12 };
  sec.fill = TITLE_FILL;

  const reqRows = [
    ['Tổng số yêu cầu', metrics.reqTotal, '', '53 FR + 7 NFR'],
    ['Yêu cầu chức năng (FR)', metrics.reqFR, '', 'Module M1-M7 × 3 hệ thống'],
    ['Yêu cầu phi chức năng (NFR)', metrics.reqNFR, '', 'NFR-01 … NFR-07'],
    ['Yêu cầu bắt buộc (Must)', metrics.reqMust, '', 'Không được giảm quyền'],
  ];
  for (const r of reqRows) dash.addRow(r);

  dash.addRow([]);
  const sec2 = dash.addRow(['2. CA KIỂM THỬ']);
  dash.mergeCells(`A${sec2.number}:D${sec2.number}`);
  sec2.font = { bold: true, size: 12 };
  sec2.fill = TITLE_FILL;

  const pct = (n, d) => (d ? ((n / d) * 100).toFixed(1) + '%' : '0%');
  const tcRows = [
    ['Tổng số ca kiểm thử', metrics.tcTotal, '', '230 chức năng + 8 UAT'],
    ['  - Chức năng (T1/T2/T3/NFR)', metrics.tcFunctional, '', 'File: docs/testcases/t1.csv, t2.csv, t3.csv, nfr.csv'],
    ['  - UAT', metrics.tcUat, '', 'File: docs/testcases/uat.csv'],
    ['Đã thực thi', metrics.executed, pct(metrics.executed, metrics.tcFunctional), 'Tỷ lệ thực thi trên tổng số ca chức năng'],
    ['  - Pass', metrics.pass, pct(metrics.pass, metrics.executed), 'Đạt tiêu chuẩn chấp nhận'],
    ['  - Fail', metrics.fail, pct(metrics.fail, metrics.executed), 'Có lỗi đã ghi nhận trong docs/defects/defects.csv'],
    ['  - Blocked', metrics.blocked, pct(metrics.blocked, metrics.executed), 'Vượt ranh giới không phá hại ADR-11'],
    ['Chưa thực thi', metrics.notRun, '', 'Đã thiết kế, chưa chạy trong đợt hiện tại'],
    ['Tỷ lệ Pass trên ca đã thực thi', '', metrics.passRate.toFixed(1) + '%', 'Pass / (Pass + Fail + Blocked)'],
    ['Ca ưu tiên Critical + High', metrics.chTotal, metrics.chExecRate.toFixed(1) + '%', 'Đã thực thi trên tổng số ca ưu tiên cao'],
    ['  - Pass trong nhóm ưu tiên cao', metrics.chPass, metrics.chPassRate.toFixed(1) + '%', 'Tỷ lệ Pass của nhóm Critical + High'],
  ];
  for (const r of tcRows) dash.addRow(r);

  dash.addRow([]);
  const sec3 = dash.addRow(['3. LỖI (DEFECTS)']);
  dash.mergeCells(`A${sec3.number}:D${sec3.number}`);
  sec3.font = { bold: true, size: 12 };
  sec3.fill = TITLE_FILL;

  const defRows = [
    ['Tổng số lỗi', metrics.defectsTotal, '', 'File: docs/defects/defects.csv'],
    ['  - Critical', metrics.severityCount.Critical, '', 'Làm hỏng chức năng chính'],
    ['  - High', metrics.severityCount.High, '', 'Ảnh hưởng nghiệp vụ rõ rệt'],
    ['  - Medium', metrics.severityCount.Medium, '', 'Ảnh hưởng chất lượng'],
    ['  - Low', metrics.severityCount.Low, '', 'Sai lệch nhỏ'],
  ];
  for (const r of defRows) dash.addRow(r);
  for (const [status, count] of Object.entries(metrics.defectStatusCount)) {
    dash.addRow(['  - Trạng thái: ' + status, count, '', '']);
  }
  dash.addRow(['Ca Fail không có bản ghi lỗi', metrics.failWithoutDefect.length, '', metrics.failWithoutDefect.join(', ') || 'Không có']);
  dash.addRow(['Truy xuất (RTM)', metrics.rtmCovered + '/' + metrics.rtmTotal, '', 'File: docs/rtm.csv']);

  dash.addRow([]);
  const sec4 = dash.addRow(['4. PHÂN BỐ THEO HỆ THỐNG']);
  dash.mergeCells(`A${sec4.number}:D${sec4.number}`);
  sec4.font = { bold: true, size: 12 };
  sec4.fill = TITLE_FILL;
  for (const [sys, count] of Object.entries(metrics.bySystemTotal)) {
    dash.addRow(['Ca kiểm thu ' + sys, count, '', '']);
  }
  for (const [tech, count] of Object.entries(metrics.byTechniqueTotal)) {
    dash.addRow(['Kỹ thuật ' + tech, count, '', '']);
  }

  dash.getColumn(1).font = { bold: true, size: 10 };
  dash.eachRow((row) => {
    row.alignment = { vertical: 'middle', wrapText: true };
  });

  // ---- Sheet 2..5: T1, T2, T3, NFR ----
  const groups = [
    ['T1 - Pet NGON', testcases.filter((t) => t.System === 'T1')],
    ['T2 - Mật Pet Family', testcases.filter((t) => t.System === 'T2')],
    ['T3 - Pretty Paws', testcases.filter((t) => t.System === 'T3')],
    ['NFR - Phi chức năng', testcases.filter((t) => t.System === 'ALL')],
  ];
  for (const [name, list] of groups) {
    addTcSheet(wb, name, list, reqById, defectsById);
  }

  // ---- Sheet 6: UAT ----
  const uatWs = wb.addWorksheet('UAT', { views: [{ state: 'frozen', ySplit: 1 }] });
  uatWs.columns = [
    { header: 'UC_ID', key: 'UC_ID', width: 10 },
    { header: 'Title', key: 'Title', width: 42 },
    { header: 'System', key: 'System', width: 12 },
    { header: 'Pre_condition', key: 'Pre_condition', width: 40 },
    { header: 'Steps', key: 'Steps', width: 60 },
    { header: 'Expected_Result', key: 'Expected_Result', width: 56 },
    { header: 'Participants', key: 'Participants', width: 20 },
    { header: 'Priority', key: 'Priority', width: 11 },
    { header: 'Status', key: 'Status', width: 16 },
  ];
  for (const uc of uat) {
    const row = uatWs.addRow({
      UC_ID: uc.UC_ID,
      Title: uc.Title,
      System: uc.System,
      Pre_condition: uc.Pre_condition,
      Steps: uc.Steps,
      Expected_Result: uc.Expected_Result,
      Participants: uc.Participants,
      Priority: uc.Priority,
      Status: uc.Status,
    });
    row.alignment = { vertical: 'top', wrapText: true };
    row.font = { size: 9 };
    row.border = BORDER;
    const statusCell = row.getCell('Status');
    if (STATUS_FILL[uc.Status]) statusCell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: STATUS_FILL[uc.Status] } };
  }
  styleHeader(uatWs.getRow(1));
  uatWs.autoFilter = { from: { row: 1, column: 1 }, to: { row: 1, column: 9 } };

  // ---- Sheet 7: RTM ----
  const { rtm } = await loadCanonical();
  const rtmWs = wb.addWorksheet('RTM', { views: [{ state: 'frozen', ySplit: 1 }] });
  rtmWs.columns = [
    { header: 'Requirement_ID', key: 'Requirement_ID', width: 16 },
    { header: 'Requirement', key: 'Requirement', width: 54 },
    { header: 'System', key: 'System', width: 16 },
    { header: 'Priority', key: 'Priority', width: 11 },
    { header: 'Module', key: 'Module', width: 10 },
    { header: 'Test_Count', key: 'Test_Count', width: 12 },
    { header: 'Coverage', key: 'Coverage', width: 12 },
    { header: 'Techniques', key: 'Techniques', width: 22 },
    { header: 'Owners', key: 'Owners', width: 20 },
    { header: 'Test_Case_IDs', key: 'Test_Case_IDs', width: 70 },
  ];
  for (const r of rtm) {
    const row = rtmWs.addRow(r);
    row.alignment = { vertical: 'top', wrapText: true };
    row.font = { size: 9 };
    row.border = BORDER;
  }
  styleHeader(rtmWs.getRow(1));
  rtmWs.autoFilter = { from: { row: 1, column: 1 }, to: { row: 1, column: 10 } };

  // ---- Sheet 8: Defects ----
  const defWs = wb.addWorksheet('Defects', { views: [{ state: 'frozen', ySplit: 1 }] });
  defWs.columns = [
    { header: 'DEF_ID', key: 'DEF_ID', width: 11 },
    { header: 'Title', key: 'Title', width: 56 },
    { header: 'System', key: 'System', width: 10 },
    { header: 'Requirement_ID', key: 'Requirement_ID', width: 16 },
    { header: 'Test_Case_ID', key: 'Test_Case_ID', width: 20 },
    { header: 'Severity', key: 'Severity', width: 11 },
    { header: 'Priority', key: 'Priority', width: 11 },
    { header: 'Found_By', key: 'Found_By', width: 11 },
    { header: 'Found_At', key: 'Found_At', width: 12 },
    { header: 'Steps', key: 'Steps', width: 46 },
    { header: 'Expected', key: 'Expected', width: 40 },
    { header: 'Actual', key: 'Actual', width: 40 },
    { header: 'Evidence', key: 'Evidence', width: 34 },
    { header: 'Status', key: 'Status', width: 10 },
    { header: 'Resolution', key: 'Resolution', width: 46 },
  ];
  for (const d of defects) {
    const row = defWs.addRow(d);
    row.alignment = { vertical: 'top', wrapText: true };
    row.font = { size: 9 };
    row.border = BORDER;
    const sev = row.getCell('Severity');
    const sevFill = { Critical: 'FFFFC7CE', High: 'FFFCE4D6', Medium: 'FFFFF2CC', Low: 'FFEDEDED' };
    if (sevFill[d.Severity]) sev.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: sevFill[d.Severity] } };
  }
  styleHeader(defWs.getRow(1));
  defWs.autoFilter = { from: { row: 1, column: 1 }, to: { row: 1, column: 15 } };

  // ---- Sheet 9: Bang gia chuan ----
  const pricing = await readPricing();
  const priceWs = wb.addWorksheet('Bang gia chuan', { views: [{ state: 'frozen', ySplit: 1 }] });
  priceWs.columns = [
    { header: 'System', key: 'System', width: 10 },
    { header: 'Table', key: 'Table', width: 20 },
    { header: 'Service', key: 'Service', width: 34 },
    { header: 'Band', key: 'Band', width: 22 },
    { header: 'Price', key: 'Price', width: 14 },
    { header: 'Currency', key: 'Currency', width: 10 },
    { header: 'Source', key: 'Source', width: 34 },
    { header: 'Input_Guide', key: 'Input_Guide', width: 56 },
  ];
  for (const p of pricing) {
    const row = priceWs.addRow(p);
    row.alignment = { vertical: 'top', wrapText: true };
    row.font = { size: 9 };
    row.border = BORDER;
  }
  styleHeader(priceWs.getRow(1));
  priceWs.autoFilter = { from: { row: 1, column: 1 }, to: { row: 1, column: 8 } };

  await ensureDir(OUT_DIR);
  await wb.xlsx.writeFile(OUT_FILE);

  const summary = [
    'Tong quan',
    'T1 - Pet NGON',
    'T2 - Mật Pet Family',
    'T3 - Pretty Paws',
    'NFR - Phi chức năng',
    'UAT',
    'RTM',
    'Defects',
    'Bang gia chuan',
  ];
  await writeText(
    path.join(OUT_DIR, '03-Thiet-ke-va-mo-ta-test-case.md'),
    [
      '# 03 – Tài liệu thiết kế và mô tả các ca kiểm thử',
      '',
      '**File chính**: `03-Thiet-ke-va-mo-ta-test-case.xlsx` – 9 sheet, 238 ca kiểm thử.',
      '',
      '## Danh mục sheet',
      '',
      '| Sheet | Nội dung | Số dòng dữ liệu |',
      '|---|---|---|',
      '| `Tong quan` | Dashboard tổng hợp: yêu cầu, ca kiểm thử, phân bố theo hệ thống / ưu tiên / kỹ thuật, thống kê lỗi | – |',
      '| `T1 - Pet NGON` | Ca kiểm thử chức năng của T1 (`petngon.vn/vi`) | ' + groups[0][1].length + ' |',
      '| `T2 - Mật Pet Family` | Ca kiểm thử chức năng của T2 (`matpet.vn/spa`) | ' + groups[1][1].length + ' |',
      '| `T3 - Pretty Paws` | Ca kiểm thử chức năng của T3 (`prettypawscatanddoggrooming.groomore.com`) | ' + groups[2][1].length + ' |',
      '| `NFR - Phi chứ nang` | Ca kiểm thử phi chức năng NFR-01…NFR-07 trên cả 3 site | ' + groups[3][1].length + ' |',
      '| `UAT` | Kịch bản người dùng thật (UC-01…UC-08) | ' + uat.length + ' |',
      '| `RTM` | Truy xuất yêu cầu: mỗi yêu cầu → các ca kiểm thử phủ | ' + rtm.length + ' |',
      '| `Defects` | Bản ghi lỗi đầy đủ (Steps / Expected / Actual / Evidence / Status) | ' + defects.length + ' |',
      '| `Bang gia chuan` | Bảng giá công bố của 3 site – chuẩn đối chiếu giá | ' + pricing.length + ' |',
      '',
      '## Cột dữ liệu của các sheet ca kiểm thử',
      '',
      'Mỗi sheet `T1` / `T2` / `T3` / `NFR - Phi chứ nang` gồm 18 cột:',
      '',
      '| # | Cột | Ý nghĩa |',
      '|---|---|---|',
      '| 1 | `TC_ID` | Mã định danh ca kiểm thử, duy nhất toàn hồ sơ |',
      '| 2 | `System` | Hệ thống đích: T1 / T2 / T3 / ALL |',
      '| 3 | `Module` | Module nghiệp vụ M1–M7 |',
      '| 4 | `Title` | Tên ca kiểm thử |',
      '| 5 | `Pre_condition` | Điều kiện tiên quyết |',
      '| 6 | `Steps` | Các bước thực hiện, đánh số |',
      '| 7 | `Test_Data` | Dữ liệu đầu vào cụ thể của ca |',
      '| 8 | `Expected_Result` | Kết quả mong đợi |',
      '| 9 | `Requirement_ID` | Yêu cầu được truy xuất |',
      '| 10 | `Priority` | Critical / High / Medium / Low |',
      '| 11 | `Technique` | Kỹ thuật thiết kế: EP, BVA, DT, ST, UC, Lighthouse, Accessibility, SEO |',
      '| 12 | `Type` | Auto / Manual |',
      '| 13 | `Owner` | Thành viên phụ trách |',
      '| 14 | `Status` | Pass / Fail / Blocked / Chưa thực thi |',
      '| 15 | `Executed_By` | Người thực thi |',
      '| 16 | `Executed_At` | Ngày thực thi |',
      '| 17 | `Defect_ID` | Mã lỗi (nhiều lỗi phân tách bằng dấu `;`) |',
      '| 18 | `Note` | Ghi chú / lý do chặn |',
      '',
      '## Quy ước trạng thái',
      '',
      '| Trạng thái | Ý nghĩa |',
      '|---|---|',
      '| Pass | Đã thực thi và đạt tiêu chuẩn chấp nhận |',
      '| Fail | Đã thực thi và không đạt – **luôn** kèm `Defect_ID` hợp lệ |',
      '| Blocked | Không thể thực thi trong ranh giới không phá hại ADR-11 |',
      '| Chưa thực thi | Đã thiết kế đầy đủ, dự kiến chạy ở vòng 2 |',
      '',
      '*Sinh từ: `scripts/build-submission-excel.mjs` (nguồn số liệu: `scripts/lib/canonical.mjs`)*',
      '',
    ].join('\n')
  );

  console.log('Da tao: ' + OUT_FILE);
  console.log('Sheets: ' + summary.join(' | '));
  console.log('Tong so ca: ' + metrics.tcTotal + ' (chuc nang ' + metrics.tcFunctional + ', UAT ' + metrics.tcUat + ')');
  return { file: OUT_FILE, metrics };
}

async function readPricing() {
  const { parseCsv, readText, DOCS_DIR } = await import('./lib/common.mjs');
  const raw = await readText(path.join(DOCS_DIR, 'reference', 'pricing-baseline.csv'));
  return parseCsv(raw).records;
}

import { pathToFileURL } from 'node:url';

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  await buildSubmissionExcel();
}
