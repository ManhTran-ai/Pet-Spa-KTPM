// Sinh 3 tai lieu nop bai (markdown) tu nguon so lieu chuan.
//   01 - Tom tat yeu cau phan mem (SRS summary)
//   02 - Tom tat ke hoach kiem thu (Test Plan summary)
//   04 - Tom tat ket qua kiem thu va loi (Test Summary & Defect Report)
import path from 'node:path';
import { ROOT, ensureDir, writeText } from './lib/common.mjs';
import { loadCanonical } from './lib/canonical.mjs';
import { buildRequirementsDoc } from './lib/doc-01-requirements.mjs';
import { buildTestPlanDoc } from './lib/doc-02-testplan.mjs';
import { buildSummaryDoc } from './lib/doc-04-summary.mjs';

const OUT_DIR = path.join(ROOT, 'submission');

export async function buildSubmissionDocs() {
  const c = await loadCanonical();
  await ensureDir(OUT_DIR);

  const files = [
    ['01-Dac-ta-yeu-cau-phan-mem-tom-tat.md', buildRequirementsDoc(c)],
    ['02-Ke-hoach-kiem-thu-Test-Plan-tom-tat.md', buildTestPlanDoc(c)],
    ['04-Bao-cao-tom-tat-ket-qua-kiem-thu-va-loi.md', buildSummaryDoc(c)],
  ];

  for (const [name, content] of files) {
    await writeText(path.join(OUT_DIR, name), content);
    console.log('Da tao: submission/' + name + ' (' + content.length + ' ky tu)');
  }

  console.log('Tong so ca: ' + c.metrics.tcTotal + ' | Da thuc thi: ' + c.metrics.executed +
    ' | Pass: ' + c.metrics.pass + ' | Fail: ' + c.metrics.fail +
    ' | Blocked: ' + c.metrics.blocked + ' | Loi: ' + c.metrics.defectsTotal);
  return files.map((f) => f[0]);
}

if (process.argv[1] && import.meta.url.endsWith(process.argv[1].split(/[\\/]/).pop())) {
  await buildSubmissionDocs();
}
