// Kiem tra cu phong markdown: so cot cua moi hang bang phai khop hang tieu de.
// Chay: node scripts/check-markdown-tables.mjs
import path from 'node:path';
import { ROOT, readText } from './lib/common.mjs';

const FILES = [
  'submission/01-Dac-ta-yeu-cau-phan-mem-tom-tat.md',
  'submission/02-Ke-hoach-kiem-thu-Test-Plan-tom-tat.md',
  'submission/03-Thiet-ke-va-mo-ta-test-case.md',
  'submission/04-Bao-cao-tom-tat-ket-qua-kiem-thu-va-loi.md',
];

const problems = [];

export async function checkMarkdownTables() {
  for (const f of FILES) {
    const text = await readText(path.join(ROOT, f)).catch(() => null);
    if (text === null) {
      problems.push('Thieu file: ' + f);
      continue;
    }
    const lines = text.split(/\r?\n/);
    let expected = 0;
    let inFence = false;
    for (let i = 0; i < lines.length; i += 1) {
      const line = lines[i];
      if (line.trim().startsWith('```')) {
        inFence = !inFence;
        continue;
      }
      if (inFence) continue;
      if (!line.trim().startsWith('|')) {
        expected = 0;
        continue;
      }
      const cols = line.split('|').length - 2;
      if (expected === 0) {
        expected = cols;
        // dong tach phai dung 2 cot
        const sep = lines[i + 1] ?? '';
        if (!/^\|(\s*---+\s*\|)+$/.test(sep.trim())) {
          problems.push(f + ':' + (i + 2) + ' dong tach cot khong hop le');
        }
      } else if (cols !== expected) {
        problems.push(f + ':' + (i + 1) + ' so cot ' + cols + ' != ' + expected + ' (tieu de)');
      }
    }
  }
  if (problems.length) {
    console.log('SAI ' + problems.length + ' muc:');
    for (const p of problems.slice(0, 40)) console.log('  - ' + p);
    process.exitCode = 1;
  } else {
    console.log('OK - ' + FILES.length + ' file markdown: cu phong bang hop le.');
  }
  return problems;
}

if (process.argv[1] && import.meta.url.endsWith(process.argv[1].split(/[\\/]/).pop())) {
  await checkMarkdownTables();
}
