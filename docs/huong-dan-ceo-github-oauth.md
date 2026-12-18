# Hướng dẫn anh Thịnh tạo GitHub OAuth App cho trang quản trị

Mục đích: cho phép nút **"Đăng nhập bằng GitHub"** ở https://bakifood.com/admin/ hoạt động. Làm một lần, khoảng 10 phút. Đội công nghệ đã viết sẵn Worker đăng nhập `bakifood-cms-auth` (mã trong `source/cms-auth/`), chỉ còn thiếu 2 giá trị do anh tạo: **Client ID** và **Client secret**.

## Các giá trị cần điền

| Ô trên GitHub | Điền |
|---|---|
| Application name | `Quản trị Baki Food` |
| Homepage URL | `https://bakifood.com` |
| Application description | (để trống được) |
| Authorization callback URL | `https://bakifood-cms-auth.bakifood-com.workers.dev/callback` |
| Enable Device Flow | **Không** tích |

## Các bước

1. Đăng nhập https://github.com bằng tài khoản đang sở hữu kho `bakifood/bakifood.com`.
2. Mở trang tạo ứng dụng:
   - Nếu `bakifood` là **tổ chức (organization)**: vào https://github.com/organizations/bakifood/settings/applications › **New OAuth App**.
   - Nếu `bakifood` là **tài khoản cá nhân** của anh: vào https://github.com/settings/developers › **OAuth Apps** › **New OAuth App**.
3. Điền đúng bảng trên › bấm **Register application**.
4. Ở trang vừa hiện ra:
   - Chép **Client ID** (dãy chữ số bắt đầu bằng `Ov` hoặc `Iv`), không phải bí mật.
   - Bấm **Generate a new client secret** › GitHub hỏi lại mật khẩu/2FA › chép **Client secret** ngay (GitHub chỉ hiện **một lần**).
5. **Không gửi Client secret qua chat, email hay Zalo.** Anh tự dán vào Cloudflare:
   - Vào https://dash.cloudflare.com › **Workers & Pages** › chọn **bakifood-cms-auth** (đội công nghệ sẽ báo khi Worker đã được đưa lên) › **Settings** › **Variables and Secrets** › **Add**.
   - Thêm 2 mục, kiểu **Secret**: tên `GITHUB_CLIENT_ID` = Client ID; tên `GITHUB_CLIENT_SECRET` = Client secret › **Deploy**.
6. Báo đội công nghệ "đã dán xong". Đội sẽ thử đăng nhập ở `/admin/` và báo lại.

## Cấp quyền cho nhân viên

- Nhân viên tạo tài khoản GitHub và **bật 2FA** (hướng dẫn trong `huong-dan-quan-tri.md`), gửi anh tên tài khoản.
- Anh vào kho `bakifood/bakifood.com` › **Settings** › **Collaborators** (hoặc **Collaborators and teams**) › **Add people** › nhập tên › quyền **Write**.
- Người nghỉ việc: cũng ở trang đó bấm **Remove**. Người đó mất quyền sửa ngay lập tức.
- Nếu là tổ chức: nên bật **Settings › Authentication security › Require two-factor authentication** để bắt buộc 2FA cho mọi thành viên.

## Khi có sự cố

- Mất/lộ Client secret: vào lại trang OAuth App › **Generate a new client secret**, dán secret mới vào Cloudflare như bước 5, rồi xoá secret cũ trên GitHub.
- Muốn tắt hẳn đăng nhập: trên trang OAuth App bấm **Delete application** (web công khai không bị ảnh hưởng).

## Ghi chú kỹ thuật (cho đội công nghệ)

- Worker chỉ trả token cho trang thuộc `ALLOWED_DOMAINS` (`source/cms-auth/wrangler.jsonc`), có kiểm tra CSRF bằng cookie, trang trả token đặt `Cache-Control: no-store`; có test `tests/unit/cms-auth.test.ts`.
- Deploy Worker bằng tay (cần CEO đồng ý): `pnpm wrangler deploy --config cms-auth/wrangler.jsonc` trong `source/`. Nếu Worker chạy ở địa chỉ khác `bakifood-cms-auth.bakifood-com.workers.dev`, đổi callback URL ở bước trên và build site với `CMS_AUTH_URL=<địa chỉ mới>` (CSP `/admin/` tự cập nhật theo).
- OAuth App cấp token phạm vi `repo` (mọi kho riêng tư mà người đăng nhập có quyền). Với tài khoản nhân viên chỉ có quyền ở kho này thì như nhau. Muốn hẹp hơn (chỉ đúng kho này, token hết hạn sau 8 giờ) thì dùng **GitHub App** như `02-ky-thuat.md` §18.1: Worker giữ nguyên, chỉ khác bước tạo app (quyền Contents: Read & write, Metadata: Read, cài vào đúng kho này, callback URL như trên).
