// Kiem tra tinh nhat quan cua bo 4 tai lieu nop bai voi nguon su that.
// Chay: node scripts/check-submission.mjs
import path from 'node:path';
import { ROOT, readText } from './lib/common.mjs';
import { loadCanonical } from './lib/canonical.mjs';

const OUT_DIR = path.join(ROOT, 'submission');

const DOCS = {
  '01': '01-Dac-ta-yeu-cau-phan-mem-tom-tat.md',
  '02': '02-Ke-hoach-kiem-thu-Test-Plan-tom-tat.md',
  '04': '04-Bao-cao-tom-tat-ket-qua-kiem-thu-va-loi.md',
};

const problems = [];

export async function checkSubmission() {
  const c = await loadCanonical();
  const m = c.metrics;
  const texts = {};
  for (const [k, name] of Object.entries(DOCS)) {
    texts[k] = await readText(path.join(OUT_DIR, name)).catch(() => '');
    if (!texts[k]) problems.push('Thieu file: ' + name);
  }

  const expect = (label, value, docKeys = ['01', '02', '04']) => {
    const token = String(value);
    for (const k of docKeys) {
      if (texts[k] && !texts[k].includes(token)) {
        problems.push('Doc ' + k + ' thieu so lieu "' + token + '" (' + label + ')');
      }
    }
  };

  // So lieu co ban dung o ca 3 tai lieu markdown
  expect('tong yeu cau', m.reqTotal);
  expect('tong ca', m.tcTotal);
  expect('tong loi', m.defectsTotal);

  // Chi tiet rieng
  expect('so FR', m.reqFR, ['01']);
  expect('so NFR', m.reqNFR, ['01']);
  expect('so UAT', m.tcUat, ['02', '04']);
  expect('da thuc thi', m.executed, ['02', '04']);
  expect('pass', m.pass, ['04']);
  expect('fail', m.fail, ['04']);
  expect('blocked', m.blocked, ['04']);

  // Tinh nhat quan logic
  if (m.pass + m.fail + m.blocked !== m.executed) {
    problems.push('pass + fail + blocked != executed');
  }
  if (m.executed + m.notRun !== m.tcFunctional) {
    problems.push('executed + notRun != tcFunctional');
  }
  if (m.tcFunctional + m.tcUat !== m.tcTotal) {
    problems.push('tcFunctional + tcUat != tcTotal');
  }
  if (m.failWithoutDefect.length) {
    problems.push('Co ca Fail khong co defect: ' + m.failWithoutDefect.join(', '));
  }
  if (m.rtmCovered !== m.rtmTotal) {
    problems.push('RTM chua phu kinh 100%: ' + m.rtmCovered + '/' + m.rtmTotal);
  }
  if (m.reqFR + m.reqNFR !== m.reqTotal) {
    problems.push('reqFR + reqNFR != reqTotal');
  }

  // File Excel
  const ExcelJS = (await import('exceljs')).default;
  const xlsxPath = path.join(OUT_DIR, '03-Thiet-ke-va-mo-ta-test-case.xlsx');
  const wb = new ExcelJS.Workbook();
  try {
    await wb.xlsx.readFile(xlsxPath);
  } catch (e) {
    problems.push('Khong doc duoc file Excel: ' + e.message);
  }
  if (wb.worksheets.length) {
    const expectedSheets = [
      'Tong quan', 'T1 - Pet NGON', 'T2 - Mật Pet Family', 'T3 - Pretty Paws',
      'NFR - Phi chức năng', 'UAT', 'RTM', 'Defects', 'Bang gia chuan',
    ];
    const actual = wb.worksheets.map((w) => w.name);
    for (const s of expectedSheets) {
      if (!actual.includes(s)) problems.push('Thieu sheet trong Excel: ' + s);
    }
    const tcSheets = ['T1 - Pet NGON', 'T2 - Mật Pet Family', 'T3 - Pretty Paws', 'NFR - Phi chức năng'];
    let xlsxRows = 0;
    for (const s of tcSheets) {
      const ws = wb.getWorksheet(s);
      if (ws) xlsxRows += ws.rowCount - 1;
    }
    if (xlsxRows !== m.tcFunctional) {
      problems.push('Excel co ' + xlsxRows + ' dong ca chuc nang, nguon co ' + m.tcFunctional);
    }
    const uatWs = wb.getWorksheet('UAT');
    if (uatWs && uatWs.rowCount - 1 !== m.tcUat) {
      problems.push('Excel UAT co ' + (uatWs.rowCount - 1) + ' dong, nguon co ' + m.tcUat);
    }
    const rtmWs = wb.getWorksheet('RTM');
    if (rtmWs && rtmWs.rowCount - 1 !== m.rtmTotal) {
      problems.push('Excel RTM co ' + (rtmWs.rowCount - 1) + ' dong, nguon co ' + m.rtmTotal);
    }
    const defWs = wb.getWorksheet('Defects');
    if (defWs && defWs.rowCount - 1 !== m.defectsTotal) {
      problems.push('Excel Defects co ' + (defWs.rowCount - 1) + ' dong, nguon co ' + m.defectsTotal);
    }
    // Moi dong ca kiem thu phai co Pre-condition, Steps, Test Data, Expected Result
    for (const s of tcSheets) {
      const ws = wb.getWorksheet(s);
      if (!ws) continue;
      const headers = ws.getRow(1).values.map((v) => String(v ?? ''));
      for (const col of ['Pre_condition', 'Steps', 'Test_Data', 'Expected_Result']) {
        if (!headers.includes(col)) problems.push('Sheet ' + s + ' thieu cot ' + col);
      }
      for (let i = 2; i <= ws.rowCount; i += 1) {
        const row = ws.getRow(i);
        for (const col of ['Pre_condition', 'Steps', 'Test_Data', 'Expected_Result']) {
          const idx = headers.indexOf(col) + 1;
          const v = row.getCell(idx).value;
          if (!v || String(v).trim() === '') {
            problems.push('Sheet ' + s + ' dong ' + i + ' rong o cot ' + col);
          }
        }
      }
    }
  }

  if (problems.length) {
    console.log('SAI ' + problems.length + ' muc:');
    for (const p of problems) console.log('  - ' + p);
    process.exitCode = 1;
  } else {
    console.log('OK - 4 tai lieu nop bai nhat quan voi nguon su that.');
    console.log('  Yeu cau: ' + m.reqTotal + ' | Ca kiem thu: ' + m.tcTotal +
      ' (chuc nang ' + m.tcFunctional + ', UAT ' + m.tcUat + ')');
    console.log('  Thuc thi: ' + m.executed + ' | Pass ' + m.pass + ' | Fail ' + m.fail +
      ' | Blocked ' + m.blocked + ' | Chua thuc thi ' + m.notRun);
    console.log('  Loi: ' + m.defectsTotal + ' | RTM: ' + m.rtmCovered + '/' + m.rtmTotal);
  }
  return problems;
}

if (process.argv[1] && import.meta.url.endsWith(process.argv[1].split(/[\\/]/).pop())) {
  await checkSubmission();
}
