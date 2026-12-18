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
| 2026-12-18 | Sửa 02/03/ADR-001 theo soát bảo mật (N1, N2, S1–S11, G1–G8); thêm việc CEO C9–C11 | tech-lead (opus) | CEO đồng ý chạy; reviewer soát lại 02 trước T6 |
| 2026-12-18 | 04-thiet-ke.md + mockup 2 hướng (A Vườn lành / B Quà tặng cao cấp) trong docs/mockup/ | ui-ux-designer (opus) | Chờ CEO duyệt |
| 2026-12-18 | CEO chọn phong cách B (Ấm áp – Quà tặng cao cấp) cho toàn site = duyệt hướng UI/UX. Điểm 2 (thanh đáy mobile), 3 (gộp nút báo giá/Zalo) theo đề xuất; điểm 4 giữ đếm ngày đến Tết (có trong B) — CEO có thể đổi | CEO | Giao web-developer code giao diện theo hướng B sau phần nền móng |
| 2026-12-18 | CEO xác nhận 3 điểm nhỏ theo đề xuất (thanh đáy mobile, gộp nút báo giá/Zalo, giữ đếm ngày Tết) | CEO | Chốt |
| 2026-12-18 | CEO đổi phạm vi: thêm trang quản trị NHẸ NHẤT (Q2 đổi từ 'đội sửa giúp'). Ước tính +0,5–1 ngày | CEO | product-analyst cập nhật 01; tech-lead chọn CMS (ADR); sau đó designer làm mockup quản trị cho CEO duyệt |
| 2026-12-18 | Nền móng + import (58→56 SP, gộp 2, 4 cặp nghi trùng chờ CEO) + giao diện B 73 trang + Worker /api/contact (dev fake). Test 192/192, lint/typecheck/build sạch. Commit c756d18, 76cdc5a, 104d7ac (nhánh dev). Preview http://localhost:4321/ | web-developer (opus) | Giao code-reviewer. Tồn: wrangler dev cần VC++ Redist (hỏi CEO), Turnstile client, D1, biên tập nội dung, ảnh 36MB |
| 2026-12-18 | Thêm F17 Quản trị nội dung vào 01 (mặc định (f)–(k) chờ CEO) | product-analyst (opus) | qa-tester thêm kịch bản F17; chờ tech-lead chọn CMS |
| 2026-12-18 | CEO: không gộp 4 cặp nghi trùng; bỏ danh mục "Hạt dinh dưỡng & Trà"; đồng ý cài VC++ Redist → Manager đã cài (winget Microsoft.VCRedist.2015+.x64) | CEO | Chuyển dev |
| 2026-12-18 | 05-kiem-thu.md thêm F17: 81 kịch bản chính, 45 biên, 15 rút gọn | qa-tester (sonnet) | Xong |
| 2026-12-18 | Chọn Sveltia CMS (ADR-003), 02 mục 18, 03 Mốc 5 (+6 task, ~4–5 ngày + 1–2 ngày soát/QA) | tech-lead (opus) | Chờ CEO: repo GitHub riêng tư, NV cần tài khoản GitHub+2FA, tự deploy nội dung từ CMS, lịch (a)/(b) |
| 2026-12-18 | Soát code 3 commit: CẦN SỬA (chặn: C1 Turnstile client, C2 Markdown thô; nên sửa S1–S8; gợi ý G1–G12) | code-reviewer (opus) | Giao web-developer sửa. pnpm store ở D:\.pnpm-store (585MB, mặc định pnpm khác ổ) |
| 2026-12-18 | CEO muốn web lên mạng chiều nay; hỏi em tự làm. Đề xuất: CEO tự đăng ký Cloudflare + đổi NS ở Mắt Bão (bakifood.com mua ở Mắt Bão); em deploy bằng wrangler login tạm rồi logout ngay. Chờ CEO đồng ý bản đầu (form ẩn, .vn chuyển sau) | Manager | Chờ CEO |
| 2026-12-18 | CEO ĐỒNG Ý deploy production bản đầu hôm nay (form ẩn, .vn chuyển sau, nội dung biên tập dần). NS bakifood.com đã trỏ Cloudflare (sunny/abdullah), zone chờ kích hoạt | CEO | Manager: wrangler login (CEO bấm Allow), dev chuẩn bị bản production |
| 2026-12-18 | Dev sửa theo review + chuẩn bị production (form tắt contactFormEnabled:false, ảnh 36→19MB, viết lại lịch sử dev, worker test trong workerd 22/22, unit 249/249, check-dist 73/73) | web-developer (opus) | Sẵn sàng |
| 2026-12-18 | DEPLOY PRODUCTION lần 1 (CEO đồng ý): Worker bakifood-com, version f01cd083-899c-432e-929a-760192432422. URL tạm https://bakifood-com.bakifood-com.workers.dev ; custom domain bakifood.com (chờ zone kích hoạt). Smoke: trang 200, 404 đúng, /api/contact 404, 56 SP, header bảo mật có, CSP Report-Only | Manager (wrangler login OAuth tạm → đã logout) | Còn: www Redirect Rule, workers_dev=false sau khi domain chạy, C1 Turnstile + D1 + Resend rồi bật form, T4 nội dung, GA4, Lighthouse, mobile thật, CMS (chờ CEO) |
| 2026-12-18 | QA rút gọn bản production: không lỗi chặn; Lighthouse mobile trang chủ Perf 85/A11y 96/BP 96/SEO 100, TBT 609ms (trượt); chi tiết Perf 94, TBT 254ms; lỗi nhẹ L1 tel: điều khoản, L2 console CSP, L3 a11y footer/heading | qa-tester (sonnet) | Giao dev sửa |
| 2026-12-18 | CEO đồng ý toàn bộ đề xuất (CMS Sveltia, repo GitHub riêng tư, nội dung CMS tự lên web, (a)–(k), email lưu 12 tháng...). CEO tự kiểm iPhone. Chưa có: tên NV dùng CMS, người kiểm hộp thư, tài khoản GitHub công ty | CEO | Dev: sửa lỗi QA + làm CMS phần repo; PA cập nhật 01 |
| 2026-12-18 | 01 mục 6: (a)–(k) CEO chốt, thêm (l)(m)(n); trạng thái production | product-analyst (opus) | Ghi nhớ: trước khi bật form phải bổ sung chính sách bảo mật (lưu 12 tháng, quyền xoá) + có người kiểm hộp thư |
| 2026-12-18 | CEO: chưa có GitHub; nhân viên (chưa nêu tên) sẽ là người kiểm hộp thư nhận email form | CEO | Gửi CEO hướng dẫn tạo GitHub + repo riêng tư |
| 2026-12-18 | CEO tạo xong GitHub + repo riêng tư bakifood-com. Manager tạo deploy key ed25519 ~/.ssh/bakifood_com_deploy (chỉ dùng qua core.sshCommand của repo này) | Manager | Chờ CEO thêm Deploy key (write) + cho biết username |
| 2026-12-18 | Push main + dev lên GitHub riêng tư bakifood/bakifood.com (CEO đồng ý C5). Deploy key write, core.sshCommand trong repo | Manager | Xong |
| 2026-12-18 | bakifood.com KÍCH HOẠT, trả 200 web mới | — | www chưa cấu hình (Redirect Rule còn lại) |
| 2026-12-18 | CEO tự thử trên iPhone 10 bước (Zalo, Gọi, menu, tìm không dấu, chi tiết, phóng ảnh, báo giá, bản đồ, 404): 'có đầy đủ' → T-F13.4 ĐẠT (thiết bị: iPhone của CEO; chưa thử trong app Zalo/Facebook) | CEO | Ghi nhận |
| 2026-12-18 | CEO: 'em làm giúp a nhé' — làm tiếp các việc còn lại. Giao: web-developer (opus, phiên mới vì phiên trước bị dừng) làm CMS + www→apex qua Worker; product-analyst (opus) biên tập 7 chính sách + rà 56 sản phẩm vào docs/tmp/bien-tap/ | Manager | Việc cần CEO: GitHub OAuth App, Resend, Mắt Bão (bakifood.vn) — gom hỏi sau |
| 2026-12-18 | CEO đổi phạm vi: form 'Liên hệ tư vấn' (không gọi đặt hàng), nút 'Nhận tư vấn' ở trang SP, gửi email về CEO + bakerbakingfood (người nhận để trong secret, không vào git). Ước ~0,5 ngày, 0đ | CEO | Dev làm sau CMS + www; PA cập nhật F5; biên tập chính sách bổ sung |
| 2026-12-18 | 01: F5 thành 'Liên hệ tư vấn', F3 nút 'Nhận tư vấn'; bỏ ô Tên công ty | product-analyst (opus) | QA cập nhật 05 |
| 2026-12-18 | 05: 87 kịch bản chính, 48 biên, 16 rút gọn. Manager chốt: F3.6 chỉ cấm bộ chọn SL kiểu giỏ; F5.1 chỉ áp nhãn form; SL 1–100.000; email chỉ domain ASCII | qa-tester (sonnet) / Manager | PA ghi 01, dev áp |
| 2026-12-18 | CEO tạo xong tài khoản Resend (team bakerbakingfood). Tạo source/.env (gitignored) để CEO tự dán RESEND_API_KEY | Manager | Chờ CEO thêm domain mail.bakifood.com + tạo key |
| 2026-12-18 | 05 sửa theo 4 điểm chốt (87/48/16) | qa-tester (sonnet) | Xong |
| 2026-12-18 | T4 biên tập xong trong docs/tmp/bien-tap/ (7 chính sách viết lại, rà 56 SP, S1–S15). Phát hiện: NĐ 13/2023 hết hiệu lực 01/01/2026 → Luật 91/2025/QH15 + NĐ 356/2025; 2 PDF Biscotti trỏ bakifood.vn cần tải về; 6 SP có câu công dụng sức khỏe | product-analyst (opus) | Chờ CEO duyệt nội dung; dev áp sau |
| 2026-12-18 | Resend: dùng team của tài khoản cá nhân CEO (claim mail.bakifood.com từ team bakerbakingfood), vùng Tokyo, Auto configure qua Cloudflare → DNS verified, đang Verifying | CEO | Chờ CEO tạo API key (Sending access, domain mail.bakifood.com) dán vào source/.env |
| 2026-12-18 | CEO dán RESEND_API_KEY vào source/.env (đúng định dạng re_, không commit; quyền Sending, All domains vì domain chưa verify — thu hẹp sau) | CEO | Đưa vào Worker secret cùng lần bật form (D1 + Turnstile) |
| 2026-12-18 | CEO: sau khi xong CMS/www/form muốn chỉnh sửa giao diện một chút (chưa nêu chi tiết) | CEO | Ghi nhận, hỏi chi tiết khi tới lượt |
| 2026-12-18 | CMS Sveltia 5.7.1 (/admin/, bundle Vite không CDN, upload-guard, CSP riêng) + cms-auth Worker + www-redirect Worker riêng + form "Liên hệ tư vấn" (Turnstile client, CONTACT_TO secret). pnpm check đỗ: 435 unit + 23 worker. 6 commit 8ede337..a99007d. Ảnh: docs/tmp/cms-shots/, form-shots/. HD: docs/huong-dan-quan-tri.md, huong-dan-ceo-github-oauth.md | web-developer (opus) | Push dev. Giao code-reviewer. Manager chọn GitHub App (chặt hơn OAuth App scope repo) |
| 2026-12-18 | CEO góp ý giao diện #1: footer nền đen không hợp thực phẩm → đổi sáng | CEO | ui-ux-designer làm 2 phương án + rà các khối tối khác |
| 2026-12-18 | CEO góp ý giao diện #2: mất logo đối tác ở khối Uy tín; huy hiệu chứng nhận nền đen → đổi màu | CEO | Gộp vào lượt thiết kế của designer |
| 2026-12-18 | CEO: nền cùng tông kem hiện tại (footer + khối Tết + khối Gia công + huy hiệu). Manager mặc định đổi nút menu thành 'Liên hệ tư vấn' trong mô phỏng | CEO | Designer làm 1 bản mô phỏng |
| 2026-12-18 | CEO xác nhận nút menu: 'Liên hệ tư vấn' | CEO | Chốt |
| 2026-12-18 | Soát code CMS/www/form: CẦN SỬA (C1 lệch F5; N1 OAuth→GitHub App; N2 tách cms.bakifood.com; N3 HSTS + Always Use HTTPS; N4–N8; G1–G6) | code-reviewer (opus) | Manager quyết: sửa theo 01, GitHub App, tách origin cms.bakifood.com (tech-lead cập nhật ADR-003 sau). Giao dev |
