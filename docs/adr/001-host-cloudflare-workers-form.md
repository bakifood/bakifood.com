# ADR-001: Chạy trên Cloudflare Workers (static assets), form qua Worker + D1 + Turnstile + Resend

- Ngày: 18/12/2026 · Người viết: tech-lead · Trạng thái: đề xuất, chờ CEO duyệt cùng `02-ky-thuat.md`

## Bối cảnh
Mặc định công ty cho website giới thiệu là Astro, deploy Cloudflare; gửi email bằng Resend. Website cần thêm một chỗ chạy code phía máy chủ cho form liên hệ (F5): chống bot, giới hạn N lần/T phút theo IP, gửi email về Gmail công ty. Không có database nội dung, không trang quản trị.

## Lựa chọn
1. **Astro xuất tĩnh + một Worker Cloudflare** phục vụ file tĩnh (static assets) và `/api/contact` (`run_worker_first: ["/api/*"]`).
2. Giới hạn tần suất bằng **D1** (bảng IP đã băm + thời điểm).
3. Chống bot bằng **Turnstile** + honeypot.
4. Gửi mail bằng **Resend** REST API, domain gửi `mail.bakifood.com`.

Phương án đã cân nhắc:
- Cloudflare Pages + Pages Functions: chạy được, nhưng Cloudflare hiện hướng dự án mới sang Workers static assets; một cấu hình `wrangler.jsonc` gọn hơn.
- Binding Rate Limiting của Workers: chỉ có chu kỳ 10 hoặc 60 giây và đếm gần đúng, không biểu diễn được "10 lần / 10 phút".
- KV để đếm: nhất quán chậm, gói Free chỉ 1.000 lượt ghi/ngày, bị spam là hết quota.
- Durable Objects: chính xác nhưng phức tạp hơn D1 cho việc nhỏ này.
- Cloudflare Email Routing `send_email`: miễn phí nhưng phải bật Email Routing (đổi MX) trên bakifood.com, ràng buộc tương lai nếu công ty muốn dùng email @bakifood.com. Giữ mặc định công ty là Resend.

## Lý do
Một nơi chạy, một lệnh deploy, gói Free đủ dùng (file tĩnh không tính lượt gọi Worker). D1 là SQL quen thuộc, AI viết tốt, chính xác theo cửa sổ thời gian. Không lưu dữ liệu cá nhân (chỉ IP băm, tự xoá sau 24 giờ).

## Hệ quả
- CEO cần: tài khoản Cloudflare (Free), chuyển DNS bakifood.com sang Cloudflare, tài khoản Resend (Free) và xác minh `mail.bakifood.com`, tạo widget Turnstile.
- Chi phí 0 đ/tháng ở quy mô hiện tại. Nếu một ngày vượt 100.000 lượt gọi Worker (chỉ tính `/api/*`) thì mới cần gói trả phí (5 USD/tháng).
- Gmail có thể xếp email đầu tiên từ domain mới vào Spam: người nhận đánh dấu "Không phải spam" và tạo bộ lọc lúc nghiệm thu.
