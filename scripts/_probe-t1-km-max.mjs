import { chromium } from '@playwright/test';
import fs from 'node:fs';

/** Probe tam: tim dia chi co khoang cach > 15.7 km tren T1 (giai han dia ly cua site). */
const browser = await chromium.launch({ channel: 'chrome' });
const page = await (await browser.newContext({ locale: 'vi-VN' })).newPage();

await page.goto('https://petngon.vn/vi', { waitUntil: 'load', timeout: 60_000 });
await page.waitForTimeout(1200);
await page.locator('.ga-booking-btn').first().click();
await page.waitForSelector('.bk-modal', { timeout: 15_000 });
const modal = page.locator('.bk-modal');
await modal.locator('.bk-svc').filter({ hasText: 'Tắm' }).first().click();
await modal.getByRole('button', { name: /Tiếp tục/ }).click();
await page.waitForTimeout(600);
await modal.locator('.bk-pet').filter({ hasText: 'Chó nhỏ' }).first().click();
await page.waitForTimeout(300);
await modal.locator('.bk-input').first().fill('Bé Test');
await modal.getByRole('button', { name: /Tiếp tục/ }).click();
await page.waitForTimeout(900);
if ((await modal.locator('.bk-time').count()) > 0) {
  await modal.locator('.bk-time').first().click();
  await page.waitForTimeout(300);
}
await modal.getByRole('button', { name: /Tiếp tục/ }).click();
await page.waitForTimeout(900);
await modal.locator('.bk-loc').filter({ hasText: 'Tận nhà' }).first().click();
await page.waitForTimeout(400);

const DIA_CHI = [
  'Côn Đảo, Bà Rịa - Vũng Tàu',
  'Phú Quốc, Kiên Giang',
  'Côn Đảo',
  'Vịnh Hạ Long, Quảng Ninh',
  'Sa Pa, Lào Cai',
  'Mường La, Sơn La',
  'Bắc Hà, Hà Giang',
  'Đồng Văn, Hà Giang',
  'Tân Tiến, Cao Bằng',
  'Trùng Khánh, Cao Bằng',
  'Mộc Châu, Sơn La',
  'Bắc Kạn',
  'Ngân Sơn, Lạng Sơn',
  'Trùng Khánh',
  'Hà Giang',
  'Yên Bái',
  'Lào Cai',
  'Điện Biên Phủ',
];

const ketQua = [];
for (const diaChi of DIA_CHI) {
  const input = modal.locator('.bk-input[placeholder*="Nguyễn Huệ" i]');
  await input.fill('');
  await page.waitForTimeout(200);
  await input.fill(diaChi);
  await page.waitForTimeout(2200);
  const txt = await modal.innerText();
  const m = txt.match(/Khoảng cách ước tính\s*\n?\s*([\d.,]+)\s*km/);
  const km = m ? Number(m[1].replace(',', '.')) : null;
  const coBaoGia = /Liên hệ[\s\S]{0,60}Báo giá riêng/i.test(txt);
  const phi = txt.match(/Phí di chuyển \(([\d.,]+)km\)\s*\n?\s*\+?\s*([\d.]+)₫/);
  ketQua.push({
    diaChi,
    km,
    coBaoGia,
    phiDong: phi ? phi[0].replace(/\s+/g, ' ') : null,
  });
  console.log(diaChi, '| km=', km, '| baoGia=', coBaoGia, '| phi=', phi ? phi[2] : null);
}

fs.writeFileSync('reports/raw/probe-t1-km-max.json', JSON.stringify(ketQua, null, 2), 'utf8');
await browser.close();
