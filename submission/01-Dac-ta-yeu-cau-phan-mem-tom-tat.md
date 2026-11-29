# 01 – Tóm tắt yêu cầu phần mềm

**Hệ thống**: Đặt lịch Dịch vụ Chăm sóc Thú cưng / Spa – kiểm thử 3 hệ thống web đang hoạt động

**Hướng đồ án**: Hướng 2 – *Thiết kế và kiểm thử cho một phần mềm đang hoạt động; các bạn phải mô tả chi tiết lại các yêu cầu và tính năng của phần mềm cần kiểm thử*.

**Nhóm**: Mạnh (Test Lead), Tài, Ngân, Lộc

| Thuộc tính | Nội dung |
| --- | --- |
| Mã tài liệu | SRS-01 (bản tóm tắt) |
| Phiên bản | 1.0 |
| Ngày | 2026-11-29 |
| Nguồn sự thật | `docs/requirements.csv`, `docs/srs.md`, `docs/rtm.csv` |

> Tài liệu này là **bản tóm tắt** của SRS-01. Do không có mã nguồn của hệ thống đích, toàn bộ yêu cầu được **phân tích ngược** (reverse engineering) từ hành vi quan sát trên production: khảo sát DOM bằng Playwright, đọc nội dung công bố, và đối chiếu bảng giá. Mỗi yêu cầu đều có tiêu chuẩn chấp nhận định lượng để kiểm chứng được.

## 1. Tổng quan hệ thống

| Mã | Hệ thống | Địa chỉ | Nhận dạng kiểu lều |
| --- | --- | --- | --- |
| T1 | Pet NGON – Spa & Grooming Tận Nhà | `https://petngon.vn/vi` | Next.js, render server-side, modal đặt lịch 4 bước, phụ thu theo km, có chuyển đổi Việt/Anh |
| T2 | Mật Pet Family | `https://matpet.vn/spa` | WordPress, calculator giá 3 bước, form giữ chỗ, bảng giá tham khảo, tìm kiếm toàn site, Việt/Anh |
| T3 | Pretty Paws Cat and Dog Grooming | `https://prettypawscatanddoggrooming.groomore.com/` | Nền tảng SaaS Groomore, danh mục 41 dịch vụ / 5 nhóm, nút Book Now 24/7, chỉ tiếng Anh |

### 1.1 Mô hình nghiệp vụ chung

Ba hệ thống cùng phục vụ một mô hình: **khách xem danh mục dịch vụ và bảng giá → chọn loài / cân nặng / dịch vụ để xem giá → điền thông tin liên hệ → giữ chỗ → nhân viên gọi xác nhận**. Không hệ thống nào bắt buộc tạo tài khoản để đặt lịch; không hệ thống nào bắt buộc thanh toán trực tiếp.

### 1.2 Vai trò người dùng

| Vai trò | Mô tả | Quyền thực tế trên hệ thống đích |
| --- | --- | --- |
| Khách vãng lai | Chưa đăng nhập | Xem dịch vụ, xem bảng giá, dùng calculator giá, giữ chỗ, tìm kiếm, đổi ngôn ngữ |
| Chủ thú cưng (KH) | Người điền thông tin giữ chỗ | Nhận xác nhận qua điện thoại / Zalo; theo dõi lịch qua kênh liên hệ của tiệm |

Không tồn tại vai trò nhân viên hay quản trị trên giao diện công khai của cả 3 hệ thống – đây là khác biệt quan trọng so với mô hình RBAC, và là lý do nhóm không thể kiểm thúc vai trò phân quyền.

### 1.3 Ranh giới kiểm thử không phá hại (ADR-11)

- Không đặt lịch thật, không tạo tài khoản thật, không gửi payload phá hại.
- Không có môi trường staging do nhóm kiểm soát; mọi kiểm thử diễn ra trên production của chủ site.
- Mọi thao tác ghi lại đều đọc (GET) hoặc dùng payload vô hại.

## 2. Tổng hợp yêu cầu

| Chỉ số | Giá trị | Ghi chú |
| --- | --- | --- |
| Tổng số yêu cầu | 60 | Tất cả được truy xuất ít nhất 1 test case trong RTM |
| Yêu cầu chức năng (FR) | 53 | Module M1–M7 × 3 hệ thống |
| Yêu cầu phi chức năng (NFR) | 7 | NFR-01 đến NFR-07 |
| Yêu cầu bắt buộc (Must) | 41 | Không được giảm quyền khi chốt phát hành |
| Quy tắc nghiệp vụ (BR) | 18 | BR-01 đến BR-18 – đọc được từ nội dung công bố của site |
| Use case | 8 | UC-01 đến UC-08 |
| Độ phủ RTM | 60/60 | 100% yêu cầu có test case truy xuất |
| Tổng số ca kiểm thử đã thiết kế | 238 | 230 ca chức năng + 8 kích bản UAT – xem tài liệu 03 |
| Lỗi phát hiện khi đối chiếu | 46 | Ghi nhận trung thực trong `docs/defects/defects.csv` – xem tài liệu 04 |

## 3. Yêu cầu chức năng chi tiết

Bảng dưới đây là **nội dung tóm tắt** của SRS-01. Cột "Tiêu chuẩn chấp nhận" là điều kiện kiểm chứng, dùng nguyên văn làm kỳ vọng của từng ca kiểm thử trong tài liệu 03.

### 3.1 M1 – Truy cập, điều hướng, thông tin cơ bản

| ID | Hệ thống | Ưu tiên | Yêu cầu | Tiêu chuẩn chấp nhận |
| --- | --- | --- | --- | --- |
| FR-M1-01 | T1, T2, T3 | Must | Trang chủ tải được bằng HTTP 200 không cần đăng nhập | HTTP 200; không có lỗi console nghiêm trọng; trang hiển thị tiêu đề và điều hướng chính |
| FR-M1-02 | T1, T2, T3 | Must | Điều hướng chính mở được từ mọi trang và quay lại được | Mọi liên kết menu trả HTTP 200; nút quay lại hoạt động trên trang con |
| FR-M1-03 | T1, T2, T3 | Must | Hiển thị đầy đủ thông tin liên hệ: địa chỉ, điện thoại, email, giờ mở cửa | Cả 4 trường xuất hiện; điện thoại đúng định dạng số; giờ mở cửa khớp giữa header và footer |
| FR-M1-04 | T1, T2, T3 | Must | Không có lỗi liên kết chết (404) trong menu và footer | 0 liên kết 404 trong menu/footer; liên kết ngoài mở ở tab mới |
| FR-M1-05 | T1, T2, T3 | Must | Trang hiển thị đúng trên màn hình di động, không tràn ngang | Ở 360px không có cuộn ngang; bảng giá T1 cuộn ngang có thao tác vuốt |
| FR-M1-06 | T1, T2, T3 | Should | Ứng dụng báo lỗi thân thiện khi tải trang con thất bại | Lỗi 404/500 hiển thị trang thông báo, không hiện stack trace |

### 3.2 M2 – Danh mục dịch vụ

| ID | Hệ thống | Ưu tiên | Yêu cầu | Tiêu chuẩn chấp nhận |
| --- | --- | --- | --- | --- |
| FR-M2-01 | T1, T2, T3 | Must | Hiển thị danh sách dịch vụ kèm tên, mô tả, giá và thời lượng | Mỗi dịch vụ trong danh mục có đủ 4 thuộc tính (tên, mô tả, giá, thời lượng); số dịch vụ khớp bảng giá mục 3. Khoản phụ thu (T1: phụ thu di chuyển; T3: `*HOLIDAY FEE*` $27, `Emergency appointment fee` $25) là mục riêng, không áp dụng tiêu chí 4 thuộc tính vì không có thời lượng |
| FR-M2-02 | T1, T2, T3 | Must | Mỗi dịch vụ nêu rõ phạm vi bao gồm (thành phần) | 100% dịch vụ trong danh mục có mô tả "bao gồm"; danh sách thành phần nêu đúng với mô tả |
| FR-M2-03 | T1 | Must | Phân biệt dịch vụ tại spa và tại nhà | Mỗi dịch vụ có đúng 1 nhãn: "Chỉ tại spa" khi không hỗ trợ tại nhà, "Có tận nhà" khi hỗ trợ; 0 dịch vụ thiếu nhãn |
| FR-M2-04 | T2 | Should | Tách dịch vụ grooming, nhuộm và dịch vụ giá riêng thành nhóm | Ít nhất 3 nhóm hiển thị tách biệt; mỗi dịch vụ "báo giá riêng" được đánh dấu rõ |
| FR-M2-05 | T1 | Should | Nêu rõ gói phổ biến và phụ thu thêm của gói tại nhà | Gói phổ biến có 1 nhãn đánh dấu; 100% gói tại nhà ghi rõ mức phụ thu cộng thêm bằng số (₫) |
| FR-M2-06 | T3 | Should | Phân biệt rõ dịch vụ dành cho chó và dịch vụ dành cho mèo | Danh mục có đúng 2 nhóm dịch vụ cho chó và cho mèo, tách biệt |
| FR-M2-07 | T1, T2, T3 | Should | Không niêm yết dịch vụ mà hệ thống không thực hiện được | 0 dịch vụ có nhãn tại nhà ở hệ thống không cung cấp dịch vụ tại nhà |

### 3.3 M3 – Bảng giá theo cân nặng và tính giá

| ID | Hệ thống | Ưu tiên | Yêu cầu | Tiêu chuẩn chấp nhận |
| --- | --- | --- | --- | --- |
| FR-M3-01 | T1, T2, T3 | Must | Công bố bảng giá theo bậc cân nặng và loài | Bảng có đủ cột cho 7 bậc cân nặng (T1, T2) và đủ dòng cho mọi dịch vụ; 100% ô giá là số xác định, 0 ô ghi "tùy" |
| FR-M3-02 | T1, T2, T3 | Must | Tra bảng giá đúng theo loài và bậc cân nặng được chọn | T1: chọn (Chó, 5–10kg) + Combo Tắm+Vệ sinh → 375.000₫ đúng bảng; cùng bậc cân nặng nhưng Mèo → 405.000₫ (khác nhau). T2: chọn (Chó, >3–6kg) + Combo Tắm Vệ Sinh → 200.000₫ đúng bảng; T2 dùng chung một bảng giá cho Chó và Mèo nên không yêu cầu Chó ≠ Mèo. T3: chọn *Dog Bath 20-50lbs* → $65 đúng bảng |
| FR-M3-03 | T2 | Must | Giá hiển thị được tính tức thì khi chọn đủ loài, cân nặng, dịch vụ | Chọn xong bước 3 → hiển thị giá dự kiến cụ thể và tóm tắt lựa chọn; đổi bất kỳ lựa chọn nào → giá cập nhật |
| FR-M3-04 | T2 | Must | Tính giá riêng cho dịch vụ cần khảo giá | Dịch vụ "báo giá riêng" hiển thị khoảng 50.000–500.000₫ hoặc "tuỳ thiết kế", tuyệt đối không hiện một con số đơn lẻ |
| FR-M3-05 | T1, T2, T3 | Must | Giá dự kiến được ghi rõ là dự kiến, không phải giá cuối | Mỗi trang có bảng giá phải chứa ≥ 1 câu ghi rõ giá cuối xác nhận tại spa/cân thực tế |
| FR-M3-06 | T2, T3 | Should | Bảng giá nêu rõ điều kiện bảo hành hoặc ngoại lệ phát sinh phí | T2: có ≥ 1 ghi chú bảng giá liệt kê 3 phí không bao gồm: gỡ rối, tẩy ố, tắm trắng. T3: nhóm `EMERGENCY APPOINTMENT (2)` niêm yết đúng 2 khoản phụ thu: `*HOLIDAY FEE*` $27 và `Emergency appointment fee *WAIT LIST ONLY*` $25 (xem `BR-17`) |
| FR-M3-07 | T1 | Should | Nêu giá "từ ...₫" và khoảng min–max cho gói | 100% gói hiển thị cả 2 thành phần: mức tối thiểu ("Từ ...₫") và khoảng min–max; giá trị khớp bảng |

### 3.4 M4 – Form giữ chỗ / đặt lịch

| ID | Hệ thống | Ưu tiên | Yêu cầu | Tiêu chuẩn chấp nhận |
| --- | --- | --- | --- | --- |
| FR-M4-01 | T1, T2, T3 | Must | Cung cấp form giữ chỗ với trường liên hệ bắt buộc và tuỳ chọn | T2: SĐT bắt buộc, tên bé tuỳ chọn; T1: có bước chọn loài, cân nặng, ngày giờ, địa chỉ; T3: drawer "Book Now" chỉ có 1 trường bắt buộc (`Mobile number`) + 1 trường tuỳ chọn (chọn quốc gia), không có trường thú cưng |
| FR-M4-02 | T1, T2, T3 | Must | Từ chối gửi form khi thiếu trường bắt buộc | T1, T2: bỏ trống SĐT → không gửi được; thông báo lỗi nêu đúng tên trường "Số điện thoại" (1 thông báo). T3: bỏ trống `Mobile number` → nút `Login` bị khoá (`disabled`), không gửi được yêu cầu |
| FR-M4-03 | T1, T2, T3 | Must | Kiểm tra định dạng số điện thoại | T1, T2: chuỗi không phải số bị từ chối; số dưới 9 chữ số bị từ chối hoặc cảnh báo; cả 2 mẫu lỗi đều không gửi được form. T3: chuỗi chứa chữ cái bị khoá nút `Login`; chuỗi chỉ gồm chữ số được chấp nhận (không kiểm tra độ dài tối thiểu) |
| FR-M4-04 | T1, T2 | Must | Cho phép chọn ngày mong muốn trong tương lai | T1: bước "Lịch hẹn" hiển thị 7 ngày cố định (từ hôm nay trở đi) kèm 8 khung giờ 08:30–17:00; ngày trong quá khứ không chọn được. T2: ô ngày có `min` = hôm nay, kèm 2 mốc cố định nhãn "Hôm nay" và "Ngày mai" cùng 4 ngày cuối tuần/tuần kế và lựa chọn "Ngày khác" |
| FR-M4-05 | T2 | Should | Chặn ngày mong muốn nằm quá xa trong tương lai | Ngày quá 30 ngày được nhập vào ô ngày nhưng phải được giới hạn hoặc giải thích theo lịch mở cửa (T2 chỉ chặn ngày quá khứ ở tầng input, không đặt `max`) |
| FR-M4-06 | T1, T2 | Must | Chọn được loài và cân nặng trước khi xem giá | T1, T2: wizard bắt buộc qua 2 bước loài và cân nặng (T2 theo máy trạng thái `S0 → S1 → S2`, xem §8.1); 0 cách bỏ qua (nút "Tiếp tục" bị khoá khi chưa chọn) |
| FR-M4-07 | T1, T2, T3 | Must | Chọn được dịch vụ trước khi xác nhận | T1, T2: mỗi hệ thống có 1 bước chọn dịch vụ rõ ràng; 0 dịch vụ nào bị ẩn khi bấm "Tiếp tục". T3: danh mục 41 dịch vụ trong 5 nhóm (`EMERGENCY APPOINTMENT` 2, `Dog (bath included)` 16, `Cat (bath included)` 4, `QUICK SERVICE` 12, `ADD ON TO GROOM` 7), mỗi dịch vụ hiện đủ tên + giá + thời lượng; 0 dịch vụ nào bị ẩn |
| FR-M4-08 | T1, T2, T3 | Must | Cho phép quay lại bước trước mà không mất lựa chọn | T1, T2: quay lại từ bước 3 giữ nguyên loài và cân nặng; nút quay lại hoạt động. T3: mỗi nhóm trong danh mục 41 dịch vụ mở/thu gọn độc lập, đóng 1 nhóm không ảnh hưởng nhóm khác |
| FR-M4-09 | T2 | Should | Hiển thị tóm tắt lựa chọn trước khi gửi | Tóm tắt hiển thị đủ 4 trường: loài, bậc cân nặng, dịch vụ, giá |
| FR-M4-10 | T2 | Must | Yêu cầu sự đồng ý về việc liên hệ lại trước khi gửi | Có 1 thông báo đồng ý liên hệ qua điện thoại/Zalo và 1 điều khoản che khuất tùy chọn |
| FR-M4-11 | T3 | Should | Cho phép đặt lịch ngoài giờ mở cửa | Nút "Book Now" hoạt động 24/7, kể cả ngoài giờ mở cửa |
| FR-M4-12 | T1, T2, T3 | Must | Không yêu cầu tạo tài khoản để đặt lịch | 0 bước đăng ký/đăng nhập trong toàn bộ luồng đặt lịch (kiểm tra từ trang chủ đến màn xác nhận) |
| FR-M4-13 | T3 | Must | Chỉ cho khách đã có hồ sơ đặt lịch trực tuyến, khách mới được hướng dẫn tiếp nhận | T3: nhập SĐT không thuộc hồ sơ cũ → báo "Sorry, it is only available for existing client."; trang chủ có banner hướng khách mới tới form tiếp nhận trên Facebook page hoặc nhắn tin `609-816-7755` |

### 3.5 M5 – Vòng đời lịch hẹn và chính sách

| ID | Hệ thống | Ưu tiên | Yêu cầu | Tiêu chuẩn chấp nhận |
| --- | --- | --- | --- | --- |
| FR-M5-01 | T1, T2, T3 | Must | Nêu rõ quy trình từ đặt lịch đến nhận thú cưng | Có mô tả 4 bước (T1) hoặc 4 bước (T2) khớp thực tế |
| FR-M5-02 | T1, T2 | Must | Công bố thời gian xác nhận lịch | T1: "xác nhận trong 5 phút qua Zalo"; T2: "spa sẽ gọi xác nhận khung giờ" — thời gian nêu rõ |
| FR-M5-03 | T1 | Must | Nêu rõ có thể đổi hoặc hủy lịch và điều kiện | Mục FAQ "Có thể đổi/huỷ lịch không?" trả lời có ≥ 2 điều kiện cụ thể về thời gian và phí |
| FR-M5-04 | T1, T2, T3 | Must | Nêu rõ chính sách hủy và hoàn tiền | T2, T3: có nội dung cho cả 3 mục: hủy, đổi, hoàn cọc; không chỉ nêu "liên hệ tiệm". T1: mục "Đổi/huỷ lịch" nêu điều kiện thời gian cụ thể (báo trước 4 giờ) và hệ quả tài chính (phụ thu 50% cho lịch tại nhà nếu hủy trong 4 giờ cuối) |
| FR-M5-05 | T2 | Should | Nêu rõ thời gian nên đặt trước cho từng loại dịch vụ | Có câu "nên đặt lịch trước ít nhất 2–4 giờ" theo dịch vụ |
| FR-M5-06 | T3 | Must | Thông báo khi bị từ chối lịch do ngoài giờ làm việc | Chọn khung giờ ngoài giờ mở cửa bị từ chối kèm ≥ 1 câu giải thích lý do. Điều kiện tiên quyết: bước chọn khung giờ nằm sau cổng tra cứu khách đã có hồ sơ (`FR-M4-13`), nên chỉ kiểm chứng được khi đã đăng nhập bằng SĐT thuộc hồ sơ khách đã có. Trên luồng công khai (trước bước `Login`) T3 không có màn chọn khung giờ (xem §3.3 và §8.2b) |
| FR-M5-07 | T3 | Must | Hiển thị trạng thái hiện tại của tiệm (đang mở/đã đóng) | Trang hiển thị 1 trạng thái "Open"/"Closed" kèm khung giờ mở cửa đầy đủ |

### 3.6 M6 – Dịch vụ tận nhà và phụ thu di chuyển

| ID | Hệ thống | Ưu tiên | Yêu cầu | Tiêu chuẩn chấp nhận |
| --- | --- | --- | --- | --- |
| FR-M6-01 | T1 | Must | Cho phép chọn dịch vụ tại spa hoặc tại nhà | Bước 3 của wizard có lựa chọn "đến spa" hoặc "tại nhà" |
| FR-M6-02 | T1 | Must | Tính phụ thu di chuyển theo công thức công bố | `max(0, km − 5) × 8.000₫`; 5 km miễn phí; phụ thu hiển thị ngay khi nhập địa chỉ |
| FR-M6-03 | T1 | Must | Cộng phụ thu cố định của gói tại nhà vào tổng | Tắm +50.000₫, Cạo +80.000₫, Combo Tắm+Cạo +100.000₫ |
| FR-M6-04 | T1 | Must | Nêu rõ mức phụ thu cố định không gồm phí di chuyển | 100% gói tại nhà ghi rõ "(chưa gồm phí di chuyển)" |
| FR-M6-05 | T1 | Must | Phụ thu di chuyển tăng dần theo khoảng cách, có mốc miễn phí | Có bảng 4 dảng km: 0–5, 5–10, 10–15, trên 15 km |
| FR-M6-06 | T1 | Must | Trên 15 km không báo giá cố định mà chuyển sang liên hệ | Trên 15 km hiển thị "Liên hệ — Báo giá riêng theo lộ trình" |

### 3.7 M7 – Tìm kiếm, ngôn ngữ, nội dung, liên kết

| ID | Hệ thống | Ưu tiên | Yêu cầu | Tiêu chuẩn chấp nhận |
| --- | --- | --- | --- | --- |
| FR-M7-01 | T2 | Must | Có chức năng tìm kiếm nội dung | Nhập 1 từ khoá ra ≥ 1 kết quả lọc theo từ khoá |
| FR-M7-02 | T2 | Must | Tìm kiếm không phân biệt hoa thường và xử lý từ khoá rỗng | 2 chuỗi "SPA" và "spa" cho cùng tập kết quả; từ khoá rỗng không gây lỗi mà hiện ≥ 1 thông báo hướng dẫn |
| FR-M7-03 | T1, T2 | Should | Chuyển đổi ngôn ngữ và giữ ngữ cảnh trang | Chuyển sang tiếng Anh vẫn ở trang hiện tại; 0 chuỗi tiếng Việt còn sót lại ở nội dung chính. T3 không thuộc phạm vi: T3 chỉ có tiếng Anh, không có điều khiển chuyển ngữ (xem §3.4 và `UC-07` N3) |
| FR-M7-04 | T1, T2, T3 | Must | Cung cấp kênh liên hệ đa dạng (điện thoại, email, Zalo/chat) | Ít nhất 2 kênh liên hệ hoạt động; liên kết Zalo/messenger mở đúng ứng dụng |
| FR-M7-05 | T2 | Could | Trang tìm bé thương và bảo hành không chặn người dùng | 2 trang mở được (HTTP 200), 0 yêu cầu đăng nhập |
| FR-M7-06 | T1 | Should | Nội dung FAQ dạng accordion mở/đóng được | Mỗi mục mở độc lập; ≥ 2 mục mở cùng lúc mà không đóng lẫn nhau; biểu tượng đổi theo trạng thái |
| FR-M7-07 | T3 | Should | Hiển thị nội dung bằng một ngôn ngữ duy nhất khi hệ thống không hỗ trợ đa ngôn ngữ | T3: toàn bộ nội dung hiển thị bằng tiếng Anh; 0 điều khiển chuyển ngôn ngữ trên trang (không có nút, link hay select đổi ngữ) |

## 4. Yêu cầu phi chức năng

| ID | Hệ thống | Ưu tiên | Yêu cầu | Tiêu chuẩn chấp nhận |
| --- | --- | --- | --- | --- |
| NFR-01 | T1, T2, T3 | Must | Hiệu năng: trang chủ tải xong (DOMContentLoaded) trong ≤ 3 giây trên mạng 4G mô phỏng; LCP ≤ 2,5 giây | Lighthouse (mobile, thang 0–100), 3 lần lấy trung vị; ngưỡng đạt: điểm Performance ≥ 70, DOMContentLoaded ≤ 3 giây, LCP ≤ 2,5 giây |
| NFR-02 | T1, T2, T3 | Must | Bảo mật: HTTPS bật, HSTS có, `X-Content-Type-Options: nosniff`, `X-Frame-Options` hoặc CSP `frame-ancestors`, `Referrer-Policy`; không lộ stack trace; phản xạ đầu vào không thực thi (XSS) | Kiểm tra header qua HTTP client và trình duyệt; payload vô hại; ngưỡng đạt: đủ 4/4 header, cookie phiên có `Secure` + `HttpOnly`, 0 phát hiện mức Critical/High |
| NFR-03 | T1, T2, T3 | Should | Khả năng dùng: hoàn tất luồng tính giá trong ≤ 5 thao tác; thông báo lỗi nêu rõ trường; nhãn nhất quán; dùng được bằng bàn phím | Checklist thủ công, đo số thao tác; ngưỡng đạt: ≤ 5 thao tác ra giá ở T2, mọi thông báo lỗi nêu đúng tên trường, 100% thao tác form bằng bàn phím |
| NFR-04 | T1, T2, T3 | Must | Tương thích: chạy đúng chức năng chính trên Chrome, Firefox, Edge và WebKit bản mới nhất; trình duyệt di động 360px | Playwright đa trình duyệt + kiểm tra thủ công; ngưỡng đạt: 0 lỗi chức năng trên 4 trình duyệt, 0 lần cuộn ngang ở 360px |
| NFR-05 | T1, T2, T3 | Should | Độ tin cậy: gửi form nhiều lần liên tiếp không tạo bản ghi trùng; lỗi mạng hiển thị thông báo, không treo; tải lại trang không mất trạng thái đã chọn | Script tự động + mô phỏng mạng lỗi; ngưỡng đạt: 3 lần gửi tạo tối đa 1 bản ghi, mọi lỗi mạng có thông báo trong ≤ 10 giây, 100% lựa chọn được giữ sau khi tải lại trang |
| NFR-06 | T1, T2, T3 | Should | Khả năng tiếp cận: đủ tương phản chữ ≥ 4,5:1; mọi trường form có nhãn; ảnh có `alt`; điều hướng bằng bàn phím; tiêu đề trang duy nhất | Lighthouse Accessibility + axe-core; ngưỡng đạt: 0 vi phạm axe-core mức critical, tương phản ≥ 4,5:1 ở mọi vùng chữ |
| NFR-07 | T1, T2, T3 | Could | SEO và kỹ thuật bảo trì: mỗi trang có `title` và `meta description` duy nhất; có `lang`; sitemap.xml và robots.txt tồn tại và không chặn; Open Graph đầy đủ | Kiểm tra thẻ meta, phân tích sitemap; ngưỡng đạt: 1 `title` và 1 `meta description` không rỗng trên mỗi trang, sitemap.xml và robots.txt trả HTTP 200 |

## 5. Use case

| Mã | Use case | Hệ thống | Yêu cầu chức năng liên quan |
| --- | --- | --- | --- |
| UC-01 | Xem danh mục dịch vụ và bảng giá | T1, T2, T3 | FR-M2-01…03, FR-M3-01 |
| UC-02 | Tính giá dự kiến bằng calculator | T2, T3 | FR-M3-02…05 |
| UC-03 | Giữ chỗ / đặt lịch | T1, T2, T3 | FR-M4-01…08 |
| UC-04 | Gửi thông tin giữ chỗ qua form | T1, T2 | FR-M4-01…04 |
| UC-05 | Xem chính sách lịch (hủy / đổi) | T1, T2, T3 | FR-M5-01…07 |
| UC-06 | Tìm kiếm nội dung | T2 | FR-M7-01…02 |
| UC-07 | Chuyển đổi ngôn ngữ | T1, T2 | FR-M7-03 |
| UC-08 | Liên hệ tiệm qua kênh công khai | T1, T2, T3 | FR-M7-04…05 |

## 6. Quy tắc nghiệp vụ (BR) – chuẩn đối chiếu

| ID | Hệ thống | Nội dung quy tắc (rút gọn) |
| --- | --- | --- |
| BR-01 | T1 | 7 bậc cân nặng chó (`<3` đến `25-30` kg); mèo bậc đầu là `<=3` |
| BR-02 | T2 | 7 bậc cân nặng (`<3` đến `>40` kg) |
| BR-03 | T3 | Bậc cân nặng tính theo **lbs**, khác nhau theo từng dòng sản phẩm; chỉ áp dụng nhóm `Dog (bath included)`; nhóm `Cat` có giá cố định; T3 **không có ô nhập cân nặng** |
| BR-04 | T1 | Phụ thu di chuyển = `max(0, km − 5) × 8.000₫`; 5 km đầu miễn phí |
| BR-05 | T1 | 4 dải phụ thu: 0–5 / 5–10 / 10–15 / trên 15 km |
| BR-06 | T1 | Phụ thu gói tại nhà cố định: Tắm +50.000 / Cạo +80.000 / Combo Tắm+Cạo +100.000₫ |
| BR-07 | T2 | 6 dịch vụ "báo giá riêng" không có giá cố định |
| BR-08 | T2 | Giá cuối xác nhận tại spa sau khi cân và kiểm tra lông |
| BR-09 | T1 | Quy trình 4 bước; xác nhận trong 5 phút qua Zalo |
| BR-10 | T2 | Quy trình 4 bước: tiếp nhận → kiểm tra → grooming → bàn giao |
| BR-11 | T2 | 6 dịch vụ lẻ: cắt dũa + móng, vệ sinh tai, cạo bụng, tắm sấy, cạo lông, cắt lông |
| BR-12 | T3 | Không có "phí lễ tân" riêng; rẻ nhất là Dog Bath 0-20lbs = 52 USD |
| BR-13 | T3 | Đặt lịch 24/7, giờ mở cửa 08:00–20:00 |
| BR-14 | T1, T2 | T1 mở cửa 07:00–22:00; T2 mở cửa 08:00–22:00 |
| BR-15 | T2 | Bảng giá không bao gồm phí gỡ rối, tẩy ố, tắm trắng |
| BR-16 | T1 | Chỉ dịch vụ tại nhà mới phát sinh phụ thu di chuyển |
| BR-17 | T3 | 2 khoản phụ thu riêng: `*HOLIDAY FEE*` 27 USD, `Emergency appointment fee` 25 USD |
| BR-18 | T1 | Giá trong cùng một cột dịch vụ tăng dần theo bậc cân nặng (đơn điệu tăng) |

## 7. Vòng đời lịch hẹn và chính sách

### 7.1 Wizard T2 (S0…S5)

| Từ | Chọn loài | Chọn bậc cân nặng | Chọn dịch vụ | Quay lại | Gửi form |
| --- | --- | --- | --- | --- | --- |
| S0 | → S1 | ✗ | ✗ | ✗ | ✗ |
| S1 | — | → S2 | ✗ | → S0 | ✗ |
| S2 | — | — | → S3 | → S1 | ✗ |
| S3 | — | — | — | → S2 | ✗ (còn thiếu SĐT) |
| S4 | — | — | — | → S3 | → S5 |
| S5 | ✗ | ✗ | ✗ | ✗ | ✗ |

### 7.2 Wizard T1 (W0…W7)

| Từ | Chọn loài | Chọn gói | Quay lại | Xác nhận |
| --- | --- | --- | --- | --- |
| W0 | → W1 | ✗ | ✗ | ✗ |
| W1 | — | → W2 | → W0 | ✗ |
| W2 | — | — | → W1 | ✗ |
| W3..W6 | — | — | → bước trước | → W7 |
| W7 | ✗ | ✗ | ✗ | ✗ |

### 7.3 Luồng T3 (P0…P4) – KHÔNG phải wizard

| Từ | Mở drawer | Nhập SĐT | Bấm `Login` |
| --- | --- | --- | --- |
| P0 | → P1 | ✗ | ✗ |
| P1 | — | → P2 | ✗ (nút `Login` bị khóa) |
| P2 | — | — | → P3 (SĐT có hồ sơ) hoặc → P4 (bị từ chối) |
| P3, P4 | ✗ | ✗ | ✗ |

T3 không có bước chọn loài, cân nặng, dịch vụ, ngày, khung giờ; cũng không có nút "Tiếp tục" hay quay lại. Đây là lý do nhóm không viết ca test cho các bước không tồn tại trên T3.

### 7.4 Bảng quyết định chính sách hủy / đổi lịch

Điều kiện đạt cho mỗi ô: nội dung tồn tại **và tìm thấy được trong ≤ 2 lần click** từ trang đặt lịch; nội dung có con số cụ thể, không chỉ "liên hệ tiệm".

| Hệ thống | Q1 Đã công bố | Q2 Điều kiện thời gian | Q3 Hệ quả tài chính | Q4 Cách hủy | Q5 Chính sách đổi lịch |
| --- | --- | --- | --- | --- | --- |
| T1 | Y | Y | Y | Y | Y |
| T2 | Y | Y | Y | Y | Y |
| T3 | Y | Y | Y | Y | Y |

### 7.5 Bảng quyết định phụ thu di chuyển T1

| | R1 | R2 | R3 | R4 |
| --- | --- | --- | --- | --- |
| C1 Khoảng cách (km) | ≤5 | 6 | 12 | 20 |
| C2 Hình thức | Tại nhà | Tại nhà | Tại nhà | Tại nhà |
| Phụ thu di chuyển | 0₫ | 8.000₫ | 56.000₫ | Liên hệ báo giá riêng |
| Phụ thu gói tại nhà (Tắm) | +50.000₫ | +50.000₫ | +50.000₫ | +50.000₫ |

## 8. Ràng buộc dữ liệu

| Trường | Hệ thống | Kiểu | Bắt buộc | Min | Max | Định dạng / ghi chú |
| --- | --- | --- | --- | --- | --- | --- |
| Số điện thoại / Zalo | T2, T3 | Chuỗi số | Có | 10 chữ số (T2) | 15 chữ số (T2) | Bắt đầu bằng 0; T3 chỉ chứa chữ số, không kiểm tra độ dài tối thiểu |
| Tên bé | T1, T2 | Chuỗi | Không (T2) | 1 ký tự | 50 ký tự | T2 có placeholder "Vd: Mochi" |
| Ngày mong muốn | T1, T2 | Ngày | Có | Hôm nay | +30 ngày (T2) | T2 có 5 nút ngày nhanh + ô "Ngày khác" |
| Loài thú cưng | T1, T2 | Liên kết | Có | — | — | Chó hoặc Mèo |
| Bậc cân nặng | T1, T2 | Liên kết | Có | — | — | Xem BR-01, BR-02; T3 không có ô nhập cân nặng |
| Dịch vụ | T1, T2, T3 | Liên kết | Có | — | — | T1: 6 gói; T2: 4 combo + 6 lẻ + 3 nhuộm + 6 báo giá riêng; T3: 41 dịch vụ / 5 nhóm |
| Địa chỉ (tại nhà) | T1 | Chuỗi | Có khi chọn tại nhà | 5 ký tự | 200 ký tự | Dùng để tính phụ thu km |
| Từ khóa tìm kiếm | T2 | Chuỗi | Không | 0 ký tự | 100 ký tự | Không phân biệt hoa thường |
| Số tiền | T1, T2, T3 | Số nguyên | — | — | — | VNĐ (T1, T2) hoặc USD (T3) |

## 9. Truy xuất yêu cầu (RTM)

| Chỉ số | Giá trị |
| --- | --- |
| Tổng số dòng RTM | 60 |
| Dòng trạng thái `Covered` | 60 |
| Tỷ lệ phủ kín yêu cầu | 100.0% |

Bảng RTM đầy đủ (60 dòng) nằm trong sheet `RTM` của tài liệu 03 và trong `docs/rtm.csv`.

## 10. Ghi chú về phương pháp phân tích ngược

1. **Không có mã nguồn** của hệ thống đích, nên mọi yêu cầu được suy ra từ hành vi quan sát, không phải đọc mã nguồn.
2. **Không suy ra quy tắc nghiệp vụ nào mà quan sát không thấy**. Mọi suy luận được ghi rõ là suy luận và cần nhóm xác nhận.
3. **Yêu cầu có mẫu mẫu** được đối chiếu ngược sau khi Inspection SRS ngày 3 (minh họa: `TC-T2-M3-003` – T2 công bố một bảng giá dùng chung cho Chó và Mèo, nên yêu cầu "giá Chó khác Mèo" chỉ áp dụng cho T1 và T3).
4. **Thay đổi không thông báo** của site đích trong kỳ kiểm thử được xem là kết quả kiểm thử, không phải lỗi của nhóm.

---

*Tài liệu này được sinh từ `scripts/build-submission-docs.mjs`, nguồn số liệu `scripts/lib/canonical.mjs`.*
