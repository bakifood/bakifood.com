# Kịch bản kiểm thử — Bakifood.com

> Người viết: qa-tester (Ngô Bảo Trâm), ngay sau khi CEO duyệt `01-yeu-cau.md` (18/12/2026) · Trạng thái: NHÁP, đã cập nhật theo bản làm rõ tiêu chí ngày 18/12/2026 (thêm F16, đánh số lại F5, F11, F13). Chưa có code nên chưa chạy gì.
> Mỗi tiêu chí nghiệm thu có ít nhất một kịch bản. Developer code theo đây; QA cuối chạy lại đúng bộ này.
> Cách đánh số: chỉ đánh số các ô tiêu chí `[ ]` trong `01-yeu-cau.md`, theo thứ tự xuất hiện trong từng mục F (F5.3 là ô `[ ]` thứ 3 của F5). Các dòng "Danh sách chuẩn", "Số điện thoại hợp lệ", "Nội dung chuẩn", "Cách đo" không phải ô tiêu chí nhưng là định nghĩa dùng chung. Kịch bản `T-F5.3` kiểm tiêu chí F5.3. Kịch bản biên bắt đầu bằng `E`.

## Môi trường
- **Bản kiểm:** bản staging công khai do `devops-release` dựng, cấu hình giống production (cùng nơi chạy, có nén, có CDN/HTTP2 nếu production có, theo `02-ky-thuat.md`). Địa chỉ ghi vào `docs/nhat-ky.md` khi có. Nhóm 301 và HTTPS ở bakifood.com chỉ kiểm được sau khi CEO đồng ý cho lên web.
- **Trình duyệt tự động:** Playwright (Chromium, Firefox, WebKit; WebKit chỉ để tham khảo) chạy trên Windows. Script đặt trong `docs/tmp/qa/`; nếu kế hoạch yêu cầu thì test e2e đặt trong thư mục test của dự án. Edge kiểm bằng kênh `msedge` của Playwright.
- **Lighthouse:** chế độ mobile mặc định. Mỗi trang chạy 3 lần, lấy trung vị từng chỉ số. Các trang đo: trang chủ, danh sách sản phẩm, một trang chi tiết sản phẩm, trang gia công. Số đo trên máy dev chạy cục bộ không dùng để nghiệm thu.
- **Kích thước màn hình:** 360, 375x667, 390, 768, 1024, 1366x768, 1920.
- **Thiết bị thật (CEO hoặc người CEO chỉ định kiểm, theo bản rút gọn):** iPhone (Safari), trình duyệt trong app Zalo và app Facebook (iPhone hoặc Android). Ghi lại model máy, phiên bản hệ điều hành, phiên bản app.
- **Dữ liệu thử cần có:**
  - **File danh sách sản phẩm chuẩn** (`docs/danh-sach-san-pham.md` hoặc tên tech-lead đặt): developer tạo, Manager duyệt. Mỗi dòng có tên, đường dẫn cũ, danh mục, cờ "Theo mùa", cờ "đã gộp vào sản phẩm X". Số sản phẩm chuẩn là số dòng không bị gộp, không phải 58.
  - **Bảng ánh xạ 301** (URL cũ → URL mới) và danh sách URL cũ từ sitemap bakifood.vn, danh sách URL đã nêu ở mục 0, và URL từ Search Console nếu CEO cấp.
  - **Danh sách đoạn đã bỏ/sửa** của 7 trang chính sách, kèm bản chép nguyên văn từ bakifood.vn để đối chiếu.
  - **Hộp thư thử** cấu hình qua `.env` để nhận email form ở staging. Hộp thư thật bakerbakingfood@gmail.com do CEO hoặc người CEO chỉ định đọc, kiểm cùng QA.
  - **Hướng dẫn giả lập bot và giá trị N, T chống gửi dồn** trong `02-ky-thuat.md`.
  - Dữ liệu giả để thử F9, F15 (bài viết, sản phẩm, banner "TEST-QA"). Xoá hoặc hoàn lại sau khi thử.
- **Quy ước:** không dùng alert/confirm của trình duyệt; không gửi form thật lên production; dữ liệu thử form ghi "TEST-QA" trong họ tên để nhân viên bỏ qua.
- **Giá trị chuẩn dùng để đối chiếu:** hotline 0777.333.868 (link `tel:0777333868`); Zalo OA 0777.122.468 (`https://zalo.me/0777122468`); Messenger `https://m.me/bakifood.vn` (đích thay thế `https://www.facebook.com/bakifood.vn` nếu m.me không mở được fanpage, phải ghi vào `02-ky-thuat.md`); email bakerbakingfood@gmail.com; MST 0109342611; màu chính #80BD41; slogan "Ăn ngon - Dáng thon - Sống trọn"; địa chỉ Số 20 Ngõ 166 Trần Duy Hưng, P. Yên Hòa, Hà Nội; địa chỉ chuẩn `https://bakifood.com` (không www).

## Kịch bản
Cách kiểm: **TC** = thủ công, **PW** = Playwright, **LH** = Lighthouse, **TB** = cần thiết bị thật.

| ID | Tiêu chí | Các bước | Kết quả mong đợi | Cách kiểm | Kết quả lần chạy cuối |
|---|---|---|---|---|---|
| T-F1.1 | F1.1 Màn hình đầu trang chủ | 1. Mở trang chủ ở 1366x768. 2. Không cuộn, quan sát. 3. Lặp lại ở 375x667. | Thấy logo, slogan đúng chính tả và ít nhất một nút "Xem sản phẩm" hoặc "Liên hệ đặt hàng" nằm hoàn toàn trong màn hình, bấm được, ở cả hai kích thước. | PW (kiểm phần tử nằm trong viewport) + TC | CHƯA CHẠY |
| T-F1.2 | F1.2 Đủ các khối khi cuộn | 1. Cuộn từ đầu đến cuối trang chủ. 2. Đếm khối theo thứ tự. | Thấy lần lượt: danh mục, sản phẩm nổi bật (>= 6 thẻ), bộ sưu tập theo mùa (Tết 2027), gia công B2B, chứng nhận/cam kết, đối tác (logo), liên hệ. Không khối nào trống. | PW + TC | CHƯA CHẠY |
| T-F1.3 | F1.3 Bấm danh mục / sản phẩm nổi bật | 1. Bấm lần lượt từng thẻ danh mục. 2. Bấm lần lượt các sản phẩm nổi bật. | Mỗi thẻ sang đúng trang danh mục / chi tiết sản phẩm cùng tên, không 404. | PW | CHƯA CHẠY |
| T-F2.1 | F2.1 Toàn bộ sản phẩm | 1. Mở trang "Sản phẩm". 2. Đếm thẻ (cuộn hết, bấm "xem thêm" nếu có phân trang). 3. Đối chiếu từng tên với file danh sách chuẩn. 4. Kiểm mỗi thẻ có ảnh, tên, nút xem chi tiết; bấm từng nút. | Số thẻ bằng đúng số dòng không bị gộp trong danh sách chuẩn; mỗi sản phẩm xuất hiện đúng một lần; không thẻ thiếu ảnh/tên; mọi nút dẫn tới trang chi tiết, không 404. | PW (so khớp file chuẩn, file dữ liệu, trang) | CHƯA CHẠY |
| T-F2.2 | F2.2 Lọc theo danh mục | 1. Chọn lần lượt từng danh mục. 2. Đếm và liệt kê tên thẻ. 3. So với danh mục ghi trong file chuẩn. 4. Chọn "Tất cả". | Mỗi danh mục chỉ hiện sản phẩm file chuẩn ghi thuộc danh mục đó, đủ số lượng, không thừa. Sản phẩm thuộc nhiều danh mục hiện ở từng danh mục liên quan. "Tất cả" trả lại đủ danh sách. | PW | CHƯA CHẠY |
| T-F2.3 | F2.3 Tìm kiếm và không có kết quả | 1. Gõ "mochi". 2. Gõ "bagel". 3. Gõ "xyzabc". | Bước 1: đúng mọi sản phẩm có chữ "mochi" trong tên theo file chuẩn (vd "Bánh Bông Lan Mochi Trứng Chảy", "Bánh Bông Lan Mochi Chocolate Baki Foods"), không thừa không thiếu. Bước 2: tương tự với "bagel" (vd "Bagel Chips Phô Mai", "Bagel Chips Rong Biển"). Bước 3: hiện "Không tìm thấy sản phẩm" kèm nút Zalo và số hotline. | PW (đối chiếu file chuẩn) | CHƯA CHẠY |
| T-F2.4 | F2.4 Tìm không phân biệt hoa thường, không dấu | 1. Gõ "banh deo". 2. Gõ "BANH DEO". 3. Gõ "Bánh dẻo". | Ba lần cho cùng một tập kết quả, gồm mọi sản phẩm có "Bánh dẻo" trong tên theo file chuẩn. | PW | CHƯA CHẠY |
| T-F3.1 | F3.1 Trang chi tiết đủ thông tin | 1. Mở 5 sản phẩm thuộc 5 danh mục. 2. Mở thêm mọi sản phẩm mà file dữ liệu thiếu quy cách hoặc thành phần (nếu có). 3. Kiểm từng khối. | Luôn có ảnh, tên, mô tả, >= 3 sản phẩm liên quan (bấm được). Quy cách và thành phần hiện khi file dữ liệu có. Sản phẩm thiếu trường nào thì ẩn hẳn dòng/khối đó: không nhãn trống, không "N/A", không "—". | PW (quét DOM tất cả sản phẩm) + TC | CHƯA CHẠY |
| T-F3.2 | F3.2 Nút "Đặt qua Zalo" | 1. Đọc `href` nút trên mọi trang sản phẩm. 2. Bấm trên máy tính. 3. Bấm trên điện thoại thật có Zalo. | `href` đúng `https://zalo.me/0777122468` ở mọi sản phẩm. Máy tính mở trang zalo.me; điện thoại mở app Zalo vào đúng OA Baki Food. | PW (href) + TB (cùng lượt kiểm F13.4) | CHƯA CHẠY |
| T-F3.3 | F3.3 Nút "Gọi đặt hàng" và nhất quán số | 1. Đọc `href` nút gọi trên sản phẩm. 2. Trên điện thoại bấm nút. 3. Quét mọi trang trong sitemap tìm chuỗi số điện thoại và mọi link `tel:`. | `href` là `tel:0777333868`; điện thoại mở trình gọi số 0777.333.868. Mọi số hiển thị là 0777.333.868 và mọi link `tel:` cùng số này; không còn 0777333888 hay số khác. | PW (quét toàn site) + TB | CHƯA CHẠY |
| T-F3.4 | F3.4 Không giá, "Liên hệ báo giá" | 1. Quét văn bản mọi trang sản phẩm tìm "đ", "VND", "₫", "giá" kèm số. 2. Bấm "Liên hệ báo giá". | Không trang nào hiện giá. Nút mở Zalo OA 0777.122.468 (`https://zalo.me/0777122468`). | PW + TC | CHƯA CHẠY |
| T-F3.5 | F3.5 Nút "Nhắn Facebook" | 1. Đọc `href`. 2. Bấm trên điện thoại thật. | `href` đúng `https://m.me/bakifood.vn`; mở khung nhắn tin với fanpage Bakifood. Nếu m.me không mở được fanpage lúc kiểm thì đích thay thế `https://www.facebook.com/bakifood.vn`, và đã ghi vào `02-ky-thuat.md`. | PW (href) + TB | CHƯA CHẠY |
| T-F3.6 | F3.6 Không có chức năng giỏ hàng | 1. Tìm "Thêm vào giỏ", "Mua ngay", ô số lượng, "Thanh toán", biểu tượng giỏ ở mọi trang. 2. Truy cập `/cart`, `/gio-hang`, `/checkout`, `/tai-khoan` trên bakifood.com. | Không có. Các đường dẫn ở bước 2 trả trang 404 theo F16. | PW | CHƯA CHẠY |
| T-F4.1 | F4.1 Trang Gia công đủ khối | 1. Mở trang Gia công. 2. Kiểm từng khối. | Có: danh sách dịch vụ, quy trình đủ 4 bước (Tư vấn, Làm mẫu, Sản xuất & đóng gói, Giao hàng & hỗ trợ), chứng nhận (HACCP, GMP, ISO 22000), logo đối tác, form yêu cầu. | PW + TC | CHƯA CHẠY |
| T-F4.2 | F4.2 Nút "Nhận tư vấn" cuộn mượt | 1. Ở banner bấm "Nhận tư vấn". 2. Quan sát. | Trang cuộn mượt tới form; form nằm trong màn hình, header không che ô đầu tiên. Khi bật prefers-reduced-motion thì nhảy thẳng tới form, không cuộn hoạt hình (xem F11.1). | PW (đo vị trí form trước/sau) + TC | CHƯA CHẠY |
| T-F5.1 | F5.1 Bỏ trống trường bắt buộc | 1. Để trống họ tên, bấm Gửi. 2. Để trống số điện thoại. 3. Để trống cả hai. | Mỗi lần báo lỗi ngay tại ô thiếu (tiếng Việt, trình đọc màn hình đọc được), focus về ô lỗi đầu tiên, không gửi (không có request tới điểm nhận form). | PW (chặn network, đếm request) | CHƯA CHẠY |
| T-F5.2 | F5.2 Số điện thoại hợp lệ / không hợp lệ | 1. Nhập từng giá trị hợp lệ: "0777333868", "0777.333.868", "0777 333 868", "+84777333868", "+84 777 333 868", "02412345678", "024 1234 5678". 2. Nhập từng giá trị không hợp lệ: "12345", "0777333", "07773338681", "0177333868", "abc0777333868". 3. Giá trị suy ra từ quy tắc: hợp lệ "0377333868", "0577333868", "0877333868", "0977333868", "84777333868", "0241234567"; không hợp lệ "0477333868", "0677333868", "024123456789". | Bước 1 và các giá trị hợp lệ ở bước 3: form chấp nhận (không báo lỗi ở ô SĐT). Bước 2 và các giá trị không hợp lệ ở bước 3: báo "Số điện thoại không hợp lệ" ngay tại ô và không gửi. | PW (tham số hoá từng giá trị) | CHƯA CHẠY |
| T-F5.3 | F5.3 Gửi hợp lệ, email đến | 1. Điền họ tên "TEST-QA Nguyễn Văn Á", SĐT 0912345678, email thử, công ty, nhu cầu, nội dung có dấu; đồng ý; bấm Gửi. 2. Lặp lại, bỏ trống email và công ty. 3. Tính giờ. 4. Xem hộp thư thử (staging). 5. Lúc kiểm thật: cùng CEO hoặc người CEO chỉ định xem hộp thư bakerbakingfood@gmail.com. | Hiện thông báo cảm ơn. Trong 5 phút có email, tiêu đề "[Bakifood.com] <Nhu cầu> - <Họ tên>"; nội dung liệt kê theo thứ tự Nhu cầu, Họ tên, Số điện thoại, Email, Tên công ty, Nội dung, Trang gửi form, Thời gian gửi; tiếng Việt có dấu không lỗi font; trường bỏ trống ghi "(không nhập)". Thử ở cả trang Liên hệ và trang Gia công (trường "Trang gửi form" đúng). | PW + TC (kiểm hộp thư) | CHƯA CHẠY |
| T-F5.4 | F5.4 Chống gửi dồn | 1. Lấy N và T, thời gian mở khoá từ `02-ky-thuat.md`. 2. Từ một IP gửi N lần hợp lệ liên tiếp trong T. 3. Gửi lần N+1. 4. Đếm email ở hộp thư thử. 5. Chờ hết thời gian khoá, gửi lại. | N lần đầu thành công; lần N+1 bị từ chối với đúng thông báo "Bạn đã gửi quá nhiều lần. Vui lòng thử lại sau hoặc gọi 0777.333.868 / nhắn Zalo."; không có email nào cho lần bị từ chối; hết khoá gửi lại được. Kiểm thêm N đủ lớn để nhiều nhân viên chung mạng công ty gửi bình thường không bị chặn (xem mục "Phụ thuộc cần có"). Chỉ dùng hộp thư thử ở staging. | PW (gọi điểm nhận form) | CHƯA CHẠY |
| T-F5.5 | F5.5 Chống máy gửi tự động | 1. Giả lập lượt gửi bị đánh dấu là máy theo hướng dẫn trong `02-ky-thuat.md`. 2. Đếm email. 3. Gửi như người dùng thật, quan sát có bước thừa nào. | Lượt giả lập máy: không có email nào đến hộp thư. Người dùng thật gửi bình thường không phải làm thêm bước nào ngoài những gì ghi trong `04-thiet-ke.md`. | PW + TC | CHƯA CHẠY |
| T-F5.6 | F5.6 Lỗi khi gửi | 1. Giả lập lỗi máy chủ (chặn request, trả 500). 2. Lặp lại khi mất mạng (offline). 3. Điền đủ mọi trường trước khi gửi. 4. Khôi phục mạng, bấm Gửi lại. | Hiện đúng "Gửi chưa thành công. Vui lòng thử lại hoặc gọi 0777.333.868 / nhắn Zalo." kèm nút gọi và nút Zalo; mọi nội dung đã nhập còn nguyên; không hiện thông báo cảm ơn. Gửi lại sau khi khôi phục thì thành công và chỉ có 1 email. | PW (route abort/fulfill, offline) | CHƯA CHẠY |
| T-F5.7 | F5.7 Dòng đồng ý + chính sách bảo mật | 1. Quan sát form ở trang Liên hệ và Gia công. 2. Bấm link "Chính sách bảo mật". | Có dòng đồng ý cho Baki Food dùng thông tin để liên hệ tư vấn; link mở đúng trang Chính sách bảo mật. | PW + TC | CHƯA CHẠY |
| T-F6.1 | F6.1 Trang Giới thiệu | 1. Mở trang Giới thiệu. 2. Bấm 3 ảnh trong thư viện. 3. Đóng bằng nút và phím Esc. | Đủ 5 phần: câu chuyện, sứ mệnh, giá trị cốt lõi, chứng nhận, thư viện ảnh. Bấm ảnh thì xem phóng to, đóng được bằng nút và Esc. | PW + TC | CHƯA CHẠY |
| T-F7.1 | F7.1 Nút nổi Zalo/Gọi không đè nút khác | 1. Ở 360 và 390px mở mọi loại trang (chủ, sản phẩm, chi tiết, gia công, liên hệ, giới thiệu, chính sách, tin tức, 404). 2. Ở nhiều vị trí cuộn, kể cả cuối trang, tính giao nhau giữa khung hai nút nổi và khung mọi `a`, `button`, `input`, `textarea`, `select` khác (kể cả nút Gửi). 3. Xem khoảng trống cuối trang. | Hai nút nổi có ở mọi trang. Không có giao nhau với bất kỳ nút, link, ô nhập hay nút Gửi nào khác ở mọi vị trí cuộn. Cho phép đè chữ thường hoặc ảnh, miễn cuối trang đủ khoảng trống để cuộn chữ ra khỏi vùng nút nổi. Link đúng 0777.122.468 (Zalo) và 0777.333.868 (Gọi). | PW (so hộp bao) + TC | CHƯA CHẠY |
| T-F7.2 | F7.2 Trang Liên hệ | 1. Mở trang Liên hệ. 2. Đối chiếu từng thông tin. 3. Xem bản đồ. | Bản đồ Google Maps ghim đúng Số 20 Ngõ 166 Trần Duy Hưng, P. Yên Hòa, Hà Nội; hotline 0777.333.868, Zalo 0777.122.468, email bakerbakingfood@gmail.com, giờ làm việc T2–T7 8:00–17:30. Có form (F5). | PW + TC | CHƯA CHẠY |
| T-F8.1 | F8.1 Link chính sách ở footer | 1. Bấm lần lượt 7 link chính sách. 2. So nội dung với bản chép nguyên văn từ bakifood.vn và danh sách đoạn đã bỏ/sửa. | Mỗi link mở đúng trang có tiêu đề tương ứng (thanh toán, đổi trả hoàn tiền, kiểm hàng, hướng dẫn mua hàng, điều khoản, giao hàng, bảo mật), không 404. Nội dung khớp web cũ, trừ các đoạn có trong danh sách đã bỏ/sửa; không có đoạn nào bị bỏ ngoài danh sách. CEO đọc và duyệt nội dung khi duyệt bàn giao (QA không đánh giá pháp lý). | PW (so khác biệt văn bản) + TC | CHƯA CHẠY |
| T-F8.2 | F8.2 Footer đầy đủ trên mọi trang | 1. Quét footer mọi trang trong sitemap. | Có tên công ty (Công ty CP Thực phẩm Sức khỏe Baker Baking Food), MST 0109342611, địa chỉ, hotline, email, link Facebook/Instagram/Zalo hoạt động; dấu Bộ Công Thương có link. | PW | CHƯA CHẠY |
| T-F8.3 | F8.3 Không còn cụm từ giỏ hàng/tài khoản | 1. Tìm trong 7 trang chính sách (không phân biệt hoa thường, có dấu và không dấu) các cụm "giỏ hàng", "thêm vào giỏ", "đăng ký tài khoản", "đăng nhập", "thanh toán trực tuyến", "0777333888" (cả dạng "0777.333.888"). | Không có cụm nào xuất hiện. | PW (quét từ khoá) | CHƯA CHẠY |
| T-F9.1 | F9.1 Có bài thì hiện menu Tin tức | 1. Dùng dữ liệu có >= 1 bài (bài CEO duyệt hoặc bài thử). 2. Mở menu, danh sách, 1 bài. 3. Bấm 3 nút chia sẻ. | Menu có "Tin tức". Bài có tiêu đề, ngày, ảnh đại diện, nội dung và 3 nút chia sẻ: Facebook, Zalo, Sao chép link. Bấm "Sao chép link" thì link bài vào bộ nhớ tạm và hiện "Đã sao chép". Không quá 3 bài mẫu. Bài thử xoá sau khi kiểm. | PW (đọc clipboard) + TC | CHƯA CHẠY |
| T-F9.2 | F9.2 Chưa có bài thì ẩn menu | 1. Dùng bản dữ liệu không có bài. 2. Mở menu và footer; mở thẳng `/tin-tuc`. | Menu không có "Tin tức"; không có link tới trang tin ở footer/sitemap; `/tin-tuc` trả trang 404 theo F16. | PW | CHƯA CHẠY |
| T-F10.1 | F10.1 Logo SVG đúng bản | 1. Kiểm header, footer, tab. 2. Kiểm nguồn ảnh logo. 3. Ở 360, 390, 768, 1024, 1366, 1920px đo tỉ lệ rộng/cao khi hiển thị. 4. Phóng 200–300% và DPR 2–3. 5. So với file gốc trong `docs/brand/`. | Logo là SVG (không PNG/JPG), hình đúng file gốc. Tỉ lệ rộng/cao khi hiển thị lệch so với file gốc <= 1% ở mọi chiều rộng. Header dùng logo không slogan; nền tối dùng bản trắng. Nét ở DPR cao. | PW (đo hộp bao, chụp DPR 3) + TC | CHƯA CHẠY |
| T-F10.2 | F10.2 Màu chính | 1. Lấy màu nền nút chính và điểm nhấn bằng computed style trên các trang. | Giá trị `rgb(128, 189, 65)` (= #80BD41). Kiểm tương phản chữ (xem E25). | PW | CHƯA CHẠY |
| T-F10.3 | F10.3 Favicon và Open Graph | 1. Kiểm `<link rel=icon>` và tab. 2. Đọc `og:image` trang chủ. 3. Dán link vào trình xem thử Facebook/Zalo. | Favicon là icon trong `docs/brand/icon/`; `og:image` là ảnh mang logo Baki Food, truy cập công khai bằng HTTPS. | PW + TC | CHƯA CHẠY |
| T-F10.4 | F10.4 Slogan | 1. Tìm slogan ở trang chủ và footer. | Đúng từng ký tự "Ăn ngon - Dáng thon - Sống trọn" (hoa thường, dấu gạch ngang). | PW (so chuỗi) | CHƯA CHẠY |
| T-F10.5 | F10.5 Font tiếng Việt | 1. Lấy danh sách font và độ đậm trong `04-thiet-ke.md`. 2. Dựng trang thử chứa đủ 134 chữ cái có dấu (67 thường + 67 hoa) ở mọi độ đậm dùng trên web, với từng font. 3. Mở DevTools (Computed → Rendered Fonts) hoặc dùng CDP `CSS.getPlatformFontsForNode`. 4. Chụp ảnh. | Với mỗi font, mọi chữ hiển thị đúng dấu, không ô vuông; Rendered Fonts chỉ báo đúng font đó, không có font dự phòng của hệ thống. | PW (CDP) + TC | CHƯA CHẠY |
| T-F10.6 | F10.6 Ảnh sản phẩm không méo, thay ảnh dễ | 1. Ở 360 và 1920px đo tỉ lệ rộng/cao khi hiển thị của mọi ảnh sản phẩm so với ảnh gốc. 2. Thay một ảnh bằng ảnh khác kích thước (chỉ thay file và đường dẫn trong file dữ liệu). 3. Build, mở trang. | Mọi ảnh lệch tỉ lệ <= 1% (cắt hoặc chừa viền, không kéo giãn). Sau khi thay, trang vẫn hiển thị đúng, không phải sửa file giao diện. Xoá/hoàn lại ảnh thử sau khi kiểm. | PW + TC | CHƯA CHẠY |
| T-F11.1 | F11.1 Giảm chuyển động | 1. Emulate `prefers-reduced-motion: reduce`. 2. Mở chủ, sản phẩm, gia công, tin tức (nếu có). 3. Kiểm computed style và quan sát khi cuộn. 4. Bấm "Nhận tư vấn", mở lightbox, mở menu. | Không còn hiệu ứng làm phần tử dịch chuyển, phóng to/thu nhỏ hoặc xoay: hiện khi cuộn, parallax, chuyển động tự chạy ở banner, cuộn mượt. Chỉ còn đổi màu hoặc đổi độ mờ, mỗi hiệu ứng <= 200ms. Mọi nội dung hiện ngay, đầy đủ (không chờ hiệu ứng). | PW (emulateMedia, đọc animation/transition) | CHƯA CHẠY |
| T-F11.2 | F11.2 Tắt JavaScript | 1. Tắt JS (`javaScriptEnabled: false`). 2. Mở trang chủ, danh sách sản phẩm và 3 trang chi tiết. | Thấy tên, ảnh, mô tả sản phẩm. Không phần nội dung nào bị ẩn hay trong suốt chờ hiệu ứng (không `opacity: 0`, `visibility: hidden` vĩnh viễn). | PW | CHƯA CHẠY |
| T-F11.3 | F11.3 CLS khi có hiệu ứng | 1. Trên các trang đo của F12 (chủ, danh sách, chi tiết, gia công) ghi `layout-shift` trong lúc tải và khi cuộn hết trang. 2. Cộng CLS. | CLS <= 0,1 ở mọi trang, kể cả khi cuộn hết trang. | PW (PerformanceObserver) + LH | CHƯA CHẠY |
| T-F11.4 | F11.4 Tác vụ dài khi cuộn | 1. Chrome DevTools Performance, giả lập mobile, CPU chậm 4 lần. 2. Ghi lúc cuộn trang chủ từ đầu đến cuối trong khoảng 5 giây. 3. Đếm tác vụ dài. | Không có tác vụ dài quá 200ms. Đây là chuẩn duy nhất về độ mượt, không đánh giá bằng mắt; ghi lại số liệu. | PW + CDP trace | CHƯA CHẠY |
| T-F11.5 | F11.5 Không video/nhạc tự phát | 1. Quét `<video>`, `<audio>`, iframe nhúng. 2. Mở các trang có hiệu ứng, nghe thử. | Không có video hay âm thanh tự phát có tiếng. | PW + TC | CHƯA CHẠY |
| T-F12.1 | F12.1 Điểm Lighthouse | 1. Chạy Lighthouse mobile trên staging cho 4 trang đo, mỗi trang 3 lần. 2. Lấy trung vị. | Performance >= 85, Accessibility >= 90, Best Practices >= 90, SEO >= 95 ở mọi trang. | LH | CHƯA CHẠY |
| T-F12.2 | F12.2 Core Web Vitals | Như T-F12.1, đọc các chỉ số. | LCP <= 2,5 s, CLS <= 0,1, TBT <= 200 ms ở mọi trang (trung vị). | LH | CHƯA CHẠY |
| T-F12.3 | F12.3 Định dạng và kích thước ảnh, lazy load | 1. Ở 390px và 1366px liệt kê request ảnh trên các trang đo. 2. So chiều rộng điểm ảnh tải về với chiều rộng hiển thị (tính mật độ điểm ảnh). 3. Xem báo cáo Lighthouse. | Ảnh WebP hoặc AVIF (trừ SVG). Chiều rộng điểm ảnh tải về <= 2 lần chiều rộng hiển thị. Ảnh dưới màn hình đầu chỉ tải khi cuộn tới gần; Lighthouse không báo "Defer offscreen images" và "Properly size images". | PW (đọc network) + LH | CHƯA CHẠY |
| T-F13.1 | F13.1 Responsive 6 chiều rộng | 1. Ở 360, 390, 768, 1024, 1366, 1920px mở: chủ, danh sách, chi tiết, gia công, liên hệ, giới thiệu, chính sách, 404. 2. Kiểm `scrollWidth > clientWidth`. 3. Đo hộp bao các nút/link trên 360 và 390. | Không thanh cuộn ngang; chữ không tràn; nút bấm được, vùng chạm >= 44x44 px trên điện thoại. | PW (script đo) + TC | CHƯA CHẠY |
| T-F13.2 | F13.2 Menu điện thoại | 1. Ở 375px bấm nút menu. 2. So các mục với menu máy tính. 3. Chọn một mục, thử Esc và bàn phím. | Menu thu vào nút; mở ra có đủ mục như máy tính (Trang chủ, Giới thiệu, Sản phẩm, Gia công & Sản xuất, Tin tức nếu có, Liên hệ); đóng được; chọn mục xong menu tự đóng. | PW + TC | CHƯA CHẠY |
| T-F13.3 | F13.3 Chrome, Edge, Firefox máy tính | 1. Ghi phiên bản ổn định mới nhất của từng trình duyệt lúc kiểm. 2. Chạy toàn bộ bộ kịch bản tự động trên Chrome, Edge, Firefox. 3. Thu lỗi console. | Mọi kịch bản tự động đạt trên cả ba; các tiêu chí F13.1/F13.2 đạt; không có lỗi JavaScript trong console. WebKit của Playwright chỉ tham khảo. | PW | CHƯA CHẠY |
| T-F13.4 | F13.4 iPhone, app Zalo, app Facebook | 1. CEO hoặc người CEO chỉ định dùng máy của mình, làm theo bản rút gọn: mở trang chủ, một trang sản phẩm, trang Liên hệ. 2. Bấm nút Zalo, nút Gọi. 3. Gửi form một lần (dữ liệu "TEST-QA"). 4. Lặp lại trong Safari (iPhone), trình duyệt trong app Zalo, trình duyệt trong app Facebook. 5. Ghi model máy, hệ điều hành, phiên bản app. | Mọi bước chạy được ở cả ba nơi; bố cục đạt tiêu chí F13.1; nút Zalo/Gọi hoạt động; form gửi được và nhân viên nhận email. | TB | CHƯA CHẠY |
| T-F14.1 | F14.1 Title, description, H1 | 1. Duyệt mọi URL trong sitemap. 2. Thu title, meta description, số H1. | Mỗi trang có title và description riêng, không trùng giữa hai trang, không rỗng; đúng 1 H1. | PW (quét sitemap) | CHƯA CHẠY |
| T-F14.2 | F14.2 Đường dẫn | 1. Liệt kê mọi URL trong sitemap. 2. Kiểm mẫu. | Chỉ gồm chữ thường, số, gạch nối; không dấu, không khoảng trắng, không `%` mã hoá tiếng Việt; dễ đọc (vd `/san-pham/banh-tao-do-me-den-oc-cho-240g`). Không hai sản phẩm trùng slug. | PW | CHƯA CHẠY |
| T-F14.3 | F14.3 sitemap, robots, dữ liệu có cấu trúc | 1. Mở `/sitemap.xml`, `/robots.txt`. 2. Kiểm JSON-LD ở chủ và 5 sản phẩm. 3. Dán vào Rich Results Test hoặc validator schema.org. | Sitemap hợp lệ, liệt kê mọi trang công khai (kể cả toàn bộ sản phẩm), không URL 404, không có trang 404 hay trang noindex; robots.txt cho phép bot, trỏ tới sitemap. Sản phẩm có schema Product (name, image, description), không có giá; trang chủ có Organization/LocalBusiness với địa chỉ, SĐT đúng. | PW + validator | CHƯA CHẠY |
| T-F14.4 | F14.4 Open Graph | 1. Với chủ, 3 sản phẩm, gia công, liên hệ đọc `og:title`, `og:description`, `og:image`, `og:url`. 2. Dán link vào Facebook Sharing Debugger và Zalo. | Mỗi trang có og đúng tiêu đề/mô tả/ảnh của chính trang đó; ảnh truy cập công khai bằng HTTPS. | PW + TC (khi có URL công khai) | CHƯA CHẠY |
| T-F14.5 | F14.5 Thuộc tính alt | 1. Quét mọi `<img>` trên mọi trang. | Ảnh nội dung có alt mô tả (không rỗng, không là tên file); ảnh trang trí có `alt=""`. | PW + Lighthouse | CHƯA CHẠY |
| T-F14.6 | F14.6 Địa chỉ chuẩn, HTTPS, canonical | 1. Với một số đường dẫn (gốc, trang sản phẩm, có tham số) gọi `http://bakifood.com`, `http://www.bakifood.com`, `https://www.bakifood.com` không theo chuyển hướng. 2. Đếm số bước. 3. Đọc thẻ canonical mọi trang. 4. Kiểm chứng chỉ. | Cả ba trả 301 về đúng đường dẫn đó trên `https://bakifood.com` (không www), chỉ 1 bước. Canonical của mọi trang trỏ về `https://bakifood.com/...`. Chứng chỉ hợp lệ, không mixed content. Kiểm sau khi CEO cho lên web. | PW/curl | CHƯA CHẠY |
| T-F14.7 | F14.7 301 từ bakifood.vn | 1. Dựng danh sách URL cũ (sitemap bakifood.vn + URL ở mục 0 + Search Console nếu có). 2. Với mỗi URL gọi không theo chuyển hướng, ghi mã và `Location`. 3. So với bảng ánh xạ. 4. Gọi theo chuyển hướng, đếm bước, kiểm mã đích. | Mọi URL trả 301 về đúng đích trong bảng: sản phẩm giữ nguyên về trang sản phẩm mới; sản phẩm bị gộp về sản phẩm giữ lại; trang không còn (giỏ hàng, tài khoản, quên mật khẩu) và URL không có trong bảng về trang chủ. Chỉ 1 bước, đích trả 200. Kiểm sau khi cấu hình xong trên tên miền thật, không kiểm được ở staging. | script curl | CHƯA CHẠY |
| T-F14.8 | F14.8 Đo truy cập GA4 + Search Console | 1. Nếu CEO đã cấp tài khoản: mở web, bấm Zalo, bấm Gọi, gửi form hợp lệ. 2. Xem GA4 DebugView. 3. Kiểm cấu hình GA4 (không Google Signals, không tính năng quảng cáo). 4. Kiểm thanh cookie và Chính sách bảo mật. | Thấy 3 sự kiện `click_zalo`, `click_call`, `submit_form`. Không bật tính năng quảng cáo. Không hiện thanh đồng ý cookie (mặc định chờ CEO xác nhận). Chính sách bảo mật có đoạn ngắn nói dùng Google Analytics để thống kê. Chưa có tài khoản thì ghi "HOÃN: việc còn lại", không chặn bàn giao. | PW + TC | CHƯA CHẠY |
| T-F15.1 | F15.1 Thêm sản phẩm chỉ bằng dữ liệu | 1. Ở bản thử, thêm 1 mục sản phẩm "TEST-QA" vào file dữ liệu cùng ảnh, chọn một danh mục. 2. Build/đưa lên bản thử. 3. Kiểm danh sách, danh mục, trang chi tiết, sitemap, tìm kiếm. 4. Kiểm `git diff` chỉ chạm file dữ liệu và ảnh. | Sản phẩm hiện ở danh sách, đúng danh mục, có trang chi tiết riêng, có trong sitemap, tìm được. Không phải sửa file giao diện. Xoá sản phẩm thử sau khi kiểm. | PW + TC | CHƯA CHẠY |
| T-F15.2 | F15.2 Đổi banner | 1. Sửa file dữ liệu banner (Tết sang Trung Thu thử), thay ảnh. 2. Build/đưa lên bản thử. | Trang chủ hiện banner mới; không còn banner cũ; không sửa file giao diện. Hoàn lại sau khi kiểm. | PW + TC | CHƯA CHẠY |
| T-F15.3 | F15.3 Đổi hotline một chỗ | 1. Đổi số hotline thử trong file dữ liệu liên hệ. 2. Build. 3. Quét mọi trang: header, footer, nút nổi, trang Liên hệ, mọi `tel:`, JSON-LD, meta. | Số mới hiện ở mọi nơi, không còn số cũ. Hoàn lại số đúng sau khi kiểm. | PW | CHƯA CHẠY |
| T-F15.4 | F15.4 Hướng dẫn sửa nội dung, 15 phút | 1. Kiểm `02-ky-thuat.md` có mục hướng dẫn từng bước: thêm sản phẩm, đổi banner, đăng bài, đưa bản sửa lên web. 2. QA (chưa làm phần đó, chỉ làm theo hướng dẫn) thêm 1 sản phẩm thử và đưa lên staging. 3. Bấm giờ từ lúc mở hướng dẫn đến lúc sản phẩm hiện trên staging, không tính thời gian chờ build tự động. | Có đủ 4 phần hướng dẫn. Thời gian <= 15 phút, không cần hỏi thêm. Xoá sản phẩm thử sau khi kiểm. | TC (bấm giờ) | CHƯA CHẠY |
| T-F16.1 | F16.1 Trang 404 | 1. Gọi `https://bakifood.com/abc-xyz` (staging tương đương) và vài đường dẫn khác: `/san-pham/khong-co`, `/abc-xyz/`, `/abc?x=1`. 2. Đọc mã trạng thái (không theo chuyển hướng). 3. Xem trang. | Máy chủ trả mã 404 (không phải 200, không chuyển hướng). Trang bằng tiếng Việt, có header, footer, logo như các trang khác; có câu báo không tìm thấy trang, nút "Về trang chủ", nút "Xem sản phẩm", nút Zalo/Gọi; các nút hoạt động. | PW/curl + TC | CHƯA CHẠY |
| T-F16.2 | F16.2 404 noindex, không trong sitemap | 1. Đọc thẻ `meta robots` hoặc header `X-Robots-Tag` của trang 404. 2. Tìm URL 404 trong sitemap. | Có `noindex`; không URL 404 nào nằm trong sitemap. | PW/curl | CHƯA CHẠY |

## Ma trận truy vết tiêu chí → kịch bản
| Tiêu chí | Kịch bản chính | Kịch bản biên liên quan |
|---|---|---|
| F1.1 | T-F1.1 | E19, E20 |
| F1.2 | T-F1.2 | E21 |
| F1.3 | T-F1.3 | — |
| F2.1 | T-F2.1 | E10, E11 |
| F2.2 | T-F2.2 | E10 |
| F2.3 | T-F2.3 | E07, E08, E09 |
| F2.4 | T-F2.4 | E07, E09 |
| F3.1 | T-F3.1 | E12 |
| F3.2 | T-F3.2 | E22 |
| F3.3 | T-F3.3 | — |
| F3.4 | T-F3.4 | — |
| F3.5 | T-F3.5 | — |
| F3.6 | T-F3.6 | E14 |
| F4.1 | T-F4.1 | — |
| F4.2 | T-F4.2 | E16 |
| F5.1 | T-F5.1 | E01 |
| F5.2 | T-F5.2 | E03 |
| F5.3 | T-F5.3 | E02, E04, E05 |
| F5.4 | T-F5.4 | E06 |
| F5.5 | T-F5.5 | E06 |
| F5.6 | T-F5.6 | E17, E33 |
| F5.7 | T-F5.7 | — |
| F6.1 | T-F6.1 | — |
| F7.1 | T-F7.1 | E19, E32 |
| F7.2 | T-F7.2 | E23 |
| F8.1 | T-F8.1 | — |
| F8.2 | T-F8.2 | — |
| F8.3 | T-F8.3 | — |
| F9.1 | T-F9.1 | — |
| F9.2 | T-F9.2 | E31 |
| F10.1 | T-F10.1 | — |
| F10.2 | T-F10.2 | E25 |
| F10.3 | T-F10.3 | — |
| F10.4 | T-F10.4 | — |
| F10.5 | T-F10.5 | — |
| F10.6 | T-F10.6 | E12 |
| F11.1 | T-F11.1 | E16 |
| F11.2 | T-F11.2 | E15 |
| F11.3 | T-F11.3 | E18 |
| F11.4 | T-F11.4 | E18 |
| F11.5 | T-F11.5 | — |
| F12.1 | T-F12.1 | E18 |
| F12.2 | T-F12.2 | E18 |
| F12.3 | T-F12.3 | E17 |
| F13.1 | T-F13.1 | E19, E20, E32 |
| F13.2 | T-F13.2 | E19 |
| F13.3 | T-F13.3 | — |
| F13.4 | T-F13.4 | E29 |
| F14.1 | T-F14.1 | E24 |
| F14.2 | T-F14.2 | E26 |
| F14.3 | T-F14.3 | — |
| F14.4 | T-F14.4 | — |
| F14.5 | T-F14.5 | — |
| F14.6 | T-F14.6 | E26, E28 |
| F14.7 | T-F14.7 | E14, E27, E28, E29 |
| F14.8 | T-F14.8 | — |
| F15.1 | T-F15.1 | — |
| F15.2 | T-F15.2 | E21 |
| F15.3 | T-F15.3 | — |
| F15.4 | T-F15.4 | — |
| F16.1 | T-F16.1 | E10, E13, E14, E31, E32 |
| F16.2 | T-F16.2 | E31 |

Tổng: **62 tiêu chí, 62 kịch bản chính** (trước đó 56; thêm F5.5 chống bot, F5.6 lỗi gửi form, F11.3 CLS, F13.4 thiết bị thật, F16.1, F16.2). Mọi tiêu chí có ít nhất một kịch bản. 33 kịch bản biên.

## Trường hợp biên và lỗi
| ID | Tình huống | Kết quả mong đợi | Kết quả |
|---|---|---|---|
| E01 | Form: nhập toàn dấu cách vào họ tên và SĐT | Coi là rỗng, báo lỗi, không gửi | CHƯA CHẠY |
| E02 | Form: họ tên 1 ký tự; họ tên 500 ký tự; nội dung 20.000 ký tự | Có giới hạn rõ ràng, báo lỗi dễ hiểu; không vỡ bố cục; không lỗi 500 | CHƯA CHẠY |
| E03 | Form SĐT: ngoài các giá trị định nghĩa chính thức (T-F5.2), thử "０９１２３４５６７８" (số toàn chiều rộng), SĐT chứa dấu cách thừa đầu/cuối, "+84 (0) 777 333 868", "+84-777-333-868" | Theo đúng quy tắc: bỏ dấu cách/chấm/gạch trước khi kiểm; giá trị ngoài quy tắc báo không hợp lệ, không lỗi trang. Kết quả giá trị "+84 (0)..." và toàn chiều rộng ghi lại để Manager xác nhận (quy tắc chưa nêu) | CHƯA CHẠY |
| E04 | Form: nội dung chứa `<script>alert(1)</script>`, `"><img onerror>`, `'` `"`, emoji, tiếng Việt tổ hợp Unicode NFD | Không thực thi script ở web hay email; email hiển thị nguyên văn, đúng mã hoá | CHƯA CHẠY |
| E05 | Form: email sai ("abc@", "a b@c.com"); email để trống | Email không bắt buộc: để trống gửi được (email nhận ghi "(không nhập)"); sai định dạng báo lỗi ở ô email | CHƯA CHẠY |
| E06 | Form: bấm Gửi 2 lần liên tục / bấm nhanh nhiều lần; honeypot bị điền; gửi trực tiếp lên điểm nhận form bằng script không qua trang | Chỉ 1 email cho lần bấm đôi (nút khoá khi đang gửi); lượt bot không có email; không lộ cơ chế qua thông báo | CHƯA CHẠY |
| E07 | Tìm kiếm: nhập rỗng; chỉ dấu cách; "  banh   deo  "; 200 ký tự; ký tự đặc biệt `% * ( ) \ <` | Rỗng/dấu cách hiện đầy đủ danh sách hoặc không làm gì; dấu cách thừa được bỏ; không lỗi trang, không chèn HTML | CHƯA CHẠY |
| E08 | Tìm kiếm không kết quả, sau đó xoá ô tìm | Hiện "Không tìm thấy sản phẩm" kèm nút Zalo và hotline; có cách xoá tìm kiếm, danh sách trở lại | CHƯA CHẠY |
| E09 | Tìm tiếng Việt: "đậu xanh" và "dau xanh", "Đ" và "D", "nougat" và "nougát"; tìm kết hợp lọc danh mục | "đ/Đ" coi như "d" khi gõ không dấu; kết quả đúng; tìm kết hợp lọc chỉ trong danh mục đang chọn | CHƯA CHẠY |
| E10 | Trang danh mục không tồn tại (`/san-pham/danh-muc-khong-co`); danh mục rỗng | Đường dẫn không tồn tại ra trang 404 theo F16; danh mục rỗng hiện thông báo, không trang trắng | CHƯA CHẠY |
| E11 | Sản phẩm trùng tên (hai mục "Bagel Chips Bơ Tỏi") | Theo file chuẩn chỉ còn một sản phẩm (mục bị gộp 301 về sản phẩm giữ lại); nếu giữ hai thì slug khác nhau | CHƯA CHẠY |
| E12 | Sản phẩm thiếu ảnh / tên rất dài / mô tả rất dài / ảnh tỉ lệ rất dọc hoặc rất ngang | Có ảnh thay thế thương hiệu; tên dài xuống dòng không tràn thẻ; ảnh không méo (<= 1%); không vỡ bố cục | CHƯA CHẠY |
| E13 | Mở `/san-pham/<slug-sai>`, slug hoa/thường lẫn lộn, có dấu cách | Trang 404 theo F16 hoặc chuyển về slug chuẩn bằng 301; không lỗi 500 | CHƯA CHẠY |
| E14 | Trên bakifood.com mở `/cart`, `/my-account`, `/?s=banh`, `/wp-admin`, `/wp-login.php`, `/?p=123`; trên bakifood.vn mở các đường dẫn tương ứng | bakifood.com: 404 theo F16 (hoặc trang chủ cho `/?s=`), không lộ trang đăng nhập/quản trị. bakifood.vn: giỏ hàng, tài khoản, URL không có trong bảng 301 về trang chủ (F14.7) | CHƯA CHẠY |
| E15 | Tắt JavaScript trên trang có form, tìm kiếm, menu điện thoại, trang gia công, liên hệ, chính sách | Nội dung đọc được; tìm kiếm/form báo rõ cần JS hoặc có phương án thay thế (link Zalo/gọi); không trang trắng | CHƯA CHẠY |
| E16 | Bật prefers-reduced-motion rồi mở lightbox ảnh, menu, cuộn tới form | Không dịch chuyển/phóng to/xoay; chức năng vẫn dùng được | CHƯA CHẠY |
| E17 | Mạng chậm (Slow 3G), chặn JS/ảnh/font giữa chừng | Nội dung chữ vẫn đọc được trước khi ảnh tải xong, bố cục không nhảy lớn; hiện font dự phòng tạm thời không làm vỡ trang | CHƯA CHẠY |
| E18 | Lighthouse trên mạng chậm 4G giả lập, bộ nhớ đệm trống và có đệm | Ngưỡng F11/F12 vẫn đạt khi mở lần đầu | CHƯA CHẠY |
| E19 | Màn hình 360px: mọi loại trang, mở menu, form, nút nổi, tên sản phẩm dài | Không cuộn ngang; chữ không tràn; nút nổi không đè nút Gửi, footer, link; menu dùng được | CHƯA CHẠY |
| E20 | 320px và xoay ngang điện thoại (667x375), chữ phóng 200% | Không mất nội dung/nút; không cuộn ngang | CHƯA CHẠY |
| E21 | Dữ liệu có ít hơn 6 sản phẩm nổi bật hoặc thiếu banner | Build báo lỗi rõ hoặc trang hiện hợp lý, không trang trắng | CHƯA CHẠY |
| E22 | Nút Zalo/Gọi trên máy tính không có Zalo/ứng dụng gọi | Zalo mở zalo.me tab mới; nút Gọi không gây trang trắng, số vẫn nhìn thấy để sao chép | CHƯA CHẠY |
| E23 | Trang Liên hệ khi Google Maps không tải (chặn domain) | Hiện địa chỉ chữ + link "Mở bản đồ"; không chừa khoảng trống lớn; không hỏng trang | CHƯA CHẠY |
| E24 | Các trang có thể trùng title/description (7 trang chính sách, trang sản phẩm cùng loại) | Mỗi trang vẫn có title và description riêng chứa tên trang | CHƯA CHẠY |
| E25 | Tương phản chữ trắng trên nền #80BD41, chữ #80BD41 trên nền trắng; điều hướng bàn phím (Tab) | Tương phản chữ thường >= 4,5:1 hoặc dùng chữ đậm/lớn/đen theo thiết kế; mọi nút, link, menu, form dùng được bằng bàn phím với viền focus rõ | CHƯA CHẠY |
| E26 | URL có `/` cuối, chữ hoa, tham số `?utm_source=...`, `index.html` | Quy về một dạng chuẩn (canonical), không tạo trang trùng nội dung; UTM không gây 404 | CHƯA CHẠY |
| E27 | Link cũ bakifood.vn có tiếng Việt mã hoá `%`, tham số `?s=`, `?add-to-cart=`, `?product_cat=` | 301 theo bảng, hoặc về trang chủ nếu không có trong bảng; không 404, không vòng lặp | CHƯA CHẠY |
| E28 | `http://www.bakifood.vn/<đường-dẫn-cũ>` và `http://www.bakifood.com/<đường-dẫn>` | Chỉ một bước 301 tới đích cuối `https://bakifood.com/...` (không qua http, www rồi mới tới đích) | CHƯA CHẠY |
| E29 | Mở link cũ `bakifood.vn/cua-hang/` trong app Zalo và Facebook | Chuyển tới trang đích đúng và hiển thị bình thường trong trình duyệt trong app | CHƯA CHẠY |
| E30 | In trang (Ctrl+P) trang chính sách và chi tiết sản phẩm | In đọc được, không có nút nổi/menu che chữ | CHƯA CHẠY |
| E31 | 404 với biến thể: `/abc-xyz/`, `/ABC-XYZ`, `/abc?x=1`, `/tin-tuc` khi chưa có bài, đường dẫn rất dài (2.000 ký tự), ký tự lạ `%00`, `..` | Luôn mã 404 và trang 404 chuẩn (noindex); không lỗi 500, không lộ đường dẫn máy chủ | CHƯA CHẠY |
| E32 | Trang 404 ở 360px, bật prefers-reduced-motion | Không cuộn ngang; nút nổi không đè các nút "Về trang chủ", "Xem sản phẩm"; không hiệu ứng chuyển động lớn | CHƯA CHẠY |
| E33 | Form lỗi rồi gửi lại: lỗi giữa chừng, sửa một trường, gửi lại; hoặc lỗi nhưng máy chủ thực ra đã gửi email | Dữ liệu còn nguyên sau lỗi; gửi lại thành công chỉ tạo 1 email (hoặc ghi nhận trường hợp trùng để Manager xem); không hiện cảm ơn khi lỗi | CHƯA CHẠY |

## Bản rút gọn cho người dùng nghiệm thu
Dùng khi nghiệm thu nhanh hoặc nhờ người trong công ty tự thử (khoảng 20–30 phút), trên điện thoại của chính mình. Ghi lại ĐẠT hay KHÔNG, chụp màn hình nếu thấy lạ. Dữ liệu thử ghi "TEST ..." trong họ tên.

| # | Anh/chị làm gì | Phải thấy gì | Kịch bản gốc | Kết quả |
|---|---|---|---|---|
| R1 | Mở trang chủ bakifood.com trên điện thoại, chưa cuộn | Thấy logo, câu "Ăn ngon - Dáng thon - Sống trọn" và một nút "Xem sản phẩm" hoặc "Liên hệ đặt hàng" | T-F1.1, T-F10.4 | |
| R2 | Cuộn xuống hết trang chủ, bấm thử một sản phẩm nổi bật | Cuộn không giật, đủ các khối; sang đúng trang sản phẩm vừa bấm | T-F1.2, T-F1.3 | |
| R3 | Vào "Sản phẩm", chọn một danh mục, gõ "banh deo" (không dấu) và "mochi" vào ô tìm | Hiện đúng các sản phẩm bánh dẻo và sản phẩm có "mochi"; gõ "xyzabc" thì có chữ "Không tìm thấy sản phẩm" kèm nút Zalo và hotline | T-F2.2 – T-F2.4 | |
| R4 | Mở một sản phẩm bất kỳ | Có ảnh, tên, mô tả, sản phẩm liên quan; không có giá, không có nút "Thêm vào giỏ"; không có dòng trống hay chữ "N/A" | T-F3.1, T-F3.4, T-F3.6 | |
| R5 | Bấm "Đặt qua Zalo", rồi "Nhắn Facebook" | Mở Zalo đúng OA Baki Food; mở khung nhắn tin với fanpage Bakifood | T-F3.2, T-F3.5 | |
| R6 | Bấm "Gọi đặt hàng" (chỉ nhìn số trên màn hình gọi, không cần gọi) | Số hiện ra là 0777.333.868, giống số ghi trên trang | T-F3.3 | |
| R7 | Vào "Liên hệ", điền form (họ tên "TEST ...", số 0912345678), gửi; thử thêm số "12345"; thử tắt mạng rồi gửi | Hiện lời cảm ơn và người phụ trách hộp thư nhận email trong 5 phút. Số "12345" báo "Số điện thoại không hợp lệ". Tắt mạng thì báo "Gửi chưa thành công..." kèm nút gọi/Zalo và nội dung đã nhập còn nguyên | T-F5.1 – T-F5.3, T-F5.6 | |
| R8 | Ở trang Liên hệ xem địa chỉ, bản đồ, số điện thoại, email | Đúng Số 20 Ngõ 166 Trần Duy Hưng, hotline 0777.333.868, Zalo 0777.122.468, email bakerbakingfood@gmail.com | T-F7.2 | |
| R9 | Vào "Gia công & Sản xuất", bấm nút "Nhận tư vấn" | Trang cuộn mượt tới form; thấy đủ 4 bước quy trình và chứng nhận | T-F4.1, T-F4.2 | |
| R10 | Mở menu bằng nút trên điện thoại; mở vài trang và nhìn nút Zalo/Gọi nổi; kéo xuống chân trang, bấm thử các link chính sách | Menu có đủ mục; nút nổi không đè lên nút hay link nào; chân trang có tên công ty, MST 0109342611; link chính sách mở đúng và không nhắc giỏ hàng/đăng ký tài khoản | T-F13.2, T-F7.1, T-F8.1 – T-F8.3 | |
| R11 | Dán link web vào Zalo hoặc Facebook (gửi cho chính mình) | Hiện ảnh logo/ảnh, tiêu đề và mô tả đúng | T-F14.4 | |
| R12 | Gõ địa chỉ không có trang, ví dụ bakifood.com/abc-xyz | Hiện trang "không tìm thấy" tiếng Việt có menu, nút "Về trang chủ", "Xem sản phẩm", Zalo/Gọi | T-F16.1 | |
| R13 (khi đã lên web) | Gõ địa chỉ cũ bakifood.vn và vài link sản phẩm cũ đã lưu | Tự chuyển sang bakifood.com đúng trang tương ứng, không báo lỗi | T-F14.7 | |

**Phiếu thiết bị thật (F13.4):** làm R1, R4, R5, R6, R7 và R8 lần lượt trong (a) Safari trên iPhone, (b) trình duyệt trong app Zalo, (c) trình duyệt trong app Facebook (mở link web trong tin nhắn). Ghi lại bên dưới.

| Nơi mở | Model máy | Hệ điều hành + phiên bản | Phiên bản app | Đạt / Không | Ghi chú |
|---|---|---|---|---|---|
| Safari (iPhone) | | | — | | |
| App Zalo | | | | | |
| App Facebook | | | | | |

## Phụ thuộc cần có trước khi chạy (không phải tiêu chí mơ hồ)
Các tiêu chí đã làm rõ đủ để viết kịch bản. Một số chỉ chạy được khi có đủ đầu vào dưới đây; thiếu thì kịch bản ghi "CHƯA CHẠY được", không tính là lỗi sản phẩm.

| Tiêu chí | Cần có | Do ai |
|---|---|---|
| F2.1 – F2.4, F3.1, T-F15.1 | File danh sách sản phẩm chuẩn (developer tạo, Manager duyệt) | developer, Manager |
| F5.3 | Hộp thư thử qua `.env`; CEO hoặc người CEO chỉ định xem hộp thư thật | devops-release, CEO |
| F5.4 | `02-ky-thuat.md` ghi N, T, thời gian mở khoá | tech-lead |
| F5.5 | `02-ky-thuat.md` ghi cơ chế chống bot và cách giả lập; `04-thiet-ke.md` ghi bước người dùng phải làm (nếu có) | tech-lead, ui-ux-designer |
| F8.1, F8.3 | Bản chép nguyên văn 7 trang cũ và danh sách đoạn đã bỏ/sửa; CEO duyệt nội dung khi bàn giao | developer, CEO |
| F9.1 | Bài mẫu do CEO cung cấp (không có thì dùng bài thử, và chạy F9.2 cho bản bàn giao) | CEO |
| F10.5 | Danh sách font và độ đậm trong `04-thiet-ke.md` | ui-ux-designer |
| F12 | Staging cấu hình giống production (ghi trong `02-ky-thuat.md`) | devops-release |
| F13.4, F3.2, F3.5 (phần mở app) | CEO hoặc người CEO chỉ định có iPhone, Zalo, Facebook, làm theo phiếu | CEO |
| F14.6, F14.7 | CEO cấp quyền cấu hình bakifood.vn; bảng ánh xạ 301; chỉ kiểm được sau khi lên tên miền thật | CEO, devops-release |
| F14.8 | CEO cấp tài khoản GA4 và Search Console; chưa có thì HOÃN, không chặn bàn giao | CEO |
| F15.4 | Mục hướng dẫn sửa nội dung trong `02-ky-thuat.md` | tech-lead |

## Tiêu chí còn cần làm rõ nhỏ (không chặn việc code)
Không còn tiêu chí nào không kiểm thử được. Còn ba chỗ cần Manager hoặc product-analyst xác nhận:
1. **F10.1 và F10.6, cách đo "lệch tỉ lệ <= 1%"** khi ảnh bị cắt hoặc chừa viền (object-fit). QA sẽ đo hệ số co giãn ngang và dọc của nội dung ảnh hiển thị so với ảnh gốc và yêu cầu hai hệ số lệch nhau <= 1% (chứ không so tỉ lệ khung chứa). Xin xác nhận cách hiểu này.
2. **F5.4, "N đủ lớn":** tiêu chí chưa nêu con số tối thiểu cho N (số nhân viên dùng chung mạng). QA chỉ kiểm được N và T như `02-ky-thuat.md` ghi; cần tech-lead nêu N và lý do chọn.
3. **E03, định dạng SĐT chưa nêu trong quy tắc:** chữ số toàn chiều rộng, "+84 (0) ...". QA ghi kết quả thực tế để Manager quyết, không tính là lỗi.
