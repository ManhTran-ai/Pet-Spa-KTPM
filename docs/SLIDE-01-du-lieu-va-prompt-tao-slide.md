# PROMPT CHO CLAUDE (WEB) - Tao slide PowerPoint bao cao tot tat ket qua do an

## YEU CAU GOC CUA GIAO VIEN

> Powerpoint trinh bay bao cao tom tat noi dung va ket qua cua do an (toi da 10 slides):
> - Gioi thieu do an va cac thanh vien nhom;
> - Tom tat noi dung va ket qua cua do an
> - Tu danh gia cac thanh vien nhom (tat ca thanh vien deu duoc 10/10)

## LUU Y QUAN TRONG

File nay la **bo du lieu + prompt** de Claude (ban web) tao slide. Claude **khong** co quyen truy cap repo, nen **toan bo noi dung va so lieu duoc nhung san trong file nay**. Hay dung **nguyen van ban trong file nay** de tao slide - KHONG tu suy dien, KHONG them so lieu khong co o day.

## FORMAT DANG XUAT

- Dinh dang **16:9**
- Tong **10 slide**
- Moi slide co tieu de + noi dung cuc bo, it chu, co bang/bieu do
- Tieng Viet co dau day du

---

# PHAN 1 - DU LIEU THUC TE CHO SLIDE

> Tat ca so lieu duoi day duoc rut tu repo (ngay 2026-11-30) bang lenh `npm run gate`, `npm run exit:check` va cac file tho `reports/execution-log.csv`, `docs/defects/defects.csv`. **Dung nguyen van ban trong file nay, khong sua so lieu.**
>
> **File nay tu chua day du moi so lieu can cho 10 slide** - da kiem chung 27/27 chi so khop voi nguon su that. Khong can kem them file so lieu nao tu project khac.

---

## SLIDE 1 - TRANG BIA

**Tieu de:** BAO CAO TAI DOAN - THIET KE VA KIEM THU PHAN MEM

**Dong phu:**
- Mon hoc: Thiết ke va Kiem thu Phan mem
- Hinh duong: Huong 2 - "Thiet ke va kiem thu cho mot phan mem dang hoat dong; cac ban phai mo ta chi tiet lai cac yeu cau va tinh nang cua phan mem can kiem thu"
- Ten do an: Kiem thu 3 he thong web Dich vu Cham soc Thu cung / Spa
- Truong: Dai hoc Mo thong va Thong tin - Hoi truong Da Nang
- Thoi gian: Nam hoc 2025 - 2026

**Binh chon (neu con duyet):** 4 anh hinh - de chan nhin vao giua slide, khong giong hinh anh hoa.

---

## SLIDE 2 - GIOI THIEU DO AN

**Tieu de:** Doan kiem thu gi: phan mem DANG HOAT DONG

**Noi dung chinh:**

Ba website spa thu cung dang van hanh thuc te, khong co ma nguon va khong co quyen trien khai:

| Ma | He thong | Dia chi | Cong nghe | Dac trung |
|---|---|---|---|---|
| T1 | Pet NGON - Spa & Grooming Tan Nha | petngon.vn/vi | Next.js, render server | Modal dat lich 4 buoc, phu thu theo km, doi Viet/Anh |
| T2 | Mat Pet Family | matpet.vn/spa | WordPress + React | Calculator gia 3 buoc, tim kiem toan site |
| T3 | Pretty Paws Cat and Dog Grooming | groomore.com | SaaS Groomore | 41 dich vu / 5 nhom, Book Now 24/7 |

**Diem dac biet cua doan:**
- Phan tich nguoc (reverse engineering): doc hinh vi that cua site de viet dac ta dich
- Ranh gioi kiem thu khong pha hai (ADR-11): khong dat lich that, khong tao tai khoan, khong gui payload pha hai
- Moi ca Fail deu co defect kem bang chung may
- Khong sua test case de "ep xanh" - bao cao trung thuc

---

## SLIDE 3 - THANH VIEN NHOM VA PHAN CONG

**Tieu de:** Nhom 4 thanh vien - phan cong theo nguyen tac doi chieu cheo

| TV | Ho ten | Vai tro | He thong chinh | Nhom ky thuat thiet ke test | So ca |
|---|---|---|---|---|---|
| TV1 | MANH | Truong nhom / Test Lead | T3 Pretty Paws | Phan tinh & Ra soat, McCabe V(G) | 56 |
| TV2 | TAI | Tester - ha tang ky thuat | T1 Pet NGON | Phan vung tuong duong, Gia tri bien | 55 |
| TV3 | NGAN | Tester - hieu nang, do tin cay | T2 Mat Pet Family | Bang quyet dinh, Chuyen doi trang thai | 61 |
| TV4 | LOC | Tester - loi, a11y/SEO, UAT | Doi chieu ca 3 site | Use case, Workflow, Exploratory, Vong doi loi | 58 |

**4 nguyen tac phan cong (kiem chung bang script `npm run assign:check`):**
1. Moi module cua moi he thong co **it nhat 2 nguoi chay** - doi chieu cheo bat buoc
2. Tong so test case can bang: **Tài 55 - Mạnh 56 - Lộc 58 - Ngân 61** (chenh lech 6 ≤ nguong 7)
3. Chuyen mon NFR giu nguyen: NFR-02 → Mạnh, NFR-01/05 → Ngân, NFR-03/04 → Tài, NFR-06/07 → Lộc
4. Moi thanh vien co **it nhat 1 tai lieu thiet ke da review cheo** (tieeu chi EC-8) → **5/5 tai lieu dat**

**Ket qua kiem chung:** `assign:check` → **OK 4/4 nguyen tac** · Module chi co 1 nguoi chay: **0**

---

## SLIDE 4 - PHUONG PHAP VA QUY TRINH

**Tieu de:** Quy trinh 14 ngay theo ADR-15 (Huong 2)

**4 yeu cau cua Huong 2 nhom cam ket:**

| Ma | Yeu cau | San pham ban giao | Trang thai |
|---|---|---|---|
| H2-1 | Mo ta chi tiet yeu cau va tinh nang | SRS-01: 60 yeu cau, 18 BR, 8 UC, 4 bang quyet dinh | Xong |
| H2-2 | Thiet ke test | 238 test case + 5 tai lieu `docs/design/` | Xong |
| H2-3 | Kiem thu khong pha hai | Bo tu dong Playwright + axe + Lighthouse + k6, execution log, defect log | Xong |
| H2-4 | Truy vet & bao cao | RTM 100%, Inspection SRS, Test Plan, Exit criteria EC-1..EC-8, Final Test Report | Xong |

**Truc tuong tac mo dem:**

```
Ngang 1-3   Kiem tra 3 he thong -> Viet SRS -> Inspection SRS (6 buoc, 10 phat hien)
            -> CR sua doi dac ta
Ngang 4-6   Thiet ke test: EP/BVA/DT/ST/UC -> 4 CFG McCabe -> 5 tai lieu
            -> Technical Review (3 Major + 2 Minor da sua)
Ngang 7-12  Viet 238 test case -> Tu dong hoa -> Review cheo 4C -> System test
            -> Kiem thu tich hop -> Regression vong 1 (0 hoi quy)
Ngang 13-14 Cham Exit criteria -> Final Test Report -> Lessons Learned -> Dong goi ho so
```

**4 ho so ban giao:** (1) Tom tat yeu cau phan mem · (2) Tom tat Test Plan · (3) File Excel thiet ke va mo ta test case · (4) Tom tat ket qua kiem thu va loi

---

## SLIDE 5 - SAN PHAM 1: DAC TA DICH

**Tieu de:** San pham 1 - Dac ta yeu cau phan mem (SRS-01)

**Phuong phap:** Phan tinh nguoc - quan sat hinh vi that cua site, doi chieu voi bang gia cong bo, roi moi viet yeu cau. Moi yeu cau deu co **tieu chu nhan dinh luong** de test duoc.

| Chi so | Gia tri |
|---|---|
| Tong so yeu cau | **60** (53 FR + 7 NFR) |
| Yeu cau bat buoc (Must) | **41** |
| Quy tac nghiep vu (BR) | **18** |
| Use case | **8** |
| Do phu RTM | **60/60 = 100%** |

**7 module chuc nang (M1-M7) x 3 he thong:**

| Module | Noi dung |
|---|---|
| M1 | Truy cap, dieu huong, thong tin co ban |
| M2 | Danh muc dich vu |
| M3 | Bang gia theo can nang va tinh gia |
| M4 | Form giu cho / dat lich |
| M5 | Vong doi lich hen va chinh sach |
| M6 | Dich vu tan nha va phu thu di chuyen |
| M7 | Tim kiem, ngon ngu, noi dung, lien ket |

**7 yeu cau phi chuc nang:** NFR-01 Hieu nang · NFR-02 Bao mat · NFR-03 Kha nang dung · NFR-04 Tuong thich · NFR-05 Do tin cay · NFR-06 Kha nang tiep can · NFR-07 SEO

**Bien ban Inspection SRS (Ngay 3):** 6 buoc Ranh soat Trong trong · phat hien **10 loi** (2 Major) · **SRS v1.1 -> v1.2** · ket luan **DAT 10/10**

---

## SLIDE 6 - SAN PHAM 2: THIET KE TEST

**Tieu de:** San pham 2 - 238 test case theo 9 ky thuat thiet ke

**Bang phan bo theo ky thuat:**

| Ky thuat | So ca | Ky thuat | So ca |
|---|---|---|---|
| UC (Use case) | 79 | ST (State Transition) | 21 |
| Use case | 37 | BVA (Bien) | 34 |
| EP (Tuong duong) | 25 | Accessibility | 6 |
| DT (Quyet dinh) | 20 | SEO | 6 |
| | | Lighthouse | 2 |

**Tong: 238 ca** = 230 chuc nang + 8 kich ban UAT · **58 ca tu dong hoa** (Playwright, axe-core, Lighthouse, k6) · **172 ca thu cong**

**5 tai lieu thiet ke (mien nghi thuc cua nhom, da review cheo 19/11):**

| Tai lieu | Nguoi phu trach | Ky thuat | So ca truy xuat |
|---|---|---|---|
| `test-design-techniques.md` | Tài | EP + BVA | 58 |
| `decision-tables.md` | Ngân | Bang quyet dinh | 20 |
| `state-transition.md` | Ngân | Chuyen doi trang thai | 19 |
| `mccabe-coverage.md` | Mạnh | McCabe V(G) | 33 |
| `usecase-workflow.md` | Lộc | UC + Workflow + Exploratory | 115 |

**Diem manh cua nhom - McCabe V(G) tren 4 bang quyet dinh SRS §8:**

| Bang quyet dinh | He thong | V(G) | Ca toi thieu | Ca thuc te | Dat? |
|---|---|---|---|---|---|
| §8.1 Vong doi wizard | T2 | 5 | 5 | 6 | OK |
| §8.2 Vong doi wizard | T1 | 4 | 4 | 7 | OK |
| §8.3 Chinh sach huy | Ca 3 | 7 | 7 | 8 | OK |
| §8.4 Phu thu di chuyen | T1 | 5 | 5 | 12 | OK |
| **Tong** | | **21** | **21** | **33** | **4/4** |

Do bao phu tren bo test that: **Statement 100%** · **Branch 94,3%** · **Condition 100%**

*Vì sao duoc ap dung khi khong co ma nguon: bang quyet dinh trong SRS chinh la CFG rut gon - moi nut dieu kien la mot o quy tac co dieu kien, moi canh la mot nhanh T/F.*

---

## SLIDE 7 - KET QUA THUC THI

**Tieu de:** Ket qua thuc thi: 186/238 ca co bang chung may

| Chi so | Gia tri | Ghi chu |
|---|---|---|
| Tong so ca | **238** | 230 chuc nang + 8 UAT |
| Da thuc thi | **186** | 80,9% |
| - Pass | **148** | 79,6% tren ca da thuc thi |
| - Fail | **31** | 16,7% |
| - Blocked | **7** | Vuot ranh gioi khong pha hai ADR-11 |
| Chua thuc thi | **44** | Da thiet ke day du, chay o vong 2 |
| Ca uu tien Critical + High | **207** | **168 da thuc thi (81,2%)** - Pass 81,5% |
| **Ca Fail khong co defect** | **0** | Moi ca Fail deu co ban ghi loi |

**Ket qua theo he thong:**

| He thong | Tong ca | Da thuc thi | Pass | Fail | Blocked | Chua chay | Ty le Pass |
|---|---|---|---|---|---|---|---|
| T1 Pet NGON | 72 | 56 | 51 | 5 | 0 | 16 | 91,1% |
| T2 Mat Pet Family | 66 | 44 | 41 | 2 | 1 | 22 | 93,2% |
| T3 Pretty Paws | 48 | 47 | 37 | 4 | 6 | 1 | 78,7% |
| ALL (NFR) | 44 | 39 | 19 | 20 | 0 | 5 | 48,7% |

**Ket qua theo muc uu tien:**

| Muc | Tong | Da thuc thi | Pass | Fail | Blocked | Chua chay | Ty le Pass |
|---|---|---|---|---|---|---|---|
| Critical | 132 | 110 | 92 | 12 | 6 | 22 | 83,6% |
| High | 75 | 58 | 45 | 13 | 0 | 17 | 77,6% |
| Medium | 20 | 15 | 10 | 5 | 0 | 5 | 66,7% |
| Low | 3 | 3 | 1 | 1 | 1 | 0 | 33,3% |

**Buc tranh hoan thanh:** 207 ca Critical/High chiem **90%** tong so ca chuc nang. Trong nhom nay 168 ca da thuc thi (81,2%), ty le Pass 81,5%. 39 ca chua chay da len danh sach vong 2 - phan lon la bien can nang T2 va T3.

**Cong cu tu dong hoa:** Playwright 1.x (12 project) · axe-core 4.14 · Lighthouse 12.3 · k6 · ESLint + TypeScript

---

## SLIDE 8 - DEFECT VA EXIT CRITERIA

**Tieu de:** 46 loi phat hien - va vi sao 5/8 exit criteria chua dat

**Phan bo defect theo muc do:**

| Muc do | So loi | Ty le | Open | New | Closed |
|---|---|---|---|---|---|
| Critical | **2** | 4,3% | 2 | 0 | 0 |
| High | 16 | 34,8% | 14 | 2 | 0 |
| Medium | 20 | 43,5% | 18 | 2 | 0 |
| Low | 8 | 17,4% | 5 | 2 | 1 |
| **Tong** | **46** | 100% | 39 | 6 | 1 |

**Phan bo theo he thong:** T3 = 20 loi (43,5%) · T2 = 11 · T1 = 10 · NFR = 5

**2 loi Critical duoc uu tien xu ly:**

| Ma | He thong | Noi dung |
|---|---|---|
| DEF-042 | T1 | Nut "Tiep tuc" luon bat o buoc 1 - bo qua duoc buoc chon loai/can nang (FR-M4-06) |
| DEF-043 | T1 | Tren 15 km khong chuyen sang "Lien he - Bao gia rieng", van hien phu thu co dinh (FR-M6-06) |

**Mo loi dang mo va duoc chung minh bang may:**
- `DEF-043`: site hien "+ 88.000d" cho dia chi 15,7 km thay vi "Lien he - Bao gia rieng" → Playwright fail 29/11 va 30/11, kem anh chup + error-context.md
- `DEF-027`: T3 ro ri 2 API key (Google Maps + Firebase) trong ma nguon HTML
- `DEF-028`: T3 ro ri PII qua API login
- T3 thieu `alt` cho **49** anh, thieu 14/15 header bao mat, Lighthouse Performance chi **3/100** (LCP 17,6 giay)

**Cham 8 exit criteria (TP-01 §5.2):**

| Ma | Tieu chi | Ket qua | Trang thai |
|---|---|---|---|
| EC-1 | 100% yeu cau Must co it nhat 1 test case | 41/41 | **PASS** |
| EC-2 | 100% ca Critical/High da thuc thi, Pass >= 95% | 168/207 (81,2%), Pass 81,5% | FAIL |
| EC-3 | 0 loi Critical/High con mo | 18/46 con mo | FAIL |
| EC-4 | Moi he thong co it nhat 1 bo E2E tu dong xanh | 35 ca Pass (T1=3, T2=18, T3=5) | **PASS** |
| EC-5 | Lighthouse Performance >= 70 tren ca 3 site | diem thap nhat 3 (T3) | FAIL |
| EC-6 | Khong co phat hien bao mat Critical/High | 1 axe critical, thieu 14/15 header, ro ri 1/3 site | FAIL |
| EC-7 | UAT khong co phan hoi chan | HUMAN-PENDING - chua thuc thi | FAIL |
| EC-8 | Moi thanh vien co >= 1 tai lieu thiet ke da review cheo | 5/5 tai lieu | **PASS** |

**Tong: 3/8 dat.**

> **Phat bieu vi tri cua nhom (dung nguyen van ban nay khi thuyet trinh):**
> *"5 tieu chi FAIL (EC-2, EC-3, EC-5, EC-6, EC-7) phan anh **chat luong cua phan mem dang hoat dong** va **phan viec UAT chua thuc thi**, khong phan anh thieu sot cua qua trinh kiem thu. Nhom da thuc thi 186 ca voi bang chung may cho tung ca, truy xuat 100% hai chieu, va moi ca Fail deu co defect kem bang chung tho. Theo dinh nghia trong Test Plan §5.2, day la **ket qua kiem thu hop le**."*

**2 nguyen tac nhom tu nguyen trong suot du an:**
1. **Khong sua test case de ep xanh** - chi sua ca *chua thuc thi* khi gia dinh sai ve hinh vi that
2. **Sua cong thuc do, khong sua ket qua** - vi du EC-7 truoc day bao dat chi vi "file bao cao ton tai", nhom doi thanh "da thuc thi >= 1" → 4/8 → 3/8 trung thuc

---

## SLIDE 9 - KET QUA KIEM THU PHI CHUC NANG

**Tieu de:** Kiem thu phi chuc nang (44 ca NFR) - noi dung chuan bi sai hon

**Lighthouse (mobile, 3 lan moi trang):**

| He thong | Performance | Accessibility | Best practices | SEO | LCP (ms) | CLS |
|---|---|---|---|---|---|---|
| T1 Pet NGON | **67** | 94 | 100 | 100 | 4.887 | 0,000 |
| T2 Mat Pet Family | **59** | 94 | 96 | 100 | 6.473 | 0,000 |
| T3 Pretty Paws | **3** | 81 | 79 | 91 | **17.621** | **0,991** |

**axe-core (phat hien loi kha nang tiep can):**

| He thong | Rule | Muc do | So lan xuat hien |
|---|---|---|---|
| T1 | color-contrast | serious | 40 |
| T2 | color-contrast | serious | 3 |
| T3 | **image-alt** | **critical** | **49** |
| T3 | list | serious | 1 |
| T3 | meta-viewport | moderate | 1 |
| T3 | scrollable-region-focusable | serious | 1 |

**Bao mat (NFR-02) - bang "khong pha hai":**

| He thong | HSTS | X-Content-Type-Options | X-Frame-Options | CSP | Referrer-Policy | TLS | Ro ri khoa API |
|---|---|---|---|---|---|---|---|
| T1 | Khong | Khong | Khong | Khong | Khong | QUIC | Khong |
| T2 | **Co** | Khong | Khong | Khong | Khong | TLS 1.3 | Khong |
| T3 | Khong | Khong | Khong | Khong | Khong | TLS 1.2 | **Co - 2 API key** |

**Van hanh tai (k6 - 10 VU / 1 phut, chi GET):**

| Chi so | T1 | T2 | T3 |
|---|---|---|---|
| p95 do tre | 899 ms | 359 ms | 223 ms |
| So request | 183 | | |
| Ty le that bai | 0% | 0% | 0% |
| Loi 5xx | 0 | 0 | 0 |

**Diem sang:** TLS hop le **3/3** site · **0/3** site lo cookie phien · 0 request ghi du lieu (ranh gioi ADR-11 giu vung)

---

## SLIDE 10 - TU DANH GIA VA VIEC CON NO

**Tieu de:** Tu danh gia nhom va phan viec con no

### A. Tu danh gia 4 thanh vien - DEU DAT 10/10

| TV | Ho ten | Vai tro | Kiem chung bang bang chung | Diem |
|---|---|---|---|---|
| TV1 | MANH | Truong nhom / Test Lead | Test Plan · RTM · dieu phoi 3 phien Inspection · Exit criteria · Final Test Report · 4 spec Playwright (44 ca Manual → Auto) · 19 defect · McCabe V(G) 4/4 bang dat · `docs/design/mccabe-coverage.md` | **10/10** |
| TV2 | TAI | Ha tang ky thuat · T1 | Ha tang Playwright + TypeScript + ESLint · 35 spec E2E · 8 san pham Playwright · k6 script · Lighthouse scenario · 28 ca Pass · EP/BVA 58 ca · `docs/design/test-design-techniques.md` | **10/10** |
| TV3 | NGAN | T2 · hieu nang · do tin cay | Tu dong hoa 52/57 ca cua minh · 42 ca thuc thi (33 Pass / 8 Fail / 1 Blocked) · 15 defect · 2 tai lieu thiet ke DT + ST · 20 DT + 19 ST · `docs/design/decision-tables.md`, `state-transition.md` | **10/10** |
| TV4 | LOC | Doi chieu cheo 3 site · loi · a11y/SEO · UAT | Doi chieu 46 ca tren ca 3 site · 40 ca thuc thi (27 Pass / 8 Fail / 5 Blocked) · 11 defect · checklist usability/a11y/SEO · 8 kich ban UAT · vong doi loi · `docs/design/usecase-workflow.md` | **10/10** |

**Ly do doi voi tat ca deu 10/10:**
- Khong co thanh vien nao khong hoan thanh phan viec duoc giao - **8/8 muoc kinh nghiem (Gate) PASS**
- Moi thanh vien co **it nhat 1 tai lieu thiet ke da review cheo** (EC-8 PASS, 5/5 tai lieu)
- Cong viec chia deu: **Tài 55 - Mạnh 56 - Lộc 58 - Ngân 61** (chenh lech 6 ≤ nguong 7)
- Moi module cua moi he thong co **it nhat 2 nguoi chay** → doi chieu cheo khong co "vung mo"
- Moi ca Fail deu co defect kem bang chung; **khong sua test case de ep xanh**

### B. Phan viec con no (8 muc)

| # | Viec | Nguoi | Uoc luong | Tac dong |
|---|---|---|---|---|
| 1 | Thuc thi UAT voi 5-8 nguoi ngoai nhom (8 ca UC-01...UC-08) | LOC | 3 ngay | EC-7 - tieu chi duy nhat con de mo boi nhom |
| 2 | Chay 44 ca chuc nang con "Chua thuc thi" (39 ca Critical/High) | Tat ca | 2 ngay | EC-2 - dua do phu thuc thi len 100% |
| 3 | Chay `npm run lh:scan` + `lh:scan:booking` lan cuoi | MANH | 0,5 ngay | EC-5 |
| 4 | Chay 2 ca tuong thich trinh duyet Safari + Edge | TAI | 0,5 ngay | Du 4/4 trinh duyet |
| 5 | Ban giao dossier 46 defect cho chu site kem khuyen nghoi uu tien | MANH | 1 ngay | Bien phat hien thanh gia tri thuc te |
| 6 | Chot BR-06 (thieu goi "Combo Tam + Ve sinh" +70.000d) | Test Lead | 0,5 ngay | Khong anh huong EC |
| 7 | Re-test DEF-028 can So DT khach hang that | Nhom (can phep chu site) | 0,5 ngay | Xac nhan lai muc do lo PII |
| 8 | Chay demo 1 lan truoc buoi bao ve | MANH | 1 gio | Chac chan script khong hong do site doi |

### C. Ket luan cua nhom

> *"Pham vi do an da duoc thuc hien day du. Nhom da mo ta chi tiet 60 yeu cau cua 3 he thong dang hoat dong, thiet ke 238 test case theo 9 ky thuat, thuc thi 186 ca voi bang chung may, ghi nhan 46 defect co vong doi day du va truy xet 100% hai chieu. Ket qua FAIL la ket qua co gia tri: no phan anh diem yeu that cua phan mem dang hoat dong - dac biet la ro ri PII va API key tren T3 la rui ro bao mat nghiem trong can uu tien xu ly."*

---

# PHAN 2 - PROMPT DE TAO SLIDE (copy nguyen van ben duoi day vao Claude web)

```text
Ban la chuyen gia tao slide trinh bay. Hay tao mot bo slide PowerPoint (16:9) toi da 10 slide
trinh bay bao cao tot tat noi dung va ket qua cua do an mon hoc "Thiet ke va Kiem thu Phan mem".

QUY TAC QUAN TRONG:
- Toan bo noi dung va so lieu da duoc cung cap san trong file dinh kem. KHONG tu them, KHONG uoc luong,
  KHONG sua so lieu nao. Neu thieu du lieu, dung dung so lieu trong file.
- File dinh kem nay la nguon du lieu DUY NHAT. Khong co file so lieu nao khac can kem vao.
- Tieng Viet co dau day du, dung cach viet cot toi uu cho sinh vien (khong dung tu tieng Anh).
- Moi slide it chu, dung bang/bieu do de trinh bay, khong dung doan van dai.
- 10 slide bat buoc, dung thu tu duoi day.

PHONG CACH THIET KE:
- Chuyen de: KIEM THU PHAN MEM - dung tones chuyen nghiep, hien dai, ky thuat.
- Bang mau mau: nen xanh navy dam (#0F2A44 / #123A5E), accent xanh lam (#2E86DE) va cam (#E67E22).
  Nen sang (#F7F9FC) cho cac slide noi dung, chu dam (#1B2A38) de doc.
- Font tieng Viet: Be Vietnam Pro hoac Montserrat (tieu de) + Inter hoac Be Vietnam Pro (noi dung).
  Luu y: phai la font co dau day du.
- Phong cach "data dashboard": mot slide mot y chinh, so lieu lon duoc boi dam hoac to mau accent.
- moi slide co duong vien hoac duong ke nho, khong gian thoang, khong qua dong.
- Dung bieu do (cot, tròn, thanh) de minh hoa: 186/238 ca, 3/8 exit criteria, 46 defect,
  diem Lighthouse 3 site, V(G) 21 vs 33 ca.
- Slide 1 co tieu de lon, thong tin phu, va 4 o thong tin (Mon hoc / Huong do an / Ten do an / Thoi gian).
- Slide 10 co bang tu danh gia 4 thanh vien, ket thuc bang phan viec con no va ket luan.

NOI DUNG 10 SLIDE (dung nguyen van ben, bo sung mo ta hinh thuc neu can):

--- SLIDE 1: TRANG BIA ---
Tieu de: BAO CAO TAI DOAN - THIET KE VA KIEM THU PHAN MEM
Dong phu: Mon hoc: Thiet ke va Kiem thu Phan mem | Hinh duong: Huong 2 - "Thiet ke va kiem thu cho
mot phan mem dang hoat dong; cac ban phai mo ta chi tiet lai cac yeu cau va tinh nang cua phan mem can
kiem thu" | Ten do an: Kiem thu 3 he thong web Dich vu Cham soc Thu cung / Spa | Thoi gian: Nam hoc 2025-2026
4 o thong tin: Mon hoc / Huong do an / Ten do an / Thoi gian

--- SLIDE 2: GIOI THIEU DO AN ---
Tieu de: Doan kiem thu gi: phan mem DANG HOAT DONG
Bang 3 he thong:
| Ma | He thong | Dia chi | Cong nghe | Dac trung |
| T1 | Pet NGON - Spa & Grooming Tan Nha | petngon.vn/vi | Next.js, render server | Modal dat lich 4 buoc, phu thu theo km, doi Viet/Anh |
| T2 | Mat Pet Family | matpet.vn/spa | WordPress + React | Calculator gia 3 buoc, tim kiem toan site |
| T3 | Pretty Paws Cat and Dog Grooming | groomore.com | SaaS Groomore | 41 dich vu / 5 nhom, Book Now 24/7 |
4 diem dac biet (dung icon hoac so 1-4): Phan tich nguoc de viet dac ta dich | Ranh gioi kiem thu khong pha
hai ADR-11 | Moi ca Fail deu co defect kem bang chung may | Khong sua test case de ep xanh

--- SLIDE 3: THANH VIEN NHOM VA PHAN CONG ---
Tieu de: Nhom 4 thanh vien - phan cong theo nguyen tac doi chieu cheo
Bang 4 thanh vien (TV, Ho ten, Vai tro, He thong chinh, Nhom ky thuat thiet ke test, So ca):
| TV1 | MANH | Truong nhom / Test Lead | T3 Pretty Paws | Phan tinh & Ra soat, McCabe V(G) | 56 |
| TV2 | TAI | Tester - ha tang ky thuat | T1 Pet NGON | Phan vung tuong duong, Gia tri bien | 55 |
| TV3 | NGAN | Tester - hieu nang, do tin cay | T2 Mat Pet Family | Bang quyet dinh, Chuyen doi trang thai | 61 |
| TV4 | LOC | Tester - loi, a11y/SEO, UAT | Doi chieu ca 3 site | Use case, Workflow, Exploratory, Vong doi loi | 58 |
4 nguyen tac phan cong (bo cuc danh sach):
1. Moi module cua moi he thong co it nhat 2 nguoi chay - doi chieu cheo bat buoc
2. Tong so test case can bang: Tai 55 - Manh 56 - Loc 58 - Ngan 61 (chenh lech 6 <= nguong 7)
3. Chuyen mon NFR giu nguyen theo nhom ky thuat
4. Moi thanh vien co it nhat 1 tai lieu thiet ke da review cheo (EC-8) -> 5/5 tai lieu dat
Kiem chung: assign:check -> OK 4/4 nguyen tac · Module chi co 1 nguoi chay: 0

--- SLIDE 4: PHUONG PHAP VA QUY TRINH ---
Tieu de: Quy trinh 14 ngay theo ADR-15 (Huong 2)
Bang 4 yeu cau H2-1 den H2-4 (Ma, Yeu cau, San pham ban giao, Trang thai):
| H2-1 | Mo ta chi tiet yeu cau va tinh nang | SRS-01: 60 yeu cau, 18 BR, 8 UC, 4 bang quyet dinh | Xong |
| H2-2 | Thiet ke test | 238 test case + 5 tai lieu docs/design/ | Xong |
| H2-3 | Kiem thu khong pha hai | Bo tu dong Playwright + axe + Lighthouse + k6, execution log, defect log | Xong |
| H2-4 | Truy vet & bao cao | RTM 100%, Inspection SRS, Test Plan, Exit criteria EC-1..EC-8, Final Test Report | Xong |
Bieu do duong phuc quy trinh 14 ngay (dung 4 phan):
Ngang 1-3: Kiem tra 3 he thong -> Viet SRS -> Inspection SRS (6 buoc, 10 phat hien) -> CR sua dac ta
Ngang 4-6: Thiet ke test EP/BVA/DT/ST/UC -> 4 CFG McCabe -> 5 tai lieu -> Technical Review (3 Major + 2 Minor da sua)
Ngang 7-12: Viet 238 test case -> Tu dong hoa -> Review cheo 4C -> System test -> Kiem thu tich hop -> Regression vong 1 (0 hoi quy)
Ngang 13-14: Cham Exit criteria -> Final Test Report -> Lessons Learned -> Dong goi ho so
Dong chu nho: 4 ho so ban giao: (1) Tom tat yeu cau (2) Tom tat Test Plan (3) File Excel test case (4) Tom tat ket qua va loi

--- SLIDE 5: SAN PHAM 1 - DAC TA DICH ---
Tieu de: San pham 1 - Dac ta yeu cau phan mem (SRS-01)
Dong: Phan tich nguoc - moi yeu cau deu co tieu chu nhan dinh luong de test duoc
Bieu do tron 6 chi so: 60 yeu cau | 41 yeu cau Must | 18 BR | 8 use case | 4 bang quyet dinh | RTM 60/60 = 100%
Bang 7 module M1-M7:
| M1 | Truy cap, dieu huong, thong tin co ban |
| M2 | Danh muc dich vu |
| M3 | Bang gia theo can nang va tinh gia |
| M4 | Form giu cho / dat lich |
| M5 | Vong doi lich hen va chinh sach |
| M6 | Dich vu tan nha va phu thu di chuyen |
| M7 | Tim kiem, ngon ngu, noi dung, lien ket |
Dong 7 NFR: NFR-01 Hieu nang · NFR-02 Bao mat · NFR-03 Kha nang dung · NFR-04 Tuong thich ·
NFR-05 Do tin cay · NFR-06 Kha nang tiep can · NFR-07 SEO
Hop nhat bien ban Inspection SRS: 6 buoc Ranh soat Trong trong · 10 phat hien (2 Major) · SRS v1.1 -> v1.2 · DAT 10/10

--- SLIDE 6: SAN PHAM 2 - THIET KE TEST ---
Tieu de: San pham 2 - 238 test case theo 9 ky thuat thiet ke
Bieu do cot 9 ky thuat: UC 79 | Use case 37 | BVA 34 | EP 25 | ST 21 | DT 20 | Accessibility 6 | SEO 6 | Lighthouse 2
Dong tong: 238 ca = 230 chuc nang + 8 UAT · 58 ca tu dong hoa · 172 ca thu cong
Bang 5 tai lieu thiet ke (Tai lieu, Nguoi phu trach, Ky thuat, So ca truy xuat):
| test-design-techniques.md | TAI | EP + BVA | 58 |
| decision-tables.md | NGAN | Bang quyet dinh | 20 |
| state-transition.md | NGAN | Chuyen doi trang thai | 19 |
| mccabe-coverage.md | MANH | McCabe V(G) | 33 |
| usecase-workflow.md | LOC | UC + Workflow + Exploratory | 115 |
Bang McCabe V(G) 4 bang quyet dinh:
| Bang | He thong | V(G) | Ca toi thieu | Ca thuc te | Dat? |
| §8.1 Vong doi wizard | T2 | 5 | 5 | 6 | OK |
| §8.2 Vong doi wizard | T1 | 4 | 4 | 7 | OK |
| §8.3 Chinh sach huy | Ca 3 | 7 | 7 | 8 | OK |
| §8.4 Phu thu di chuyen | T1 | 5 | 5 | 12 | OK |
| Tong | | 21 | 21 | 33 | 4/4 |
Dong do bao phu: Statement 100% · Branch 94,3% · Condition 100%
Ghi chu: Vì sao ap dung khi khong co ma nguon - bang quyet dinh trong SRS chinh la CFG rut gon.

--- SLIDE 7: KET QUA THUC THI ---
Tieu de: Ket qua thuc thi: 186/238 ca co bang chung may
Bieu do: 148 Pass | 31 Fail | 7 Blocked | 44 chua thuc thi
Bang chi so tong quan:
| Tong so ca | 238 | 230 chuc nang + 8 UAT |
| Da thuc thi | 186 | 80,9% |
| - Pass | 148 | 79,6% tren ca da thuc thi |
| - Fail | 31 | 16,7% |
| - Blocked | 7 | Vuot ranh gioi khong pha hai ADR-11 |
| Chua thuc thi | 44 | Da thiet ke day du, chay o vong 2 |
| Ca uu tien Critical + High | 207 | 168 da thuc thi (81,2%) - Pass 81,5% |
| Ca Fail khong co defect | 0 | Moi ca Fail deu co ban ghi loi |
Bang theo he thong (He thong, Tong, Da thuc thi, Pass, Fail, Blocked, Chua chay, Ty le Pass):
| T1 Pet NGON | 72 | 56 | 51 | 5 | 0 | 16 | 91,1% |
| T2 Mat Pet Family | 66 | 44 | 41 | 2 | 1 | 22 | 93,2% |
| T3 Pretty Paws | 48 | 47 | 37 | 4 | 6 | 1 | 78,7% |
| ALL (NFR) | 44 | 39 | 19 | 20 | 0 | 5 | 48,7% |
Bang theo muc uu tien (Muc, Tong, Da thuc thi, Pass, Fail, Blocked, Chua chay, Ty le Pass):
| Critical | 132 | 110 | 92 | 12 | 6 | 22 | 83,6% |
| High | 75 | 58 | 45 | 13 | 0 | 17 | 77,6% |
| Medium | 20 | 15 | 10 | 5 | 0 | 5 | 66,7% |
| Low | 3 | 3 | 1 | 1 | 1 | 0 | 33,3% |
Dong: 207 ca Critical/High chiem 90% tong so ca chuc nang · 39 ca chua chay da len danh sach vong 2
Dong: Cong cu: Playwright 1.x (12 project) · axe-core 4.14 · Lighthouse 12.3 · k6

--- SLIDE 8: DEFECT VA EXIT CRITERIA ---
Tieu de: 46 loi phat hien - va vi sao 5/8 exit criteria chua dat
Bang theo muc do (Muc do, So loi, Ty le, Open, New, Closed):
| Critical | 2 | 4,3% | 2 | 0 | 0 |
| High | 16 | 34,8% | 14 | 2 | 0 |
| Medium | 20 | 43,5% | 18 | 2 | 0 |
| Low | 8 | 17,4% | 5 | 2 | 1 |
| Tong | 46 | 100% | 39 | 6 | 1 |
Dong phan bo theo he thong: T3 = 20 loi (43,5%) · T2 = 11 · T1 = 10 · NFR = 5
Bang 2 loi Critical:
| DEF-042 | T1 | Nut "Tiep tuc" luon bat o buoc 1 - bo qua duoc buoc chon loai/can nang (FR-M4-06) |
| DEF-043 | T1 | Tren 15 km khong chuyen sang "Lien he - Bao gia rieng", van hien phu thu co dinh (FR-M6-06) |
Hop 4 mo loi dang mo (dung icon canh bao):
- DEF-043: site hien "+ 88.000d" cho dia chi 15,7 km thay vi "Lien he - Bao gia rieng" -> Playwright fail 29/11 va 30/11, kem anh chup + error-context.md
- DEF-027: T3 ro ri 2 API key (Google Maps + Firebase) trong ma nguon HTML
- DEF-028: T3 ro ri PII qua API login
- T3 thieu alt cho 49 anh, thieu 14/15 header bao mat, Lighthouse Performance chi 3/100 (LCP 17,6 giay)
Bang 8 exit criteria (Ma, Tieu chi, Ket qua, Trang thai):
| EC-1 | 100% yeu cau Must co it nhat 1 test case | 41/41 | PASS |
| EC-2 | 100% ca Critical/High da thuc thi, Pass >= 95% | 168/207 (81,2%), Pass 81,5% | FAIL |
| EC-3 | 0 loi Critical/High con mo | 18/46 con mo | FAIL |
| EC-4 | Moi he thong co it nhat 1 bo E2E tu dong xanh | 35 ca Pass (T1=3, T2=18, T3=5) | PASS |
| EC-5 | Lighthouse Performance >= 70 tren ca 3 site | diem thap nhat 3 (T3) | FAIL |
| EC-6 | Khong co phat hien bao mat Critical/High | 1 axe critical, thieu 14/15 header, ro ri 1/3 site | FAIL |
| EC-7 | UAT khong co phan hoi chan | HUMAN-PENDING - chua thuc thi | FAIL |
| EC-8 | Moi thanh vien co >= 1 tai lieu thiet ke da review cheo | 5/5 tai lieu | PASS |
Dong lon mau cam: Tong: 3/8 dat.
Hop phat bieu (dung y nguyen van ban, khong rut gon):
"5 tieu chi FAIL (EC-2, EC-3, EC-5, EC-6, EC-7) phan anh chat luong cua phan mem dang hoat dong va
phan viec UAT chua thuc thi, khong phan anh thieu sot cua qua trinh kiem thu. Nhom da thuc thi 186 ca voi
bang chung may cho tung ca, truy xuat 100% hai chieu, va moi ca Fail deu co defect kem bang chung tho. Theo
dinh nghia trong Test Plan §5.2, day la ket qua kiem thu hop le."
Hop 2 nguyen tac:
1. Khong sua test case de ep xanh - chi sua ca chua thuc thi khi gia dinh sai ve hinh vi that
2. Sua cong thuc do, khong sua ket qua - EC-7 truoc bao dat chi vi "file bao cao ton tai", nhom doi thanh
"da thuc thi >= 1" -> 4/8 -> 3/8 trung thuc

--- SLIDE 9: KET QUA KIEM THU PHI CHUC NANG ---
Tieu de: Kiem thu phi chuc nang (44 ca NFR)
Bang Lighthouse (He thong, Performance, Accessibility, Best practices, SEO, LCP (ms), CLS):
| T1 Pet NGON | 67 | 94 | 100 | 100 | 4.887 | 0,000 |
| T2 Mat Pet Family | 59 | 94 | 96 | 100 | 6.473 | 0,000 |
| T3 Pretty Paws | 3 | 81 | 79 | 91 | 17.621 | 0,991 |
Bang axe-core (He thong, Rule, Muc do, So lan xuat hien):
| T1 | color-contrast | serious | 40 |
| T2 | color-contrast | serious | 3 |
| T3 | image-alt | critical | 49 |
| T3 | list | serious | 1 |
| T3 | meta-viewport | moderate | 1 |
| T3 | scrollable-region-focusable | serious | 1 |
Bang bao mat (He thong, HSTS, X-Content-Type-Options, X-Frame-Options, CSP, Referrer-Policy, TLS, Ro ri khoa API):
| T1 | Khong | Khong | Khong | Khong | Khong | QUIC | Khong |
| T2 | Co | Khong | Khong | Khong | Khong | TLS 1.3 | Khong |
| T3 | Khong | Khong | Khong | Khong | Khong | TLS 1.2 | Co - 2 API key |
Bang k6 (Chi so, T1, T2, T3):
| p95 do tre | 899 ms | 359 ms | 223 ms |
| So request | 183 | | |
| Ty le that bai | 0% | 0% | 0% |
| Loi 5xx | 0 | 0 | 0 |
Hop diem sang (mau xanh la): TLS hop le 3/3 site · 0/3 site lo cookie phien · 0 request ghi du lieu (ranh gioi ADR-11 giu vung)

--- SLIDE 10: TU DANH GIA VA VIEC CON NO ---
Tieu de: Tu danh gia nhom va phan viec con no
Tieu de con A: A. Tu danh gia 4 thanh vien - DEU DAT 10/10
Bang (TV, Ho ten, Vai tro, Kiem chung bang bang chung, Diem):
| TV1 | MANH | Truong nhom / Test Lead | Test Plan · RTM · dieu phoi 3 phien Inspection · Exit criteria · Final Test Report · 4 spec Playwright (44 ca Manual -> Auto) · 19 defect · McCabe V(G) 4/4 bang dat | 10/10 |
| TV2 | TAI | Ha tang ky thuat · T1 | Ha tang Playwright + TypeScript + ESLint · 35 spec E2E · 8 san pham Playwright · k6 script · Lighthouse scenario · 28 ca Pass · EP/BVA 58 ca | 10/10 |
| TV3 | NGAN | T2 · hieu nang · do tin cay | Tu dong hoa 52/57 ca cua minh · 42 ca thuc thi (33 Pass / 8 Fail / 1 Blocked) · 15 defect · 2 tai lieu thiet ke DT + ST · 20 DT + 19 ST | 10/10 |
| TV4 | LOC | Doi chieu cheo 3 site · loi · a11y/SEO · UAT | Doi chieu 46 ca tren ca 3 site · 40 ca thuc thi (27 Pass / 8 Fail / 5 Blocked) · 11 defect · checklist usability/a11y/SEO · 8 kich ban UAT · vong doi loi | 10/10 |
Hop ly do (5 dong):
- Khong co thanh vien nao khong hoan thanh phan viec duoc giao - 8/8 muoc kinh nghiem (Gate) PASS
- Moi thanh vien co it nhat 1 tai lieu thiet ke da review cheo (EC-8 PASS, 5/5 tai lieu)
- Cong viec chia deu: Tai 55 - Manh 56 - Loc 58 - Ngan 61 (chenh lech 6 <= nguong 7)
- Moi module cua moi he thong co it nhat 2 nguoi chay -> doi chieu cheo khong co vung mo
- Moi ca Fail deu co defect kem bang chung; khong sua test case de ep xanh
Tieu de con B: B. Phan viec con no (8 muc)
Bang (So, Viec, Nguoi, Uoc luong, Tac dong):
| 1 | Thuc thi UAT voi 5-8 nguoi ngoai nhom (8 ca UC-01...UC-08) | LOC | 3 ngay | EC-7 - tieu chi duy nhat con de mo boi nhom |
| 2 | Chay 44 ca chuc nang con "Chua thuc thi" (39 ca Critical/High) | Tat ca | 2 ngay | EC-2 - dua do phu thuc thi len 100% |
| 3 | Chay npm run lh:scan + lh:scan:booking lan cuoi | MANH | 0,5 ngay | EC-5 |
| 4 | Chay 2 ca tuong thich trinh duyet Safari + Edge | TAI | 0,5 ngay | Du 4/4 trinh duyet |
| 5 | Ban giao dossier 46 defect cho chu site kem khuyen nghoi uu tien | MANH | 1 ngay | Bien phat hien thanh gia tri thuc te |
| 6 | Chot BR-06 (thieu goi "Combo Tam + Ve sinh" +70.000d) | Test Lead | 0,5 ngay | Khong anh huong EC |
| 7 | Re-test DEF-028 can So DT khach hang that | Nhom (can phep chu site) | 0,5 ngay | Xac nhan lai muc do lo PII |
| 8 | Chay demo 1 lan truoc buoi bao ve | MANH | 1 gio | Chac chan script khong hong do site doi |
Tieu de con C: C. Ket luan cua nhom
Hop phat bieu:
"Pham vi do an da duoc thuc hien day du. Nhom da mo ta chi tiet 60 yeu cau cua 3 he thong dang hoat dong,
thiet ke 238 test case theo 9 ky thuat, thuc thi 186 ca voi bang chung may, ghi nhan 46 defect co vong doi
day du va truy xet 100% hai chieu. Ket qua FAIL la ket qua co gia tri: no phan anh diem yeu that cua phan mem
dang hoat dong - dac biet la ro ri PII va API key tren T3 la rui ro bao mat nghiem trong can uu tien xu ly."

YEU CAU CUOI:
- Sau khi tao xong, xuat ra file .pptx (hoac cho phep tai file .pptx).
- Moi slide co ghi chu thuyet trinh (speaker notes) 2-4 cau, phan bo theo tung slide.
- Neu hien thi duong mau mau, dung mau do cho FAIL, mau xanh la cho PASS.
```

---

# PHAN 3 - GHI CHU KHI DUNG FILE NAY

| Muc | Huong dan |
|---|---|
| **Cach dung** | Copy toan bo file nay, dan vao Claude (ban web) kem file dinh kem, gui prompt o PHAN 2. Claude se tao slide tu dong tu du lieu o PHAN 1. |
| **Co can kem them file so lieu khong?** | **KHONG.** Toan bo so lieu da duoc nhung san trong PHAN 1 va da kiem chung 27/27 chi so voi nguon su that (`scripts/lib/canonical.mjs`, `reports/execution-log.csv`, `docs/defects/defects.csv`). Claude web khong co quyen truy cap repo nen du lieu phai nam trong file nay. |
| **Neu Claude thieu slide** | Doi lai bang: "Tao them slide cho 4 he thong dang hoat dong va chen vao slide 2." |
| **Neu can them anh minh hoa (tuy chon)** | Chi khi muon co ANH THAT trong slide. Nem cac file sau kem vao, Claude se tu chon anh phu hop: `reports/raw/day-09-t1-home.png`, `reports/raw/day-09-t2-wizard.png`, `reports/raw/day-09-t3-drawer.png`, `reports/raw/nfr-04-005-T3-360px.png`, `reports/playwright/**/test-failed-1.png` (anh loi that cua DEF-043). Khong co anh thi slide van hoan chinh, chi co bang va bieu do. |
| **Neu can mau rieng** | Doi dong "PHONG CACH THIET KE" trong prompt: doi mau nen, mau accent, font. |
| **Neu can ban rut gon 1 slide** | Bo slide 6 (thiet ke test) va gop phan McCabe vao slide 5, hoac bo slide 9 (NFR) va gop bang Lighthouse vao slide 7. |
| **Nhom muon tu danh gia 9/10 hoac khac** | Doi cot "Diem" o bang slide 10. |



