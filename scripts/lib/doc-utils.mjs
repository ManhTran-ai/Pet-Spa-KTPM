// Tien ich dung chung cho cac script sinh tai lieu nop bai.

export function pct(n, d) {
  return d ? ((n / d) * 100).toFixed(1) + '%' : '0.0%';
}

export function table(headers, rows) {
  const head = '| ' + headers.join(' | ') + ' |';
  const sep = '| ' + headers.map(() => '---').join(' | ') + ' |';
  const body = rows.map((r) => '| ' + r.map((c) => String(c ?? '')).join(' | ') + ' |');
  return [head, sep, ...body].join('\n');
}
