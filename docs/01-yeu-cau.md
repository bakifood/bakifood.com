# Yêu cầu — Bakifood.com (website giới thiệu sản phẩm Baki Food)

> Người viết: product-analyst (Nguyễn Thu Hà) · Trạng thái: **CEO ĐÃ DUYỆT 18/12/2026** (kể cả các mục theo mặc định ở mục 6)

## 0. Hiện trạng web cũ https://bakifood.vn/ (khảo sát 18/12/2026)

- **Nền tảng:** WordPress + WooCommerce, do Xuân Media làm. Bản quyền 2026.
- **Thương hiệu:** Bakifood, "Quà Tặng Sức Khỏe". Khẩu hiệu: "Ăn Ngon - Dáng Thon - Sống Trọn". Pháp nhân: Công ty CP Thực phẩm Sức khỏe Baker Baking Food, MST/ĐKKD 0109342611 (cấp 15/09/2020).
- **Menu chính:** Trang chủ · Giới thiệu · Cửa hàng · Gia công & Sản xuất (`/bakerbaking/`) · Blog & tin tức · Liên hệ. Có thêm ô tìm kiếm, giỏ hàng, đăng nhập/đăng ký.
- **Danh mục và số sản phẩm** (tổng **58 sản phẩm**):
  - Bánh quy & kẹo healthy (6): Bánh quy ít ngọt giàu dinh dưỡng; Kẹo nougat, kẹo táo đỏ
  - Hạt dinh dưỡng & trà (1): Nho khô, táo đỏ, hạt điều; Trà hoa dưỡng nhan
  - Bánh Trung Thu (21)
  - BST Set quà Tết (15)
  - Sản phẩm bánh kẹo Tết (15)
  - Một sản phẩm có thể nằm ở nhiều danh mục. Có vài sản phẩm trùng tên (ví dụ hai mục "Bagel Chips Bơ Tỏi").
- **Trang sản phẩm:** tên, phụ đề, 1 ảnh chính (có zoom), mô tả (thành phần, công dụng, đóng gói, bảo quản), khối "Sản phẩm tương tự", nút chia sẻ mạng xã hội. **Không hiện giá, không có nút "Thêm vào giỏ" hay "Mua ngay"**. Giỏ hàng chỉ còn là biểu tượng, thực tế không bán được trực tuyến.
- **Trang chủ:** banner BST hộp quà Tết "Đại Việt Khai Xuân" 2027, khối gia công bánh kẹo Tết, 6 sản phẩm nổi bật, cam kết (chất lượng, giao toàn quốc, đổi trả), khoảng 25 logo đối tác.
- **Gia công & Sản xuất (B2B, OEM/ODM):** dịch vụ gia công bánh trung thu, bánh kẹo Tết, bánh healthy, hạt, quà doanh nghiệp, phát triển công thức riêng, thiết kế bao bì. Quy trình 4 bước (Tư vấn → Làm mẫu → Sản xuất & đóng gói → Giao hàng & hỗ trợ). Nêu HACCP, GMP, ISO 22000, "100+ đối tác lâu năm".
- **Giới thiệu:** câu chuyện, sứ mệnh, giá trị cốt lõi, ISO/HACCP, thư viện khoảng 20 ảnh. Không có số liệu cụ thể về nhà máy.
- **Blog & tin tức:** 7 bài, **toàn bộ là trang chính sách** (thanh toán, đổi trả hoàn tiền, kiểm hàng, hướng dẫn mua hàng, điều khoản, giao hàng, bảo mật). Không có bài tin tức thật.
- **Liên hệ:** địa chỉ Số 20 Ngõ 166 Trần Duy Hưng, P. Yên Hòa, Hà Nội · Email bakerbakingfood@gmail.com · Giờ làm việc T2–T7, 8:00–17:30 · Form "Liên hệ – Hợp tác", chọn "Tư vấn sản phẩm" hoặc "Hợp tác gia công". Không có bản đồ.
- **Kênh bán / mạng xã hội:** Zalo OA zalo.me/0777122468 · Facebook facebook.com/bakifood.vn · Instagram instagram.com/bakifood.vn. **Không thấy liên kết Shopee, Lazada, TikTok Shop.**
- **Lỗi thấy trên web cũ:** hotline hiển thị 0777.333.868 nhưng link gọi là 0777333888. Số Zalo (0777122468) lại khác cả hai.
- **Nhận diện:** logo chữ "Bakifood – Quà Tặng Sức Khỏe" ở đầu trang. Footer có dấu "Đã thông báo Bộ Công Thương" (online.gov.vn). Web mới **không** lấy logo từ web cũ mà dùng bộ logo gốc CEO gửi tại `docs/brand/` (xem F10).

## 1. Mục tiêu

Làm website mới tại tên miền **bakifood.com** (CEO đã mua) giới thiệu thương hiệu và sản phẩm Baki Food, thay cho bakifood.vn. Giữ logo và nhận diện thương hiệu, giao diện hiện đại, có hiệu ứng hấp dẫn nhưng vẫn tải nhanh trên điện thoại.

Website phải đạt hai việc chính:
1. **Khách lẻ / khách mua quà** xem sản phẩm, set quà Tết, bánh Trung Thu rồi bấm sang kênh mua (Zalo / gọi hotline / Facebook).
2. **Khách doanh nghiệp (B2B)** tìm hiểu dịch vụ gia công OEM/ODM và quà tặng doanh nghiệp, rồi gửi yêu cầu tư vấn.

Hiện nay web cũ có giỏ hàng nhưng thực tế không bán trực tuyến: khách xem rồi liên hệ Zalo/hotline. Bản mới làm đúng luồng đó cho gọn, bỏ giỏ hàng và tài khoản.

## 2. Người dùng

| Vai trò | Họ cần làm gì | Số lượng |
|---|---|---|
| Khách lẻ (chủ yếu dùng điện thoại) | Xem sản phẩm, thành phần, công dụng; hỏi giá, đặt mua qua Zalo/hotline | Chưa có số liệu truy cập (hỏi CEO nếu có Google Analytics) |
| Khách mua quà / doanh nghiệp mua quà Tết, Trung Thu | Xem bộ sưu tập set quà, gửi yêu cầu báo giá số lượng lớn | Theo mùa, tăng mạnh trước Tết và Trung Thu |
| Đối tác gia công (B2B, OEM/ODM) | Xem năng lực, chứng nhận, quy trình; gửi yêu cầu hợp tác | Ít, nhưng giá trị đơn lớn |
| Nhân viên Baki Food | Nhận yêu cầu tư vấn từ form qua email | 1–3 người (cần CEO xác nhận) |
| Người quản trị nội dung (CEO + nhân viên được CEO cấp quyền) | Vào trang quản trị (F17) để thêm/sửa/ẩn sản phẩm, đổi banner theo mùa, sửa liên hệ, chính sách, đăng tin | 1–3 người (CEO xác nhận danh sách) |
| Đội công nghệ (nội bộ) | Cấp/thu hồi tài khoản quản trị theo yêu cầu CEO; sửa nội dung qua file dữ liệu khi trang quản trị gặp sự cố (F15) | — |

## 3. Tính năng bản này (MVP)

### F1 — Trang chủ
- Mô tả: banner chính (hero) có hiệu ứng, khẩu hiệu thương hiệu, các danh mục, sản phẩm nổi bật, khối bộ sưu tập theo mùa (hiện tại: Tết 2027), khối gia công B2B, cam kết chất lượng/chứng nhận, logo đối tác, lời kêu gọi liên hệ.
- Tiêu chí nghiệm thu:
  - [ ] Khi mở trang chủ, thì thấy logo Baki Food, slogan "Ăn ngon - Dáng thon - Sống trọn" và ít nhất một nút hành động ("Xem sản phẩm" hoặc "Liên hệ đặt hàng") ngay trong màn hình đầu tiên, trên cả máy tính (1366×768) và điện thoại (375×667).
  - [ ] Khi cuộn trang chủ, thì lần lượt thấy đủ các khối: danh mục, sản phẩm nổi bật (ít nhất 6), bộ sưu tập theo mùa, gia công B2B, chứng nhận/cam kết, đối tác, liên hệ.
  - [ ] Khi bấm một danh mục hoặc một sản phẩm nổi bật, thì sang đúng trang danh mục / trang sản phẩm đó.

### F2 — Danh mục và danh sách sản phẩm
- Mô tả: trang tất cả sản phẩm và trang từng danh mục, giữ đúng các danh mục trên web cũ. Có lọc theo danh mục. Tìm kiếm theo tên sản phẩm.
- Tiêu chí nghiệm thu:
  - **Danh sách chuẩn để đối chiếu:** file danh sách sản phẩm chốt (`docs/danh-sach-san-pham.md` hoặc tên tech-lead đặt trong `02-ky-thuat.md`). Developer tạo file này bằng cách trích toàn bộ sản phẩm của bakifood.vn rồi gộp mục trùng tên/trùng nội dung. Manager duyệt. Mỗi dòng có: tên, đường dẫn cũ trên bakifood.vn, (các) danh mục, cờ "Theo mùa", và cờ "đã gộp vào sản phẩm X" nếu là mục trùng. Số sản phẩm chuẩn là số dòng không bị gộp trong file này, **không phải con số 58**.
  - [ ] Khi mở trang "Sản phẩm", thì số thẻ sản phẩm bằng đúng số sản phẩm (không bị gộp) trong danh sách chuẩn, mỗi sản phẩm xuất hiện đúng một lần, mỗi thẻ có ảnh, tên và nút xem chi tiết dẫn tới trang chi tiết (không 404).
  - [ ] Khi chọn một danh mục, thì chỉ hiện các sản phẩm mà danh sách chuẩn ghi thuộc danh mục đó, đủ số lượng. Sản phẩm thuộc nhiều danh mục hiện ở từng danh mục liên quan. Có lựa chọn "Tất cả" để bỏ lọc.
  - [ ] Khi gõ "mochi" vào ô tìm kiếm, thì kết quả gồm mọi sản phẩm có chữ "mochi" trong tên theo danh sách chuẩn (web cũ có ví dụ "Bánh Bông Lan Mochi Trứng Chảy", "Bánh Bông Lan Mochi Chocolate Baki Foods"). Tương tự với "bagel" (ví dụ "Bagel Chips Phô Mai", "Bagel Chips Rong Biển"). Khi gõ từ không sản phẩm nào khớp (ví dụ "xyzabc"), thì hiện "Không tìm thấy sản phẩm" kèm nút Zalo và số hotline.
  - [ ] Tìm kiếm không phân biệt hoa thường và tìm được cả khi gõ không dấu (gõ "banh deo" ra các sản phẩm "Bánh dẻo").

### F3 — Trang chi tiết sản phẩm
- Mô tả: ảnh sản phẩm (xem phóng to, nhiều ảnh nếu có), tên, quy cách/khối lượng, mô tả, thành phần, công dụng, bảo quản, sản phẩm liên quan, các nút mua qua kênh có sẵn, nút **"Nhận tư vấn"** mở form LIÊN HỆ TƯ VẤN (F5) với sản phẩm điền sẵn. **Hiện giá bán lẻ** với nhãn "Giá bán lẻ (đã gồm VAT)", đúng giá trong catalogue (set quà: giá từng phiên bản; hàng túi: kèm đơn vị, ví dụ "/túi 500g"). Sản phẩm chưa có giá thì hiện "Giá: liên hệ để nhận báo giá". Vẫn giữ nút "Liên hệ báo giá" (Zalo), Gọi, Nhận tư vấn (Q3, đổi 21/12/2026).
- Tiêu chí nghiệm thu:
  - [ ] Khi mở một sản phẩm, thì thấy: ảnh, tên, mô tả, ít nhất 3 sản phẩm liên quan (luôn bắt buộc). Quy cách/khối lượng và thành phần hiện nếu file dữ liệu có. **Sản phẩm thiếu trường nào thì ẩn hẳn dòng/khối đó**, không hiện nhãn trống, "N/A" hay "—".
  - [ ] Nút "Đặt qua Zalo" có đường dẫn đúng `https://zalo.me/0777122468` (kiểm tự động). Khi bấm trên điện thoại thật có cài Zalo, thì mở app Zalo vào đúng OA Baki Food. Trên máy tính thì mở trang zalo.me (kiểm tay).
  - [ ] Khi bấm "Gọi đặt hàng" trên điện thoại, thì máy mở trình gọi số **0777.333.868**. Số hiển thị và số trong link gọi giống nhau trên mọi trang.
  - [ ] Sản phẩm có giá trong file dữ liệu thì trang chi tiết hiện nhãn "Giá bán lẻ (đã gồm VAT)" và đúng giá catalogue Tết 2027 (set quà: mỗi phiên bản một dòng, kèm kích thước hộp và trọng lượng; hàng túi: kèm đơn vị in trong catalogue). Thẻ sản phẩm hiện giá (set quà: "Từ" giá thấp nhất). Sản phẩm chưa có giá thì hiện "Giá: liên hệ để nhận báo giá". Khi bấm "Liên hệ báo giá", thì mở Zalo OA (0777.122.468).
  - [ ] Nút "Nhắn Facebook" có đường dẫn đúng `https://m.me/bakifood.vn` (Messenger của fanpage facebook.com/bakifood.vn). Khi bấm trên điện thoại thật thì mở khung nhắn tin với fanpage Bakifood. Nếu link m.me không mở được fanpage lúc kiểm, thì đích thay thế là `https://www.facebook.com/bakifood.vn`, ghi lại vào `02-ky-thuat.md`.
  - [ ] Trang sản phẩm không có nút "Thêm vào giỏ", không có thanh toán, và không có bộ chọn số lượng kiểu giỏ hàng (ô hoặc nút +/− số lượng nằm ngoài form). Ô "Số lượng" bên trong form Liên hệ tư vấn (F5) được phép.

### F4 — Gia công & Sản xuất (B2B)
- Mô tả: trang riêng cho dịch vụ OEM/ODM và quà tặng doanh nghiệp: dịch vụ, năng lực, chứng nhận (HACCP, GMP, ISO 22000), quy trình 4 bước, đối tác, form yêu cầu hợp tác.
- Tiêu chí nghiệm thu:
  - [ ] Khi mở trang Gia công, thì thấy đủ: danh sách dịch vụ, quy trình 4 bước, chứng nhận, logo đối tác, form yêu cầu.
  - [ ] Khi bấm nút "Nhận tư vấn" ở banner, thì trang cuộn mượt tới form yêu cầu.

### F5 — Form "LIÊN HỆ TƯ VẤN"
- Mô tả: form có tiêu đề **"LIÊN HỆ TƯ VẤN"**, dùng chung ở trang Liên hệ, trang Gia công và trang chi tiết sản phẩm (mở qua nút "Nhận tư vấn"). Đây là yêu cầu tư vấn: **không có giá, không thanh toán, không phải đặt hàng**. Nhân viên Baki Food gọi lại cho khách. Trên web và trong email không dùng chữ "đặt hàng" cho form này.
  - **Trường** (* là bắt buộc): Họ tên*, Số điện thoại*, Nhu cầu (chọn một: Tư vấn sản phẩm / Đặt quà – mua số lượng / Hợp tác gia công), Nội dung, ô Đồng ý*. Trang chi tiết sản phẩm gửi kèm tên sản phẩm đang xem (trường ẩn "Sản phẩm quan tâm"). Bỏ Email, Số lượng, Địa chỉ/khu vực giao trên form (CEO 20/12/2026).
  - **Người nhận:** gửi một email tới nhiều người nhận: **email CEO** và **bakerbakingfood@gmail.com**. Địa chỉ cụ thể cấu hình qua `.env`, không ghi vào tài liệu.
  - Có chống spam.
- Tiêu chí nghiệm thu:
  - [ ] Tiêu đề và các nhãn của form (kể cả nút gửi) gọi là "Liên hệ tư vấn" và không dùng chữ "Đặt hàng". Quy định này chỉ áp cho form. Nút "Gọi đặt hàng" (F3) giữ nguyên. Form không có ô giá, tổng tiền hay phương thức thanh toán. Sau khi gửi, thông báo cảm ơn có câu "Nhân viên Baki Food sẽ gọi lại cho bạn" (hoặc câu tương đương đã duyệt trong `04-thiet-ke.md`).
  - [ ] Ô Nhu cầu có đúng 3 lựa chọn: "Tư vấn sản phẩm", "Đặt quà – mua số lượng", "Hợp tác gia công". Mặc định chọn "Tư vấn sản phẩm". Mở form từ trang Gia công thì mặc định chọn "Hợp tác gia công".
  - [ ] Trên trang chi tiết sản phẩm, khi bấm "Nhận tư vấn", thì form mở ra (hoặc cuộn tới form) và email nhận được có dòng "Sản phẩm quan tâm" đúng tên sản phẩm đang xem (trường ẩn, người dùng không cần nhập).
  - [ ] Khi bỏ trống họ tên hoặc số điện thoại, hoặc không tích ô Đồng ý, rồi bấm Gửi, thì form báo lỗi tiếng Việt ngay tại ô đó và không gửi.
  - [ ] Ô Số lượng chỉ nhận số nguyên từ 1 đến 100.000, nhập bằng chữ số. "1" và "100000" hợp lệ. Nhập "0", "-5", "100001", "abc" hay "1,5" thì báo "Số lượng không hợp lệ" và không gửi. Bỏ trống thì vẫn gửi được.
  - [ ] Ô Email nếu có nhập thì phải đúng dạng địa chỉ email, tên miền chỉ gồm ký tự ASCII. Nhập "abc@" hay "abc@bánhkẹo.vn" (tên miền có dấu) thì báo "Email chưa đúng định dạng" và không gửi. "abc@bakifood.com" thì hợp lệ. Bỏ trống thì vẫn gửi được.
  - **Số điện thoại hợp lệ** (bỏ dấu cách, dấu chấm, dấu gạch trước khi kiểm; nếu bắt đầu bằng "+84" hoặc "84" thì đổi thành "0"):
    - Di động: đúng 10 chữ số, bắt đầu bằng 03, 05, 07, 08 hoặc 09. Ví dụ hợp lệ: "0777333868", "0777.333.868", "0777 333 868", "+84777333868", "+84 777 333 868".
    - Cố định: 10–11 chữ số, bắt đầu bằng 02. Ví dụ hợp lệ: "02412345678", "024 1234 5678".
    - Ví dụ không hợp lệ: "12345", "0777333", "07773338681", "0177333868", "abc0777333868".
  - [ ] Khi nhập từng ví dụ hợp lệ ở trên, thì form chấp nhận. Khi nhập từng ví dụ không hợp lệ, thì form báo "Số điện thoại không hợp lệ" ngay tại ô và không gửi.
  - [ ] Khi gửi hợp lệ, thì người gửi thấy thông báo cảm ơn. Trong vòng 5 phút, **cả hai** hộp thư (email CEO và bakerbakingfood@gmail.com) đều nhận được email có tiêu đề "[Bakifood.com] Liên hệ tư vấn - <Nhu cầu> - <Họ tên>". Nội dung liệt kê theo thứ tự: Nhu cầu, Họ tên, Số điện thoại, Email, Sản phẩm quan tâm, Số lượng, Địa chỉ/khu vực giao, Nội dung, Đã đồng ý (Có), Trang gửi form, Thời gian gửi. Trường người gửi bỏ trống thì ghi "(không nhập)". Nếu một người nhận lỗi thì người nhận còn lại vẫn nhận được email. **Người xác nhận:** CEO kiểm hộp thư của mình. Hộp thư bakerbakingfood@gmail.com do người CEO chỉ định kiểm (mục 6, d). Trước đó QA kiểm trên hộp thư thử cấu hình qua `.env`.
  - [ ] Chống gửi dồn: khi cùng một địa chỉ IP gửi quá N lần trong một khoảng thời gian T (N, T và thời gian mở khoá theo `02-ky-thuat.md`; N phải đủ lớn để nhiều nhân viên dùng chung mạng công ty không bị chặn khi gửi bình thường), thì lần gửi vượt bị từ chối, không có email nào được gửi đi, và người gửi thấy thông báo tiếng Việt: "Bạn đã gửi quá nhiều lần. Vui lòng thử lại sau hoặc gọi 0777.333.868 / nhắn Zalo." Hết thời gian khoá thì gửi lại được.
  - [ ] Chống máy gửi tự động: khi một lượt gửi bị cơ chế chống spam đánh dấu là máy (cơ chế cụ thể theo `02-ky-thuat.md`; QA giả lập theo hướng dẫn trong đó), thì không có email nào gửi đến hộp thư. Người dùng thật gửi bình thường không phải làm thêm bước nào ngoài những gì ghi trong `04-thiet-ke.md`.
  - [ ] Khi gửi mà máy chủ hoặc dịch vụ email lỗi (hay mất mạng), thì form hiện thông báo tiếng Việt "Gửi chưa thành công. Vui lòng thử lại hoặc gọi 0777.333.868 / nhắn Zalo." kèm nút gọi và nút Zalo. Mọi nội dung đã nhập vẫn còn nguyên trong form để gửi lại. Không hiện thông báo cảm ơn.
  - [ ] Ô Đồng ý có câu đồng ý cho Baki Food dùng thông tin để liên hệ tư vấn, kèm link sang Chính sách bảo mật. Ô này mặc định chưa tích.
  - **Yêu cầu cho chính sách bảo mật** (giao phòng đang biên tập chính sách): thêm "Sản phẩm quan tâm", "Số lượng" và "Địa chỉ/khu vực giao" vào danh sách dữ liệu thu qua form. Ghi rõ người nhận là bộ phận tư vấn và lãnh đạo Baki Food, mục đích là gọi lại tư vấn, thời hạn lưu 12 tháng (mục 6, l). Phải xong phần này trước khi bật form.
  - [ ] Chính sách bảo mật trên web có nhắc tới các trường Sản phẩm quan tâm, Số lượng, Địa chỉ/khu vực giao.

### F6 — Giới thiệu
- Mô tả: câu chuyện thương hiệu, sứ mệnh, giá trị cốt lõi, chứng nhận, thư viện ảnh. Nội dung lấy từ web cũ, biên tập lại cho gọn.
- Tiêu chí nghiệm thu:
  - [ ] Khi mở trang Giới thiệu, thì thấy đủ các phần: câu chuyện, sứ mệnh, giá trị cốt lõi, chứng nhận, thư viện ảnh (bấm ảnh thì xem phóng to).

### F7 — Liên hệ và nút liên hệ nổi
- Mô tả: trang Liên hệ có địa chỉ, hotline, email, giờ làm việc, bản đồ Google Maps, form (F5). Mọi trang có nút nổi Zalo và Gọi ở góc màn hình.
- Tiêu chí nghiệm thu:
  - [ ] Khi mở bất kỳ trang nào ở chiều rộng 360px và 390px, thì thấy nút nổi Zalo và Gọi. Ở mọi vị trí cuộn, kể cả cuối trang, khung của nút nổi không đè lên khung của bất kỳ nút, link, ô nhập hay nút Gửi nào khác (kiểm tự động bằng so khung phần tử). Cho phép đè lên chữ thường hoặc ảnh, miễn là cuối trang có khoảng trống đủ để cuộn chữ ra khỏi vùng nút nổi.
  - [ ] Khi mở trang Liên hệ, thì thấy bản đồ đúng địa chỉ Số 20 Ngõ 166 Trần Duy Hưng, hotline 0777.333.868, Zalo 0777.122.468, email bakerbakingfood@gmail.com.

### F8 — Chính sách và thông tin pháp lý
- Mô tả: 7 trang chính sách chuyển từ web cũ (thanh toán, đổi trả hoàn tiền, kiểm hàng, hướng dẫn mua hàng, điều khoản, giao hàng, bảo mật), đặt ở footer, không để trong "Tin tức" như web cũ. Footer có tên pháp nhân, MST, địa chỉ, dấu Bộ Công Thương.
- Tiêu chí nghiệm thu:
  - **Nội dung chuẩn:** chép nguyên văn 7 trang từ bakifood.vn. Chỉ bỏ các câu hoặc đoạn nói về giỏ hàng, thêm vào giỏ, đăng ký/đăng nhập tài khoản, thanh toán trên web; sửa số hotline thành 0777.333.868. Không viết thêm điều khoản mới. Bản chép kèm danh sách đoạn đã bỏ hoặc sửa, lưu cùng file dữ liệu để đối chiếu. CEO đọc và duyệt nội dung khi duyệt bàn giao, chịu trách nhiệm nội dung pháp lý.
  - [ ] Khi bấm từng link trong 7 link chính sách ở footer, thì mở đúng trang có tiêu đề tương ứng, không 404. Nội dung khớp bản web cũ, trừ các đoạn có trong danh sách đã bỏ hoặc sửa.
  - [ ] Footer hiển thị tên công ty, MST 0109342611, địa chỉ, hotline, email, link mạng xã hội trên mọi trang.
  - [ ] Tìm trong 7 trang chính sách không còn các cụm "giỏ hàng", "thêm vào giỏ", "đăng ký tài khoản", "đăng nhập", "thanh toán trực tuyến", "0777333888".

### F9 — Tin tức (cấu trúc sẵn, nội dung tối thiểu)
- Mô tả: trang danh sách bài viết và trang chi tiết bài. Web cũ chưa có bài tin tức thật nên bản đầu chỉ dựng khung và đăng tối đa 3 bài mẫu do CEO cung cấp hoặc duyệt. Nếu CEO chưa có bài thì ẩn mục này khỏi menu.
- Tiêu chí nghiệm thu:
  - [ ] Khi có ít nhất 1 bài, thì mục "Tin tức" hiện trên menu. Bài có tiêu đề, ngày, ảnh đại diện, nội dung và 3 nút chia sẻ: Facebook, Zalo, Sao chép link (bấm thì link bài vào bộ nhớ tạm, có báo "Đã sao chép"). Chưa có bài thì QA dùng một bài thử trong file dữ liệu rồi xoá sau khi kiểm.
  - [ ] Khi chưa có bài nào, thì menu không hiện mục "Tin tức".

### F10 — Nhận diện thương hiệu
- Mô tả: dùng bộ logo gốc CEO gửi tại `docs/brand/` (xem `docs/brand/README.md`): logo có slogan (`logo-main/`), logo không slogan (`logo-non-slogan/`), biểu tượng (`icon/`), mỗi loại có bản màu chính, đen, trắng và file vector AI/EPS/PDF. Màu chính **#80BD41** (xanh lá). Slogan **"Ăn ngon - Dáng thon - Sống trọn"**. Thương hiệu chưa quy định font, nên Phòng Thiết kế đề xuất font hỗ trợ đầy đủ tiếng Việt, hợp với logo, ghi vào `04-thiet-ke.md`. Phòng Thiết kế đề xuất thêm bộ màu phụ, nhưng màu chính và logo giữ nguyên, không vẽ lại.
- Tiêu chí nghiệm thu:
  - [ ] Logo trên web là file SVG (không phải PNG hay JPG) xuất từ file vector gốc trong `docs/brand/`. Tỉ lệ rộng/cao khi hiển thị lệch so với file gốc không quá 1% ở mọi chiều rộng trong F13. Header dùng logo không slogan. Trên nền tối dùng bản trắng.
  - [ ] Màu chủ đạo trên web (nút chính, điểm nhấn) đúng mã #80BD41.
  - [ ] Favicon dùng file trong `docs/brand/icon/`. Ảnh chia sẻ mạng xã hội (Open Graph) mang logo Baki Food.
  - [ ] Slogan hiển thị đúng chính tả "Ăn ngon - Dáng thon - Sống trọn" ở trang chủ hoặc footer.
  - [ ] Font: với mỗi font ghi trong `04-thiet-ke.md`, hiển thị một trang thử chứa đủ 134 chữ cái có dấu tiếng Việt (67 thường + 67 hoa, ví dụ ă ắ ằ ẳ ẵ ặ â … ỹ ỵ và bản hoa) ở mọi độ đậm dùng trên web. Chrome DevTools (Computed → Rendered Fonts) chỉ báo đúng font đó, không có font dự phòng của hệ thống.
  - [ ] Ảnh sản phẩm: bản này dùng ảnh lấy từ bakifood.vn. Tỉ lệ rộng/cao của mọi ảnh sản phẩm khi hiển thị lệch so với ảnh gốc không quá 1%: ảnh được cắt hoặc chừa viền, không bị kéo giãn. Thay một ảnh bằng ảnh khác kích thước (chỉ thay file và đường dẫn trong file dữ liệu) thì trang vẫn hiển thị đúng mà không phải sửa file giao diện.

### F11 — Trải nghiệm và hiệu ứng
- Mô tả: hiệu ứng hiện đại, mượt: chữ/ảnh hiện dần khi cuộn tới, hover trên thẻ sản phẩm, chuyển trang mượt, banner hero có chuyển động nhẹ. Hiệu ứng không được làm chậm trang hay gây khó chịu.
- Tiêu chí nghiệm thu:
  - [ ] Khi bật "giảm chuyển động" (prefers-reduced-motion: reduce, giả lập trong DevTools), thì không còn hiệu ứng nào làm phần tử dịch chuyển, phóng to/thu nhỏ hay xoay: hiện khi cuộn, parallax, chuyển động tự chạy ở banner, cuộn mượt. Chỉ được giữ hiệu ứng đổi màu hoặc đổi độ mờ trong không quá 200ms. Mọi nội dung hiện ngay, đầy đủ.
  - [ ] Khi tắt JavaScript, thì ở trang chủ, danh sách sản phẩm, chi tiết sản phẩm vẫn thấy tên, ảnh, mô tả sản phẩm. Không phần nội dung nào bị ẩn hay trong suốt vì chờ hiệu ứng.
  - [ ] Hiệu ứng không làm xô lệch bố cục: CLS ≤ 0,1 trên mọi trang đo ở F12, kể cả khi cuộn hết trang.
  - [ ] Đo bằng Chrome DevTools Performance (giả lập mobile, CPU chậm 4 lần), cuộn trang chủ từ đầu đến cuối trong khoảng 5 giây: không có tác vụ dài quá 200ms. Đây là chuẩn duy nhất về độ mượt, không đánh giá bằng mắt.
  - [ ] Không có video hay âm thanh tự phát có tiếng.

### F12 — Hiệu năng (đo được)
- **Cách đo:** Lighthouse chế độ **mobile** (cài đặt mặc định), chạy 3 lần mỗi trang, lấy **trung vị** từng chỉ số. Đo trên bản staging cấu hình giống production (cùng nơi chạy, có nén, có CDN/HTTP2 nếu production có, theo `02-ky-thuat.md`), hoặc trên production ngay sau khi lên. Số đo trên máy dev chạy cục bộ không dùng để nghiệm thu. Các trang đo: trang chủ, danh sách sản phẩm, một trang chi tiết sản phẩm, trang gia công.
- Tiêu chí nghiệm thu:
  - [ ] Performance ≥ 85, Accessibility ≥ 90, Best Practices ≥ 90, SEO ≥ 95.
  - [ ] LCP ≤ 2,5 giây, CLS ≤ 0,1, TBT ≤ 200ms.
  - [ ] Ảnh dùng WebP hoặc AVIF. Ở chiều rộng 390px và 1366px, mỗi ảnh tải về có chiều rộng điểm ảnh không quá 2 lần chiều rộng hiển thị (đã tính mật độ điểm ảnh của màn hình giả lập). Ảnh nằm dưới màn hình đầu tiên chỉ tải khi cuộn tới gần (Lighthouse không báo "Defer offscreen images" và "Properly size images").

### F13 — Responsive
- Tiêu chí nghiệm thu:
  - [ ] Ở các chiều rộng 360, 390, 768, 1024, 1366, 1920px, không có thanh cuộn ngang, chữ không tràn, nút bấm được (vùng chạm ≥ 44×44px trên điện thoại).
  - [ ] Trên điện thoại, menu thu vào nút menu. Bấm thì mở danh sách đủ các mục như trên máy tính.
  - [ ] Trên Chrome, Edge, Firefox (máy tính) bản ổn định mới nhất lúc kiểm, chạy được toàn bộ kịch bản tự động. "Hiển thị đúng" nghĩa là đạt các tiêu chí khác của F13 và không có lỗi JavaScript trong console.
  - [ ] Trên **iPhone thật** (Safari) và trình duyệt trong app **Zalo** và **Facebook** (iPhone hoặc Android thật): mở trang chủ, một trang sản phẩm, trang liên hệ, bấm nút Zalo/Gọi, gửi form một lần. Mọi bước chạy được, bố cục đạt tiêu chí F13.1. **Người kiểm:** CEO hoặc người CEO chỉ định, dùng máy của mình, theo bản rút gọn trong `05-kiem-thu.md`. Ghi lại model máy, phiên bản hệ điều hành, phiên bản app lúc kiểm. Kiểm Safari tự động (Playwright WebKit) chỉ để tham khảo.

### F14 — SEO cơ bản
- Tiêu chí nghiệm thu:
  - [ ] Mỗi trang có tiêu đề (title) và mô tả (meta description) riêng, không trùng nhau. Mỗi trang có đúng một thẻ H1.
  - [ ] Đường dẫn tiếng Việt không dấu, dễ đọc (ví dụ `/san-pham/banh-tao-do-me-den-oc-cho-240g`).
  - [ ] Có `sitemap.xml` và `robots.txt`. Trang sản phẩm có dữ liệu có cấu trúc (schema.org Product), trang chủ có Organization/LocalBusiness.
  - [ ] Khi chia sẻ link lên Facebook/Zalo, thì hiện ảnh, tiêu đề, mô tả đúng của trang (Open Graph).
  - [ ] Ảnh có thuộc tính alt mô tả nội dung.
  - [ ] Địa chỉ chuẩn là **https://bakifood.com** (không www). Khi vào `http://bakifood.com`, `http://www.bakifood.com`, `https://www.bakifood.com` (kèm bất kỳ đường dẫn nào), thì chuyển 301 về đúng đường dẫn đó trên `https://bakifood.com`, chỉ 1 bước. Thẻ canonical của mọi trang trỏ về `https://bakifood.com/...`.
  - [ ] **301 từ bakifood.vn.** Danh sách URL cũ gồm: toàn bộ URL trong sitemap bakifood.vn, các URL đã liệt kê khi khảo sát (mục 0), và URL lấy từ Google Search Console của bakifood.vn nếu CEO cấp quyền. Bảng ánh xạ cũ → mới lưu trong dự án: sản phẩm giữ nguyên thì về trang sản phẩm mới tương ứng; sản phẩm bị gộp thì về sản phẩm giữ lại; trang không còn (giỏ hàng, tài khoản, quên mật khẩu) thì về trang chủ; URL cũ không có trong bảng thì về trang chủ. Khi lên web, kiểm toàn bộ bảng: mọi URL trả 301 về đúng đích, chỉ 1 bước, đích trả 200. Kiểm sau khi cấu hình xong trên tên miền thật, không kiểm được ở staging. Phụ thuộc quyền quản lý bakifood.vn (mục 5). devops-release làm vào ngày lên web.
  - [ ] **Đo truy cập (GA4 + Search Console):** gắn khi CEO cấp tài khoản hoặc quyền. Chưa có tài khoản thì **không chặn bàn giao**: ghi lại là việc còn lại, làm theo luồng việc nhỏ khi có. Khi đã gắn, GA4 ghi được 3 sự kiện tên thống nhất `click_zalo`, `click_call`, `submit_form` (thấy trong GA4 DebugView khi bấm thử). Chỉ dùng đo truy cập, không bật tính năng quảng cáo hay Google Signals. **(Mặc định, CEO xác nhận)** Không hiện thanh đồng ý cookie. Chính sách bảo mật thêm một đoạn ngắn nói web dùng Google Analytics để thống kê lượt truy cập.

### F15 — Nội dung lưu dạng file dữ liệu (phương án dự phòng cho F17)
- Mô tả: sản phẩm, danh mục, banner theo mùa, bài viết, thông tin liên hệ, chính sách lưu tách khỏi phần giao diện. Cách sửa chính là trang quản trị (F17). F15 là **phương án dự phòng**: khi trang quản trị gặp sự cố, hoặc cần sửa hàng loạt, đội công nghệ vẫn sửa trực tiếp được theo hướng dẫn. Định dạng lưu và cách đưa bản sửa lên web do tech-lead chọn, nên dùng chung với F17.
- Tiêu chí nghiệm thu:
  - [ ] Khi thêm một sản phẩm mới chỉ bằng cách thêm một mục vào file dữ liệu sản phẩm (kèm ảnh), thì sau khi đưa lên web, sản phẩm hiện ở trang danh sách, đúng danh mục, có trang chi tiết riêng, có trong sitemap. Không phải sửa file giao diện nào.
  - [ ] Khi đổi banner trang chủ (ví dụ từ Tết sang Trung Thu) chỉ bằng cách sửa file dữ liệu banner và thay ảnh, thì trang chủ hiện banner mới.
  - [ ] Khi đổi số hotline ở một chỗ duy nhất trong file dữ liệu, thì số mới hiện ở mọi trang (header, footer, nút nổi, trang liên hệ, link gọi).
  - [ ] `02-ky-thuat.md` có mục hướng dẫn sửa nội dung, gồm từng bước: thêm sản phẩm, đổi banner, đăng bài, đưa bản sửa lên web. Một người (developer hoặc QA) chưa làm phần đó, chỉ làm theo hướng dẫn, thêm được 1 sản phẩm thử và đưa lên staging trong không quá 15 phút, tính từ lúc mở hướng dẫn đến lúc sản phẩm hiện trên staging, không tính thời gian chờ build tự động. Xong thì xoá sản phẩm thử.

### F16 — Trang không tìm thấy (404)
- Tiêu chí nghiệm thu:
  - [ ] Khi vào một đường dẫn không tồn tại (ví dụ `https://bakifood.com/abc-xyz`), thì máy chủ trả mã 404 (không phải 200 hay chuyển hướng). Trang hiện bằng tiếng Việt, có header, footer, logo như các trang khác, có câu báo không tìm thấy trang, nút "Về trang chủ", nút "Xem sản phẩm", và nút Zalo/Gọi.
  - [ ] Trang 404 có thẻ `noindex` và không nằm trong sitemap.

### F17 — Quản trị nội dung (trang quản trị nhẹ)
- Mô tả: trang quản trị đơn giản nhất có thể, để CEO và nhân viên được CEO cấp quyền tự sửa nội dung web, không cần nhờ đội công nghệ. Gồm:
  - **Sản phẩm:** thêm, sửa, ẩn/hiện. Các trường: tên, danh mục (chọn một hoặc nhiều trong danh sách danh mục có sẵn), ảnh (một hay nhiều, có ảnh chính), mô tả, thành phần, quy cách/khối lượng, cờ "Theo mùa", cờ "Nổi bật" (hiện ở trang chủ).
  - **Banner / hero theo mùa:** đổi ảnh, tiêu đề, dòng phụ, nút và link của banner trang chủ (ví dụ chuyển từ Tết sang Trung Thu).
  - **Thông tin liên hệ chung:** hotline, Zalo, địa chỉ, email, giờ làm việc, link Facebook/Instagram. Sửa một chỗ thì đổi ở mọi trang.
  - **Trang chính sách:** sửa nội dung 7 trang chính sách (F8).
  - **Tin tức:** đăng, sửa, ẩn bài (tiêu đề, ảnh đại diện, nội dung có định dạng cơ bản: đề mục, in đậm, danh sách, link, ảnh).
  - **Tải ảnh:** tải ảnh từ máy lên, hệ thống tự nén và tạo kích thước phù hợp cho web.
  - **Đăng nhập:** chỉ tài khoản được cấp mới vào được.
  - Thay đổi hiện lên web công khai trong vài phút sau khi lưu.
  - Không có quản lý đơn hàng, không có giá, không có cơ sở dữ liệu riêng nếu tránh được (tech-lead quyết định cách làm, ghi lý do trong `02-ky-thuat.md`).
- Tiêu chí nghiệm thu:
  - **Đăng nhập và quyền**
  - [ ] Khi chưa đăng nhập mà mở bất kỳ địa chỉ nào của trang quản trị, thì bị chuyển về màn hình đăng nhập, không thấy dữ liệu quản trị. Gọi thẳng vào chức năng lưu (không qua giao diện) khi chưa đăng nhập thì bị từ chối, nội dung web không đổi.
  - [ ] Khi đăng nhập bằng tài khoản không nằm trong danh sách được cấp quyền, hoặc sai mật khẩu, thì không vào được và thấy thông báo lỗi tiếng Việt. Sai liên tiếp nhiều lần thì bị chặn tạm (ngưỡng theo `02-ky-thuat.md`).
  - [ ] Khi CEO yêu cầu thu hồi quyền một người, thì sau khi đội công nghệ thu hồi, người đó không đăng nhập được nữa. Phiên đang mở của người đó cũng hết hiệu lực trong vòng 1 giờ.
  - [ ] Trang quản trị chỉ chạy qua HTTPS, không nằm trong sitemap, có `noindex`.
  - **Sản phẩm**
  - [ ] **Thử với người chưa từng dùng:** một nhân viên Baki Food chưa từng dùng trang quản trị, chỉ có một trang hướng dẫn ngắn (≤ 1 trang A4, có ảnh minh hoạ), thêm được 1 sản phẩm mới đủ tên, danh mục, 1 ảnh, mô tả, quy cách trong **≤ 10 phút** tính từ lúc đăng nhập đến lúc bấm Lưu, không cần ai giúp. Người thử do CEO chỉ định.
  - [ ] Khi lưu sản phẩm mới, thì trong **≤ 5 phút** sản phẩm hiện trên web công khai: ở trang danh sách, đúng danh mục đã chọn, có trang chi tiết riêng, tìm kiếm thấy, có trong sitemap. Bật "Nổi bật" thì hiện ở khối sản phẩm nổi bật trang chủ. Bật "Theo mùa" thì hiện nhãn "Theo mùa".
  - [ ] Khi bỏ trống tên, danh mục hoặc ảnh chính rồi bấm Lưu, thì báo lỗi tiếng Việt tại ô đó và không lưu.
  - [ ] Khi sửa tên hoặc mô tả một sản phẩm rồi lưu, thì trong ≤ 5 phút web công khai hiện nội dung mới. Đường dẫn cũ của sản phẩm vẫn mở được (giữ nguyên, hoặc chuyển 301 sang đường dẫn mới).
  - [ ] Khi ẩn một sản phẩm, thì trong ≤ 5 phút sản phẩm không còn ở danh sách, danh mục, tìm kiếm, khối nổi bật, sản phẩm liên quan và sitemap. Mở đường dẫn của sản phẩm đó thì ra trang 404 (F16). Bật hiện lại thì sản phẩm trở lại như cũ, không mất dữ liệu.
  - **Ảnh**
  - [ ] Khi tải lên ảnh JPG, PNG hoặc WebP tới **10 MB**, thì hệ thống nhận và tự nén. Ảnh hiển thị trên web đạt tiêu chí F12.3 (WebP/AVIF, không quá 2 lần kích thước hiển thị) và mỗi bản ảnh tải về trên web nhỏ hơn hoặc bằng 300 KB.
  - [ ] Khi tải ảnh lớn hơn 10 MB hoặc tệp không phải ảnh (ví dụ .pdf, .exe), thì bị từ chối kèm thông báo tiếng Việt nói rõ lý do, giới hạn và định dạng được nhận.
  - **Banner, liên hệ, chính sách, tin tức**
  - [ ] Khi đổi banner trang chủ (ảnh, tiêu đề, nút) rồi lưu, thì trong ≤ 5 phút trang chủ hiện banner mới. Banner mới vẫn đạt F12 (LCP ≤ 2,5 giây).
  - [ ] Khi sửa hotline ở mục Thông tin liên hệ chung (một chỗ duy nhất) rồi lưu, thì trong ≤ 5 phút số mới hiện ở mọi nơi: header, footer, nút nổi, trang liên hệ, nút "Gọi đặt hàng", và link gọi (`tel:`) khớp với số hiển thị. Sửa Zalo hay địa chỉ cũng vậy.
  - [ ] Khi nhập hotline hoặc Zalo sai định dạng (theo quy tắc số điện thoại ở F5), thì không lưu được và có báo lỗi.
  - [ ] Khi sửa nội dung một trang chính sách rồi lưu, thì trong ≤ 5 phút trang đó trên web hiện nội dung mới.
  - [ ] Khi đăng một bài tin tức mới, thì trong ≤ 5 phút bài hiện trên web và mục "Tin tức" hiện trên menu (F9). Khi ẩn bài cuối cùng, thì mục "Tin tức" biến khỏi menu.
  - **An toàn nội dung**
  - [ ] Khi nhập vào mô tả sản phẩm hay bài viết một đoạn mã script (ví dụ `<script>alert(1)</script>`), thì lưu xong web công khai hiện đoạn đó như chữ thường hoặc bỏ đi, không chạy mã.
  - [ ] Khi lưu bị lỗi (mất mạng, máy chủ lỗi), thì trang quản trị báo lỗi tiếng Việt, nội dung đang soạn còn nguyên để lưu lại, web công khai giữ nguyên bản cũ (không hỏng, không mất trang).
  - [ ] Trang quản trị dùng được trên máy tính (Chrome, Edge bản mới nhất, chiều rộng ≥ 1280px). **(Mặc định, CEO xác nhận)** Không bắt buộc dùng tốt trên điện thoại ở bản này.

## 4. Ngoài phạm vi (không làm ở bản này)
- Giỏ hàng, thanh toán trực tuyến, tài khoản khách hàng, đăng nhập/đăng ký, đánh giá sản phẩm (Q1).
- Đặt hàng, giỏ hàng, thanh toán trực tuyến dù đã hiện giá (Q1, Q3): giá chỉ để xem, khách mua qua Zalo, hotline, Facebook hoặc form tư vấn.
- Đồng bộ tồn kho, quản lý đơn hàng, tích hợp hệ thống bán hàng hay kế toán.
- Trong trang quản trị (F17): quản lý đơn hàng, tồn kho. (Giá bán lẻ sửa được trong trường "Giá bán lẻ (đã gồm VAT)" của sản phẩm từ 21/12/2026.) Phân quyền nhiều cấp (mọi tài khoản được cấp có cùng quyền). Quy trình duyệt bài trước khi đăng. Hẹn giờ đăng. Xem và khôi phục lịch sử sửa từng bản trong giao diện. Tạo hoặc sửa danh mục mới (danh mục giữ như web cũ, đổi thì nhờ đội công nghệ). Sửa bố cục trang, trang Giới thiệu và trang Gia công (sửa qua đội công nghệ). Tự cấp tài khoản trong giao diện (đội công nghệ cấp theo yêu cầu CEO). Xem yêu cầu từ form trong trang quản trị (vẫn nhận qua email, Q4).
- Lưu yêu cầu từ form vào Google Sheet, hay gửi thông báo vào Zalo/Telegram (Q4). Chỉ gửi email.
- Liên kết sàn TMĐT (Shopee, Lazada, TikTok Shop): web cũ không có. Chỉ thêm nếu CEO cung cấp link.
- Chat trực tuyến riêng, chatbot. Dùng Zalo OA và Messenger có sẵn.
- Phiên bản tiếng Anh (Q5).
- Viết nội dung marketing mới, chụp ảnh sản phẩm mới, thiết kế lại logo hay bộ nhận diện. Đội chỉ biên tập lại nội dung có sẵn. Thay ảnh chất lượng cao khi CEO gửi sẽ làm theo luồng việc nhỏ.
- Viết bài tin tức định kỳ, chạy quảng cáo, SEO nâng cao (xây link, viết bài chuẩn SEO).
- Gỡ bỏ hay bảo trì web WordPress cũ ở bakifood.vn. Đội chỉ lo việc chuyển hướng 301.

## 5. Ràng buộc
- **Hạn chót:** lên web khoảng **giữa tháng 1/2027** để kịp mùa quà Tết 2027 (Tết Đinh Mùi khoảng đầu tháng 2/2027) (Q8, mặc định, CEO xác nhận khi duyệt). Tech-lead xác nhận khả thi khi lập kế hoạch.
- **Tên miền:** CEO đã mua bakifood.com. Web mới chạy ở bakifood.com. CEO đang tự giữ cả tên miền và hosting bakifood.vn (xác nhận 2026-12-18). **Việc cần làm trước ngày lên web:** CEO tự thao tác hoặc cấp quyền đổi DNS/cấu hình chuyển hướng. Thông tin đăng nhập do CEO tự điền vào `.env` hoặc tự thao tác, không ghi vào tài liệu.
- **Chi phí vận hành:** chưa chốt. Không có giỏ hàng. Trang quản trị (F17) nên chọn cách làm không cần cơ sở dữ liệu hay máy chủ riêng nếu được, để chi phí vẫn thấp (tên miền đã mua, hosting, dịch vụ gửi email form, lưu ảnh, đăng nhập). Tech-lead ước tính con số cụ thể và báo nếu F17 làm tăng chi phí hằng tháng.
- **Dữ liệu nhạy cảm:** form thu họ tên, số điện thoại, email của khách (dữ liệu cá nhân). Phải có chính sách bảo mật, lời đồng ý trên form, và chỉ người được giao trong công ty xem được. Tài khoản quản trị là điểm dễ bị tấn công: ai chiếm được có thể sửa toàn bộ nội dung web công khai. Web mở ra Internet và có đăng nhập nên `code-reviewer` soát bảo mật thiết kế trước khi code.
- **Số người quản trị:** 1–3 tài khoản, CEO xác nhận danh sách.
- **Số người dùng:** khách vãng lai, chưa có số liệu. Có đỉnh theo mùa (Tết, Trung Thu).
- **Nền tảng:** website công khai, chạy trên trình duyệt, ưu tiên điện thoại. Giao diện tiếng Việt.
- **Nội dung:** ảnh và chữ lấy từ bakifood.vn thuộc Baki Food. Ảnh đối tác, chứng nhận dùng như web cũ. Logo lấy từ `docs/brand/`. Ảnh sản phẩm tạm dùng từ web cũ, CEO có thể gửi bộ ảnh chất lượng cao sau.

## 6. Quyết định đã chốt

CEO trả lời ngày 18/12/2026. Các câu CEO chưa trả lời riêng ("em làm luôn giúp anh") áp dụng phương án mặc định Phòng Sản phẩm đề xuất, ghi **(mặc định, CEO xác nhận khi duyệt)**.

| # | Câu hỏi | Quyết định | Nguồn |
|---|---|---|---|
| Q1 | Bán hàng trực tuyến? | **Không.** Không giỏ hàng, không thanh toán, không tài khoản. Nút mua dẫn sang Zalo OA / gọi hotline / Facebook. | (mặc định, CEO xác nhận khi duyệt) |
| Q2 | Ai cập nhật nội dung? | **Đổi ngày 18/12/2026:** có **trang quản trị nhẹ (F17)** cho CEO và nhân viên được CEO cấp quyền tự sửa sản phẩm, banner, liên hệ, chính sách, tin tức. File dữ liệu (F15) giữ làm phương án dự phòng. *(Quyết định cũ: đội sửa giúp, không làm trang quản trị.)* | CEO chốt, CEO đổi |
| Q3 | Hiển thị giá? | **Đổi 21/12/2026: hiện giá bán lẻ** theo catalogue Tết 2027, nhãn "Giá bán lẻ (đã gồm VAT)". Giữ nút "Liên hệ báo giá" (Zalo), không giỏ hàng, không đặt hàng trực tuyến. Có nút tải 2 catalogue PDF ở trang Quà Tết doanh nghiệp và 2 danh mục Tết. *(Quyết định cũ: không hiện giá.)* | CEO đổi 21/12/2026 |
| Q4 | Form gửi về đâu? | **Email bakerbakingfood@gmail.com.** | (mặc định, CEO xác nhận khi duyệt) |
| Q5 | Ngôn ngữ? | **Chỉ tiếng Việt.** | (mặc định, CEO xác nhận khi duyệt) |
| Q6 | Tên miền? | **CEO đã mua bakifood.com.** Web mới chạy ở bakifood.com. bakifood.vn chuyển hướng 301 sang, CEO đang giữ tên miền và hosting bakifood.vn. | CEO chốt |
| Q7 | Logo, màu, font, ảnh? | **Logo:** bộ gốc tại `docs/brand/` (có slogan, không slogan, icon; AI/EPS/PDF/PNG/JPG). **Màu chính:** #80BD41. **Slogan:** "Ăn ngon - Dáng thon - Sống trọn". **Font:** thương hiệu chưa quy định, Phòng Thiết kế đề xuất font hỗ trợ tiếng Việt hợp logo. **Ảnh sản phẩm:** tạm lấy từ web cũ, CEO có thể gửi bộ ảnh chất lượng cao sau. | CEO chốt |
| Q8 | Hạn chót? | **Lên web khoảng giữa tháng 1/2027**, kịp mùa quà Tết. | (mặc định, CEO xác nhận khi duyệt) |
| Q9 | Số liên hệ chính thức? | **Hotline 0777.333.868** (sửa lỗi link gọi sai số trên web cũ). **Zalo OA 0777.122.468.** Không tách hotline B2B. | (mặc định, CEO xác nhận khi duyệt) |
| Q10 | Sản phẩm đưa lên? | **Chuyển toàn bộ 58 sản phẩm của web cũ, gộp mục trùng.** Sản phẩm theo mùa vẫn hiện, ghi "Theo mùa". Chưa có link sàn TMĐT nên không gắn. | (mặc định, CEO xác nhận khi duyệt) |

**Còn mở, không chặn việc thiết kế và code:**
- Bộ ảnh sản phẩm chất lượng cao (nếu CEO gửi) sẽ thay vào theo luồng việc nhỏ.
- **Quyết định khi làm rõ tiêu chí — CEO chốt 18/12/2026:**
  - (a) Không hiện thanh đồng ý cookie. GA4 chỉ dùng thống kê, tắt tính năng quảng cáo, chính sách bảo mật thêm một đoạn ngắn về việc này (F14).
  - (b) Bảng 301: sản phẩm bị gộp hoặc trang không còn thì chuyển về sản phẩm giữ lại hoặc trang chủ (F14).
  - (c) Đích nút Facebook là Messenger fanpage `m.me/bakifood.vn` (F3).
  - (d) Người kiểm hộp thư bakerbakingfood@gmail.com và người kiểm trên iPhone/app Zalo/Facebook là CEO hoặc người CEO chỉ định (F5, F13). **CEO tự kiểm trên iPhone của mình.** Người kiểm hộp thư: **chưa có, chờ CEO chỉ định.**
  - (e) CEO duyệt nội dung 7 trang chính sách khi duyệt bàn giao và chịu trách nhiệm pháp lý (F8).
- **Quyết định cho F17 (trang quản trị) — CEO chốt 18/12/2026:**
  - (f) Mọi tài khoản quản trị có cùng quyền, không phân cấp. Đội công nghệ cấp hoặc thu hồi tài khoản khi CEO nhắn, không có màn hình tự quản lý tài khoản.
  - (g) Đăng bài và sửa nội dung là lên web luôn, không có bước duyệt.
  - (h) Không sửa được danh mục, trang Giới thiệu và trang Gia công trong trang quản trị, các phần này nhờ đội công nghệ.
  - (i) Ảnh tải lên tối đa 10 MB mỗi ảnh. Thay đổi hiện lên web trong ≤ 5 phút.
  - (j) Trang quản trị chỉ cần dùng tốt trên máy tính.
  - (k) Danh sách người được cấp quyền (1–3 người) do CEO gửi trước khi bàn giao. **Chưa có, chờ CEO.**
- **Quyết định bổ sung — CEO chốt 18/12/2026:**
  - (l) **Lưu email từ form:** email yêu cầu tư vấn trong hộp thư Gmail giữ **12 tháng**, quá hạn thì xoá. Chính sách bảo mật ghi thời hạn này.
  - (m) **Pháp lý (Nghị định 13/2023 về bảo vệ dữ liệu cá nhân):** bản đầu ghi rõ trong chính sách bảo mật những dữ liệu thu qua form, mục đích dùng, thời hạn lưu (12 tháng), cách khách yêu cầu xoá. CEO hỏi luật sư sau. Kết quả tư vấn sẽ cập nhật theo luồng thay đổi yêu cầu.
  - (n) **Dịch vụ gửi email form (Resend):** khi số email chạm trần **80 email/ngày**, đội báo CEO để quyết có nâng lên gói trả phí hay không. Đội không tự nâng gói.
- **Chờ CEO, không chặn việc khác:** người kiểm hộp thư bakerbakingfood@gmail.com (d), danh sách nhân viên dùng trang quản trị (k). Chưa có danh sách nhân viên thì chưa chạy được tiêu chí "người chưa từng dùng thêm sản phẩm ≤ 10 phút" (F17).
- **Trạng thái:** bản đầu đã lên production ngày 18/12/2026, **form liên hệ đang tắt**. Bật form sau khi có người kiểm hộp thư và chính sách bảo mật đã bổ sung (l), (m).

## 7. Lịch sử thay đổi
| Ngày | Thay đổi | Ảnh hưởng (task thêm / làm lại) | CEO duyệt |
|---|---|---|---|
| 18/12/2026 | Tạo bản nháp đầu | — | Chưa |
| 18/12/2026 | Chốt Q2, Q6, Q7 theo trả lời của CEO. Q1, Q3, Q4, Q5, Q8, Q9, Q10 áp dụng mặc định. Mục 6 đổi thành "Quyết định đã chốt". Thêm F15 (nội dung lưu dạng file dữ liệu, không có trang quản trị). F10 dùng bộ logo `docs/brand/`, màu #80BD41, slogan, font do Thiết kế đề xuất. F14 thêm tiêu chí chạy ở bakifood.com, chuyển hướng 301 từ bakifood.vn. F3, F5, F7 ghi rõ không hiện giá, email nhận form, số hotline/Zalo. Cập nhật ngoài phạm vi và ràng buộc (hạn chót, tên miền). | Chưa có code nên không phải làm lại. Thêm task: F15 (file dữ liệu nội dung), xuất SVG logo, cấu hình 301 (phụ thuộc bên giữ bakifood.vn). | CEO chốt Q2, Q6, Q7. Các câu còn lại chờ CEO xác nhận khi duyệt |
| 18/12/2026 | **Làm rõ tiêu chí theo QA, không đổi phạm vi** (22 điểm ở mục "Tiêu chí không kiểm thử được" của `05-kiem-thu.md`). F2: chuẩn đối chiếu là file danh sách sản phẩm chốt (dev trích và gộp trùng, Manager duyệt), không theo con số 58; ví dụ tìm kiếm lấy từ tên có thật. F3: thiếu quy cách thì ẩn dòng; ghi rõ đích Zalo và Facebook (m.me/bakifood.vn). F5: định nghĩa số điện thoại hợp lệ, định dạng email nhận, người xác nhận hộp thư, chống spam theo hành vi quan sát được (N, T theo `02-ky-thuat.md`), xử lý lỗi gửi. F7: nút nổi không đè lên phần tử bấm được. F8: nội dung chuẩn là bản cũ bỏ phần giỏ hàng/tài khoản. F9: 3 nút chia sẻ. F10: logo SVG, lệch tỉ lệ ≤ 1%, kiểm 134 chữ có dấu. F11: định nghĩa giảm chuyển động, CLS, bỏ tiêu chí cảm tính. F12: 3 lần đo lấy trung vị, môi trường đo, ngưỡng kích thước ảnh. F13: người kiểm và thiết bị thật. F14: địa chỉ chuẩn không www, cách lập bảng 301, GA4 không chặn bàn giao, tên sự kiện. F15: cách đo 15 phút. Thêm F16 (trang 404). | Không thêm task lớn. Có thêm: lập file danh sách sản phẩm chốt, bảng ánh xạ 301, trang 404, xử lý lỗi gửi form. QA cập nhật `05-kiem-thu.md` theo. | Không đổi phạm vi. Mặc định (a)–(e) ở mục 6 chờ CEO xác nhận |
| 18/12/2026 | **Đổi phạm vi: thêm F17 Quản trị nội dung (trang quản trị nhẹ)**, thay quyết định Q2 cũ "đội sửa giúp, không làm quản trị". CEO và nhân viên được cấp quyền đăng nhập để thêm/sửa/ẩn sản phẩm, đổi banner theo mùa, sửa liên hệ chung, sửa chính sách, đăng tin, tải ảnh (tự nén, ≤ 10 MB). Thay đổi lên web ≤ 5 phút. Không quản lý đơn hàng hay giá, tránh cơ sở dữ liệu riêng nếu được. F15 chuyển thành phương án dự phòng. Bỏ "trang quản trị" khỏi Ngoài phạm vi, thay bằng danh sách những gì trang quản trị **không** làm. Cập nhật bảng người dùng, Q2, ràng buộc chi phí và bảo mật. Thêm mặc định (f)–(k). | Thêm việc lớn: chọn cách làm trang quản trị (tech-lead), đăng nhập và phân quyền, tải và nén ảnh, cơ chế đưa thay đổi lên web, giao diện quản trị (designer), hướng dẫn 1 trang cho nhân viên. code-reviewer soát bảo mật phần đăng nhập. Có thể ảnh hưởng hạn chót giữa tháng 1/2027 và chi phí vận hành, tech-lead đánh giá. QA thêm kịch bản F17 vào `05-kiem-thu.md`. | CEO duyệt đổi phạm vi 18/12/2026. Mặc định (f)–(k) chờ CEO xác nhận |
| 18/12/2026 | CEO chốt toàn bộ mặc định (a)–(k) ở mục 6. Thêm quyết định: (l) lưu email form trong Gmail 12 tháng; (m) chính sách bảo mật ghi rõ theo NĐ 13/2023, CEO hỏi luật sư sau; (n) Resend chạm 80 email/ngày thì báo CEO quyết gói trả phí. CEO tự kiểm trên iPhone. Còn chờ CEO: người kiểm hộp thư, danh sách nhân viên dùng trang quản trị. Ghi trạng thái: bản đầu lên production 18/12/2026, form đang tắt. | Thêm việc: bổ sung đoạn thời hạn lưu và quyền yêu cầu xoá vào chính sách bảo mật; theo dõi số email/ngày trên Resend và báo khi chạm 80. Không phải làm lại phần nào. | CEO chốt 18/12/2026 |
| 18/12/2026 | **F5 đổi thành form "LIÊN HỆ TƯ VẤN"** (CEO không muốn gọi là đặt hàng). Nhu cầu: Tư vấn sản phẩm / Đặt quà – mua số lượng / Hợp tác gia công (bỏ "Quà tặng doanh nghiệp"). Trường mới: Sản phẩm quan tâm, Số lượng, Địa chỉ/khu vực giao; ô Đồng ý thành bắt buộc; bỏ "Tên công ty". Trang chi tiết sản phẩm thêm nút "Nhận tư vấn", điền sẵn sản phẩm. Email gửi tới nhiều người nhận: email CEO và bakerbakingfood@gmail.com (địa chỉ để trong `.env`). Không giá, không thanh toán, nhân viên gọi lại. Ghi yêu cầu bổ sung chính sách bảo mật. | Sửa form (trường mới, kiểm tra dữ liệu nhập, điền sẵn sản phẩm), mẫu email, cấu hình nhiều người nhận, nút trên trang sản phẩm. Phòng biên tập chính sách bổ sung chính sách bảo mật. QA sửa kịch bản F5 và F3 trong `05-kiem-thu.md`. Form vẫn tắt đến khi xong. | CEO duyệt 18/12/2026 |
| 18/12/2026 | **Làm rõ tiêu chí theo QA, không đổi phạm vi** (Manager chốt 4 điểm): (1) F3 chỉ cấm bộ chọn số lượng kiểu giỏ hàng nằm ngoài form, ô "Số lượng" trong form Liên hệ tư vấn được phép; (2) quy định "Liên hệ tư vấn", không dùng chữ "Đặt hàng" chỉ áp cho tiêu đề/nhãn form, nút "Gọi đặt hàng" giữ nguyên; (3) Số lượng là số nguyên 1–100.000, để trống được; (4) Email chỉ nhận tên miền ASCII, có dấu thì báo "Email chưa đúng định dạng". | Không thêm task. QA cập nhật kịch bản F3, F5. | Manager chốt, không đổi phạm vi |
| 20/12/2026 | **Rút gọn form F5 còn 4 ô** (CEO: form dài quá): Họ tên*, Số điện thoại*, Nhu cầu, Nội dung, ô Đồng ý*. Bỏ Email, Sản phẩm quan tâm, Số lượng, Địa chỉ/khu vực giao trên giao diện; trang sản phẩm gửi tên sản phẩm qua trường ẩn. Nhãn kênh "Chat Zalo OA" đổi thành "Liên hệ Zalo" (không có OA). | Sửa `ContactFormFull.astro`, `index.astro`, `lien-he.astro`. Worker và mẫu email giữ nguyên (trường trống ghi "(không nhập)"). | CEO chọn 20/12/2026 |
| 21/12/2026 | **Đổi Q3: hiện giá bán lẻ** (CEO gửi catalogue quà Tết và bánh kẹo Tết 2027). F3: thay tiêu chí "không hiện giá" bằng tiêu chí hiện giá đúng catalogue, nhãn "Giá bán lẻ (đã gồm VAT)", set quà giá từng phiên bản, hàng túi kèm đơn vị. Thẻ sản phẩm hiện giá. Thêm nút tải catalogue Tết 2027 (2 file PDF). Trang quản trị có trường giá. Vẫn không giỏ hàng, không đặt hàng trực tuyến (lý do pháp lý). Ngoài phạm vi: bỏ dòng "Hiển thị giá". | Thêm trường `prices` vào dữ liệu sản phẩm và CMS; khối giá ở trang chi tiết và thẻ; JSON-LD có `offers`; cập nhật 15 set và 15 sản phẩm túi theo catalogue, thêm 13 sản phẩm mới. Cần sửa theo: `04-thiet-ke.md` (thẻ sản phẩm "Không có giá", quy ước "không hiện giá ở bất cứ đâu"), `05-kiem-thu.md` (T-F3.4, T-F14.3, R4), `02-ky-thuat.md` mục trang sản phẩm ("không có offers"). | CEO quyết 21/12/2026 |
