// Rules chung cho cac ca kiem thu: bo sung Pre-condition, Steps, Test Data, Expected Result.
// Nguon: docs/requirements.csv (acceptance_criteria), docs/srs.md, docs/design/*.
import { SYSTEM_LABEL, SYSTEM_URL, FLOW, MODULE_NAME, PHONE_VALID } from './tc-spec-data.mjs';

export const COMMON_RULES = {
  // ===== M1 - Truy cap, dieu huong, thong tin co ban =====
  'TC-T1-M1-001': { steps: ['Mo trang chu', 'Kiem tra ma HTTP va tieu de', 'Kiem tra thanh dieu huong chinh'], expected: 'HTTP 200; khong loi console nghiem trong; trang hien thi tieu de va thanh dieu huong chinh.', data: 'URL: ' + SYSTEM_URL.T1 },
  'TC-T2-M1-001': { steps: ['Mo trang chu', 'Kiem tra ma HTTP va tieu de', 'Kiem tra thanh dieu huong chinh'], expected: 'HTTP 200; khong loi console nghiem trong; trang hien thi tieu de va thanh dieu huong chinh.', data: 'URL: ' + SYSTEM_URL.T2 },
  'TC-T3-M1-001': { steps: ['Mo trang chu', 'Kiem tra ma HTTP va tieu de', 'Kiem tra thanh dieu huong chinh'], expected: 'HTTP 200; khong loi console nghiem trong; trang hien thi tieu de va thanh dieu huong chinh.', data: 'URL: ' + SYSTEM_URL.T3 },
  'TC-T1-M1-002': { steps: ['Lay danh sach link trong menu', 'Mo tung link', 'Kiem tra ma HTTP va noi dung trang'], expected: 'Tat ca link menu tra HTTP 200 va mo dung trang con.', data: 'Tat ca muc menu chinh' },
  'TC-T2-M1-002': { steps: ['Lay danh sach link trong menu', 'Mo tung link', 'Kiem tra ma HTTP va noi dung trang'], expected: 'Tat ca link menu tra HTTP 200 va mo dung trang con.', data: 'Tat ca muc menu chinh' },
  'TC-T3-M1-002': { steps: ['Lay danh sach link trong menu', 'Mo tung link', 'Kiem tra ma HTTP va noi dung trang'], expected: 'Tat ca link menu tra HTTP 200 va mo dung trang con.', data: 'Tat ca muc menu chinh' },
  'TC-T1-M1-003': { steps: ['Mo trang chu', 'Tim khoi thong tin lien he', 'So sanh gio mo cua giua header va footer'], expected: 'Cac truong dia chi, dien thoai, email, gio mo cua deu xuat hien; dien thoai dung dinh dang so; gio mo cua khop giua header va footer.', data: 'Khong can nhap du lieu' },
  'TC-T2-M1-003': { steps: ['Mo trang chu', 'Tim khoi thong tin lien he', 'So sanh gio mo cua giua header va footer'], expected: 'Cac truong dia chi, dien thoai, email, gio mo cua deu xuat hien; dien thoai dung dinh dang so; gio mo cua khop giua header va footer.', data: 'Khong can nhap du lieu' },
  'TC-T3-M1-003': { steps: ['Mo trang chu', 'Tim khoi thong tin lien he', 'So sanh gio mo cua giua header va footer'], expected: 'Cac truong dia chi, dien thoai, email, gio mo cua deu xuat hien; dien thoai dung dinh dang so; gio mo cua khop giua header va footer.', data: 'Khong can nhap du lieu' },
  'TC-T1-M1-004': { steps: ['Thu thap link trong menu va footer', 'Mo tat ca link', 'Ghi nhung link tra ve 404'], expected: '0 link 404 trong menu va footer.', data: 'Tat ca link menu + footer' },
  'TC-T2-M1-004': { steps: ['Thu thap link trong menu va footer', 'Mo tat ca link', 'Ghi nhung link tra ve 404'], expected: '0 link 404 trong menu va footer.', data: 'Tat ca link menu + footer' },
  'TC-T3-M1-004': { steps: ['Thu thap link trong menu va footer', 'Mo tat ca link', 'Ghi nhung link tra ve 404'], expected: '0 link 404 trong menu va footer.', data: 'Tat ca link menu + footer' },
  'TC-T3-M1-007': { steps: ['Mo trang chu', 'Tim link ngoai trong noi dung', 'Mo link ngoai'], expected: 'Link ngoai mo o tab moi, khong thay the tab hien tai.', data: 'Cac link ngoai trong trang chu' },
  'TC-T1-M1-005': { steps: ['Dat khung nhin 360 x 740', 'Mo trang chu', 'Kiem tra chi ngang cua trang'], expected: 'Trang khong co cuon ngang o kich thuoc 360px.', data: 'Viewport 360 x 740' },
  'TC-T2-M1-005': { steps: ['Dat khung nhin 360 x 740', 'Mo trang chu', 'Kiem tra chi ngang cua trang'], expected: 'Trang khong co cuon ngang o kich thuoc 360px.', data: 'Viewport 360 x 740' },
  'TC-T3-M1-005': { steps: ['Dat khung nhin 360 x 740', 'Mo trang chu', 'Kiem tra chi ngang cua trang'], expected: 'Trang khong co cuon ngang o kich thuoc 360px.', data: 'Viewport 360 x 740' },
  'TC-T1-M1-006': { steps: ['Mo mot duong dan khong ton tai', 'Quan sat trang ket qua', 'Kiem tra noi dung loi'], expected: 'Hien thi trang loi than thien, khong lo stack trace hay duong dan noi bo.', data: 'URL: ' + SYSTEM_URL.T1 + '/khong-ton-tai-404' },
  'TC-T2-M1-006': { steps: ['Mo mot duong dan khong ton tai', 'Quan sat trang ket qua', 'Kiem tra noi dung loi'], expected: 'Hien thi trang loi than thien, khong lo stack trace hay duong dan noi bo.', data: 'URL: ' + SYSTEM_URL.T2 + '/khong-ton-tai-404' },
  'TC-T3-M1-006': { steps: ['Mo mot duong dan khong ton tai', 'Quan sat trang ket qua', 'Kiem tra noi dung loi'], expected: 'Hien thi trang loi than thien, khong lo stack trace hay duong dan noi bo.', data: 'URL: ' + SYSTEM_URL.T3 + 'khong-ton-tai-404' },
};
