# ADR-002: Chuyển hướng 301 bakifood.vn → bakifood.com bằng Worker trên Cloudflare

- Ngày: 18/12/2026 · Người viết: tech-lead · Trạng thái: đề xuất, chờ CEO duyệt cùng `02-ky-thuat.md`

## Bối cảnh
F14 yêu cầu mọi URL cũ của bakifood.vn (WordPress, hosting LiteSpeed, DNS ở Mắt Bão: `ns1/ns2.matbao.vn`, tra ngày 18/12/2026, chưa thấy bản ghi MX) chuyển 301 sang trang tương ứng trên bakifood.com, đúng 1 bước, đích trả 200. CEO tự giữ tên miền và hosting bakifood.vn. Khoảng 90 URL (58 sản phẩm, 5 danh mục, ~20 trang, chính sách).

## Lựa chọn
**Chuyển nameserver bakifood.vn sang Cloudflare** (cùng tài khoản với bakifood.com) và gắn một Worker nhỏ `bakifood-vn-redirect` cho `bakifood.vn` + `www.bakifood.vn`. Worker tra bảng `src/data/redirects-vn.json` (sinh tự động từ `danh-sach-san-pham.csv` và danh sách URL cũ) và trả 301 thẳng tới URL đích cuối cùng.

Phương án đã cân nhắc:
- **`.htaccess` trên hosting cũ:** không phải đổi DNS, nhưng phụ thuộc hosting WordPress tiếp tục chạy và gia hạn; khó kiểm/sửa từ repo. Giữ làm **phương án dự phòng** (script sinh sẵn file).
- **Bulk Redirects của Cloudflare:** không cần code nhưng bảng nằm trên dashboard, không nằm trong git.
- Dùng chung Worker chính với `run_worker_first: true`: mọi lượt tải file tĩnh của bakifood.com đều tính lượt gọi Worker, tốn quota Free. Tách Worker riêng.

## Lý do
Bảng chuyển hướng nằm trong git, kiểm tự động được (`check-redirects.mjs`), sửa được cùng lúc với dữ liệu sản phẩm. Sau khi chuyển, CEO có thể thôi gia hạn hosting WordPress (tuỳ CEO).

## Hệ quả
- Ngày lên web, CEO (hoặc người được CEO cho quyền) đổi nameserver bakifood.vn tại Mắt Bão sang 2 nameserver Cloudflare cấp. Trước đó devops chép đủ bản ghi DNS hiện có của bakifood.vn sang Cloudflare. Đổi nameserver `.vn` có thể mất vài giờ tới 1–2 ngày để có hiệu lực: làm sớm 1–2 ngày trước hạn, để bản ghi trỏ về hosting cũ cho tới giờ G rồi mới bật Worker.
- Zone bakifood.vn **không** bật "Always Use HTTPS" (để http cũng chỉ 1 bước).
- Không đổi được nameserver đúng hạn thì dùng `.htaccess` dự phòng.
