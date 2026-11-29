// Rules Decision Table cho cac ca kiem thu.
// Nguon: docs/design/decision-tables.md (bang quyet dinh 1-6), docs/srs.md muc 8.3/8.4.

export const DT_RULES = {
  // --- Bang quyet dinh 1: phu thu di chuyen T1 (BR-04/BR-05) ---
  'TC-T1-M6-003': {
    data: 'Hinh thuc: Tai nha | Dich vu: Tam | Khoang cach: 0 km',
    expected: 'Phu thu di chuyen = 0 VND. Do 0 km < 5 km nen khong phat sinh phi di chuyen.',
  },
  'TC-T1-M6-004': {
    data: 'Hinh thuc: Tai nha | Dich vu: Tam | Khoang cach: 2 km',
    expected: 'Phu thu di chuyen = 0 VND. Do 2 km < 5 km nen khong phat sinh phi di chuyen.',
  },
  'TC-T1-M6-005': {
    data: 'Hinh thuc: Tai nha | Dich vu: Tam | Khoang cach: 5 km',
    expected: 'Phu thu di chuyen = 0 VND. 5 km la bien cua vung mien phi (max(0, 5 - 5) x 8.000 = 0).',
  },
  'TC-T1-M6-006': {
    data: 'Hinh thuc: Tai nha | Dich vu: Tam | Khoang cach: 6 km',
    expected: 'Phu thu di chuyen = 8.000 VND = (6 - 5) x 8.000. Dung cong thuc max(0, km - 5) x 8.000.',
  },
  'TC-T1-M6-007': {
    data: 'Hinh thuc: Tai nha | Dich vu: Tam | Khoang cach: 7 km',
    expected: 'Phu thu di chuyen = 16.000 VND = (7 - 5) x 8.000.',
  },
  'TC-T1-M6-008': {
    data: 'Hinh thuc: Tai nha | Dich vu: Tam | Khoang cach: 10 km',
    expected: 'Phu thu di chuyen = 40.000 VND = (10 - 5) x 8.000.',
  },
  'TC-T1-M6-009': {
    data: 'Hinh thuc: Tai nha | Dich vu: Tam | Khoang cach: 15 km',
    expected: 'Phu thu di chuyen = 80.000 VND = (15 - 5) x 8.000. 15 km van con hien thi con so.',
  },
  'TC-T1-M6-010': {
    data: 'Hinh thuc: Tai nha | Dich vu: Tam | Khoang cach: 20 km',
    expected: 'Khong hien thi con so phu thu. Hien thi thong bao Lien he bao gia rieng theo lo trinh (FR-M6-06).',
  },
  // --- Bang quyet dinh 2: phu thu goi tai nha T1 (BR-06) ---
  'TC-T1-M6-011': {
    data: 'Goi: Tam tai nha | Khoang cach: 5 km',
    expected: 'Phu thu co dinh = 50.000 VND cong vao gia goi Tam.',
  },
  'TC-T1-M6-012': {
    data: 'Goi: Cao tai nha | Khoang cach: 5 km',
    expected: 'Phu thu co dinh = 80.000 VND cong vao gia goi Cao.',
  },
  'TC-T1-M6-013': {
    data: 'Goi: Combo Tam + Cao tai nha | Khoang cach: 5 km',
    expected: 'Phu thu co dinh = 100.000 VND cong vao gia goi Combo Tam + Cao.',
  },
  'TC-T1-M6-014': {
    data: 'Goi: Tam tai nha | Khoang cach: 7 km',
    expected: 'Tong tien = gia goi Tam + 50.000 VND phu thu co dinh + 16.000 VND phu thu di chuyen. Tong duoc tinh dung bang cong.',
  },
  // --- Bang quyet dinh 3: gia theo loai x bac x dich vu ---
  'TC-T1-M3-002': {
    data: 'Loai: Cho | Bac: 5-10 kg | Dich vu: Combo Tam + Ve sinh',
    expected: 'Gia = 375.000 VND, khop bang gia chinh.',
  },
  'TC-T1-M3-003': {
    data: 'Loai: Meo | Bac: 5-10 kg | Dich vu: Combo Tam + Ve sinh',
    expected: 'Gia = 405.000 VND, KHAC 375.000 VND cua Cho cung bac (T1 phan biet gia theo loai).',
  },
  'TC-T2-M3-002': {
    data: 'Loai: Cho | Bac: >3-6 kg | Dich vu: Combo Tam Ve Sinh',
    expected: 'Gia = 200.000 VND, khop bang gia chinh.',
  },
  'TC-T2-M3-003': {
    data: 'Loai: Meo | Bac: >3-6 kg | Dich vu: Combo Tam Ve Sinh',
    expected: 'Gia = 200.000 VND, BANG gia cua Cho cung bac vi T2 cong bo mot bang gia dung chung cho Ca Meo.',
  },
  'TC-T3-M3-002': {
    data: 'Loai: Cho | Dich vu: Dog Bath 20-50lbs',
    expected: 'Gia = $65, khop bang gia cua T3.',
  },
  'TC-T3-M3-003': {
    data: 'Loai: Meo | Dich vu: Cat Bath',
    expected: 'Gia = $60, tach rieng nhom Meo so voi nhom Cho trong bang gia cua T3.',
  },
  // --- Bang quyet dinh 4: dich vu bao gia rieng T2 (BR-07) ---
  'TC-T2-M3-008': {
    data: '6 dich vu bao gia rieng: Go roi, Tay o, Tam trang, Xa duong, Nhuom hinh lon, Nhuom tao hinh co the',
    expected: 'Khong dich vu nao hien thi mot con so don le. Gom Go roi / Tay o / Tam trang / Xa duong hien thi khoang 50.000-500.000 VND; Nhuom hinh lon / Nhuom tao hinh co the hien thi tu thiet ke.',
  },
  // --- Bang quyet dinh 5: chinh sach huy / doi lich ---
  'TC-T1-M5-005': {
    data: 'T1 | Huy truoc khi can nang dat muc mien phi',
    expected: 'Noi dung huy lich neu muc mien phi (mien phi).',
  },
  'TC-T1-M5-004': {
    data: 'T1 | Huy sau muc mien phi',
    expected: 'Noi dung neu ro thoi gian va phi ap dung (vi du: thong bao truoc 4 gio, phi 50% cho lich tai nha huy trong 4 gio cuoi).',
  },
  'TC-T2-M5-004': {
    data: 'T2 | Huy truoc thoi han | Co thong bao truoc',
    expected: 'Noi dung neu ro hoan coc cho truong hop huy truoc thoi han va da thong bao truoc.',
  },
  'TC-T2-M5-005': {
    data: 'T2 | Huy muon hoac khong thong bao truoc',
    expected: 'Noi dung neu ro khong hoan coc cho truong hop huy muon hoac khong thong bao truoc.',
  },
};
