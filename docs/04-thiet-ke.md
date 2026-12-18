# Thiết kế UI/UX — Bakifood.com

> Người viết: ui-ux-designer (Phạm Ngọc Linh) · 18/12/2026 · Trạng thái: **CHỜ CEO DUYỆT MOCKUP**
> Mockup mở trực tiếp: `docs/mockup/index.html` (mục lục) → `trang-chu-a.html`, `trang-chu-b.html`, `san-pham.html`, `chi-tiet.html`.
> Nguồn: `01-yeu-cau.md` (CEO đã duyệt), `docs/brand/`, nội dung và ảnh từ bakifood.vn.

## 1. Định vị cảm xúc thương hiệu

| | |
|---|---|
| **Một câu** | Bánh kẹo healthy làm quà: ngon thật, lành thật, gửi đi thấy sang. |
| **3 tính từ** | Tươi lành (xanh lá, tự nhiên) · Ấm áp (quà tặng, gia đình, Tết) · Đáng tin (ISO/HACCP, 100+ đối tác) |
| **Giọng chữ** | Gần gũi, ngắn, xưng "Baki" và gọi "anh/chị" ở chỗ tương tác. Không phóng đại công dụng (sản phẩm thực phẩm, tránh lời như "chữa bệnh"). |
| **Logo** | Chữ "Baki" kiểu brush tròn, lá và giọt nước trong chữ B → hình khối tròn mềm, bo lớn, hình lá làm chi tiết trang trí. Không vẽ lại logo, chỉ dùng các bản gốc. |
| **Không làm** | Màu neon, gradient sặc sỡ, hiệu ứng nảy liên tục, video tự phát, popup chặn màn hình. |

## 2. Hai hướng phong cách (CEO chọn một)

| | **A · Tươi sáng – Vườn lành** (đề xuất mặc định) | **B · Ấm áp – Quà tặng cao cấp** |
|---|---|---|
| Nền | Trắng, xanh rất nhạt `#F7FAF1`, kem `#FBF8F1` | Kem `#FBF6EC`, nâu sô-cô-la `#2B1D14`, đỏ trầm (khối Tết) |
| Tiêu đề | **Baloo 2** (tròn, mập, hợp nét logo) | **Playfair Display** (có chân, nghiêng cho chữ nhấn) |
| Hero | Ảnh sản phẩm trong khối hình lá, món phụ "bay" quanh, trôi theo cuộn + chuột | Ảnh lớn toàn màn hình, phóng chậm (Ken Burns), đốm vàng lấp lánh, đếm ngày đến Tết |
| Thứ tự khối | Danh mục → Nổi bật → BST Tết → Cam kết → B2B → Chứng nhận/đối tác → Liên hệ | BST Tết lên ngay sau hero → Danh mục → Nổi bật → Câu chuyện + Cam kết → B2B → Chứng nhận → Liên hệ |
| Hợp với | Quanh năm, nhấn **healthy** | Mùa Tết, Trung Thu, khách doanh nghiệp |

Cả hai dùng **chung** design system, component, trang danh sách và chi tiết; chỉ đổi token màu/chữ (`[data-theme="b"]`). Nút chính ở cả hai hướng đều là `#80BD41`.
Phương án lai (em thấy hợp nhất): **A làm nền quanh năm, khối hero đổi sang kiểu B theo mùa** (Tết, Trung Thu) bằng file dữ liệu banner (F15).

## 3. Sơ đồ trang

```
Trang chủ (/)
├── Sản phẩm (/san-pham)                    ← lọc danh mục + tìm kiếm
│   ├── /san-pham?dm=set-qua-tet  … (hoặc /danh-muc/<slug> — tech-lead chốt URL)
│   └── Chi tiết (/san-pham/<slug>)
├── Gia công & Sản xuất (/gia-cong)         ← B2B, form yêu cầu
├── Giới thiệu (/gioi-thieu)
├── Tin tức (/tin-tuc) — ẩn khỏi menu khi chưa có bài (F9)
├── Liên hệ (/lien-he)                      ← bản đồ + form
└── Chính sách (/chinh-sach/<slug>) ×7       ← chỉ ở footer
```
Menu chính: Trang chủ · Sản phẩm · Gia công & Sản xuất · Giới thiệu · Liên hệ · (Tin tức) + ô tìm + nút "Liên hệ đặt hàng".
Điện thoại: logo · tìm · nút menu (ngăn kéo bên phải có đủ mục, danh mục con, 2 nút Zalo/Gọi).

## 4. Luồng người dùng

**Luồng 1 — Khách lẻ mua quà (chủ yếu điện thoại), mục tiêu ≤ 3 chạm tới Zalo**
```
Vào trang chủ (từ Facebook/Zalo/Google)
 ├─ Chạm "Xem sản phẩm" hoặc ô danh mục ─→ Danh sách (lọc sẵn) ─→ Thẻ sản phẩm ─→ Chi tiết ─→ "Liên hệ báo giá" (Zalo) ✔
 ├─ Chạm thẻ trong "Sản phẩm nổi bật" / carousel set Tết ─→ Chi tiết ─→ Zalo / Gọi ✔
 └─ Bất kỳ lúc nào: thanh dưới "Chat Zalo | Gọi ngay" ✔
```
**Luồng 2 — Doanh nghiệp mua quà Tết số lượng lớn**
```
Trang chủ ─→ khối BST Tết ─→ "Nhận catalogue & báo giá" (Zalo) ✔
                         └─→ "Quà tặng doanh nghiệp" ─→ form (nhu cầu = Quà tặng doanh nghiệp) ─→ Gửi ─→ Cảm ơn ✔
```
**Luồng 3 — Đối tác gia công OEM/ODM**
```
Menu "Gia công & Sản xuất" (hoặc khối B2B trang chủ) ─→ dịch vụ, số liệu, chứng nhận, quy trình 4 bước, đối tác
 ─→ "Nhận tư vấn" (cuộn mượt tới form, nhu cầu = Hợp tác gia công) ─→ Gửi ─→ Cảm ơn ✔
```
Mỗi trang danh sách và chi tiết có dải "Đặt số lượng lớn, in logo doanh nghiệp? → Nhận tư vấn" để khách lẻ là người mua cho công ty rẽ sang luồng 2.

## 5. Design system

### 5.1 Màu

Màu thương hiệu `#80BD41` trên nền trắng chỉ đạt **2,3:1** → **không dùng làm màu chữ** trên nền sáng, và **chữ trắng trên nền #80BD41 cũng chỉ 2,3:1** (không đạt). Giải pháp: nút chính giữ đúng `#80BD41` nhưng **chữ màu `#16260A` (7,0:1, đạt AAA)**; chữ xanh dùng sắc đậm hơn.

| Token | Mã | Dùng cho | Tương phản |
|---|---|---|---|
| leaf-50 | `#F4F9EC` | nền chip, nền ảnh chờ | — |
| leaf-100 | `#E6F2D5` | nền icon, hero glow | — |
| leaf-200 | `#CDE6AC` | khối hình trang trí | — |
| leaf-300 | `#B0D67D` | eyebrow trên nền tối | 8,9:1 trên leaf-900 |
| leaf-400 | `#94C957` | trang trí | — |
| **leaf-500 (brand)** | **`#80BD41`** | **nền nút chính**, dải chạy, điểm nhấn, chữ trên nền tối | chữ `#16260A` trên nó 7,0:1 · trên nền sô-cô-la 7,2:1 |
| leaf-600 | `#659A2F` | viền hover, icon, chữ ≥ 24px | 3,4:1 trên trắng (chỉ chữ lớn/UI) |
| **leaf-700** | **`#4D7A22`** | **chữ link, chữ nhấn, nút viền** | **5,1:1** trên trắng (AA) |
| leaf-800 | `#3B5E1B` | nút đậm chữ trắng, chip đang chọn | 7,5:1 |
| leaf-900 | `#2A4413` | nền khối B2B, dải tư vấn | chữ trắng 11:1 |
| leaf-950 | `#16260A` | chữ trên nút chính, nền footer | — |
| ink | `#1C2416` | tiêu đề | ~16:1 |
| body | `#3F4A38` | chữ thân | ~9:1 |
| muted | `#5B6653` | chữ phụ | 6,0:1 trên trắng, 5,7:1 trên kem |
| line | `#E3E8DA` | viền, đường kẻ | — |
| apricot | `#F2A541` | trang trí (không làm chữ) | — |
| berry | `#B3261E` | nhãn "Theo mùa", lỗi form, chữ Tết | chữ trắng 6,5:1 |
| zalo | `#0068FF` | nút Zalo | chữ trắng 4,7:1 |
| focus | `#2F6FEB` | viền focus bàn phím 3px | — |

Hướng B bổ sung: `choco #2B1D14` (nền tối), `red #9E2A2B` (chữ nhấn, link), `gold #C9A45C` (chỉ trên nền tối: 6,9:1), `gold-ink #8A6A2A` (chữ vàng trên kem 4,7:1), `cream #F7F0E3`, `bg #FBF6EC`, `muted #6B5646` (6,4:1).
Chưa làm giao diện tối (dark mode): website bán hàng, không cần ở bản này.

### 5.2 Chữ (Google Fonts, đủ dấu tiếng Việt)

| Vai trò | Hướng A | Hướng B | Ghi chú |
|---|---|---|---|
| Tiêu đề | **Baloo 2** 700/800 | **Playfair Display** 500–600, nghiêng cho chữ nhấn | cả hai có subset `vietnamese` |
| Thân, nút, form | **Be Vietnam Pro** 400/500/600/700 | Be Vietnam Pro | font thiết kế cho tiếng Việt, dấu chồng rõ |

Thang cỡ (co giãn theo màn hình, `clamp`): Display 40→80px · H2 28→48px · H3 18→22px · Lead 17→20px · Thân **16px**, line-height 1,65 · Nhỏ 14px · Rất nhỏ 12px (chỉ nhãn). Chuỗi kiểm tra dấu F10 có sẵn ở cuối `mockup/index.html`.
Khi code: tự host font (WOFF2, chỉ subset latin + vietnamese, `font-display: swap`), preload font tiêu đề.

### 5.3 Khoảng cách, bo góc, đổ bóng, chuyển động
- Lưới 4px: 4 · 8 · 12 · 16 · 24 · 32 · 48 · 64 · 96 · 128. Khoảng cách khối dọc 64→128px. Khung nội dung tối đa 1240px, lề 16→40px.
- Bo góc: 8 (ô nhỏ) · 14 (ô nhập, thẻ nhỏ) · 22 (thẻ sản phẩm, danh mục) · 32 (khối ảnh lớn, form) · tròn hẳn (nút, chip). Hướng B bo nhỏ hơn ở thẻ (14) cho cảm giác sang.
- Bóng ám xanh nhẹ: sm (thẻ tĩnh) · md (hover, nút nổi) · lg (thẻ hover, form, ảnh lớn).
- Đường cong: `cubic-bezier(.22,1,.36,1)` cho mọi thứ "xuất hiện"; thời lượng 180ms (hover) · 400ms (thẻ, menu) · 800ms (hiện dần).

### 5.4 Component (đều có trong `mockup/assets/style.css`)

| Component | Biến thể / trạng thái |
|---|---|
| Nút | primary (brand, chữ tối, ánh sáng lướt khi hover) · dark · outline · ghost-light (nền tối) · zalo · fb; cỡ sm 44px / md 48px / lg 56px; hover nhấc 2px; active thu 0,98; loading (vòng xoay); focus viền xanh 3px |
| Header | trong suốt ở đầu trang → nền mờ kính + thu logo khi cuộn; ẩn khi cuộn xuống, hiện khi cuộn lên; biến thể chữ trắng trên hero tối (B) |
| Ngăn kéo menu (điện thoại) | trượt từ phải, nền mờ, Esc/chạm nền để đóng, focus vào mục đầu |
| Thẻ danh mục | ảnh + lớp tối, tên, số sản phẩm, nhãn "Theo mùa", nút mũi tên xoay khi hover |
| Thẻ sản phẩm | ảnh vuông 1:1, nhãn "Theo mùa", danh mục, tên (tối đa 2 dòng), quy cách, "Xem chi tiết →"; desktop hover hiện nút "Hỏi giá nhanh" (Zalo). Cả thẻ bấm được. **Không có giá.** Ảnh lỗi/thiếu → khung chờ có icon Baki + "Ảnh đang cập nhật" |
| Khung xương (đang tải) | thẻ xám xanh nhấp nháy |
| Chip lọc | có số lượng, trạng thái chọn `aria-pressed` |
| Ô tìm | icon, nút xoá, tìm không dấu |
| Carousel | cuộn ngang bằng tay/kéo chuột, bám điểm, nút trước/sau, thanh tiến trình |
| Băng chạy (marquee) | chữ cam kết, chứng nhận, logo đối tác; dừng khi rê chuột |
| Thẻ số liệu | đếm số khi hiện |
| Quy trình 4 bước | đường kẻ nối tô dần theo cuộn; ngang ở desktop, dọc ở điện thoại |
| Kênh liên hệ | Zalo / Hotline / Facebook dạng hàng lớn có icon |
| Form | ô nhập 48px, nhãn luôn hiện, dấu * đỏ, lỗi ngay dưới ô (icon + chữ, viền đỏ, rung nhẹ), chọn nhu cầu dạng nút, dòng đồng ý + link Chính sách bảo mật, trạng thái đang gửi / gửi lỗi / cảm ơn |
| Thư viện ảnh | ảnh lớn + ảnh nhỏ (desktop), phóng to theo con trỏ, bấm mở hộp xem lớn; điện thoại vuốt ngang + chấm |
| Accordion | `<details>` (chạy cả khi không có JS) |
| Liên hệ nổi | desktop: 2 nút tròn góc phải dưới (Zalo có vòng sóng nhẹ, nhãn khi rê); **điện thoại: thanh cố định ở đáy** "Chat Zalo · Gọi ngay", trang chi tiết đổi thành "Liên hệ báo giá · Gọi đặt hàng" |
| Footer | logo trắng có slogan, pháp nhân, MST, 7 link chính sách, liên hệ, mạng xã hội, dấu Bộ Công Thương, chữ "Sống trọn" cỡ lớn chìm |

## 6. Bố cục từng trang

### 6.1 Trang chủ — desktop 1366
```
[Logo]        Trang chủ  Sản phẩm  Gia công  Giới thiệu  Liên hệ     (Q) [Liên hệ đặt hàng]
┌───────────────────────────────────────────┬──────────────────────────────┐
│ (Mới) BST hộp quà Tết "Đại Việt Khai Xuân"│   ◯ ảnh bánh TT    [ISO 22000] │
│ Ăn ngon -                                 │      ╭───────────╮             │
│ Dáng thon - (gạch chân vẽ dần)            │      │ ảnh hộp táo│  🍃         │
│ Sống trọn                                 │      │ đỏ mè đen  │             │
│ Mô tả 2 dòng                              │ [Ít ngọt…] ╰───────────╯  ◯ kẹo │
│ [Xem sản phẩm →] [Liên hệ đặt hàng]       │                               │
│ ✓ISO·HACCP  ✓Nguyên liệu tự nhiên ✓Giao TQ│                               │
└───────────────────────────────────────────┴──────────────────────────────┘
▓▓ Ít đường ◆ Nguyên liệu tự nhiên ◆ ISO 22000 ◆ … (dải xanh chạy) ▓▓
DANH MỤC: [ Set quà Tết (to 2×2) ][ Trung Thu ][ Healthy ]
                                  [ Bánh kẹo Tết ][ Hạt & trà ]
NỔI BẬT: lưới 4×2 thẻ sản phẩm · [Xem tất cả sản phẩm]
BST TẾT: [ảnh dọc, trôi parallax, "Còn 50 ngày đến Tết"] | tiêu đề, mô tả, carousel 15 set, [Nhận catalogue & báo giá][Quà tặng doanh nghiệp]
CAM KẾT: 3 thẻ (Chất lượng · Giao toàn quốc · Đổi trả)
B2B (nền xanh đậm): chữ + 4 dịch vụ + 2 nút | ảnh · 4 số liệu · quy trình 4 bước
CHỨNG NHẬN & ĐỐI TÁC: băng chứng nhận · 2 băng logo chạy ngược chiều
LIÊN HỆ: 3 kênh + địa chỉ | form
FOOTER
                                                                   (Zalo)(Gọi) nổi
```
### 6.2 Trang chủ — điện thoại 360
Header 64px (logo · tìm · menu). Hero một cột: nhãn mới → H1 3 dòng → mô tả → 2 nút **rộng hết hàng** → dấu tin cậy → ảnh (thu nhỏ, bỏ bớt 1 món bay). Màn đầu 360×640 thấy logo, slogan, nút "Xem sản phẩm". Danh mục: ô to trên cùng rồi lưới 2×2. Sản phẩm lưới 2 cột (khe 12px), bỏ nút hover. Carousel set Tết: mỗi thẻ 72% chiều rộng để lộ thẻ sau. Số liệu 2×2. Quy trình dọc. Form 1 cột. Thanh dưới cố định 64px "Chat Zalo | Gọi ngay"; trang có đệm dưới bằng đúng chiều cao thanh nên không che nội dung.

### 6.3 Danh sách sản phẩm
```
Trang chủ / Sản phẩm / BST Set quà Tết
H1 = tên danh mục (hoặc "Tất cả sản phẩm") + mô tả
┌ thanh công cụ dính dưới header ───────────────────────────────────────┐
│ (Q tìm sản phẩm…  ×)  [Tất cả 54][Set quà Tết 15][Trung Thu 22]…      │
└───────────────────────────────────────────────────────────────────────┘
"Hiển thị 15 sản phẩm trong 'BST Set quà Tết'"
lưới 4 cột (1100px: 3 · 640px: 2)
dải B2B "Đặt số lượng lớn, in logo doanh nghiệp? [Nhận tư vấn]"
```
Điện thoại: ô tìm rộng hết, chip cuộn ngang (tràn mép), lưới 2 cột. Chọn chip/tìm thì lưới đổi ngay, thẻ hiện dần nối tiếp 40ms.

### 6.4 Chi tiết sản phẩm
```
Đường dẫn
┌ ảnh nhỏ ┬ ảnh lớn 1:1 (dính khi cuộn) ┐  Chip danh mục · Ít ngọt
│ ▢ ▢ ▢   │  rê chuột = phóng to         │  H1 tên đầy đủ
│         │  bấm = hộp xem lớn            │  phụ đề
└─────────┴──────────────────────────────┘  [Quy cách][Đóng gói][Vị ngọt]
                                             (i) Giá: liên hệ để nhận báo giá
                                             [ Liên hệ báo giá  · Đặt qua Zalo 0777.122.468 ]
                                             [Gọi đặt hàng] [Nhắn Facebook]
                                             ▸ Mô tả (mở) ▸ Thành phần ▸ Công dụng ▸ Quy cách & bảo quản
                                             Chia sẻ: Facebook · Sao chép link
Sản phẩm tương tự (4) · dải B2B
```
Điện thoại: ảnh vuốt ngang + chấm, thông tin bên dưới, thanh đáy "Liên hệ báo giá | Gọi đặt hàng".

### 6.5 Các trang chưa vẽ mockup (dựng từ khối có sẵn)
- **Gia công:** hero nền xanh đậm (khối B2B) + nút "Nhận tư vấn" cuộn mượt tới form · dịch vụ (lưới thẻ) · số liệu · chứng nhận · quy trình · đối tác · form (nhu cầu mặc định "Hợp tác gia công").
- **Giới thiệu:** khối "Câu chuyện" (như trang chủ B) · sứ mệnh · giá trị cốt lõi (thẻ cam kết) · chứng nhận · thư viện ảnh lưới (bấm mở hộp xem lớn).
- **Liên hệ:** kênh liên hệ + bản đồ Google Maps (iframe tải trễ, có ảnh chờ) + form.
- **Chính sách:** trang chữ 720px, mục lục bên trái (desktop).

## 7. Trạng thái

| Trạng thái | Nơi | Thiết kế |
|---|---|---|
| Đang tải | lưới sản phẩm, ảnh | khung xương nhấp nháy; ảnh có nền leaf-50 và kích thước cố định nên không giật bố cục (CLS) |
| Rỗng | tìm không ra | icon Baki trong vòng tròn, "Không tìm thấy sản phẩm", nhắc lại từ khoá, nút "Xem tất cả sản phẩm" + "Hỏi Baki qua Zalo" |
| Ảnh lỗi / chưa có ảnh | thẻ, chi tiết | khung chờ có icon Baki + "Ảnh đang cập nhật" (4 sản phẩm web cũ chỉ có ảnh logo — đã minh hoạ) |
| Lỗi tải | danh sách (hiếm, site tĩnh) | icon mất mạng, "Chưa tải được danh sách", nút "Thử lại" + "Gọi 0777.333.868" |
| Lỗi form | từng ô | viền đỏ, chữ lỗi dưới ô ("Vui lòng nhập họ tên", "Số điện thoại không hợp lệ"), focus về ô lỗi đầu tiên |
| Gửi form lỗi | form | hộp báo đỏ trên form, giữ nguyên dữ liệu đã nhập, gợi ý nhắn Zalo |
| Đang gửi | nút Gửi | vòng xoay, khoá nút (chống bấm 2 lần) |
| Gửi xong | form | dấu tích bật lên, "Cảm ơn anh/chị!", giờ làm việc, nút "Gửi yêu cầu khác" |
| Quá giới hạn gửi (F5) | form | hộp báo: "Anh/chị đã gửi nhiều lần, vui lòng thử lại sau ít phút hoặc nhắn Zalo" |
| Không có quyền | — | site công khai, không có trang cần quyền |
| 404 | toàn site | logo icon, "Không tìm thấy trang", ô tìm sản phẩm + 4 sản phẩm nổi bật + nút về trang chủ |

Mockup `san-pham.html` có bảng góc trái dưới để bật: Bình thường / Đang tải / Rỗng / Lỗi. Form: gõ họ tên "loi" để xem trạng thái gửi lỗi.

## 8. Hiệu ứng

| # | Hiệu ứng | Chỗ dùng | Cách làm (để dev làm đúng) |
|---|---|---|---|
| 1 | Chữ H1 trồi lên từng dòng + gạch chân vẽ dần dưới "Dáng thon" | hero | CSS keyframes khi tải, lệch 120ms; SVG `stroke-dashoffset` |
| 2 | Món "bay" lơ lửng + **parallax nhẹ** khi cuộn + nghiêng theo chuột | hero A | mỗi lớp `data-depth` 0,03–0,26; chỉ `transform`; chỉ chạy khi hero trong màn hình; tắt chuột trên máy cảm ứng |
| 3 | Khối nền hình lá xoay rất chậm (40 giây/vòng) | hero A | `transform: rotate` |
| 4 | Ảnh phóng chậm (Ken Burns) + đốm vàng lấp lánh | hero B | `transform: scale` 24 giây; 6 chấm `opacity/scale` |
| 5 | Header kính mờ, thu logo, ẩn/hiện theo hướng cuộn | mọi trang | 1 vòng `requestAnimationFrame`, cuộn `passive` |
| 6 | **Hiện dần khi cuộn** (mờ → rõ, trượt 28px), lệch 80ms giữa các phần tử cùng nhóm | mọi khối | `IntersectionObserver`, mỗi phần tử chạy 1 lần rồi bỏ theo dõi |
| 7 | Ảnh lớn "mở màn" (clip-path từ trong ra) | ảnh BST Tết, B2B, câu chuyện | `clip-path inset` 1,2s |
| 8 | Ảnh trôi parallax trong khung | ảnh BST Tết, B2B, set quà (B) | dịch tối đa ±8% |
| 9 | **Hover thẻ sản phẩm**: nhấc 6px + bóng sâu, ảnh phóng 1,07, nút "Hỏi giá nhanh" trượt lên, mũi tên đẩy sang | thẻ sản phẩm | chỉ máy có chuột; điện thoại không hover |
| 10 | Hover thẻ danh mục: ảnh phóng chậm, nút mũi tên xoay về thẳng và đổi xanh | danh mục | |
| 11 | Nút chính: ánh sáng lướt qua khi hover | nút primary | gradient trượt `transform` |
| 12 | **Băng chạy vô tận**: chữ cam kết, chứng nhận, 2 hàng logo đối tác chạy ngược chiều; logo xám → màu khi rê | trang chủ | CSS `@keyframes`, nhân bản track bằng JS (bản sao `aria-hidden`), dừng khi rê/focus |
| 13 | Đếm số +100 / +200 | B2B, câu chuyện | 1,4 giây, dừng hẳn ở số cuối |
| 14 | Đường quy trình tô dần theo cuộn, số bước sáng lên | B2B | biến CSS `--progress` |
| 15 | Carousel kéo chuột / vuốt, thanh tiến trình | BST Tết | CSS scroll-snap, JS chỉ cho nút + kéo chuột |
| 16 | **Chuyển trang**: màn xanh thương hiệu kéo lên rồi rút đi | mọi link nội bộ | Site thật: **View Transitions API** (`@view-transition { navigation: auto }`, ảnh sản phẩm dùng `view-transition-name` để "bay" từ thẻ sang trang chi tiết); trình duyệt không hỗ trợ thì chuyển thường. Mockup dùng màn xanh bằng JS vì mở file trực tiếp |
| 17 | Lọc/tìm: thẻ hiện lại nối tiếp | danh sách | 40ms/thẻ, tối đa 8 thẻ |
| 18 | Phóng ảnh theo con trỏ, hộp xem lớn bật lên | chi tiết | |
| 19 | Nút Zalo nổi có vòng sóng 3,2 giây/lần | desktop | |
| 20 | Lỗi form rung nhẹ 1 lần; dấu tích cảm ơn bật lên | form | |

### Nguyên tắc hiệu năng (bắt buộc khi code)
1. Chỉ animate `transform` và `opacity` (riêng clip-path ở 3 ảnh lớn, chạy 1 lần). Không animate `width/height/top/left/box-shadow` trên phần tử lớn; bóng hover dùng chuyển tiếp ngắn trên thẻ nhỏ.
2. Không thư viện hiệu ứng (không GSAP/AOS/Lottie). Toàn bộ JS hiệu ứng viết tay ≈ 9 KB chưa nén, tải `defer`.
3. Một vòng `requestAnimationFrame` cho mọi thứ theo cuộn; listener `passive`; parallax chỉ chạy khi phần tử trong màn hình (IntersectionObserver).
4. `will-change` chỉ đặt cho lớp parallax hero (≤ 6 phần tử).
5. Ảnh hero: `fetchpriority="high"`, preload, không lazy; mọi ảnh khác `loading="lazy"` + `decoding="async"`, luôn có `width/height` (chống CLS), WebP/AVIF nhiều cỡ (`srcset`).
6. Chữ hero hiện bằng CSS ngay khi tải, không chờ JS → không làm chậm LCP.
7. Khối dưới màn hình đầu có thể dùng `content-visibility: auto`.
8. Đo bằng Lighthouse mobile theo F12; tác vụ dài khi cuộn < 200ms (F11).

### Giảm chuyển động & không JavaScript
- `@media (prefers-reduced-motion: reduce)`: tắt mọi chuyển động lớn (parallax, trôi, Ken Burns, băng chạy chuyển thành hàng cuộn tay và bỏ bản sao, màn chuyển trang, đếm số hiện ngay số cuối, cuộn mượt thành nhảy thẳng). Nội dung hiện đủ ngay.
- **Chỉ ẩn để chờ hiện dần khi có class `js`** trên `<html>` (gắn bằng script nội tuyến đầu trang). Tắt JS → mọi chữ, ảnh, mô tả hiện đầy đủ (F11). Site thật **dựng sẵn HTML lúc build** (danh sách, thẻ, chi tiết), JS chỉ thêm lọc/tìm/hiệu ứng. Trong mockup, thẻ sản phẩm do JS vẽ từ `data.js` cho nhanh — dev không làm theo điểm này.
- Mockup có nút "Tắt hiệu ứng" để CEO xem bản giảm chuyển động.

## 9. Truy cập cơ bản
Tương phản chữ ≥ 4,5:1 (bảng 5.1); vùng chạm ≥ 44×44px; focus 3px thấy rõ; link "Bỏ qua, tới nội dung chính"; mọi ô nhập có `<label>`; lỗi gắn `aria-invalid`; kết quả lọc/tìm đọc bằng `aria-live`; chip lọc dùng `aria-pressed`; menu điện thoại `aria-expanded`, Esc đóng; ảnh có `alt` mô tả (ảnh trang trí `alt=""`); mỗi trang đúng một H1; băng chạy dừng khi rê/focus, bản sao ẩn khỏi trình đọc màn hình.

## 10. Định dạng & nội dung
Ngày dd/mm/yyyy · số 1.234.567 · hotline luôn hiển thị "0777.333.868" và link `tel:0777333868` (lấy từ một chỗ trong file dữ liệu) · Zalo 0777.122.468 · không hiện giá ở bất cứ đâu · nhãn "Theo mùa" cho sản phẩm Trung Thu và set Tết.

## 11. Bàn giao cho dev
- Token và component: chép từ `docs/mockup/assets/style.css` sang Tailwind config (màu, font, bo góc, bóng, easing) + component theo framework tech-lead chọn. Mockup không phải code chạy thật.
- Logo: mockup dùng PNG đã cắt khoảng trắng (`mockup/assets/logo-*.png`, `icon-*.png`). Site thật dùng **SVG xuất từ PDF/AI gốc** (F10).
- `assets/app.js` có đoạn kiểm tra tràn ngang (`?debug=overflow`) chỉ cho mockup.

## 12. Điểm cần CEO quyết
1. **Hướng A, B, hay lai** (A quanh năm, hero theo mùa kiểu B). Em đề xuất lai.
2. **Thanh liên hệ ở đáy trên điện thoại** thay cho nút tròn nổi: để đạt tiêu chí F7 "không che nội dung". Desktop vẫn là nút tròn.
3. **Gộp "Liên hệ báo giá" và "Đặt qua Zalo"** ở trang chi tiết thành một nút ("Liên hệ báo giá" + dòng phụ "Đặt qua Zalo · 0777.122.468") vì cả hai mở cùng Zalo OA; hai nút cạnh nhau dễ gây rối. Nút nổi desktop vẫn ghi "Đặt qua Zalo". QA cần sửa kịch bản F3 theo tên nút này nếu CEO đồng ý.
4. **Đếm ngày đến Tết** trên trang chủ: chi tiết trang trí, tự ẩn sau Tết. Giữ hay bỏ.
5. Phân loại sản phẩm theo danh mục trong mockup là giả định, cần danh sách CEO chốt (Q10).
