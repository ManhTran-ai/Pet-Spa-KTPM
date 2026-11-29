// Bo sinh chi tiet ca kiem thu: Pre-condition, Steps, Test Data, Expected Result.
// Kieu duong:
//   1) Rule dac biet (COMMON / DT / ST / BVA) -> dung nguyen
//   2) Nguoc lai: suy ra tu Requirement_ID (acceptance_criteria cua SRS-01) + module + technique
import { SYSTEM_LABEL, SYSTEM_URL, FLOW, MODULE_NAME, PHONE_VALID } from './tc-spec-data.mjs';
import { COMMON_RULES } from './tc-rules-common.mjs';
import { DT_RULES } from './tc-rules-dt.mjs';
import { ST_RULES } from './tc-rules-st.mjs';
import { BVA_RULES } from './tc-rules-bva.mjs';

export function moduleOf(tc) {
  const m = tc.TC_ID.match(/M\d+/);
  return m ? m[0] : 'NFR';
}

const SPECIAL = { ...COMMON_RULES, ...DT_RULES, ...ST_RULES, ...BVA_RULES };

// --- Cac buoc thao tac mac dinh theo module ---
const MODULE_STEPS = {
  M1: ['Mo trang chu he thong dich', 'Thuc hien thao tac dieu huong / hien thi theo mo ta ca kiem thu', 'Ghi nhan ket qua so sanh voi tieu chuan chap nhan'],
  M2: ['Mo trang danh muc dich vu', 'Duyet toan bo danh sach dich vu', 'Ghi nhan cac thuoc tinh hien thi cua tung dich vu'],
  M3: ['Mo trang bang gia / tinh gia', 'Chon loai, bac can nang va dich vu theo du lieu test', 'Ghi nhan gia hien thi va doi chieu voi bang gia chuan'],
  M4: ['Mo form giu cho / dat lich', 'Thuc hien cac buoc chon va nhan theo du lieu test', 'Quan sat phan hoi cua form va ket qua thao tac'],
  M5: ['Mo trang thong tin quy trinh / chinh sach', 'Tim noi dung lien quan', 'Ghi nhan dieu kien va con so duoc neu ra'],
  M6: ['Mo wizard / trang dich vu tai nha', 'Chon goi dich vu va hinh thuc phuc vu', 'Ghi nhan cac muc phu thu va tong tien'],
  M7: ['Mo trang chua chuc nang tuong ung', 'Thuc hien thao tac tim kiem / chuyen ngon ngu / mo lien ket', 'Ghi nhan ket qua tra ve'],
  NFR: ['Mo trang dich theo pham vi ca kiem thu', 'Chay cong do / lenh do luong tuong ung', 'Ghi nhan gia tri do duoc so sanh voi nguong chap nhan'],
};

// --- Du lieu test mac dinh theo module ---
const MODULE_DATA = {
  M1: ['Khong can nhap du lieu - phu thuoc trang thai trang chu mac dinh'],
  M2: ['Danh muc dich vu cong bo cua he thong'],
  M3: ['Loai: Cho | Dich vu: Combo Tam + Ve sinh | Can nang: 5-10 kg'],
  M4: ['So dien thoai hop le: ' + PHONE_VALID],
  M5: ['Khong can nhap du lieu - phu thuoc noi dung cong bo'],
  M6: ['Goi: Tam tai nha | Khoang cach: 5 km'],
  M7: ['Tu khoa tim kiem: SPA'],
  NFR: ['Cong do dung nhu trong mo ta ca kiem thu'],
};

function pick(rule) {
  if (!rule) return null;
  return {
    steps: rule.steps ?? null,
    data: rule.data ?? null,
    expected: rule.expected ?? null,
  };
}

function extractNumeric(title) {
  const out = [];
  const kg = title.match(/(\d+(?:[.,]\d+)?)\s*kg/gi);
  const lbs = title.match(/(\d+(?:[.,]\d+)?)\s*lbs/gi);
  const km = title.match(/(\d+(?:[.,]\d+)?)\s*km/gi);
  if (kg) out.push('can nang ' + kg.join(', '));
  if (lbs) out.push('can nang ' + lbs.join(', '));
  if (km) out.push('khoang cach ' + km.join(', '));
  return out;
}

// --- Sinh Pre-condition theo he thong + module ---
export function buildPrecondition(tc) {
  const sys = tc.System;
  const mod = moduleOf(tc);
  const label = SYSTEM_LABEL[sys] ?? sys;
  const base = 'He thong ' + label + ' dang hoat dong va truy cap duoc cong khai';
  if (mod === 'M3') return base + '; co bang gia / may tinh gia cong khai';
  if (mod === 'M4') return base + '; nguoi dung chua dien bat ky thong tin lien he nao';
  if (mod === 'M6') return base + '; da biet truoc cong thuc phu thu BR-04 va muc phu thu co dinh BR-06';
  if (mod === 'NFR') return base + '; cong do do luong da san sang (Lighthouse / axe-core / k6 / Playwright)';
  return base;
}

// --- Sinh Expected Result tu acceptance_criteria cua SRS ---
function expectedFromRequirement(req, tc) {
  if (!req) return 'Ket qua thuc te khop voi mo ta ca kiem thu va tieu chuan chap nhan cua SRS-01.';
  const ac = (req.acceptance_criteria ?? '').trim();
  const base = ac ? ac : 'Ket qua khop voi yeu cau ' + req.id + '.';
  const extra = [];
  if (tc.Status_ === 'Fail' && tc.Defect_) {
    extra.push('Quan sat: khong dat - da ghi nhan loi ' + tc.Defect_ + '.');
  } else if (tc.Status_ === 'Blocked') {
    extra.push('Quan sat: khong the thuc thi vi vuot ranh gioi khong pha hoai (ADR-11).');
  } else {
    extra.push('Ket qua thuc te khop tieu chuan chap nhan.');
  }
  return base + ' ' + extra.join(' ');
}

export function buildSpec(tc, req) {
  const mod = moduleOf(tc);
  const special = pick(SPECIAL[tc.TC_ID]);
  const nums = extractNumeric(tc.Title);

  let data = special?.data ?? MODULE_DATA[mod] ?? MODULE_DATA.NFR;
  if (nums.length && !special?.data) {
    data = data + ' | ' + nums.join(' | ');
  }

  let steps = special?.steps ?? MODULE_STEPS[mod] ?? MODULE_STEPS.NFR;
  if (special?.steps && nums.length) {
    steps = special.steps.slice();
  }

  let expected = special?.expected ?? expectedFromRequirement(req, tc);

  return {
    Pre_condition: buildPrecondition(tc),
    Steps: steps.map((s, i) => (i + 1) + '. ' + s).join('\n'),
    Test_Data: data,
    Expected_Result: expected,
  };
}
