# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: e2e\t1\m6-surcharge.spec.ts >> T1 Pet NGON — M6 Phụ thu tại nhà >> TC-T1-M6-019: Nhập địa chỉ xa khoảng 20 km không hiển thị con số phụ thu cố định
- Location: tests\e2e\t1\m6-surcharge.spec.ts:236:3

# Error details

```
Error: expect(received).toMatch(expected)

Expected pattern: /Liên hệ[\s\S]{0,60}Báo giá riêng/i
Received string:  "event_available
ĐẶT LỊCH GROOMING
Hoàn tất 4 bước nhanh
close
check
Dịch vụ
check
Bé cưng
check
Lịch hẹn
4
Địa điểm
Địa điểm thực hiện
store
Tại spa
1.09 A1 Westgate, Bình Chánh
KHÔNG PHỤ THU
home_work
Tận nhà
Thợ đến địa chỉ của bạn
+50.000₫ + KM
ĐỊA CHỈ CHI TIẾT
route
Khoảng cách ước tính
15.7 km
home_work
Phụ thu tận nhà (cố định)
+ 50.000₫
payments
Phí di chuyển
+ 88.000₫
Thông tin liên hệ
HỌ TÊN
SỐ ĐIỆN THOẠI
Tắm · Chó nhỏ (3–5kg)
155.000₫
+ Phụ thu tận nhà
+ 50.000₫
+ Phí di chuyển (15.7km)
+ 88.000₫
Tạm tính
293.000₫
chevron_left
Quay lại
check
Xác nhận đặt lịch"
```

# Page snapshot

```yaml
- generic [ref=e1]:
  - banner [ref=e2]:
    - generic [ref=e3]:
      - generic [ref=e4]: celebration
      - generic [ref=e5]: Đặt lịch online lần đầu — Giảm ngay 10%!
      - generic [ref=e6]: NEW10
    - generic [ref=e7]:
      - link "Pet NGON" [ref=e9] [cursor=pointer]:
        - /url: /vi
      - navigation "Điều hướng chính" [ref=e12]:
        - link "Trang chủ" [ref=e13] [cursor=pointer]:
          - /url: /vi
        - link "Dịch vụ Spa" [ref=e14] [cursor=pointer]:
          - /url: /vi#services
        - link "Thú cưng bị bỏ rơii" [ref=e15] [cursor=pointer]:
          - /url: /vi/pets
        - link "Tuyển dụng" [ref=e16] [cursor=pointer]:
          - /url: /vi/careers
        - link "Blog" [ref=e17] [cursor=pointer]:
          - /url: /vi/blog
        - link "Liên hệ" [ref=e18] [cursor=pointer]:
          - /url: /vi/contact
      - generic [ref=e19]:
        - button "Đổi ngôn ngữ" [ref=e20] [cursor=pointer]:
          - generic [ref=e21]: language
          - generic [ref=e22]: VI
          - text: / EN
        - button "calendar_month Đặt lịch" [ref=e23] [cursor=pointer]:
          - generic [ref=e24]: calendar_month
          - generic [ref=e25]: Đặt lịch
  - generic [ref=e27]:
    - generic [ref=e28]:
      - generic [ref=e29]:
        - generic [ref=e30]: spa
        - text: Pet NGON Spa & Grooming
      - heading [level=1] [ref=e31]:
        - text: Spa cho thú cưng —
        - emphasis [ref=e32]: tận tâm, tận nhà.
      - paragraph [ref=e33]: Tắm vệ sinh, cắt tỉa, cạo lông và combo trọn gói. Nhiều dịch vụ có thể thực hiện ngay tại nhà bạn — chúng tôi mang spa đến tận cửa cho bé cưng.
      - generic [ref=e34]:
        - button "calendar_month Đặt lịch ngay" [ref=e35] [cursor=pointer]:
          - generic [ref=e36]: calendar_month
          - text: Đặt lịch ngay
        - link "menu_book Xem dịch vụ" [ref=e37] [cursor=pointer]:
          - /url: /vi#services
          - generic [ref=e38]: menu_book
          - text: Xem dịch vụ
      - generic [ref=e39]:
        - generic [ref=e40]:
          - generic [ref=e41]: home_work
          - generic [ref=e42]:
            - generic [ref=e43]: Tận nhà
            - text: Tắm · Cạo · Combo cạo
        - generic [ref=e44]:
          - generic [ref=e45]: verified
          - generic [ref=e46]:
            - generic [ref=e47]: Thợ chứng chỉ
            - text: 6+ năm kinh nghiệm
        - generic [ref=e48]:
          - generic [ref=e49]: payments
          - generic [ref=e50]:
            - generic [ref=e51]: Báo giá theo cân
            - text: Minh bạch trước khi đặt
    - generic [ref=e52]:
      - img "Chú chó vui vẻ — spa & grooming tận nhà Pet NGON tại TP.HCM" [ref=e54]
      - generic [ref=e55]:
        - generic [ref=e56]: favorite
        - text: 2.000+ bé cưng
      - generic [ref=e57]:
        - generic [ref=e58]: shower
        - generic [ref=e59]: Tắm tận nhà
      - generic [ref=e60]:
        - generic [ref=e61]: schedule
        - generic [ref=e62]:
          - generic [ref=e63]: Đến trong 60'
          - generic [ref=e64]: Nội thành HCMC
  - generic [ref=e66]:
    - generic [ref=e67]:
      - generic [ref=e68]:
        - generic [ref=e69]: spa
        - text: Dịch vụ Grooming
      - heading "6 gói dịch vụ — giá theo loài và cân nặng" [level=2] [ref=e70]
      - paragraph [ref=e71]: Bảng giá riêng cho chó và mèo, chi tiết theo từng khoảng cân nặng. Phụ thu di chuyển hiển thị ngay khi đặt. Tắm, cạo và combo tắm + cạo có thể thực hiện tại nhà.
    - generic [ref=e72]:
      - article [ref=e73]:
        - generic [ref=e74]:
          - generic [ref=e75]: bathtub
          - generic [ref=e76]:
            - generic [ref=e77]: home_work
            - text: Có tận nhà
        - generic [ref=e78]:
          - heading "Tắm" [level=3] [ref=e79]
          - paragraph [ref=e80]: Gói tắm cơ bản — tắm sạch với sữa tắm dịu nhẹ, sấy khô và chải mượt. Đơn giản, nhanh gọn.
          - generic [ref=e81]:
            - generic [ref=e82]: home_work
            - text: "Phụ thu tận nhà:"
            - generic [ref=e83]: +50.000₫
            - text: (chưa gồm phí di chuyển)
          - paragraph [ref=e84]:
            - link "Chi tiết giá theo cân nặng — xem bảng bên dưới" [ref=e85] [cursor=pointer]:
              - /url: "#service-pricing"
          - generic [ref=e86]:
            - generic [ref=e87]:
              - generic [ref=e88]: Từ
              - generic [ref=e89]: 88.000₫
              - generic [ref=e90]:
                - generic [ref=e91]: schedule
                - text: 45 phút
            - button "calendar_month Đặt lịch" [ref=e92] [cursor=pointer]:
              - generic [ref=e93]: calendar_month
              - text: Đặt lịch
      - article [ref=e94]:
        - generic [ref=e95]:
          - generic [ref=e96]: content_cut
          - generic [ref=e97]:
            - generic [ref=e98]: store
            - text: Chỉ tại spa
        - generic [ref=e99]:
          - heading "Cắt tỉa lông" [level=3] [ref=e100]
          - paragraph [ref=e101]: Cắt tỉa tạo kiểu theo giống chó/mèo của bé. Thợ tỉa chuyên nghiệp tư vấn kiểu phù hợp khuôn mặt, mùa vụ.
          - paragraph [ref=e102]:
            - link "Chi tiết giá theo cân nặng — xem bảng bên dưới" [ref=e103] [cursor=pointer]:
              - /url: "#service-pricing"
          - generic [ref=e104]:
            - generic [ref=e105]:
              - generic [ref=e106]: Từ
              - generic [ref=e107]: 145.000₫
              - generic [ref=e108]:
                - generic [ref=e109]: schedule
                - text: 90 phút
            - button "calendar_month Đặt lịch" [ref=e110] [cursor=pointer]:
              - generic [ref=e111]: calendar_month
              - text: Đặt lịch
      - article [ref=e112]:
        - generic [ref=e113]:
          - generic [ref=e114]: cut
          - generic [ref=e115]:
            - generic [ref=e116]: home_work
            - text: Có tận nhà
        - generic [ref=e117]:
          - heading "Cạo lông" [level=3] [ref=e118]
          - paragraph [ref=e119]: Cạo lông toàn thân vào mùa nóng hoặc khi lông bết, rối khó cứu. Tông đơ chuyên dụng, lưỡi an toàn.
          - generic [ref=e120]:
            - generic [ref=e121]: home_work
            - text: "Phụ thu tận nhà:"
            - generic [ref=e122]: +80.000₫
            - text: (chưa gồm phí di chuyển)
          - paragraph [ref=e123]:
            - link "Chi tiết giá theo cân nặng — xem bảng bên dưới" [ref=e124] [cursor=pointer]:
              - /url: "#service-pricing"
          - generic [ref=e125]:
            - generic [ref=e126]:
              - generic [ref=e127]: Từ
              - generic [ref=e128]: 88.000₫
              - generic [ref=e129]:
                - generic [ref=e130]: schedule
                - text: 60 phút
            - button "calendar_month Đặt lịch" [ref=e131] [cursor=pointer]:
              - generic [ref=e132]: calendar_month
              - text: Đặt lịch
      - article [ref=e133]:
        - generic [ref=e134]:
          - generic [ref=e135]: shower
          - generic [ref=e136]:
            - generic [ref=e137]: local_fire_department
            - text: Phổ biến
          - generic [ref=e138]:
            - generic [ref=e139]: home_work
            - text: Có tận nhà
        - generic [ref=e140]:
          - heading "Combo Tắm + Vệ sinh" [level=3] [ref=e141]
          - paragraph [ref=e142]: Tắm sạch toàn thân với sữa tắm chuyên dụng theo loại da, sấy khô, vệ sinh tai, cắt móng, làm sạch tuyến hôi.
          - generic [ref=e143]:
            - generic [ref=e144]: home_work
            - text: "Phụ thu tận nhà:"
            - generic [ref=e145]: +70.000₫
            - text: (chưa gồm phí di chuyển)
          - paragraph [ref=e146]:
            - link "Chi tiết giá theo cân nặng — xem bảng bên dưới" [ref=e147] [cursor=pointer]:
              - /url: "#service-pricing"
          - generic [ref=e148]:
            - generic [ref=e149]:
              - generic [ref=e150]: Từ
              - generic [ref=e151]: 130.000₫
              - generic [ref=e152]:
                - generic [ref=e153]: schedule
                - text: 60 phút
            - button "calendar_month Đặt lịch" [ref=e154] [cursor=pointer]:
              - generic [ref=e155]: calendar_month
              - text: Đặt lịch
      - article [ref=e156]:
        - generic [ref=e157]:
          - generic [ref=e158]: spa
          - generic [ref=e159]:
            - generic [ref=e160]: star
            - text: Tiết kiệm
          - generic [ref=e161]:
            - generic [ref=e162]: store
            - text: Chỉ tại spa
        - generic [ref=e163]:
          - heading "Combo Tắm + Cắt tỉa" [level=3] [ref=e164]
          - paragraph [ref=e165]: Combo tiết kiệm — gói đầy đủ tắm vệ sinh và cắt tỉa tạo kiểu trong cùng một buổi.
          - paragraph [ref=e166]:
            - link "Chi tiết giá theo cân nặng — xem bảng bên dưới" [ref=e167] [cursor=pointer]:
              - /url: "#service-pricing"
          - generic [ref=e168]:
            - generic [ref=e169]:
              - generic [ref=e170]: Từ
              - generic [ref=e171]: 240.000₫
              - generic [ref=e172]:
                - generic [ref=e173]: schedule
                - text: 120 phút
            - button "calendar_month Đặt lịch" [ref=e174] [cursor=pointer]:
              - generic [ref=e175]: calendar_month
              - text: Đặt lịch
      - article [ref=e176]:
        - generic [ref=e177]:
          - generic [ref=e178]: auto_awesome
          - generic [ref=e179]:
            - generic [ref=e180]: home_work
            - text: Có tận nhà
        - generic [ref=e181]:
          - heading "Combo Tắm + Cạo" [level=3] [ref=e182]
          - paragraph [ref=e183]: Cạo lông sạch và tắm sạch da trong cùng buổi — lý tưởng cho mùa hè hoặc thú cưng bị bết lông.
          - generic [ref=e184]:
            - generic [ref=e185]: home_work
            - text: "Phụ thu tận nhà:"
            - generic [ref=e186]: +100.000₫
            - text: (chưa gồm phí di chuyển)
          - paragraph [ref=e187]:
            - link "Chi tiết giá theo cân nặng — xem bảng bên dưới" [ref=e188] [cursor=pointer]:
              - /url: "#service-pricing"
          - generic [ref=e189]:
            - generic [ref=e190]:
              - generic [ref=e191]: Từ
              - generic [ref=e192]: 185.000₫
              - generic [ref=e193]:
                - generic [ref=e194]: schedule
                - text: 90 phút
            - button "calendar_month Đặt lịch" [ref=e195] [cursor=pointer]:
              - generic [ref=e196]: calendar_month
              - text: Đặt lịch
    - region "Bảng giá theo cân nặng" [ref=e197]:
      - heading "Bảng giá theo cân nặng" [level=2] [ref=e198]
      - paragraph [ref=e199]: So sánh tất cả gói theo từng hạng cân; chọn gói phù hợp rồi đặt lịch trên thẻ phía trên.
      - table [ref=e201]:
        - rowgroup [ref=e202]:
          - row [ref=e203]:
            - columnheader "Loài & cân nặng" [ref=e204]
            - columnheader "Tắm" [ref=e205]
            - columnheader "Cắt tỉa lông" [ref=e206]
            - columnheader "Cạo lông" [ref=e207]
            - columnheader "Combo Tắm + Vệ sinh" [ref=e208]
            - columnheader "Combo Tắm + Cắt tỉa" [ref=e209]
            - columnheader "Combo Tắm + Cạo" [ref=e210]
        - rowgroup [ref=e211]:
          - row [ref=e212]:
            - cell "Chó" [ref=e213]
          - row [ref=e214]:
            - rowheader "Chó mini < 3kg" [ref=e215]:
              - generic [ref=e216]: Chó mini
              - generic [ref=e217]: < 3kg
            - cell "88.000₫" [ref=e218]
            - cell "145.000₫" [ref=e219]
            - cell "88.000₫" [ref=e220]
            - cell "130.000₫" [ref=e221]
            - cell "240.000₫" [ref=e222]
            - cell "185.000₫" [ref=e223]
          - row [ref=e224]:
            - rowheader "Chó nhỏ 3–5kg" [ref=e225]:
              - generic [ref=e226]: Chó nhỏ
              - generic [ref=e227]: 3–5kg
            - cell "155.000₫" [ref=e228]
            - cell "165.000₫" [ref=e229]
            - cell "110.000₫" [ref=e230]
            - cell "265.000₫" [ref=e231]
            - cell "405.000₫" [ref=e232]
            - cell "350.000₫" [ref=e233]
          - row [ref=e234]:
            - rowheader "Chó vừa 5–10kg" [ref=e235]:
              - generic [ref=e236]: Chó vừa
              - generic [ref=e237]: 5–10kg
            - cell "240.000₫" [ref=e238]
            - cell "220.000₫" [ref=e239]
            - cell "165.000₫" [ref=e240]
            - cell "375.000₫" [ref=e241]
            - cell "515.000₫" [ref=e242]
            - cell "460.000₫" [ref=e243]
          - row [ref=e244]:
            - rowheader "Chó lớn 10–15kg" [ref=e245]:
              - generic [ref=e246]: Chó lớn
              - generic [ref=e247]: 10–15kg
            - cell "350.000₫" [ref=e248]
            - cell "275.000₫" [ref=e249]
            - cell "220.000₫" [ref=e250]
            - cell "460.000₫" [ref=e251]
            - cell "605.000₫" [ref=e252]
            - cell "550.000₫" [ref=e253]
          - row [ref=e254]:
            - rowheader "Chó rất lớn 15–20kg" [ref=e255]:
              - generic [ref=e256]: Chó rất lớn
              - generic [ref=e257]: 15–20kg
            - cell "460.000₫" [ref=e258]
            - cell "330.000₫" [ref=e259]
            - cell "275.000₫" [ref=e260]
            - cell "550.000₫" [ref=e261]
            - cell "660.000₫" [ref=e262]
            - cell "605.000₫" [ref=e263]
          - row [ref=e264]:
            - rowheader "Chó đại 20–25kg" [ref=e265]:
              - generic [ref=e266]: Chó đại
              - generic [ref=e267]: 20–25kg
            - cell "570.000₫" [ref=e268]
            - cell "385.000₫" [ref=e269]
            - cell "330.000₫" [ref=e270]
            - cell "640.000₫" [ref=e271]
            - cell "750.000₫" [ref=e272]
            - cell "695.000₫" [ref=e273]
          - row [ref=e274]:
            - rowheader "Chó siêu đại 25–30kg" [ref=e275]:
              - generic [ref=e276]: Chó siêu đại
              - generic [ref=e277]: 25–30kg
            - cell "660.000₫" [ref=e278]
            - cell "440.000₫" [ref=e279]
            - cell "385.000₫" [ref=e280]
            - cell "725.000₫" [ref=e281]
            - cell "835.000₫" [ref=e282]
            - cell "780.000₫" [ref=e283]
        - rowgroup [ref=e284]:
          - row [ref=e285]:
            - cell "Mèo" [ref=e286]
          - row [ref=e287]:
            - rowheader "Mèo mini ≤ 3kg" [ref=e288]:
              - generic [ref=e289]: Mèo mini
              - generic [ref=e290]: ≤ 3kg
            - cell "110.000₫" [ref=e291]
            - cell "160.000₫" [ref=e292]
            - cell "110.000₫" [ref=e293]
            - cell "155.000₫" [ref=e294]
            - cell "240.000₫" [ref=e295]
            - cell "210.000₫" [ref=e296]
          - row [ref=e297]:
            - rowheader "Mèo nhỏ 3–5kg" [ref=e298]:
              - generic [ref=e299]: Mèo nhỏ
              - generic [ref=e300]: 3–5kg
            - cell "165.000₫" [ref=e301]
            - cell "275.000₫" [ref=e302]
            - cell "165.000₫" [ref=e303]
            - cell "275.000₫" [ref=e304]
            - cell "415.000₫" [ref=e305]
            - cell "365.000₫" [ref=e306]
          - row [ref=e307]:
            - rowheader "Mèo vừa 5–10kg" [ref=e308]:
              - generic [ref=e309]: Mèo vừa
              - generic [ref=e310]: 5–10kg
            - cell "275.000₫" [ref=e311]
            - cell "370.000₫" [ref=e312]
            - cell "220.000₫" [ref=e313]
            - cell "405.000₫" [ref=e314]
            - cell "565.000₫" [ref=e315]
            - cell "495.000₫" [ref=e316]
          - row [ref=e317]:
            - rowheader "Mèo lớn 10–15kg" [ref=e318]:
              - generic [ref=e319]: Mèo lớn
              - generic [ref=e320]: 10–15kg
            - cell "385.000₫" [ref=e321]
            - cell "440.000₫" [ref=e322]
            - cell "275.000₫" [ref=e323]
            - cell "495.000₫" [ref=e324]
            - cell "665.000₫" [ref=e325]
            - cell "585.000₫" [ref=e326]
          - row [ref=e327]:
            - rowheader "Mèo rất lớn 15–20kg" [ref=e328]:
              - generic [ref=e329]: Mèo rất lớn
              - generic [ref=e330]: 15–20kg
            - cell "460.000₫" [ref=e331]
            - cell "455.000₫" [ref=e332]
            - cell "330.000₫" [ref=e333]
            - cell "550.000₫" [ref=e334]
            - cell "690.000₫" [ref=e335]
            - cell "605.000₫" [ref=e336]
          - row [ref=e337]:
            - rowheader "Mèo đại 20–25kg" [ref=e338]:
              - generic [ref=e339]: Mèo đại
              - generic [ref=e340]: 20–25kg
            - cell "570.000₫" [ref=e341]
            - cell "520.000₫" [ref=e342]
            - cell "385.000₫" [ref=e343]
            - cell "640.000₫" [ref=e344]
            - cell "795.000₫" [ref=e345]
            - cell "695.000₫" [ref=e346]
          - row [ref=e347]:
            - rowheader "Mèo siêu đại 25–30kg" [ref=e348]:
              - generic [ref=e349]: Mèo siêu đại
              - generic [ref=e350]: 25–30kg
            - cell "660.000₫" [ref=e351]
            - cell "585.000₫" [ref=e352]
            - cell "440.000₫" [ref=e353]
            - cell "725.000₫" [ref=e354]
            - cell "890.000₫" [ref=e355]
            - cell "780.000₫" [ref=e356]
  - generic [ref=e358]:
    - generic [ref=e359]:
      - generic [ref=e360]:
        - generic [ref=e361]: route
        - text: Quy trình đặt lịch
      - heading "4 bước — đặt lịch xong trong 2 phút" [level=2] [ref=e362]
    - generic [ref=e363]:
      - generic [ref=e364]:
        - generic [ref=e365]: "01"
        - generic [ref=e366]: touch_app
        - generic [ref=e368]: Chọn dịch vụ
        - paragraph [ref=e369]: Lướt 5 gói, đọc kỹ phần "bao gồm" và bảng giá theo cân.
      - generic [ref=e370]:
        - generic [ref=e371]: "02"
        - generic [ref=e372]: edit_calendar
        - generic [ref=e374]: Đặt lịch trên web
        - paragraph [ref=e375]: Chọn loài + cân nặng, ngày giờ. Mất 1-2 phút.
      - generic [ref=e376]:
        - generic [ref=e377]: "03"
        - generic [ref=e378]: home_work
        - generic [ref=e380]: Tại spa hoặc tại nhà
        - paragraph [ref=e381]: Chọn đến spa hoặc nhập địa chỉ — phụ thu hiện rõ.
      - generic [ref=e382]:
        - generic [ref=e383]: "04"
        - generic [ref=e384]: verified
        - generic [ref=e386]: Xác nhận & thanh toán
        - paragraph [ref=e387]: Tổng kết đơn, nhận tin nhắn xác nhận trong 5 phút.
  - generic [ref=e390]:
    - generic [ref=e391]:
      - generic [ref=e392]:
        - generic [ref=e393]: directions_car
        - text: Phụ thu di chuyển
      - heading "Bảng giá rõ ràng theo khoảng cách" [level=2] [ref=e394]
      - paragraph [ref=e395]: Phụ thu được tính tự động khi bạn nhập địa chỉ trong form đặt lịch — không có phí ẩn. 5km đầu miễn phí, sau đó 8.000₫/km. Ngoài phụ thu này, dịch vụ tận nhà cộng thêm phụ thu cố định riêng theo gói (xem bảng giá ở mỗi dịch vụ).
      - code [ref=e397]: Phụ thu = max(0, km − 5) × 8.000₫
    - generic [ref=e398]:
      - generic [ref=e399]:
        - generic [ref=e400]:
          - generic [ref=e401]: location_on
          - text: 0 – 5 km
        - generic [ref=e402]: Miễn phí
        - generic [ref=e403]: Khu trung tâm Q.1, Q.3, Bình Thạnh, Phú Nhuận
      - generic [ref=e404]:
        - generic [ref=e405]:
          - generic [ref=e406]: location_on
          - text: 5 – 10 km
        - generic [ref=e407]: 40.000₫ – 80.000₫
        - generic [ref=e408]: Q.7, Q.10, Tân Bình, Gò Vấp
      - generic [ref=e409]:
        - generic [ref=e410]:
          - generic [ref=e411]: location_on
          - text: 10 – 15 km
        - generic [ref=e412]: 80.000₫ – 120.000₫
        - generic [ref=e413]: Bình Chánh, Thủ Đức, Nhà Bè
      - generic [ref=e414]:
        - generic [ref=e415]:
          - generic [ref=e416]: location_on
          - text: Trên 15 km
        - generic [ref=e417]: Liên hệ
        - generic [ref=e418]: Báo giá riêng theo lộ trình
  - generic [ref=e420]:
    - generic [ref=e421]:
      - generic [ref=e422]:
        - generic [ref=e423]: reviews
        - text: Khách hàng nói gì
      - heading "Hơn 2.000 bé cưng đã được pamper" [level=2] [ref=e424]
    - generic [ref=e425]:
      - generic [ref=e426]:
        - generic [ref=e427]:
          - generic [ref=e428]: star
          - generic [ref=e429]: star
          - generic [ref=e430]: star
          - generic [ref=e431]: star
          - generic [ref=e432]: star
        - paragraph [ref=e433]: “Đặt lịch tắm tại nhà siêu tiện. Bé Bông không phải đi xe nên không stress, thợ rất nhẹ tay.”
        - generic [ref=e434]:
          - generic [ref=e435]: M
          - generic [ref=e436]:
            - generic [ref=e437]: Chị Mai
            - generic [ref=e438]: Poodle Bông 4kg · Tắm vệ sinh tại nhà
      - generic [ref=e439]:
        - generic [ref=e440]:
          - generic [ref=e441]: star
          - generic [ref=e442]: star
          - generic [ref=e443]: star
          - generic [ref=e444]: star
          - generic [ref=e445]: star
        - paragraph [ref=e446]: “Combo tắm + cạo mùa hè. Mun nóng quá nên cạo cho mát, thợ làm gọn trong 1.5 tiếng tại nhà luôn.”
        - generic [ref=e447]:
          - generic [ref=e448]: T
          - generic [ref=e449]:
            - generic [ref=e450]: Anh Tuấn
            - generic [ref=e451]: Mèo Anh lông ngắn Mun 5kg · Combo Tắm + Cạo tại nhà
      - generic [ref=e452]:
        - generic [ref=e453]:
          - generic [ref=e454]: star
          - generic [ref=e455]: star
          - generic [ref=e456]: star
          - generic [ref=e457]: star
          - generic [ref=e458]: star
        - paragraph [ref=e459]: “Form cắt chuẩn breed, chụp hình đẹp như đi show. Giá theo cân hợp lý, biết trước rõ ràng.”
        - generic [ref=e460]:
          - generic [ref=e461]: H
          - generic [ref=e462]:
            - generic [ref=e463]: Chị Hà
            - generic [ref=e464]: Golden Mochi 25kg · Combo Tắm + Cắt tỉa tại spa
  - generic [ref=e466]:
    - generic [ref=e467]:
      - generic [ref=e468]:
        - generic [ref=e469]: help
        - text: Câu hỏi thường gặp
      - heading "Mọi thứ bạn cần biết trước khi đặt lịch" [level=2] [ref=e470]
    - generic [ref=e471]:
      - generic [ref=e472]:
        - button "Vì sao giá khác nhau giữa chó và mèo? remove" [ref=e473] [cursor=pointer]:
          - generic [ref=e474]: Vì sao giá khác nhau giữa chó và mèo?
          - generic [ref=e475]: remove
        - generic [ref=e476]: Mèo và chó có loại lông, da và phản ứng với nước/máy sấy khác nhau. Mèo cần kỹ thuật giữ và sữa tắm riêng, lông mèo dễ bết. Chó được phân theo cân nặng vì lượng sữa tắm, thời gian sấy và công sức của thợ tỷ lệ thuận với kích thước.
      - button "Cân nặng được xác định thế nào? add" [ref=e478] [cursor=pointer]:
        - generic [ref=e479]: Cân nặng được xác định thế nào?
        - generic [ref=e480]: add
      - button "Dịch vụ nào có thể làm tại nhà? add" [ref=e482] [cursor=pointer]:
        - generic [ref=e483]: Dịch vụ nào có thể làm tại nhà?
        - generic [ref=e484]: add
      - button "Phụ thu tại nhà tính như thế nào? add" [ref=e486] [cursor=pointer]:
        - generic [ref=e487]: Phụ thu tại nhà tính như thế nào?
        - generic [ref=e488]: add
      - button "Tôi cần chuẩn bị gì khi thợ đến nhà? add" [ref=e490] [cursor=pointer]:
        - generic [ref=e491]: Tôi cần chuẩn bị gì khi thợ đến nhà?
        - generic [ref=e492]: add
      - button "Có thể đổi/huỷ lịch không? add" [ref=e494] [cursor=pointer]:
        - generic [ref=e495]: Có thể đổi/huỷ lịch không?
        - generic [ref=e496]: add
  - generic [ref=e498]:
    - text: pets
    - generic [ref=e499]:
      - heading "Sẵn sàng cho bé cưng một buổi spa?" [level=3] [ref=e500]
      - paragraph [ref=e501]: Đặt lịch online — chọn tại spa hoặc tận nhà. Xác nhận trong 5 phút qua Zalo.
    - generic [ref=e502]:
      - button "calendar_month Đặt lịch ngay" [ref=e503] [cursor=pointer]:
        - generic [ref=e504]: calendar_month
        - text: Đặt lịch ngay
      - link "chat_bubble Chat Zalo" [ref=e505] [cursor=pointer]:
        - /url: https://zalo.me/0325305143
        - generic [ref=e506]: chat_bubble
        - text: Chat Zalo
  - contentinfo [ref=e507]:
    - generic [ref=e508]:
      - generic [ref=e509]:
        - generic [ref=e510]: Pet NGON
        - paragraph [ref=e513]: Spa thú cưng cao cấp — chăm sóc từng bé như người nhà từ 2018. Tận tâm, tận nhà.
        - generic [ref=e514]:
          - link "Facebook" [ref=e515] [cursor=pointer]:
            - /url: https://www.facebook.com/spapetngon/
          - link "Messenger" [ref=e516] [cursor=pointer]:
            - /url: https://www.messenger.com/t/spapetngon/
          - link "Instagram" [ref=e517] [cursor=pointer]:
            - /url: https://www.instagram.com/petngon/
          - link "TikTok" [ref=e518] [cursor=pointer]:
            - /url: https://www.tiktok.com/@petngonspa
      - generic [ref=e519]:
        - heading "Dịch vụ" [level=5] [ref=e520]
        - generic [ref=e521] [cursor=pointer]: Tắm & Combo Tắm + Vệ sinh
        - generic [ref=e522] [cursor=pointer]: Cắt tỉa lông
        - generic [ref=e523] [cursor=pointer]: Cạo lông
        - generic [ref=e524] [cursor=pointer]: Combo trọn gói
      - generic [ref=e525]:
        - heading "Hỗ trợ" [level=5] [ref=e526]
        - generic [ref=e527] [cursor=pointer]: Câu hỏi thường gặp
        - generic [ref=e528] [cursor=pointer]: Bảng giá phụ thu
        - generic [ref=e529] [cursor=pointer]: Đổi/huỷ lịch
        - generic [ref=e530] [cursor=pointer]: Blog chăm sóc
      - generic [ref=e531]:
        - heading "Liên hệ" [level=5] [ref=e532]
        - paragraph [ref=e533]:
          - generic [ref=e534]: location_on
          - text: 1.09 block A1, chung cư Westgate, Tân Nhựt, Bình Chánh, TP Hồ Chí Minh
        - paragraph [ref=e535]:
          - link "call (+84) 325 305 143" [ref=e536] [cursor=pointer]:
            - /url: tel:+84325305143
            - generic [ref=e537]: call
            - text: (+84) 325 305 143
        - paragraph [ref=e538]:
          - link "mail hello@petngon.vn" [ref=e539] [cursor=pointer]:
            - /url: mailto:hello@petngon.vn
            - generic [ref=e540]: mail
            - text: hello@petngon.vn
    - generic [ref=e541]:
      - generic [ref=e542]: © 2026 Pet NGON. All rights reserved.
      - generic [ref=e543]:
        - text: Made with
        - generic [ref=e544]: favorite
        - text: in HCMC
  - alert [ref=e545]
  - generic [ref=e547]:
    - generic [ref=e548]:
      - generic [ref=e549]:
        - generic [ref=e550]:
          - generic [ref=e551]: event_available
          - text: Đặt lịch grooming
        - heading "Hoàn tất 4 bước nhanh" [level=3] [ref=e552]
      - button "Đóng" [ref=e553] [cursor=pointer]:
        - generic [ref=e554]: close
    - generic [ref=e555]:
      - generic [ref=e556]:
        - generic [ref=e557]: check
        - generic [ref=e559]: Dịch vụ
      - generic [ref=e560]:
        - generic [ref=e561]: check
        - generic [ref=e563]: Bé cưng
      - generic [ref=e564]:
        - generic [ref=e565]: check
        - generic [ref=e567]: Lịch hẹn
      - generic [ref=e568]:
        - generic [ref=e569]: "4"
        - generic [ref=e570]: Địa điểm
    - generic [ref=e572]:
      - heading "Địa điểm thực hiện" [level=4] [ref=e573]
      - generic [ref=e574]:
        - button "store Tại spa 1.09 A1 Westgate, Bình Chánh Không phụ thu" [ref=e575] [cursor=pointer]:
          - generic [ref=e576]: store
          - generic [ref=e577]: Tại spa
          - generic [ref=e578]: 1.09 A1 Westgate, Bình Chánh
          - emphasis [ref=e579]: Không phụ thu
        - button "home_work Tận nhà Thợ đến địa chỉ của bạn +50.000₫ + km" [ref=e580] [cursor=pointer]:
          - generic [ref=e581]: home_work
          - generic [ref=e582]: Tận nhà
          - generic [ref=e583]: Thợ đến địa chỉ của bạn
          - emphasis [ref=e584]: +50.000₫ + km
      - generic [ref=e585]: Địa chỉ chi tiết
      - 'textbox "VD: 123 Nguyễn Huệ, Phường Bến Nghé, Quận 1" [active] [ref=e586]': Yên Bái
      - generic [ref=e587]:
        - generic [ref=e588]:
          - generic [ref=e589]: route
          - generic [ref=e590]: Khoảng cách ước tính
          - generic [ref=e591]: 15.7 km
        - generic [ref=e592]:
          - generic [ref=e593]: home_work
          - generic [ref=e594]: Phụ thu tận nhà (cố định)
          - generic [ref=e595]: + 50.000₫
        - generic [ref=e596]:
          - generic [ref=e597]: payments
          - generic [ref=e598]: Phí di chuyển
          - generic [ref=e599]: + 88.000₫
      - heading "Thông tin liên hệ" [level=4] [ref=e600]
      - generic [ref=e601]:
        - generic [ref=e602]:
          - generic [ref=e603]: Họ tên
          - textbox "Nguyễn Văn A" [ref=e604]
        - generic [ref=e605]:
          - generic [ref=e606]: Số điện thoại
          - textbox "0987 654 321" [ref=e607]
    - generic [ref=e608]:
      - generic [ref=e609]:
        - generic [ref=e610]:
          - generic [ref=e611]: Tắm · Chó nhỏ (3–5kg)
          - generic [ref=e612]: 155.000₫
        - generic [ref=e613]:
          - generic [ref=e614]: + Phụ thu tận nhà
          - generic [ref=e615]: + 50.000₫
        - generic [ref=e616]:
          - generic [ref=e617]: + Phí di chuyển (15.7km)
          - generic [ref=e618]: + 88.000₫
        - generic [ref=e619]:
          - generic [ref=e620]: Tạm tính
          - generic [ref=e621]: 293.000₫
      - generic [ref=e622]:
        - button "chevron_left Quay lại" [ref=e623] [cursor=pointer]:
          - generic [ref=e624]: chevron_left
          - text: Quay lại
        - button "check Xác nhận đặt lịch" [disabled] [ref=e625]:
          - generic [ref=e626]: check
          - text: Xác nhận đặt lịch
```

# Test source

```ts
  148 |     expect(card).toContain('Có tận nhà');
  149 |     expect(card).toContain('Phụ thu tận nhà: +80.000₫');
  150 |   });
  151 | 
  152 |   test('TC-T1-M6-013: Combo tắm cạo tại nhà cộng phụ thu cố định 100.000đ', async ({ page }) => {
  153 |     const the = await theDichVu(page);
  154 |     const card = the.find((t) => t.includes('Combo Tắm + Cạo'))!;
  155 |     expect(card).toContain('Có tận nhà');
  156 |     expect(card).toContain('Phụ thu tận nhà: +100.000₫');
  157 |   });
  158 | 
  159 |   test('TC-T1-M6-014: Tổng tiền = giá gói + phụ thu cố định + phụ thu di chuyển', async ({ page }) => {
  160 |     const modal = await buoc4TaiNha(page);
  161 |     await nhapDiaChi(modal, 'Gò Vấp, TP. Hồ Chí Minh');
  162 | 
  163 |     const tong = await docTongTien(modal);
  164 |     const phi = await docPhiDiChuyen(modal);
  165 |     const dong = await docTongTat(modal);
  166 | 
  167 |     expect(tong, 'Phải hiển thị tổng tiền').not.toBeNull();
  168 |     expect(phi).toBe(24_000);
  169 | 
  170 |     // Tổng = giá gói (Chó nhỏ + Tắm = 155.000₫) + phụ thu tận nhà (50.000₫)
  171 |     //        + phụ thu di chuyển (24.000₫) = 229.000₫
  172 |     expect(tong).toBe(155_000 + 50_000 + 24_000);
  173 | 
  174 |     // Tóm tắt phải liệt kê đủ 3 thành phần.
  175 |     const chuoi = dong.join(' | ');
  176 |     expect(chuoi).toMatch(/155\.000₫/);
  177 |     expect(chuoi).toMatch(/50\.000₫/);
  178 |     expect(chuoi).toMatch(/24\.000₫/);
  179 |   });
  180 | 
  181 |   test('TC-T1-M6-015: Mỗi gói tại nhà ghi rõ chưa gồm phí di chuyển', async ({ page }) => {
  182 |     const the = await theDichVu(page);
  183 |     const taiNha = the.filter((t) => t.includes('Có tận nhà'));
  184 |     expect(taiNha.length).toBeGreaterThan(0);
  185 | 
  186 |     for (const card of taiNha) {
  187 |       expect(card, 'Gói tại nhà thiếu ghi chú "(chưa gồm phí di chuyển)"').toContain(
  188 |         'chưa gồm phí di chuyển',
  189 |       );
  190 |     }
  191 |   });
  192 | 
  193 |   test('TC-T1-M6-016: Không gói nào tại nhà ghi sai thành đã gồm phí di chuyển', async ({ page }) => {
  194 |     const the = await theDichVu(page);
  195 |     for (const card of the) {
  196 |       expect(card, 'Ghi sai "đã gồm phí di chuyển"').not.toMatch(/đã gồm phí di chuyển/i);
  197 |     }
  198 |   });
  199 | 
  200 |   test('TC-T1-M6-017: Bảng khoảng cách có đủ 4 dảng 0-5, 5-10, 10-15, trên 15 km', async ({ page }) => {
  201 |     await page.goto('/vi', { waitUntil: 'domcontentloaded' });
  202 |     await page.waitForSelector('.hm-svc', { timeout: 20_000 });
  203 | 
  204 |     const noiDung = (await page.locator('body').innerText()).replace(/\s+/g, ' ');
  205 |     for (const dai of ['0 – 5 km', '5 – 10 km', '10 – 15 km', 'Trên 15 km']) {
  206 |       expect(noiDung, `Thiếu dải km "${dai}"`).toContain(dai);
  207 |     }
  208 |     // Dải cuối chuyển sang báo giá riêng (FR-M6-06).
  209 |     expect(noiDung).toMatch(/Trên 15 km[\s\S]{0,120}Báo giá riêng/i);
  210 |   });
  211 | 
  212 |   test('TC-T1-M6-018: Trên 15 km hiển thị Liên hệ báo giá riêng theo lộ trình', async ({ page }) => {
  213 |     const modal = await buoc4TaiNha(page);
  214 |     // "Yên Bái" ánh xạ **15.7 km** (> 15 km) — bằng chứng:
  215 |     // `reports/raw/probe-t1-km-2026-11-22.json`.
  216 |     await nhapDiaChi(modal, 'Yên Bái');
  217 | 
  218 |     const km = await docKm(modal);
  219 |     expect(km, 'Địa chỉ này phải nằm trên 15 km').not.toBeNull();
  220 |     expect(km!, 'Địa chỉ này phải nằm trên 15 km').toBeGreaterThan(15);
  221 | 
  222 |     const noiDung = await modal.innerText();
  223 |     // FR-M6-06: trên 15 km phải báo giá riêng.
  224 |     //
  225 |     // LỖI THẬT CỦA SITE ĐÍCH — bằng chứng:
  226 |     //   `reports/raw/probe-t1-km-2026-11-22.json` → "Yên Bái" = 15.7 km,
  227 |     //   phí di chuyển hiển thị **88.000₫** (con số cố định), không phải
  228 |     //   "Liên hệ — Báo giá riêng".
  229 |     // Ghi nhận trong defect log (DEF-026).
  230 |     expect(
  231 |       noiDung,
  232 |       'Trên 15 km phải hiện "Liên hệ — Báo giá riêng" thay vì con số phụ thu cố định',
  233 |     ).toMatch(/Liên hệ[\s\S]{0,60}Báo giá riêng/i);
  234 |   });
  235 | 
  236 |   test('TC-T1-M6-019: Nhập địa chỉ xa khoảng 20 km không hiển thị con số phụ thu cố định', async ({
  237 |     page,
  238 |   }) => {
  239 |     const modal = await buoc4TaiNha(page);
  240 |     // Địa chỉ xa: "Yên Bái" → 15.7 km theo bảng tra cứu của site.
  241 |     await nhapDiaChi(modal, 'Yên Bái');
  242 | 
  243 |     const noiDung = await modal.innerText();
  244 |     // FR-M6-06: không hiện con số phụ thu cố định khi trên 15 km.
  245 |     //
  246 |     // LỖI THẬT CỦA SITE ĐÍCH — cùng nguyên nhân với TC-T1-M6-018 (DEF-026):
  247 |     // site vẫn tính và hiển thị phụ thu theo công thức (88.000₫ cho 15.7 km).
> 248 |     expect(noiDung).toMatch(/Liên hệ[\s\S]{0,60}Báo giá riêng/i);
      |                     ^ Error: expect(received).toMatch(expected)
  249 |   });
  250 | });
  251 | 
```