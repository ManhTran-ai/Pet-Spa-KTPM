// Script tổng hợp số liệu chuẩn (canonical metrics) cho toàn bộ tài liệu nộp bài.
// Nguồn sự thật duy nhất: docs/requirements.csv, docs/testcases/*.csv,
// docs/defects/defects.csv, reports/execution-log.csv, reports/raw/*.csv
import path from 'node:path';
import { DOCS_DIR, REPORTS_DIR, parseCsv, readText } from './common.mjs';

const TESTCASE_FILES = ['t1.csv', 't2.csv', 't3.csv', 'nfr.csv'];

async function readCsv(file) {
  const raw = await readText(file).catch(() => '');
  return raw ? parseCsv(raw).records : [];
}

export async function loadCanonical() {
  const requirements = await readCsv(path.join(DOCS_DIR, 'requirements.csv'));
  const testcases = [];
  for (const file of TESTCASE_FILES) {
    const records = await readCsv(path.join(DOCS_DIR, 'testcases', file));
    for (const r of records) if (r.TC_ID) testcases.push({ ...r, _file: file });
  }
  const uat = await readCsv(path.join(DOCS_DIR, 'testcases', 'uat.csv'));
  const defects = await readCsv(path.join(DOCS_DIR, 'defects', 'defects.csv'));
  const execution = await readCsv(path.join(REPORTS_DIR, 'execution-log.csv'));
  const rtm = await readCsv(path.join(DOCS_DIR, 'rtm.csv'));

  const reqById = new Map(requirements.map((r) => [r.id, r]));
  const execByTc = new Map(execution.filter((e) => e.TC_ID).map((e) => [e.TC_ID, e]));

  // Trạng thái chuẩn hoá cho từng ca chức năng.
  const NOT_RUN = ['Chưa thực thi', 'Not run', 'Designed', ''];
  for (const tc of testcases) {
    const exec = execByTc.get(tc.TC_ID);
    let status = (tc.Status ?? '').trim();
    if (NOT_RUN.includes(status) && exec && exec.Result && exec.Result.trim() !== 'Chưa thực thi') {
      status = exec.Result.trim();
    }
    tc.Status_ = status;
    tc.Executor_ = exec?.Executed_By ?? '';
    tc.Executed_At_ = exec?.Executed_At ?? '';
    tc.Defect_ = exec?.Defect_ID ?? '';
    tc.Note_ = exec?.Note ?? '';
    tc.Req_ = reqById.get(tc.Requirement_ID);
    tc.IsExecuted = !NOT_RUN.includes(status) && status !== 'Blocked' ? true : status === 'Blocked';
  }

  const functional = testcases;
  const pass = functional.filter((t) => t.Status_ === 'Pass');
  const fail = functional.filter((t) => t.Status_ === 'Fail');
  const blocked = functional.filter((t) => t.Status_ === 'Blocked');
  const notRun = functional.filter((t) => NOT_RUN.includes(t.Status_));
  const executed = pass.length + fail.length + blocked.length;

  const byPriority = (list) => {
    const map = { Critical: 0, High: 0, Medium: 0, Low: 0 };
    for (const t of list) if (map[t.Priority] !== undefined) map[t.Priority] += 1;
    return map;
  };
  const bySystem = (list) => {
    const map = {};
    for (const t of list) map[t.System] = (map[t.System] ?? 0) + 1;
    return map;
  };
  const byTechnique = (list) => {
    const map = {};
    for (const t of list) map[t.Technique] = (map[t.Technique] ?? 0) + 1;
    return map;
  };
  const byType = (list) => {
    const map = {};
    for (const t of list) map[t.Type] = (map[t.Type] ?? 0) + 1;
    return map;
  };

  const chList = functional.filter((t) => ['Critical', 'High'].includes(t.Priority));
  const chExecuted = chList.filter((t) => t.Status_ !== 'Chưa thực thi');
  const chPass = chExecuted.filter((t) => t.Status_ === 'Pass');

  const severityCount = { Critical: 0, High: 0, Medium: 0, Low: 0 };
  const statusCount = {};
  const defBySystem = {};
  for (const d of defects) {
    if (severityCount[d.Severity] !== undefined) severityCount[d.Severity] += 1;
    statusCount[d.Status] = (statusCount[d.Status] ?? 0) + 1;
    defBySystem[d.System] = (defBySystem[d.System] ?? 0) + 1;
  }

  const defIds = new Set(defects.map((d) => d.DEF_ID));
  // execution-log.csv co the ghi nhieu DEF_ID cho mot ca (nhieu site cung fail mot tieu chi).
  // Chu hoa ve danh sach DEF_ID hop le de khong bao cao nham.
  const defListOf = (t) => {
    const raw = (t.Defect_ ?? '').split(/[;\s]+/).filter((x) => x && defIds.has(x));
    return raw.length ? raw : (defIds.has(t.Defect_) ? [t.Defect_] : []);
  };
  for (const t of testcases) t.Defect_Ids_ = defListOf(t);
  const failWithoutDefect = fail.filter((t) => t.Defect_Ids_.length === 0);

  const moduleOf = (t) => (t.TC_ID.match(/M\d+/) ?? ['M?'])[0];

  return {
    requirements,
    reqById,
    testcases: functional,
    functional,
    uat,
    defects,
    execution,
    rtm,
    metrics: {
      reqTotal: requirements.length,
      reqFR: requirements.filter((r) => r.type === 'FR').length,
      reqNFR: requirements.filter((r) => r.type === 'NFR').length,
      reqMust: requirements.filter((r) => r.priority === 'Must').length,
      tcFunctional: functional.length,
      tcUat: uat.length,
      tcTotal: functional.length + uat.length,
      executed,
      pass: pass.length,
      fail: fail.length,
      blocked: blocked.length,
      notRun: notRun.length,
      execRate: functional.length ? (executed / functional.length) * 100 : 0,
      passRate: executed ? (pass.length / executed) * 100 : 0,
      byPriorityTotal: byPriority(functional),
      byPriorityExecuted: byPriority(chExecuted.length ? [...functional] : []),
      chTotal: chList.length,
      chExecuted: chExecuted.length,
      chPass: chPass.length,
      chExecRate: chList.length ? (chExecuted.length / chList.length) * 100 : 0,
      chPassRate: chExecuted.length ? (chPass.length / chExecuted.length) * 100 : 0,
      chNotRun: chList.length - chExecuted.length,
      bySystemTotal: bySystem(functional),
      byTechniqueTotal: byTechnique(functional),
      byTypeTotal: byType(functional),
      defectsTotal: defects.length,
      severityCount,
      defectStatusCount: statusCount,
      defBySystem,
      failWithoutDefect: failWithoutDefect.map((t) => t.TC_ID),
      autoCases: functional.filter((t) => t.Type === 'Auto').length,
      manualCases: functional.filter((t) => t.Type === 'Manual').length,
      rtmCovered: rtm.filter((r) => r.Coverage === 'Covered').length,
      rtmTotal: rtm.length,
    },
  };
}

export function moduleOf(tc) {
  return (tc.TC_ID.match(/M\d+/) ?? ['M?'])[0];
}
