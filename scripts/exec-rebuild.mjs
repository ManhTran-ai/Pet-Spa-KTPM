import { execFileSync } from 'node:child_process';
import path from 'node:path';
import { DOCS_DIR, REPORTS_DIR, listFiles, log, parseCsv, readText, toCsv, writeText } from './lib/common.mjs';

/**
 * Dung lai `reports/execution-log.csv` tu cac ban da commit, khi file bi merge
 * lam hong (thieu cot Priority, lech cot, hoac mat dong).
 *
 * Nguon chuan cho ket qua la cot `Status` cua `docs/testcases/*.csv` — do truong
 * nhom review va cong bo. Script nay:
 *   1. Doc cac ban execution-log cu trong git history.
 *   2. Sua dong bi lech cot / sai TC_ID (Lopc copy-paste nhieu dong vao mot TC_ID).
 *   3. Chot theo lan chay moi nhat; dung DEF_ID tu `docs/defects/defects.csv`.
 *
 * Chay: node scripts/exec-rebuild.mjs [--dry-run]
 */
const EXECUTION_LOG = path.join(REPORTS_DIR, 'execution-log.csv');
const TESTCASE_DIR = path.join(DOCS_DIR, 'testcases');
const DEFECTS = path.join(DOCS_DIR, 'defects', 'defects.csv');
const VALID = ['Pass', 'Fail', 'Blocked'];

const HEADERS = [
  'TC_ID',
  'Requirement_ID',
  'System',
  'Title',
  'Priority',
  'Type',
  'Owner',
  'Executed_By',
  'Executed_At',
  'Result',
  'Defect_ID',
  'Note',
];

/** Cac ban execution-log trong lich su, sap xep tu moi den cu. */
const REVISIONS = ['edb05b5', 'e4efe9b', 'e5667de', '17a0dd2'];

function splitCsvLine(line) {
  const out = [];
  let cur = '';
  let inQuotes = false;
  for (let i = 0; i < line.length; i += 1) {
    const char = line[i];
    if (char === '"') {
      if (inQuotes && line[i + 1] === '"') {
        cur += '"';
        i += 1;
        continue;
      }
      inQuotes = !inQuotes;
      continue;
    }
    if (char === ',' && !inQuotes) {
      out.push(cur);
      cur = '';
      continue;
    }
    cur += char;
  }
  out.push(cur);
  return out;
}

async function loadTestCases() {
  const map = new Map();
  for (const file of await listFiles(TESTCASE_DIR, '.csv')) {
    const name = path.basename(file);
    if (name.startsWith('_') || name === 'uat.csv') continue;
    const { records } = parseCsv(await readText(file));
    for (const record of records) {
      if (record.TC_ID) map.set(record.TC_ID, record);
    }
  }
  return map;
}

async function loadDefectsByTestCase() {
  const raw = await readText(DEFECTS).catch(() => '');
  const map = new Map();
  if (!raw) return map;
  for (const defect of parseCsv(raw).records) {
    for (const id of (defect.Test_Case_ID ?? '').split(/[\s;]+/).filter(Boolean)) {
      if (!map.has(id)) map.set(id, []);
      map.get(id).push(defect.DEF_ID);
    }
  }
  return map;
}

function loadRevision(rev) {
  let raw;
  try {
    raw = execFileSync('git', ['show', `${rev}:reports/execution-log.csv`], {
      encoding: 'utf8',
      maxBuffer: 80 * 1024 * 1024,
    });
  } catch {
    return [];
  }
  return raw
    .split('\n')
    .map((line) => line.replace(/\r$/, ''))
    .filter((line) => line.trim());
}

/**
 * Xac dinh TC_ID cua mot dong log.
 *
 * Log bi merge thi `TC_ID` co the sai (mot TC_ID bi ghi cho nhieu ca khac nhau).
 * `Title` moi la truong dung; `System` + phan mo ta hanh vi sau dau ":" la khoa
 * duy nhat giua T1/T2/T3 (nhieu test case trung ten).
 */
function resolveTestCaseId(tcIdRaw, system, title, testCases, byBehaviorKey) {
  const key = `${system}||${title.replace(/^[^:]{0,40}:\s*/, '').trim().toLowerCase()}`;
  const candidates = byBehaviorKey.get(key) ?? [];
  if (candidates.length === 1) return candidates[0];

  if (tcIdRaw && testCases.has(tcIdRaw)) {
    const tc = testCases.get(tcIdRaw);
    if ((tc.Title ?? '').trim() === title.trim()) return tcIdRaw;
    if (candidates.includes(tcIdRaw)) return tcIdRaw;
  }

  // Title bi lech nhe (dau tieu, bo tu bi thiet) -> khop theo do tuong dong token.
  const tokens = (text) =>
    new Set(
      text
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, ' ')
        .trim()
        .split(' ')
        .filter((word) => word.length > 1),
    );
  const target = tokens(title);
  let best = null;
  let bestScore = 0;
  for (const tc of testCases.values()) {
    if ((tc.System ?? '') !== system) continue;
    const candidate = tokens(tc.Title ?? '');
    if (!candidate.size) continue;
    let overlap = 0;
    for (const word of candidate) if (target.has(word)) overlap += 1;
    const score = overlap / Math.max(candidate.size, target.size);
    if (score > bestScore) {
      bestScore = score;
      best = tc.TC_ID;
    }
  }
  return best && bestScore >= 0.6 ? best : null;
}

/**
 * Parse mot dong log lech cot.
 *
 * Cot `Executed_At` la moc: Result nam ngay sau ngay (hoac lech toi da 3 cot neu
 * dong bi ghi tay sai thu tu). Defect_ID chi nhan khi khop dinh dang DEF-nnn.
 */
function parseRow(line, testCases, byBehaviorKey) {
  const fields = splitCsvLine(line);
  if (!fields[0]?.trim()) return null;

  const system = (fields[2] ?? '').trim();
  const title = (fields[3] ?? '').trim();
  const tcId = resolveTestCaseId(fields[0].trim(), system, title, testCases, byBehaviorKey);
  if (!tcId) return null;

  const dateIndex = fields.findIndex((value) => /^\d{4}-\d{2}-\d{2}$/.test(value.trim()));
  if (dateIndex < 0) return null;

  let result = null;
  let resultIndex = -1;
  for (let i = dateIndex + 1; i >= Math.max(0, dateIndex - 3); i -= 1) {
    if (VALID.includes(fields[i].trim())) {
      result = fields[i].trim();
      resultIndex = i;
      break;
    }
  }
  if (!result) return null;

  const defect =
    resultIndex + 1 < fields.length && /^DEF-\d{3}$/.test(fields[resultIndex + 1].trim())
      ? fields[resultIndex + 1].trim()
      : '';
  const note = fields.slice(resultIndex + (defect ? 2 : 1)).join(',').trim();

  let executedBy = '';
  for (let i = dateIndex - 1; i >= Math.max(0, dateIndex - 3); i -= 1) {
    const value = fields[i].trim();
    if (/^(Mạnh|Tài|Ngân|Lộc)/.test(value)) {
      executedBy = value;
      break;
    }
  }

  return { tcId, executedAt: fields[dateIndex].trim(), result, defect, note, executedBy };
}

async function main() {
  const dryRun = process.argv.includes('--dry-run');
  const testCases = await loadTestCases();
  const defectsByTestCase = await loadDefectsByTestCase();

  const byBehaviorKey = new Map();
  for (const tc of testCases.values()) {
    const key = `${tc.System}||${(tc.Title ?? '').replace(/^[^:]{0,40}:\s*/, '').trim().toLowerCase()}`;
    if (!byBehaviorKey.has(key)) byBehaviorKey.set(key, []);
    byBehaviorKey.get(key).push(tc.TC_ID);
  }

  // Gom moi ban ghi theo TC_ID, gan nhan thoi gian chay de chot "lan chay moi nhat".
  const history = new Map();
  for (const rev of REVISIONS) {
    const lines = loadRevision(rev);
    for (let i = 1; i < lines.length; i += 1) {
      const row = parseRow(lines[i], testCases, byBehaviorKey);
      if (!row) continue;
      if (!history.has(row.tcId)) history.set(row.tcId, []);
      history.get(row.tcId).push({ rev, ...row });
    }
  }

  const revisionRank = new Map(REVISIONS.map((rev, index) => [rev, index]));
  const latest = new Map();
  for (const [tcId, list] of history) {
    list.sort((a, b) => {
      if (a.executedAt === b.executedAt) return revisionRank.get(a.rev) - revisionRank.get(b.rev);
      return a.executedAt < b.executedAt ? 1 : -1;
    });
    latest.set(tcId, list[0]);
  }

  // Ket qua cong bo la cot `Status` cua docs/testcases/*.csv (da qua review truong nhom).
  // Phien ban ghi chi cung cap thoi diem chay, nguoi chay va bang chung.
  const rows = [];
  const summary = { Pass: 0, Fail: 0, Blocked: 0 };
  for (const [tcId, tc] of testCases) {
    const status = (tc.Status ?? '').trim();
    if (!VALID.includes(status)) continue;

    const record = latest.get(tcId);
    // DEF_ID lay tu `docs/defects/defects.csv` — nguon chuan. Log lich su co the
    // gan nham DEF (do cac ban ghi tay khong dung) nen chi dung lam fallback.
    const defect = (defectsByTestCase.get(tcId) ?? []).join(' ') || record?.defect || '';


    summary[status] += 1;
    rows.push({
      TC_ID: tcId,
      Requirement_ID: tc.Requirement_ID ?? '',
      System: tc.System ?? '',
      Title: tc.Title ?? '',
      Priority: tc.Priority ?? '',
      Type: tc.Type ?? 'Manual',
      Owner: tc.Owner ?? '',
      Executed_By: record?.executedBy || tc.Owner || '',
      Executed_At: record?.executedAt || '',
      Result: status,
      Defect_ID: defect,
      Note: record?.note ?? '',
    });
  }

  rows.sort((a, b) => a.TC_ID.localeCompare(b.TC_ID));
  log(`Dung lai ${rows.length} dong (Pass ${summary.Pass} / Fail ${summary.Fail} / Blocked ${summary.Blocked})`);
  if (dryRun) {
    log('dry-run: khong ghi file.');
    return;
  }
  await writeText(EXECUTION_LOG, toCsv(HEADERS, rows));
  log(`Da ghi ${path.relative(process.cwd(), EXECUTION_LOG)}`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
