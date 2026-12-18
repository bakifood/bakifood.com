# Bakifood.com — Website giới thiệu sản phẩm Baki Food

> Quy tắc chung của công ty: `CLAUDE.md` ở gốc thư mục công ty (hai cấp trên thư mục này). File này chỉ ghi những gì riêng của dự án.

- **Loại:** website
- **Cho ai:** nội bộ công ty — Baki Food (website công khai giới thiệu sản phẩm tới khách hàng)
- **Mục tiêu một câu:** Làm lại website giới thiệu sản phẩm Baki Food (tham khảo nội dung https://bakifood.vn/), giữ logo và nhận diện thương hiệu, UI/UX hiện đại, hiệu ứng hấp dẫn.
- **Công nghệ:** Astro + Tailwind (trang tĩnh), Cloudflare Workers (form /api/contact, D1 chống spam, Resend gửi email), Sveltia CMS ở cms.bakifood.com. Chi tiết: docs/02-ky-thuat.md
- **Tệp tạm, bản build:** trong thư mục dự án (`docs/tmp/`, thư mục build), đã có trong `.gitignore`
- **Deploy / phát hành:** https://bakifood.com — Workers Builds tự deploy khi có commit lên nhánh `main` (repo riêng tư bakifood/bakifood.com, root `source`). cms-auth, bakifood-cms, bakifood-www deploy tay (wrangler, CEO đồng ý).

## Bắt đầu một phiên mới
1. Đọc `docs/nhat-ky.md`, mục "Trạng thái hiện tại".
2. Đọc các tài liệu trong `docs/` theo đúng việc đang làm.
3. Làm tiếp. Xong việc thì cập nhật `docs/nhat-ky.md`.

## Tài liệu
| File | Ai viết | Nội dung |
|---|---|---|
| `docs/01-yeu-cau.md` | product-analyst | Yêu cầu + tiêu chí nghiệm thu (CEO duyệt) |
| `docs/02-ky-thuat.md` | tech-lead | Công nghệ, kiến trúc, dữ liệu, API |
| `docs/03-ke-hoach.md` | tech-lead | Task, mốc, tiến độ |
| `docs/04-thiet-ke.md` | ui-ux-designer | Luồng, màn hình, design system |
| `docs/05-kiem-thu.md` | qa-tester | Kịch bản kiểm thử, viết ngay sau khi CEO duyệt yêu cầu |
| `docs/adr/` | tech-lead | Quyết định kỹ thuật quan trọng |
| `docs/nhat-ky.md` | Manager | Trạng thái, nhật ký, model đã dùng |

## Quy tắc riêng của dự án
- Giữ nguyên logo và nhận diện thương hiệu Baki Food: nguồn chuẩn là `docs/brand/` (logo gốc, màu chính #80BD41). Nội dung tham khảo https://bakifood.vn/.
- Giao diện tiếng Việt.
- CEO duyệt bản UI/UX (mockup xem được trên trình duyệt) TRƯỚC khi code. Chưa duyệt thì không giao developer.
