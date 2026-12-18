# ADR-003: Trang quản trị nội dung bằng Sveltia CMS (CMS dựa trên git, không database)

- Ngày: 18/12/2026 · Người viết: tech-lead · Trạng thái: đề xuất, chờ CEO duyệt
- Bối cảnh thay đổi: CEO duyệt thêm phạm vi "trang quản trị nhẹ nhất" cho CEO và nhân viên được cấp tự sửa sản phẩm, ảnh, banner theo mùa, thông tin liên hệ, chính sách, tin tức. Trước đó là quyết định Q2 (không có trang quản trị, đội công nghệ sửa file).

## Yêu cầu
Nhân viên không rành kỹ thuật dùng được, giao diện hoặc nhãn trường bằng tiếng Việt, đăng nhập an toàn, tải ảnh lên được, lưu xong vài phút sau web tự cập nhật. Chi phí 0 đ/tháng, không database. Phải hợp với Astro content collections + Cloudflare đã thiết kế, và giữ nguyên các yêu cầu bảo mật đã có: CSP, nội dung qua `rehype-sanitize`, quyền tối thiểu.

## Các phương án (kiểm tra ngày 18/12/2026)

| | **Sveltia CMS** (chọn) | Decap CMS | Keystatic | Pages CMS |
|---|---|---|---|---|
| Cách chạy | 1 trang tĩnh `/admin/` (npm `@sveltia/cms` 5.11.0, MIT), tự host được | 1 trang tĩnh `/admin/` | Cần route máy chủ (API Node) trong site → site tĩnh phải chuyển sang SSR/adapter | Ứng dụng web riêng: dùng bản hosted của pagescms.org hoặc tự host (Next.js + DB + dịch vụ email) |
| Giao diện tiếng Việt | **Có** (khoảng 36 ngôn ngữ, có tiếng Việt), nhãn trường đặt tiếng Việt tuỳ ý | Nhãn trường tuỳ ý, giao diện cũ, chậm | Nhãn tuỳ ý, giao diện tiếng Anh | Nhãn tuỳ ý, giao diện tiếng Anh |
| Đăng nhập | GitHub (qua Worker "authenticator" GitHub App tự host trên Cloudflare). Bản Additions (tự host, miễn phí) cho đăng nhập bằng tài khoản riêng, **chưa có 2FA** | GitHub (cần OAuth proxy) | GitHub (GitHub App) hoặc Keystatic Cloud | Hosted: mời qua email, **không cần tài khoản GitHub** |
| Ảnh | Tải lên vào repo; tự đổi sang WebP, thu nhỏ theo cạnh tối đa, bỏ EXIF, giới hạn dung lượng ngay trong trình duyệt | Tải lên vào repo, không tối ưu | Tải lên vào repo | Tải lên vào repo (Free) |
| Bảo mật | Không có bên thứ ba ngoài GitHub + Cloudflare của mình; có hướng dẫn CSP; tự host script thì CSP chỉ cần `'self'` | Script thường lấy từ CDN | Thêm phần chạy phía máy chủ | Hosted: **dịch vụ bên thứ ba giữ quyền ghi vào repo**; phân quyền chỉ có ở gói Pro (24–29 USD/dự án/tháng) |
| Bảo trì | Phát triển tích cực, đã ra khỏi beta | Chậm | Ổn | Dự án nhỏ |

Không xét TinaCMS (cần Tina Cloud hoặc tự dựng DB).

## Quyết định
**Sveltia CMS**, tự host tại `https://bakifood.com/admin/`:
- Đăng nhập GitHub qua **Worker authenticator GitHub App** (mã nguồn mở `sveltia-cms-auth`, chép vào repo, khoá phiên bản, code-reviewer soát) chạy trên Cloudflare của công ty.
- Repo **GitHub riêng tư**. Lưu trong CMS = commit vào nhánh `main`. **Cloudflare Workers Builds** thấy commit thì tự `pnpm check` + build + deploy production, mất khoảng 2–5 phút.
- Mỗi nhân viên có tài khoản GitHub miễn phí, **bắt buộc 2FA**, được CEO thêm vào repo với quyền Write.

## Lý do
- Duy nhất trong các phương án có giao diện tiếng Việt và tối ưu ảnh ngay khi tải lên.
- Là trang tĩnh, không phải đổi kiến trúc site tĩnh.
- Không có dịch vụ bên thứ ba giữ quyền ghi repo.
- 0 đ/tháng.
- Cấu hình tương thích Decap nên AI viết tốt, tài liệu nhiều.

## Hệ quả và đánh đổi
- **Nhân viên phải có tài khoản GitHub + 2FA.** Đây là rào cản một lần; devops hướng dẫn tạo. Nếu nhân viên không làm được: (1) khi Sveltia CMS Additions có 2FA thì chuyển sang đăng nhập bằng tài khoản riêng, không cần GitHub, cấu hình CMS giữ nguyên; (2) hoặc dùng Pages CMS bản hosted (mời qua email), chấp nhận bên thứ ba giữ quyền ghi repo. Hai đường này cũng dùng chung cấu trúc nội dung.
- **Quyền Write trên repo cho phép về kỹ thuật đẩy cả code**, không chỉ nội dung. Repo riêng tư gói Free không có branch protection. Giảm thiểu:
  - 2FA bắt buộc;
  - CMS chỉ hiện các mục nội dung;
  - Workers Builds chạy `pnpm check` (gồm test an toàn nội dung) trước khi deploy, lỗi thì không deploy, web giữ bản cũ;
  - lịch sử git để soát và quay lại.
  - Muốn chặt hơn thì GitHub Team (khoảng 4 USD/người/tháng) có rule bảo vệ nhánh; CEO quyết.
- **`main` = bản đang chạy production.** Developer làm trên `dev`, chỉ gộp vào `main` khi CEO đồng ý deploy (đúng quy ước git của công ty). Nội dung lưu từ CMS tự lên production: **cần CEO đồng ý trước một lần cho loại thay đổi này**, vì hiến chương yêu cầu CEO đồng ý từng lần deploy production. Thay đổi code vẫn xin từng lần.
- Thêm việc vận hành: một GitHub App, một Worker authenticator, kết nối Workers Builds.
- Nội dung nhân viên nhập vẫn đi qua schema Astro, `rehype-sanitize`, test an toàn nội dung và CSP như cũ. Ảnh chỉ nhận JPEG/PNG/WebP, được đổi sang WebP.
