# ADR-001: Chạy trên Cloudflare Workers (static assets), form qua Worker + D1 + Turnstile + Resend

- Ngày: 18/12/2026 · Người viết: tech-lead · Trạng thái: đề xuất, chờ CEO duyệt cùng `02-ky-thuat.md` · Sửa 18/12/2026 theo soát bảo mật của code-reviewer (N1, S1, S3)

## Bối cảnh
Mặc định công ty cho website giới thiệu là Astro, deploy Cloudflare; gửi email bằng Resend. Website cần thêm một chỗ chạy code phía máy chủ cho form liên hệ (F5): chống bot, giới hạn N lần/T phút theo IP, gửi email về Gmail công ty. Không có database nội dung, không trang quản trị.

## Lựa chọn
1. **Astro xuất tĩnh + một Worker Cloudflare** phục vụ file tĩnh (static assets) và `/api/contact` (`run_worker_first: ["/api/*"]`).
2. Thứ tự xử lý: kiểm phương thức/kích thước/Origin → kiểm trường → honeypot → **Turnstile** → **giới hạn tần suất trong D1** → Resend. Yêu cầu rác bị loại trước khi chạm D1.
3. Giới hạn tần suất bằng **D1**: đếm và ghi trong **một câu lệnh** `INSERT … SELECT … WHERE COUNT(*) < N` (atomic), thêm trần số email/ngày. Cron Trigger mỗi giờ dọn dữ liệu. D1 lỗi thì vẫn gửi (không mất khách).
4. **Một rule WAF Rate Limiting** (gói Free) cho `/api/contact` làm lớp chặn thô ở biên.
5. Gửi mail bằng **Resend** REST API, domain gửi `mail.bakifood.com`, chỉ văn bản thuần.
6. Deploy bằng **API Token Cloudflare quyền tối thiểu** do CEO tạo và tự điền `.env`, không dùng `wrangler login`.

Phương án đã cân nhắc:
- Cloudflare Pages + Pages Functions: chạy được, nhưng Cloudflare hiện hướng dự án mới sang Workers static assets; một cấu hình `wrangler.jsonc` gọn hơn.
- Binding Rate Limiting của Workers làm lớp chính: chỉ có chu kỳ 10 hoặc 60 giây và đếm gần đúng, không biểu diễn được "10 lần / 10 phút". Làm lớp lọc thô thì trùng vai trò với rule WAF, nên không dùng.
- KV để đếm: nhất quán chậm, gói Free chỉ 1.000 lượt ghi/ngày, bị spam là hết quota.
- Durable Objects: chính xác nhưng phức tạp hơn D1 cho việc nhỏ này; câu lệnh atomic của D1 đã đủ chống gửi song song.
- Cloudflare Email Routing `send_email`: miễn phí nhưng phải bật Email Routing (đổi MX) trên bakifood.com, ràng buộc tương lai nếu công ty muốn dùng email @bakifood.com. Giữ mặc định công ty là Resend.

## Lý do
Một nơi chạy, một lệnh deploy, gói Free đủ dùng (file tĩnh không tính lượt gọi Worker). D1 là SQL quen thuộc, AI viết tốt, chính xác theo cửa sổ thời gian. Dữ liệu lưu trên Cloudflare chỉ là IP đã băm, giữ khoảng 1 giờ.

## Hệ quả
- CEO cần: tài khoản Cloudflare (Free), chuyển DNS bakifood.com sang Cloudflare, tạo API Token giới hạn, tài khoản Resend (Free) và xác minh `mail.bakifood.com`, tạo widget Turnstile, bật 2FA.
- Chi phí 0 đ/tháng ở quy mô hiện tại. Trần 80 email/ngày để không vượt Resend Free (100/ngày); mùa cao điểm có thể cần gói Resend trả phí (khoảng 20 USD/tháng), CEO quyết.
- Gmail có thể xếp email đầu tiên từ domain mới vào Spam: người nhận đánh dấu "Không phải spam" và tạo bộ lọc lúc nghiệm thu.
