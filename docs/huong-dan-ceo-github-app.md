# Hướng dẫn anh Thịnh tạo GitHub App cho trang quản trị

**Mục đích:** để nút **"Đăng nhập bằng GitHub"** ở https://cms.bakifood.com hoạt động. Anh làm một lần, mất khoảng 15 phút.

Đội công nghệ đã viết sẵn Worker đăng nhập `bakifood-cms-auth` (mã nằm trong `source/cms-auth/`). Worker chỉ còn thiếu 2 giá trị do anh tạo: **Client ID** và **Client secret**.

**Vì sao dùng GitHub App mà không dùng OAuth App:** mã đăng nhập (token) của GitHub App chỉ có đúng 2 quyền:
- đọc và ghi nội dung;
- đọc thông tin kho.

Token chỉ dùng được trên đúng kho `bakifood/bakifood.com` và tự hết hạn sau 8 giờ. Token của OAuth App thì đọc và ghi được **mọi** kho riêng tư mà người đăng nhập có quyền.

## Các giá trị cần điền

| Ô trên GitHub | Điền |
|---|---|
| GitHub App name | `Bakifood CMS` (tên phải chưa ai dùng trên GitHub; nếu bị báo trùng thì thêm hậu tố, ví dụ `Bakifood CMS 2027`) |
| Homepage URL | `https://cms.bakifood.com` |
| Callback URL | `https://bakifood-cms-auth.bakifood-com.workers.dev/callback` |
| Expire user authorization tokens | **Có** tích (token hết hạn sau 8 giờ, CMS tự gia hạn) |
| Request user authorization (OAuth) during installation | **Không** tích |
| Enable Device Flow | **Không** tích |
| Setup URL | để trống |
| Webhook › Active | **Bỏ** tích |
| Permissions › Repository permissions › **Contents** | **Read and write** |
| Permissions › Repository permissions › **Metadata** | **Read-only** (GitHub tự bật) |
| Mọi quyền khác (Pull requests, Workflows, Administration, Organization, Account…) | để **No access** |
| Where can this GitHub App be installed? | **Only on this account** |

## Các bước

1. Đăng nhập https://github.com bằng tài khoản đang sở hữu kho `bakifood/bakifood.com`.
2. Mở trang tạo app:
   - Nếu `bakifood` là **tổ chức (organization)**: bấm ảnh đại diện › **Your organizations** › **Settings** cạnh `bakifood` › **Developer settings** › **GitHub Apps** › **New GitHub App**.
   - Nếu `bakifood` là **tài khoản cá nhân** của anh: bấm ảnh đại diện › **Settings** › **Developer settings** › **GitHub Apps** › **New GitHub App**.
3. Điền đúng bảng trên, rồi bấm **Create GitHub App**.
4. Ở trang app vừa tạo:
   - Chép **Client ID** (bắt đầu bằng `Iv`). Đây không phải bí mật. Lưu ý: dòng "App ID" chỉ gồm chữ số, không phải Client ID.
   - Bấm **Generate a new client secret**. GitHub hỏi lại mật khẩu và mã 2FA. Chép **Client secret** ngay, vì GitHub chỉ hiện **một lần**.
   - **Không** cần bấm "Generate a private key".
5. **Cài app vào đúng một kho:** ở menu trái của trang app bấm **Install App** › **Install** cạnh `bakifood` › chọn **Only select repositories** › chọn `bakifood/bakifood.com` › **Install**.
6. **Không gửi Client secret qua chat, email hay Zalo.** Anh tự dán vào Cloudflare:
   - Vào https://dash.cloudflare.com › **Workers & Pages** › chọn **bakifood-cms-auth**. Đội công nghệ sẽ báo khi Worker đã được đưa lên.
   - Vào **Settings** › **Variables and Secrets** › **Add**.
   - Thêm 2 mục, kiểu **Secret**:
     - tên `GITHUB_CLIENT_ID`, giá trị là Client ID;
     - tên `GITHUB_CLIENT_SECRET`, giá trị là Client secret.
   - Bấm **Deploy**.
7. Nhắn đội công nghệ "đã dán xong". Đội sẽ thử đăng nhập ở https://cms.bakifood.com rồi báo lại anh.

## Cấp quyền cho nhân viên

Một người muốn đăng nhập được thì phải **đủ cả hai**: có quyền Write trên kho, và app đã cài vào kho (bước 5).

- Nhân viên tạo tài khoản GitHub, **bật 2FA** (hướng dẫn trong `huong-dan-quan-tri.md`), rồi gửi anh tên tài khoản.
- Anh vào kho `bakifood/bakifood.com` › **Settings** › **Collaborators** (hoặc **Collaborators and teams**) › **Add people** › nhập tên › chọn quyền **Write**.
- Lần đầu đăng nhập, GitHub hỏi nhân viên có cho "Bakifood CMS" dùng tài khoản không. Nhân viên bấm **Authorize**.
- Người nghỉ việc: anh vào lại trang Collaborators và bấm **Remove**. Người đó mất quyền sửa ngay. Token cũ của họ cũng không ghi được vào kho nữa.
- Nếu `bakifood` là tổ chức: nên bật **Settings › Authentication security › Require two-factor authentication** để bắt buộc mọi thành viên dùng 2FA.

## Khi có sự cố

- **Mất hoặc lộ Client secret:**
  1. Vào trang app, bấm **Generate a new client secret**.
  2. Dán secret mới vào Cloudflare như bước 6.
  3. Xoá secret cũ trên GitHub.
- **Muốn tắt tạm đăng nhập:** vào trang app › **Install App**, bấm biểu tượng bánh răng cạnh `bakifood` › **Suspend**. Mở lại bằng **Unsuspend**. Web công khai không bị ảnh hưởng.
- **Muốn tắt hẳn:** vào trang app › **Advanced** › **Delete GitHub App**.

## Ghi chú kỹ thuật (cho đội công nghệ)

- **Worker `bakifood-cms-auth`:**
  - Chỉ trả token cho trang thuộc `ALLOWED_DOMAINS`, hiện chỉ có `cms.bakifood.com` (`source/cms-auth/wrangler.jsonc`).
  - Có kiểm tra CSRF bằng cookie. Trang trả token đặt `Cache-Control: no-store`.
  - Tắt log theo request.
  - Gia hạn token 8 giờ qua `POST /auth` (refresh token), chỉ nhận yêu cầu từ origin được phép.
  - Test: `tests/unit/cms-auth.test.ts`.
- **Deploy tay** (cần CEO đồng ý), chạy trong `source/`:
  - `pnpm wrangler deploy --config cms-auth/wrangler.jsonc`
  - `pnpm deploy:cms` (trang quản trị `cms.bakifood.com`)
- **Nếu Worker chạy ở địa chỉ khác** `bakifood-cms-auth.bakifood-com.workers.dev`:
  - đổi Callback URL của app;
  - build lại với `CMS_AUTH_URL=<địa chỉ mới>` (CSP của trang quản trị tự cập nhật theo).
- **Scope:** Sveltia 5.7.1 luôn gửi scope `repo,user`. GitHub App bỏ qua scope, quyền thực tế là phần chung giữa quyền của app (Contents RW, Metadata R) và quyền của người dùng trên kho.
- **Staging CMS:** cần thêm host staging vào `ALLOWED_DOMAINS` và Callback URL. Chưa làm.
