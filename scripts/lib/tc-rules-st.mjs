// Rules chuyen trang thai (State Transition) cho cac ca kiem thu.
// Nguon: docs/design/state-transition.md (wizard T1 W0..W7, wizard T2 S0..S5, drawer T3 B0..B5, FAQ T1 Q0..Q3).

export const ST_RULES = {
  'TC-T1-M4-004': {
    data: 'Trang thai W0 (mo modal) | khong chon loai',
    expected: 'Khong the chuyen W0 sang W2/W3/W7. Nut Tiep tuc bi khoa va khong co buoc duoc bo qua.',
  },
  'TC-T1-M4-005': {
    data: 'Trang thai W1 (da chon loai) | khong chon can nang',
    expected: 'Khong the chuyen W1 sang W3/W7. Nut Tiep tuc bi khoa.',
  },
  'TC-T1-M4-009': {
    data: 'Trang thai W1 | bam Tuoc / next de bo qua buoc 1',
    expected: 'Buoc chon can nang khong mo duoc; nguoi dung bi chan o buoc hien tai va duoc thong bao buoc con thieu.',
  },
  'TC-T1-M4-010': {
    data: 'Trang thai W2 | bam next de nhay thang sang buoc xac nhan',
    expected: 'Buoc xac nhan khong mo duoc; nguoi dung bi chan va duoc thong bao phai chon can nang truoc.',
  },
  'TC-T1-M4-011': {
    data: 'Trang thai W3 -> quay lai W2 -> tiep tuc',
    expected: 'Chuyen trang thai W3 -> W2 -> W3 la hop le. Cac lua chon da chon duoc giu nguyen khi quay lai va tiep tuc.',
  },
  'TC-T1-M4-012': {
    data: 'Trang thai W3 -> quay lai W0 | doi loai',
    expected: 'Quay ve buoc dau duoc. Nguoi dung doi duoc loai va tien tuc van hop le.',
  },
  'TC-T2-M4-013': {
    data: 'Trang thai S0 (chua chon loai) | bam Tiep tuc',
    expected: 'Nut Tiep tuc bi khoa. Khong co duong chuyen S0 sang S2/S3/S4.',
  },
  'TC-T2-M4-014': {
    data: 'Trang thai S1 (da chon loai) | khong chon bac can nang',
    expected: 'Nut Tiep tuc bi khoa. Khong co duong chuyen S1 sang S3/S4.',
  },
  'TC-T2-M4-015': {
    data: 'Trang thai S2 (da chon bac can nang) | bam Tiep tuc de den buoc xac nhan',
    expected: 'Buoc chon dich vu / xac nhan khong mo duoc; nguoi dung bi chan va duoc thong bao phai chon dich vu truoc.',
  },
  'TC-T2-M4-016': {
    data: 'Trang thai S3 (da chon dich vu) | quay lai S2 -> tiep tuc',
    expected: 'Chuyen trang thai S3 -> S2 -> S3 la hop le. Loai va bac can nang da chon duoc giu nguyen.',
  },
  'TC-T2-M4-017': {
    data: 'Trang thai S3 -> quay lai S0 | doi loai',
    expected: 'Quay ve buoc dau duoc. Nguoi dung doi duoc loai va tien tuc van hop le.',
  },
  'TC-T3-M4-010': {
    data: 'Drawer T3 | xoa het ky tu trong o so dien thoai',
    expected: 'Nut Login quay ve trang thai khoa (disabled) sau khi xoa het ky tu.',
  },
  'TC-T3-M4-011': {
    data: 'Drawer T3 | nhap so dien thoai 10 chu so hop le -> bam Login',
    expected: 'Nut Login duoc bat va dan den man hinh tra cuu khach hang co ho so.',
  },
  'TC-T3-M4-014': {
    data: 'Danh muc dich vu T3 | bam next de nhay thang sang buoc xac nhan',
    expected: 'Buoc xac nhan khong mo duoc; nguoi dung bi chan va duoc thong bao phai chon dich vu truoc.',
  },
  'TC-T3-M4-015': {
    data: 'Danh muc T3 -> quay lai nhom truoc -> tiep tuc',
    expected: 'Chuyen trang thai quay lai va tiep tuc la hop le. Lua chon da chon duoc giu nguyen.',
  },
  'TC-T1-M7-003': {
    data: 'Cac muc FAQ T1: Q0 tat ca dong; Q1 mo 1 muc; Q2 mo >= 2 muc; Q3 dong muc dang mo',
    expected: 'Q1: muc duoc mo dung. Q2: nhieu muc mo dong thoi ma khong dong lan nhau. Q3: muc mo dong lai va bieu tuong quay ve trang thai dong. Bieu tuong doi theo trang thai.',
  },
};
