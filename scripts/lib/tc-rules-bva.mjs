// Rules BVA cho cac ca kiem thu bien can nang.
// Khoa du lieu: docs/reference/pricing-baseline.csv, docs/design/test-design-techniques.md

const T1_BANDS = {
  '2.9': ['Cho mini < 3kg', '130.000'],
  '3': ['Cho nho 3-5kg', '265.000'],
  '3.1': ['Cho nho 3-5kg', '265.000'],
  '5': ['Cho vua 5-10kg', '375.000'],
  '5.1': ['Cho vua 5-10kg', '375.000'],
  '9.9': ['Cho vua 5-10kg', '375.000'],
  '10': ['Cho lon 10-15kg', '460.000'],
  '10.1': ['Cho lon 10-15kg', '460.000'],
  '15': ['Cho rat lon 15-20kg', '550.000'],
  '20': ['Cho dai 20-25kg', '640.000'],
  '25': ['Cho sieu dai 25-30kg', '725.000'],
  '30.1': ['Cho tren 30kg', 'Lien he bao gia rieng'],
};

const T2_BANDS = {
  '2.9': ['<3kg', '120.000'],
  '3': ['>3-6kg', '200.000'],
  '3.1': ['>3-6kg', '200.000'],
  '6': ['>3-6kg', '200.000'],
  '6.1': ['>6-10kg', '300.000'],
  '10': ['>6-10kg', '300.000'],
  '10.1': ['>10-20kg', '400.000'],
  '20': ['>10-20kg', '400.000'],
  '20.1': ['>20-30kg', '500.000'],
  '30': ['>20-30kg', '500.000'],
  '30.1': ['>30-40kg', '600.000'],
  '40': ['>30-40kg', '600.000'],
  '40.1': ['>40kg', '700.000'],
};

const T3_BANDS = {
  '19': ['Dog Bath 0-20lbs', '$52'],
  '20': ['Dog Bath 0-20lbs', '$52'],
  '21': ['Dog Bath 20-50lbs', '$65'],
  '60': ['Dog Full Groom 41-60lbs', '$102'],
  '61': ['Dog Full Groom 61-78lbs', '$121'],
  '77': ['Dog Full Groom 61-78lbs', '$121'],
  '78': ['Dog Full Groom 61-78lbs', '$121'],
  '79': ['Dog Full Groom 79-90lbs', '$136'],
  '91': ['Dog Full Groom 91-100+ lbs', '$175'],
};

function t1Bva(weight, band, price, id) {
  return {
    [id]: {
      data: 'Loai: Cho | Dich vu: Combo Tam + Ve sinh | Can nang: ' + weight + ' kg',
      expected: 'Gia hien thi dung o bac ' + band + ' la ' + price + ' VND; gia khong bi lech sang bac ke bia.',
    },
  };
}

function t2Bva(weight, band, price, id) {
  return {
    [id]: {
      data: 'Loai: Cho | Dich vu: Combo Tam Ve Sinh | Can nang: ' + weight + ' kg',
      expected: 'Gia hien thi dung o bac ' + band + ' la ' + price + ' VND; gia khong bi lech sang bac ke bia.',
    },
  };
}

function t3Bva(weight, band, price, id) {
  return {
    [id]: {
      data: 'Loai: Cho | Dich vu: ' + band + ' | Can nang: ' + weight + ' lbs',
      expected: 'Gia hien thi dung o nhom ' + band + ' la ' + price + '; gia khong bi lech sang nhom ke bia.',
    },
  };
}

export const BVA_RULES = {
  ...t1Bva('2.9', T1_BANDS['2.9'][0], T1_BANDS['2.9'][1], 'TC-T1-M3-007'),
  ...t1Bva('3', T1_BANDS['3'][0], T1_BANDS['3'][1], 'TC-T1-M3-008'),
  ...t1Bva('3.1', T1_BANDS['3.1'][0], T1_BANDS['3.1'][1], 'TC-T1-M3-009'),
  ...t1Bva('5', T1_BANDS['5'][0], T1_BANDS['5'][1], 'TC-T1-M3-010'),
  ...t1Bva('5.1', T1_BANDS['5.1'][0], T1_BANDS['5.1'][1], 'TC-T1-M3-011'),
  ...t1Bva('9.9', T1_BANDS['9.9'][0], T1_BANDS['9.9'][1], 'TC-T1-M3-012'),
  ...t1Bva('10', T1_BANDS['10'][0], T1_BANDS['10'][1], 'TC-T1-M3-013'),
  ...t1Bva('10.1', T1_BANDS['10.1'][0], T1_BANDS['10.1'][1], 'TC-T1-M3-014'),
  ...t1Bva('15', T1_BANDS['15'][0], T1_BANDS['15'][1], 'TC-T1-M3-015'),
  ...t1Bva('20', T1_BANDS['20'][0], T1_BANDS['20'][1], 'TC-T1-M3-016'),
  ...t1Bva('25', T1_BANDS['25'][0], T1_BANDS['25'][1], 'TC-T1-M3-017'),
  ...t1Bva('30.1', T1_BANDS['30.1'][0], T1_BANDS['30.1'][1], 'TC-T1-M3-018'),

  ...t2Bva('2.9', T2_BANDS['2.9'][0], T2_BANDS['2.9'][1], 'TC-T2-M3-012'),
  ...t2Bva('3', T2_BANDS['3'][0], T2_BANDS['3'][1], 'TC-T2-M3-013'),
  ...t2Bva('3.1', T2_BANDS['3.1'][0], T2_BANDS['3.1'][1], 'TC-T2-M3-014'),
  ...t2Bva('6', T2_BANDS['6'][0], T2_BANDS['6'][1], 'TC-T2-M3-015'),
  ...t2Bva('6.1', T2_BANDS['6.1'][0], T2_BANDS['6.1'][1], 'TC-T2-M3-016'),
  ...t2Bva('10', T2_BANDS['10'][0], T2_BANDS['10'][1], 'TC-T2-M3-017'),
  ...t2Bva('10.1', T2_BANDS['10.1'][0], T2_BANDS['10.1'][1], 'TC-T2-M3-018'),
  ...t2Bva('20', T2_BANDS['20'][0], T2_BANDS['20'][1], 'TC-T2-M3-019'),
  ...t2Bva('20.1', T2_BANDS['20.1'][0], T2_BANDS['20.1'][1], 'TC-T2-M3-020'),
  ...t2Bva('30', T2_BANDS['30'][0], T2_BANDS['30'][1], 'TC-T2-M3-021'),
  ...t2Bva('30.1', T2_BANDS['30.1'][0], T2_BANDS['30.1'][1], 'TC-T2-M3-022'),
  ...t2Bva('40', T2_BANDS['40'][0], T2_BANDS['40'][1], 'TC-T2-M3-023'),
  ...t2Bva('40.1', T2_BANDS['40.1'][0], T2_BANDS['40.1'][1], 'TC-T2-M3-024'),

  ...t3Bva('19', T3_BANDS['19'][0], T3_BANDS['19'][1], 'TC-T3-M3-006'),
  ...t3Bva('20', T3_BANDS['20'][0], T3_BANDS['20'][1], 'TC-T3-M3-007'),
  ...t3Bva('21', T3_BANDS['21'][0], T3_BANDS['21'][1], 'TC-T3-M3-008'),
  ...t3Bva('60', T3_BANDS['60'][0], T3_BANDS['60'][1], 'TC-T3-M3-009'),
  ...t3Bva('61', T3_BANDS['61'][0], T3_BANDS['61'][1], 'TC-T3-M3-010'),
  ...t3Bva('77', T3_BANDS['77'][0], T3_BANDS['77'][1], 'TC-T3-M3-011'),
  ...t3Bva('78', T3_BANDS['78'][0], T3_BANDS['78'][1], 'TC-T3-M3-012'),
  ...t3Bva('79', T3_BANDS['79'][0], T3_BANDS['79'][1], 'TC-T3-M3-013'),
  ...t3Bva('91', T3_BANDS['91'][0], T3_BANDS['91'][1], 'TC-T3-M3-014'),
};
