// Du lieu mau cho trinh bay chi tiet ca kiem thu (Pre-condition / Steps / Test Data / Expected Result).
// Chi dung dau nhay don de tranh loi tool.

export const SYSTEM_LABEL = {
  T1: 'T1 Pet NGON (petngon.vn/vi)',
  T2: 'T2 Mat Pet Family (matpet.vn/spa)',
  T3: 'T3 Pretty Paws (groomore.com)',
  ALL: 'T1 + T2 + T3',
};

export const SYSTEM_URL = {
  T1: 'https://petngon.vn/vi',
  T2: 'https://matpet.vn/spa',
  T3: 'https://prettypawscatanddoggrooming.groomore.com/',
};

// Luu do wizard / drawer dung cho phan buoc
export const FLOW = {
  T1: 'Modal dat lich 4 buoc: W0 mo modal - W1 chon loai - W2 chon goi - W3 chon can nang - W4 chon ngay gio - W5 chon tai spa / tai nha - W6 (neu tai nha) nhap dia chi - W7 xac nhan',
  T2: 'Calculator 3 buoc: S0 chon loai - S1 chon bac can nang - S2 chon dich vu - S3 dien thong tin lien he - S4 da gui',
  T3: 'Luong Book Now 1 man hinh: mo drawer - nhap so dien thoai - chon quoc gia - bam nut Login - tra cuu khach hang co ho so',
};

export const MODULE_NAME = {
  M1: 'Truy cap, dieu huong, thong tin co ban',
  M2: 'Danh muc dich vu',
  M3: 'Bang gia theo can nang va tinh gia',
  M4: 'Form giu cho / dat lich',
  M5: 'Vai tro lich hanh va chinh sach',
  M6: 'Dich vu tai nha va phu thu di chuyen',
  M7: 'Tim kiem, ngon ngu, noi dung, lien ket',
  NFR: 'Yeu cau phi chuc nang',
};

export const PHONE_VALID = '0912345678';
export const PHONE_INVALID_ALPHA = '09abc12345';
export const PHONE_SHORT = '09123';
export const PHONE_LONG = '091234567890123';
export const XSS_PAYLOAD = '<script>alert(1)</script>';
