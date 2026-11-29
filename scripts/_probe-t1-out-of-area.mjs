import { chromium } from '@playwright/test';
import fs from 'node:fs';

/** Probe tam: dia chi ngoai vung phuc vu (site khong tra cuoc duoc) — T1 hien thi gi? */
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

const DIA_CHI = ['Móng Cái, Quảng Ninh', 'Tuyên Quang', 'Côn Đảo'];

const ketQua = [];
for (const diaChi of DIA_CHI) {
  const input = modal.locator('.bk-input[placeholder*="Nguyễn Huệ" i]');
  await input.fill('');
  await page.waitForTimeout(300);
  await input.fill(diaChi);
  await page.waitForTimeout(3000);
  const txt = await modal.innerText();
  const doan = txt.slice(txt.indexOf('ĐỊA CHỈ CHI TIẾT'), txt.indexOf('Thông tin liên hệ'));
  const m = txt.match(/Khoảng cách ước tính\s*\n?\s*([\d.,]+)\s*km/);
  ketQua.push({
    diaChi,
    km: m ? Number(m[1].replace(',', '.')) : null,
    coBaoGia: /Liên hệ[\s\S]{0,60}Báo giá riêng/i.test(txt),
    doan,
  });
  console.log('=== ' + diaChi + ' km=' + (m ? m[1] : null));
  console.log(doan);
}

fs.writeFileSync('reports/raw/probe-t1-out-of-area.json', JSON.stringify(ketQua, null, 2), 'utf8');
await browser.close();
