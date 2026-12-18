# Nhật ký dự án

## Trạng thái hiện tại
- **Giai đoạn:** Kỹ thuật + thiết kế (yêu cầu CEO đã duyệt 2026-12-18)
- **Việc tiếp theo:** CEO duyệt `docs/01-yeu-cau.md` → qa-tester viết `05-kiem-thu.md` → tech-lead → ui-ux-designer làm mockup → CEO duyệt UI/UX → mới code.
- **Đang chờ CEO quyết:** Duyệt `01-yeu-cau.md` (Q1,3,4,5,8,9,10 đang theo mặc định). CEO tự giữ tên miền + hosting bakifood.vn (đã xác nhận). Còn mở: ảnh sản phẩm chất lượng cao.
- **CEO đã trả lời (2026-12-18):** Q2 đang hỏi lại (em đề xuất đội sửa giúp, không làm trang quản trị); Q6 đã mua bakifood.com; Q7 đã gửi bộ logo gốc qua Drive → `docs/brand/` (màu chính #80BD41). Còn thiếu: font thương hiệu, ảnh sản phẩm.

## Nhật ký
| Ngày | Việc | Phòng (model) | Kết quả |
|---|---|---|---|
| 2026-12-18 | Tạo dự án từ mẫu, git init, thêm vào README | ops-assistant (haiku) | Xong |
| 2026-12-18 | Khảo sát bakifood.vn, viết nháp yêu cầu | product-analyst (opus, mặc định) | Nháp `01-yeu-cau.md`, 10 câu hỏi chờ CEO |
| 2026-12-18 | Nhận trả lời Q2/Q6/Q7 + logo PNG | Manager | Lưu logo vào docs/brand/ |
| 2026-12-18 | Tải bộ logo gốc từ Drive (AI/EPS/PDF/PNG/JPG, 27MB) | Manager | docs/brand/, màu chính #80BD41 |
| 2026-12-18 | CEO yêu cầu: duyệt UI/UX trước khi code | Manager | Ghi vào quy tắc dự án (CLAUDE.md) |
| 2026-12-18 | Cập nhật yêu cầu theo trả lời CEO (thêm F15 nội dung dạng file) | product-analyst (opus) | Chờ CEO duyệt |
| 2026-12-18 | CEO duyệt 01-yeu-cau.md | CEO | Giao song song: qa-tester (05), tech-lead (02,03), ui-ux-designer (04 + mockup) |
| 2026-12-18 | Viết 05-kiem-thu.md: 56 kịch bản chính, 30 biên, 12 rút gọn; báo 22 tiêu chí mơ hồ | qa-tester (sonnet, mặc định) | Giao product-analyst làm rõ tiêu chí (không đổi phạm vi) |
| 2026-12-18 | Làm rõ tiêu chí theo QA (thêm F16 404, lỗi form, chuẩn đo); 5 mặc định (a)-(e) chờ CEO | product-analyst (opus) | QA cập nhật 05; tech-lead nhận bổ sung |
| 2026-12-18 | Cập nhật 05-kiem-thu.md: 62 kịch bản chính, 33 biên, 13 rút gọn; mọi tiêu chí kiểm được | qa-tester (sonnet) | Manager chốt: F10 đo theo hệ số co giãn ngang/dọc nội dung ảnh (đồng ý cách QA hiểu); E03 ghi kết quả thực tế, không tính lỗi |
| 2026-12-18 | Viết 02-ky-thuat, 03-ke-hoach, ADR 001-002 (Astro 7 + Tailwind 4, Cloudflare Workers, form Worker+D1+Turnstile+Resend; 20 task, 4 mốc, lên web 15/01) | tech-lead (opus) | Chờ CEO duyệt + cho cài Node 26 LTS, pnpm 12; đã giao code-reviewer soát bảo mật thiết kế |
| 2026-12-18 | Soát bảo mật thiết kế: CẦN SỬA (2 nghiêm trọng: form/D1 trước Turnstile, XSS từ dữ liệu import; 11 nên sửa; 8 gợi ý) | code-reviewer (opus) | Giao tech-lead sửa 02/03; reviewer soát lại trước T6 |
| 2026-12-18 | CEO: "Làm đi, chiều nay muốn hoàn thành" → coi là đồng ý cài Node/pnpm + phương án (a) + kỹ thuật | CEO | Manager cài Node 26.15.1 (winget), pnpm 12.29.0 (npm -g, ở %APPDATA%/npm). PATH: /c/Program Files/nodejs:$APPDATA/npm |
| 2026-12-18 | Giao nền móng + nhập dữ liệu (không giao diện) | web-developer (opus — nâng vì import dữ liệu không tin cậy, yêu cầu bảo mật N2, gấp) | Đang chạy |
