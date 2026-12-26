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

## 13. Hiệu ứng chuyển động v2

> 18/12/2026 · ui-ux-designer (Phạm Ngọc Linh) · Trạng thái: **CHỜ CEO DUYỆT DEMO**. Chưa duyệt thì không giao developer. Mục này thay mục 8 ở những chỗ ghi trong bảng 13.2; chỗ nào không nhắc thì giữ như mục 8.
> Demo: `docs/mockup/hieu-ung/index.html` (mở thẳng bằng trình duyệt, có link từ `docs/mockup/index.html`). Trang này là bản build thật của trang chủ (`source/dist/index.html`, ảnh rút về 1 cỡ cho nhẹ, link nội bộ trỏ về bakifood.com) + 2 file `motion-v2.css`, `motion-v2.js` nạp đè lên. Bảng góc trái dưới: **Giảm chuyển động** (xem bản tĩnh) · **Xem lại** · **So với site hiện tại** (mở bakifood.com).
> Dựng lại demo khi trang chủ đổi: build site rồi chạy `perl docs/tmp/build-hieu-ung.pl "<thư mục dự án>"` (script tạm trong `docs/tmp/`).
> Hướng: sang, mượt, chậm rãi kiểu thương hiệu quà tặng cao cấp. Không thêm thư viện. Không cuộn giả, không chặn cuộn.
> **Sửa theo góp ý CEO (18/12/2026):** (1) ảnh bìa hero giữ y như site hiện tại, bỏ phóng 2,6 giây lúc mở trang, bỏ Ken Burns mới 34 giây, bỏ parallax ảnh hero; chữ, hạt sáng, gạch vàng trên hero vẫn giữ; (2) sửa lỗi ảnh khối Gia công có lúc trống khi cuộn tới, thêm lưới an toàn cho mọi khối hiện dần (13.3).

### 13.1 Rà hiệu ứng hiện tại

| Hiệu ứng hiện tại | Đánh giá | Vì sao |
|---|---|---|
| H1 hero trồi từng dòng (CSS) | Ổn | Chạy bằng CSS, không chờ JS. Hơi đơn điệu; `overflow:hidden` dễ xén dấu chồng (Ố, Ắ) |
| Ken Burns ảnh hero 24 giây, `alternate` | Ổn, hơi khựng | Hai đầu chu kỳ đứng hình rõ; không có "khoảnh khắc mở màn" khi vào trang |
| 6 đốm vàng lấp lánh (box-shadow) | Thô | Chấm tròn quầng sáng gắt, nhấp nháy tại chỗ, trông như lỗi điểm ảnh |
| Gợi ý cuộn hình con chuột | Nhàm | Kiểu cũ, không hợp tông sang |
| Hiện dần khi cuộn: mọi thứ trượt 28px + mờ, 0,8 giây | Nhàm | Một kiểu cho tất cả (chữ, ảnh, thẻ) nên trang thiếu nhịp |
| Thẻ trong carousel BST Tết cũng là `.reveal` riêng | Lỗi nhỏ | Vuốt ngang thấy thẻ trống rồi mới hiện |
| Lớp `js` gắn từ script module (chạy sau khi vẽ) | Lỗi nhỏ | Tải lại giữa trang: khối đang thấy bị nháy "hiện → ẩn → hiện" |
| Ảnh "mở màn" `clip-path inset(12%)` | Ổn | Nhưng cắt cả `<figure>` nên **huy hiệu "Từ 2018" bị xén** phần lòi ra mép phải |
| Huy hiệu "Từ 2018" quay liên tục | Thô | Quay cả chữ, khó đọc |
| Parallax ảnh BST/B2B ±8% | Ổn | Giữ |
| Thẻ sản phẩm hover: nhấc 6px + ảnh phóng | Ổn, phổ thông | Đúng nhưng chưa có điểm nhấn |
| Thẻ danh mục hover | Ổn | Giữ, easing chậm hơn |
| Nút chính: ánh sáng lướt khi hover | Ổn | Vệt hơi to; tinh chỉnh |
| Đếm số +100/+200 | Ổn, hơi giật | Chữ số không đều độ rộng nên chữ bên cạnh nhảy khi đếm |
| Đường quy trình theo cuộn (`transition .1s linear`) | Hơi giật | Nhảy theo nấc con lăn chuột |
| Thanh tiến trình carousel | Hơi tốn | Ghi `width` mỗi lần cuộn ngang (gây tính lại bố cục) |
| Băng chạy (marquee) | Ổn | Rê chuột là khựng đứng; vẫn chạy khi đã ra khỏi màn hình (tốn pin) |
| Chuyển trang `@view-transition` mặc định | Ổn, cơ bản | Chỉ mờ chéo |
| Header kính mờ ẩn/hiện, nút Zalo vòng sóng, lỗi form rung | Ổn | Giữ nguyên |

### 13.2 So sánh hiện tại → mới

| # | Chỗ | Hiện tại | Mới (v2) |
|---|---|---|---|
| 1 | Ảnh bìa hero | Ken Burns 24 giây, không parallax | **GIỮ NGUYÊN** (CEO 18/12/2026: "chỉ chỉnh hiệu ứng, KHÔNG thay đổi ảnh bìa"): cùng ảnh, cùng khung cắt, cùng Ken Burns 24 giây, không thêm phóng lúc mở trang, không thêm parallax. v2 không ghi đè `.hero-b__media` / `picture` / `img` |
| 2 | Chữ hero | Trồi từng dòng | Trồi sau mặt nạ, nghiêng 3,5° rồi đứng thẳng, lệch 140ms; mặt nạ `clip-path` chỉ cắt mép dưới (không xén dấu). Gạch vàng tự kẻ dưới "Dáng thon"; gạch trước nhãn nhỏ tự kẻ ra. Cuộn đi thì khối chữ (không phải ảnh) trôi chậm và mờ dần |
| 3 | Đốm vàng | 6 chấm nhấp nháy | Hạt sáng mờ (bokeh) to nhỏ khác nhau, trôi lên rất chậm 9–16 giây |
| 4 | Gợi ý cuộn | Con chuột | Sợi chỉ mảnh, vệt sáng chạy xuống |
| 5 | Nút chính | Ánh sáng lướt khi hover | Vệt mảnh, chậm hơn; nút ở hero và khối BST **tự lướt 1 lần** khi hiện. Nút lớn "hút" nhẹ theo chuột ≤ 6px (desktop). Mũi tên trong nút đẩy sang khi hover |
| 6 | Tiêu đề H2 | Trượt lên cả khối | **Từng chữ trồi lên sau mặt nạ**, lệch 45ms/chữ, giữ nguyên chữ nghiêng đỏ `.hl`/`em` |
| 7 | Hiện dần chung | 28px, 0,8 giây | 40px, 1–1,3 giây, easing expo `cubic-bezier(.16,1,.3,1)`, lệch 90ms |
| 8 | Ảnh vòm BST Tết | Phóng 0,94 → 1 | Màn kéo từ dưới lên (`clip-path`) + ảnh bên trong thu 1,22 → 1; khung viền trượt ra sau 0,9 giây |
| 9 | **Hoa mai rơi** (điểm "wow" mùa Tết) | — | 12 cánh mai vàng (6 trên điện thoại) rơi chậm 13–26 giây, đung đưa, xoay lật; cánh gần to rõ, cánh xa nhỏ mờ. Chỉ chạy khi khối BST trong màn hình. **Tắt** khi giảm chuyển động, tiết kiệm dữ liệu, máy ≤ 4 nhân hoặc ≤ 2 GB RAM. Không cản bấm (`pointer-events: none`) |
| 10 | Carousel BST | Từng thẻ tự hiện | Cả dãy trượt vào 1 lần từ phải (6 thẻ đầu lệch nhau); vuốt không còn thấy thẻ trống. Thanh tiến trình chỉ dùng `transform` |
| 11 | Danh mục bento | Phóng 0,94 | Mỗi ô hiện mờ → rõ, ảnh bên trong "mở màn" từ dưới lên (cắt ở `<picture>`, không cắt thẻ), ảnh thu 1,22 → 1, lệch 110ms. Hover: ảnh phóng chậm 1,6 giây, tên nhấc 4px |
| 12 | Thẻ sản phẩm | Nhấc 6px | Desktop: **nghiêng 3D theo chuột** (≤ 8°) + **vệt sáng ấm theo con trỏ** trên ảnh; ảnh phóng 1,06 chậm 1,4 giây. Điện thoại: chạm thì thu 0,985 (phản hồi) |
| 13 | Con trỏ | — | Desktop: vòng nâu "Xem" theo chuột trên ảnh sản phẩm/danh mục, "Kéo" trên carousel. Con trỏ thật vẫn giữ |
| 14 | Ảnh câu chuyện, B2B | Cắt `<figure>` từ 12% | Quét từ dưới lên, ảnh thu 1,2 → 1. Cả hai cắt ở `<picture>` (không cắt khung được theo dõi) → **huy hiệu "Từ 2018" hết bị xén**, ảnh Gia công không còn lúc trống |
| 15 | Huy hiệu "Từ 2018" | Quay cả chữ | Chữ đứng yên; chỉ vòng chấm bên trong quay 40 giây/vòng; huy hiệu bật vào sau ảnh |
| 16 | Số liệu | Đếm 1,4 giây | Đếm expo 1,8 giây, chữ số đều (`tabular-nums`) nên không nhảy |
| 17 | Cam kết | Trượt lên | Như cũ + icon xoay-bật vào sau thẻ 0,3 giây |
| 18 | Quy trình gia công | Kẻ theo cuộn, giật nấc | Đường kẻ **đuổi mượt** theo cuộn (làm mượt trong vòng rAF), màu xanh → vàng; số bước tới lượt có vòng sóng 1 lần + phóng nhẹ |
| 19 | Băng chạy, logo đối tác | Rê chuột là khựng | Rê chuột thì **chậm dần** còn 12% (không khựng), rời chuột nhanh dần lại; mờ hai mép 12%; **tự dừng khi ra khỏi màn hình**. Focus bàn phím vẫn dừng hẳn |
| 20 | Footer | Chữ "Sống trọn" đứng yên | Trồi lên + rõ dần khi cuộn tới |
| 21 | Chuyển trang | Mờ chéo mặc định | Trang cũ mờ + nhích lên 10px (0,32 giây), trang mới hiện từ dưới 14px (0,6 giây); header đứng yên (`view-transition-name`). Demo mở từ file nên **không xem được**, chỉ thấy trên site thật (Chrome/Edge 126+, Safari 18.2+; Firefox chuyển trang thường) |

### 13.3 Ràng buộc kỹ thuật (demo đã theo)
- Không thêm thư viện. Phần JS mới ước ≈ 3 KB gzip (file demo 6 KB gzip vì chứa cả phần chép lại từ `site.ts` + bảng demo).
- Chỉ animate `transform`, `opacity`, `clip-path`. Ngoại lệ có từ trước: `box-shadow` khi hover thẻ nhỏ.
- Hero: ảnh bìa giữ nguyên như site hiện tại; chữ chạy bằng CSS keyframes, không chờ JS → LCP không đổi. Không thêm phần tử chiếm chỗ → CLS 0.
- **Chống "khung trống"** (lỗi CEO gặp ở ảnh Gia công bản demo đầu): (1) phần tử được IntersectionObserver theo dõi **không bao giờ tự mang `clip-path`**; màn kéo chỉ đặt ở con bên trong (`.pic`, `<picture>`), vì clip-path trên chính phần tử theo dõi có thể làm trình duyệt coi là "không thấy" nên không bao giờ hiện; (2) IntersectionObserver `threshold: 0`, `rootMargin: 0px 0px -8% 0px` nên phần tử cao hơn màn hình vẫn bắt được; (3) lưới an toàn JS `sweep()`: sau 3 giây kể từ khi tải, khi ngừng cuộn 250ms, khi đổi cỡ cửa sổ và khi quay lại trang (`pageshow`), phần tử nào đang trong màn hình hoặc đã cuộn qua mà chưa hiện thì hiện ngay; (4) lưới an toàn CSS: JS chạy được thì gắn `html.motion-ready`; nếu JS không chạy, keyframe `safetyShow` cho mọi thứ hiện đủ sau 3 giây. Đã thử bằng Chrome headless: tải ở đầu trang, nhảy thẳng tới giữa trang, nhảy xuống cuối trang, màn hình cao 9.000px. Mọi khối ở trong và phía trên màn hình đều nhận `is-in`, kể cả ảnh Gia công.
- Giảm chuyển động: tắt parallax, Ken Burns, mở màn, hoa mai, con trỏ "Xem", tách chữ; băng chạy thành hàng cuộn tay; đếm số hiện ngay số cuối. Demo dùng class `html.rm` để CEO bấm thử; site thật viết thành `@media (prefers-reduced-motion: reduce)`.
- Hiệu ứng theo chuột (nghiêng, nút hút, con trỏ "Xem", băng chạy chậm dần) chỉ bật khi `(hover: hover) and (pointer: fine)`.
- Một vòng `requestAnimationFrame` cho mọi thứ theo cuộn, listener `passive`, phần ngoài màn hình không tính (IntersectionObserver).
- CSP: demo có 1 dòng script inline gắn class `js` (chỉ để demo). Site thật **không inline**: xem D1.

### 13.4 Việc cho developer (sau khi CEO duyệt)

Nguồn chép: `docs/mockup/hieu-ung/motion-v2.css` (đánh số mục 1–16) và `motion-v2.js`.

| # | File | Selector / việc | Ước lượng |
|---|---|---|---|
| D1 | `src/styles/site.css` mục 19 + `site.ts` | Đổi điều kiện ẩn chờ hiện dần: bọc các luật `.js .reveal…` trong `@media (scripting: enabled)` thay cho class `.js` (chỉ CSS, hợp CSP, hết nháy khi tải lại giữa trang). IntersectionObserver `threshold: 0`, `rootMargin: 0px 0px -8% 0px`. **Lưới an toàn bắt buộc** (13.3): JS `sweep()` (3 giây sau khi tải, khi ngừng cuộn 250ms, `resize`, `pageshow`), CSS `html:not(.motion-ready)` + keyframe `safetyShow` sau 3 giây; `motion.ts` gắn `motion-ready`. Quy tắc: không đặt `clip-path` lên phần tử được theo dõi | 2 giờ |
| D2 | `site.css` mục 1 (token) | Thêm `--ease-lux`, `--ease-soft`, `--ease-io`, `--gold-soft` | 10 phút |
| D3 | `site.css` mục 6 + `theme-b.css` "Hero B" | Mục 1 của demo (**không đụng ảnh bìa** `.hero-b__media`: giữ Ken Burns 24 giây, không parallax): `.hero-b h1 .line` (clip-path thay overflow), `h1 em::after`, `.eyebrow::before`, `.lead`, `.hero-cta`, `.countdown`, `.sparkles span` (bokeh; giữ top/left trong theme-b), `.scroll-hint` | 2 giờ |
| D4 | `site.css` mục 3 | Mục 2: `.btn--primary::after` (vệt mới, tự lướt 1 lần ở `.hero-b` và `.lux .season__actions`), `.btn.is-mag`, `.btn .icon` | 45 phút |
| D5 | `site.css` mục 19 | Mục 3: `.reveal`, `.reveal--zoom`, `.eyebrow.reveal::before`, `.ornament.reveal::before/::after`, `.split .w` | 1 giờ |
| D6 | `src/pages/index.astro` + `motion.ts` | `<h2 class="reveal">` trên trang chủ → `<h2 data-split>`; JS tách chữ giữ `em`/`.hl`, gắn `aria-label` chữ gốc, chỉ khi không giảm chuyển động. Dùng lại được cho Gia công, Giới thiệu | 1,5 giờ |
| D7 | `theme-b.css` "Seasonal", "Story" + `site.css` mục 19 | Mục 4: `.lux__media .pic` / `picture` / `.frame`; đổi `.clip-reveal`: cắt ở `.story figure picture` và `.b2b__media picture` (phóng thu cũng ở `picture` vì `img` đã có parallax); `.story figure .badge-round` (bỏ `spin` trên badge và img, thêm `::before` vòng chấm quay) | 1,5 giờ |
| D8 | `site.css` mục 8 | Mục 5: `.cat-card.reveal` (chỉ mờ → rõ), `.cat-card picture` (clip-path + thu 1,22 → 1), hover `img`, `h3`, `.count` | 45 phút |
| D9 | `site.css` mục 9 + `motion.ts` | Mục 6: `.p-card.is-tilt`, `.p-card__media::after` (vệt sáng), `:active` trên máy cảm ứng; JS nghiêng + `--sx/--sy` (1 rAF cho thẻ đang rê) | 2 giờ |
| D10 | `ProductCard.astro`, `index.astro`, `site.css`, `site.ts` | Thẻ trong `.carousel` **không gắn `reveal`** (thêm prop `reveal={false}`); `.carousel.reveal .p-card` + `--ci`; thanh tiến trình: `width` chỉ đặt lúc tải/resize, cuộn chỉ đổi `transform` trong rAF | 1 giờ |
| D11 | `site.ts` | Đếm số expo 1,8 giây; `[data-count]{font-variant-numeric:tabular-nums}` | 20 phút |
| D12 | `site.css` (`.steps`) + `site.ts` | Mục 8: `.steps::after` bỏ `transition`, màu xanh → vàng (dọc trên điện thoại); `--progress` làm mượt bằng lerp trong vòng rAF; `.step .num::after` vòng sóng 1 lần | 1 giờ |
| D13 | `site.css` mục 7 + `site.ts` | Mục 9: mask hai mép 12% (ribbon 6%); IntersectionObserver gắn `is-off` khi băng chạy ra khỏi màn hình; desktop chậm dần bằng `getAnimations()` + `playbackRate` (trình duyệt không có thì giữ dừng như cũ); `.partner-tile:hover` | 1 giờ |
| D14 | `theme-b.css` "Seasonal" + `motion.ts` + `banners.json` | Mục 11: JS tạo `.petals` trong `.lux` (12 / 6 / 0 cánh theo 13.2 #9); biến CSS đặt bằng `style.setProperty` (CSSOM, hợp CSP `style-src 'self'`); `.lux > .container{position:relative;z-index:1}`. Chỉ bật khi `banners.json` có cờ `petals: true` (mùa Tết) | 2 giờ |
| D15 | `motion.ts` + `site.css` | Mục 12: con trỏ "Xem/Kéo" (`.cursor-tag`), chỉ máy có chuột | 1 giờ |
| D16 | `site.ts` | Hero: **chỉ** `.hero-b .container` (khối chữ) dịch `y*0.12` + mờ dần, chỉ khi `y <` chiều cao hero; gộp vào vòng rAF sẵn có | 30 phút |
| D17 | `site.css` mục 19 | Mục 13: `::view-transition-old/new(root)` + `.site-header{view-transition-name:site-header}`. Tuỳ chọn làm sau: ảnh sản phẩm bay từ thẻ sang trang chi tiết (`view-transition-name` đặt lúc bấm, sự kiện `pageswap`/`pagereveal`), ước 3 giờ | 30 phút |
| D18 | `site.css` mục 21 | Mục 15: viết lại khối giảm chuyển động (đổi `html.rm` thành `@media (prefers-reduced-motion: reduce)`) | 45 phút |
| D19 | `src/scripts/motion.ts` (mới) | Gom phần mới (tách chữ, nghiêng thẻ, nút hút, con trỏ, hoa mai, băng chạy) thành 1 module nạp ở `BaseLayout.astro` sau `site.ts`. **Không** chép phần `[DEMO]` (bảng điều khiển, chặn gửi form, script inline) | 1 giờ |
| D20 | QA | Lighthouse mobile trang chủ trước/sau (LCP, CLS, TBT không xấu đi); iPhone Safari + Android tầm trung: cuộn mượt, hoa mai không giật; bật giảm chuyển động của hệ điều hành; Tab bàn phím qua băng chạy, carousel | 2 giờ |

Tổng ≈ 22 giờ dev (~3 ngày) + 2 giờ QA. Thứ tự: D1 → D2 → D5 → D3 → còn lại.

### 13.5 Rủi ro hiệu năng

| Rủi ro | Mức | Cách giữ |
|---|---|---|
| Ảnh bìa hero | Không đổi | Giữ nguyên như site hiện tại (Ken Burns 24 giây có từ trước), v2 không thêm lớp chuyển động nào lên ảnh |
| Khung ảnh trống khi cuộn nhanh / tải lại giữa trang | Đã xử lý | Quy tắc + 2 lưới an toàn ở 13.3; QA thêm ca: cuộn nhanh bằng thanh cuộn, tải lại ở giữa trang, bấm link neo `#gia-cong` |
| Hoa mai: 12 phần tử × 3 animation | Thấp | Chỉ chạy khi khối trong màn hình; 6 cánh trên điện thoại; 0 cánh với máy yếu / tiết kiệm dữ liệu / giảm chuyển động |
| Tách chữ H2 (~50 span) | Thấp | Chỉ trang chủ, chạy 1 lần; `aria-label` giữ chữ gốc cho trình đọc màn hình |
| `clip-path` mở màn ảnh lớn | Thấp | Mỗi ảnh chạy 1 lần |
| `getBoundingClientRect` trong khối `content-visibility:auto` | Thấp | Chỉ đọc khi phần tử đang trong màn hình |
| Nghiêng 3D + vệt sáng thẻ | Thấp | Chỉ desktop có chuột, gom trong rAF, chỉ thẻ đang rê |
| View Transitions | Thấp | Không hỗ trợ thì chuyển thường; giảm chuyển động thì tắt |

### 13.6 Cần CEO quyết
1. Duyệt bộ hiệu ứng v2 (mở demo, cuộn hết trang, rê chuột lên thẻ sản phẩm, carousel, logo đối tác; bấm "Giảm chuyển động" xem bản tĩnh).
2. **Hoa mai rơi** ở khối BST Tết: giữ hay bỏ. Nếu giữ, em đề xuất chỉ bật mùa Tết (tắt sau Tết bằng cờ trong `banners.json`).
3. **Con trỏ "Xem/Kéo"**: một số người thấy lạ tay. Giữ hay bỏ (bỏ không ảnh hưởng phần khác).

## 14. bakifood.vn — giao diện "Xuân Kim" Rêu kim: ảnh bìa Tết, khối quà Tết, câu chuyện Baki, chân trang, hiệu ứng (v3.2 theo góp ý CEO 18–19/12/2026)

> 18–19/12/2026 · ui-ux-designer (Phạm Ngọc Linh) · Trạng thái: v3.2 **ĐÃ CÀI** lên bakifood.vn (UX block 1129). CEO ưng nền kem mơ v3.3 (mục 14.000). **v3.4 (hoa văn Tết, cành đào, cành mai, dây pháo, hoa rơi dày hơn) CHỜ CEO DUYỆT DEMO**: mục 14.0000. Chưa duyệt thì không cài. Rà soát cấu trúc toàn web: mục 15.
> Góp ý của CEO về bản v2 (nguyên văn): *"em gợi ý cho a bản nào xịn hơn, hiệu ứng mướt, sang trọng nhé. có thể thay đổi màu nền luôn cũng được. Nhưng bây giờ là mùa tết nên các sản phẩm liên quan đến tết cần nổi bật để thu hút khách."*
> Demo v3: `docs/mockup/hieu-ung-vn/index.html` (mở bằng trình duyệt, cần có mạng). Bản v2 giữ nguyên ở `index-v2.html` (dùng `motion-vn-v2.css`, `motion-vn-v2.js`) để so.
> Bảng góc phải dưới (chỉ có ở demo): **Đổi sang màu A / B** · **Giảm chuyển động** · **Xem lại từ đầu** · **Xem bản v2** · **Mở bakifood.vn hiện tại**.
> Cài lên web gồm **1 khối CSS** (`motion-vn.css`), **1 khối JS** (`motion-vn.js`) và **1 đoạn shortcode** cho khối Tết (`tet-block.shortcode.txt`). Font giữ như v2 (mục v2-14.2 bên dưới).
> Dựng lại demo: `node docs/tmp/hieu-ung-vn/tet-gen.mjs` (sinh khối Tết), `node docs/tmp/hieu-ung-vn/assemble.mjs` (ghép CSS), `node docs/tmp/hieu-ung-vn/build.mjs <bản chụp> docs/mockup/hieu-ung-vn/index.html`. Các script này là script tạm, chạy trong `docs/tmp/hieu-ung-vn/`.

### 14.0000 Bản v3.4 (góp ý CEO 19/12/2026): hoa văn Tết trên nền, cành đào, cành mai, dây pháo, hoa rơi dày hơn (CHỜ CEO DUYỆT)

> CEO (nguyên văn): *"nền này thêm cho anh hoa văn cho có không khí tết nhé. Hiệu ứng hoa rơi thêm hoa giúp anh."* CEO đã ưng nền kem mơ của v3.3: giữ nguyên bảng màu.
> Demo: `docs/mockup/hieu-ung-vn/index.html` (tab ghi "[DEMO v3.4]"), đủ 11 trang. Bảng demo: **So với v3.3** (tải lại trang bằng CSS và hoa của v3.3), **Tắt hoa / Bật hoa**, **Giảm chuyển động**.

**Hoa văn nền** (SVG trong CSS, ô lặp 180 px, điện thoại 150 px, khoảng 2 KB, không thêm file ảnh)
- Họa tiết: mây cát tường, đồng tiền xu, sóng nước, hoa mai cách điệu, chấm kim nhỏ. Không dùng chữ Vạn (dễ bị hiểu nhầm với khách nước ngoài).
- Màu: nét vàng đồng #9c7426 mờ 13%, hoa mai đỏ son #a8323a mờ 10%, nét 1 px. Nhìn kỹ mới thấy, không làm bẩn chữ. Tương phản chữ giữ như v3.3.
- Đặt ở: ảnh bìa (trang chủ, Gia công), mọi khối nền kem mơ và ngà (Câu chuyện, Cam kết, BST, Đối tác, các khối trang Gia công, Giới thiệu), vùng nền Cửa hàng, Sản phẩm, Blog, bài viết, 404. Không đặt ở khối Tết đỏ (đã có mây, đèn lồng) và chân trang.
- Hoa văn nằm ở lớp nền: thẻ sản phẩm, ảnh, chữ, nút luôn ở trên. Ảnh bìa giữ nguyên.

**Điểm nhấn** (vẽ nét, đung đưa ±1,5 độ trong 7–10 giây, không nhận chuột, tắt chuyển động khi bật giảm chuyển động)

| Điểm nhấn | Vị trí | Máy tính | Điện thoại |
|---|---|---|---|
| Cành đào (8 hoa, 4 nụ) | vắt qua góc trên trái ảnh bìa, phần lớn ở ngoài ảnh (trang chủ, Gia công) | rộng 260 px | thu nhỏ 118 px |
| Dây pháo đỏ (7 quả, nút vàng kim) | treo ở lề phải ảnh bìa, ngoài khung nội dung | chỉ màn hình ≥ 1400 px | ẩn |
| Cành mai (7 hoa, 4 nụ) | góc trên phải khối Câu chuyện (trang chủ) và khối "Vì sao chọn gia công tại Baki" | rộng tối đa 210 px | ẩn |

Đèn lồng, mây ở khối Tết giữ như cũ.

**Hoa rơi** (`hoa-tet.js` v3.4)
- 24 bông trên máy tính, 11 trên điện thoại (v3.3: 12 và 6). Bốn loại: hoa đào, hoa mai, cánh đào rời, cánh mai rời (mới).
- Ba lớp chiều sâu:
  - xa: 12–15 px, mờ 45–60%, rơi 20–28 px/giây;
  - giữa: 16–21 px, mờ 60–78%, rơi 16–24 px/giây;
  - gần (4 bông, điện thoại 2): to 24–28 px, rõ 80–90%, rơi chậm nhất 13–18 px/giây, đung đưa rộng hơn.
  Cánh rời nhỏ hơn hoa 20%, điện thoại nhỏ hơn 15%.
- Giữ nguyên các điều kiện: nằm sau nội dung, một vòng requestAnimationFrame, điện thoại cập nhật 30 lần/giây, dừng khi tab ẩn, tự tắt khi giảm chuyển động, tiết kiệm dữ liệu, máy ≤ 4 nhân hoặc ≤ 2 GB RAM.

**File**
- Gói cài: `docs/tmp/cai-dat-vn/2-custom-css.css` (74 KB, thêm mục D9 hoa văn và điểm nhấn, D8 thêm cánh mai) và `docs/tmp/cai-dat-vn/hoa-tet.js` (6 KB). `motion-vn.js` không đổi.
- Bản v3.3 giữ để so hoặc quay lại: `2-custom-css.v33.css`, `hoa-tet.v33.js`. Bản đang chạy trên web (v3.2): `2-custom-css.v32.css`.
- Dựng lại demo: `sh docs/tmp/hieu-ung-vn/build-v34.sh`. Hình SVG mới sinh từ `svg-tet34.mjs`, CSS mục D9 từ `patch-v34.mjs`.

**Cách cài (Manager, sau khi CEO duyệt)**: như v3.3 (mục 14.000): chạy `install.mjs` với `2-custom-css.css` mới, thêm `<script id="baki-hoa-tet">` + `hoa-tet.js` vào UX block 1129 sau `baki-motion-vn`, giữ 4 đoạn bổ sung, xoá cache, kiểm tra ở cửa sổ ẩn danh. Khoảng 20 phút.

**Đã kiểm tra** (Chrome headless, hồ sơ tạm trong `docs/tmp`, đã xoá): 
- 4 trang chính (Trang chủ, Cửa hàng, Sản phẩm, Gia công) × máy tính 1440 và điện thoại 390, DPR 1 và 2, giảm chuyển động, tắt JS; 7 trang còn lại ở DPR 2: không ảnh hỏng, không lỗi console, không tràn ngang, hiệu ứng hiện đủ (trang chủ 90/90, Gia công 57/57). Hoa bật 24/11 bông, giảm chuyển động thì tắt. Nút So với v3.3 nạp đúng CSS và hoa của v3.3 (12 bông, không hoa văn).
- Đo khung hình khi cuộn liên tục 6 giây: trang chủ máy tính 60 fps có hoa và không hoa (0 khung > 33 ms). Điện thoại DPR 2 + CPU chậm 4 lần: có hoa 59,3–59,5 fps (1–2 khung > 33 ms), không hoa 59,8 fps (một lần đo nhiễu 52,5). Gia công điện thoại: 55,8 fps có hoa và không hoa như nhau. Không thấy giật do hoa.

**Cần CEO quyết**
1. Độ đậm hoa văn (13%/10%): giữ, nhạt hơn hay đậm hơn.
2. Số hoa 24/11 và lớp hoa gần to 24–28 px.
3. Giữ hay bỏ dây pháo (chỉ hiện ở màn hình rộng).

Giờ làm: khoảng 3,5 giờ.

### 14.000 Bản v3.3 (góp ý CEO 19/12/2026): nền Xuân ấm + hoa đào, hoa mai rơi (CEO ưng nền kem mơ; bản demo đã thay bằng v3.4, mục 14.0000)

> CEO (nguyên văn): *"a muốn sửa nền đoạn màu sáng lại chút cho hợp với tết, em có thể thêm hiệu ứng hoa đào, hoa mai, rồi hoa kiểu ảnh động được không? nhưng nhẹ nhàng để k bị át sản phẩm"*
> Demo: `docs/mockup/hieu-ung-vn/index.html` (tiêu đề tab có "[DEMO v3.3]"). Trang chủ, Cửa hàng, Sản phẩm, Gia công dựng từ bản chụp web thật **đang chạy v3.2** (19/12), gỡ khối v3.2 rồi gắn v3.3. Các trang Giới thiệu, Blog, bài viết, danh mục, chính sách, 404, Liên hệ cũng đã chuyển sang v3.3.
> Bảng demo v3.3 từng có nút "So với nền hiện tại (v3.2)" (đã bỏ ở v3.4) và **Tắt hoa / Bật hoa**.

**Bảng màu nền mới** (chỉ đổi nền sáng; rêu chỉ còn ở chữ và chân trang, khối Tết giữ đỏ son, logo và #7fbc41 giữ nguyên)

| Biến | v3.2 (đang chạy) | v3.3 | Dùng cho |
|---|---|---|---|
| `--bk-bg` | #e8ede1 (xanh rêu nhạt) | **#f9eedf** kem mơ ấm | nền chính |
| `--bk-bg-alt` | #faf6ec | **#fffaf2** ngà sáng | dải xen kẽ |
| `--bk-blush` (mới) | — | **#fbe7e1** hồng đào | quầng sáng ở ảnh bìa |
| `--bk-line` / `--bk-card-line` | xám rêu | rgba(122,87,22,.18) / #eddfc8 | đường kẻ, viền thẻ |
| `--bk-cream` | — | #f7ead7 | nền phụ |
| Bóng | xám xanh | nâu ấm | thẻ, nút |

Tương phản trên #f9eedf (WCAG AA cần ≥ 4,5): chữ thân 9,33 · tiêu đề 9,93 · chữ phụ 5,46 · chữ nhỏ trên tiêu đề #7a5716 5,72 · liên kết 6,57. Trên #fffaf2 đều cao hơn. Nút chữ #fffdf8 trên rêu #2f5a3a: 7,81.

**Hoa rơi** (`hoa-tet.js` + CSS mục D8)
- Ba hình SVG vẽ tay trong CSS: hoa đào 5 cánh hồng (#f5b2bf, nhuỵ #d9637b), cánh đào rời, hoa mai 5 cánh vàng (#f7cf4d, nhuỵ cam). Xen kẽ đào - mai - cánh.
- Thưa: 12 bông trên máy tính, 6 trên điện thoại. Nhỏ: 15–22 px (điện thoại 13–18), cánh rời 10–15 px. Mờ 55–80%. Hiện dần trong 2,4 giây.
- Rơi rất chậm 16–30 px/giây, đung đưa ngang 18–42 px, xoay chậm. Khác hẳn kiểu "hoa mai rơi" của bakifood.com (dày, nhanh, chỉ có mai).
- Nằm **sau nội dung** (z-index -1, không nhận chuột): hoa chỉ thấy ở khoảng nền trống, đi qua sau thẻ sản phẩm, chữ, khối Tết và chân trang (các khối này nền đặc). Dải xen kẽ mờ 86% nên hoa thấy rất nhạt.
- Một vòng requestAnimationFrame, chỉ đổi transform. Điện thoại cập nhật 30 lần/giây để nhường khung hình cho cuộn. Dừng khi tab ẩn. Bắt đầu 0,6 giây sau khi trang tải xong.
- Tự tắt khi: bật giảm chuyển động (hệ điều hành hoặc nút trên web), bật tiết kiệm dữ liệu, máy ≤ 4 nhân CPU hoặc ≤ 2 GB RAM, trình duyệt cũ. Lỗi bất kỳ thì gỡ lớp hoa, trang vẫn như v3.2.
- Chưa làm: cành đào/mai ở góc khối Tết (tuỳ chọn, chờ CEO).

**File**
- `docs/tmp/cai-dat-vn/2-custom-css.css`: CSS v3.3 để cài (không @font-face). Bản đang chạy lưu ở `2-custom-css.v32.css` để quay lại.
- `docs/tmp/cai-dat-vn/hoa-tet.js`: hoa rơi (≈ 5 KB, không thư viện). `motion-vn.js` không đổi.
- Demo: bản v3.3 giữ để so ở `docs/mockup/hieu-ung-vn/motion-vn-v33.css`, `hoa-tet-v33.js` (nút "So với v3.3"). Gói cài v3.3: `docs/tmp/cai-dat-vn/2-custom-css.v33.css`, `hoa-tet.v33.js`.
- Dựng lại: xem mục 14.0000 (`build-v34.sh`).

**Cách cài (Manager, sau khi CEO duyệt)**
1. Chạy `docs/tmp/cai-dat-vn/install.mjs` như lần v3.2 (đọc `2-custom-css.css` mới + `motion-vn.js`).
2. Trong `[ux_html]` của UX block 1129, thêm `<script id="baki-hoa-tet">` + nội dung `hoa-tet.js` + `</script>` ngay sau `<script id="baki-motion-vn">`. Giữ 4 đoạn bổ sung baki-fix-hotline, baki-hide-account, baki-cards-even, baki-prefetch.
3. Xoá cache (plugin cache, Cloudflare nếu có), mở web ở cửa sổ ẩn danh kiểm tra máy tính và điện thoại.
4. Quay lại: cài lại `2-custom-css.v32.css` và bỏ thẻ `baki-hoa-tet`.

**Đã kiểm tra** (Chrome headless, hồ sơ tạm trong `docs/tmp`, đã xoá)
- 4 trang chính × máy tính 1440 và điện thoại 390, DPR 1 và 2, giảm chuyển động, tắt JS; 7 trang còn lại ở DPR 2: không ảnh hỏng, không lỗi console, không tràn ngang, hiệu ứng xuất hiện đủ. Hoa bật (12/6 bông), giảm chuyển động thì tắt.
- Đo khung hình khi cuộn liên tục 6 giây: máy tính 60 fps có hoa và không hoa. Điện thoại DPR 2 + CPU chậm 4 lần: có hoa 58,3–58,7 fps (2–3 khung > 33 ms), không hoa 59,3 fps (0–2 khung). Không thấy giật.

**Cần CEO quyết**
1. Duyệt bảng màu nền kem mơ / ngà.
2. Mật độ và cỡ hoa (12/6 bông, 15–22 px) có cần thưa hơn hay to hơn không.
3. Có thêm cành đào, mai ở góc khối Tết không (≈ 1 giờ).
4. Máy yếu (≤ 4 nhân, ≤ 2 GB RAM) không hiện hoa theo yêu cầu "nhẹ nhàng"; nhiều điện thoại tầm trung vẫn hiện.

Giờ làm: ≈ 4 giờ (màu, hoa, demo, kiểm tra). Cài: ≈ 20 phút.

### 14.00 Bản v3.2 (góp ý CEO 18–19/12/2026): nền sáng hơn + bản đồ văn phòng (ĐÃ CÀI 19/12/2026)

> Trạng thái: **CHỜ CEO DUYỆT DEMO v3.2**. Bản v3.2 chỉ đổi màu, nút Zalo ở đầu trang, bản đồ và địa chỉ văn phòng. Bố cục, nội dung, hiệu ứng, sản phẩm và cách cài giữ nguyên như mục 14.0 (v3.1).
> Góp ý CEO (nguyên văn): *"cho a tông màu nền sáng hơn chút nhé, hơi tối e à"*. Manager bổ sung: dùng đúng địa chỉ văn phòng "Số 20 Ngõ 166 Trần Duy Hưng, Phường Yên Hòa, TP Hà Nội, Việt Nam" (giống `source/src/data/site.json` của bakifood.com), có bản đồ nhúng và nút "Chỉ đường".
> Bảng demo có thêm nút **"So với bản tối (v3.1)"**: bật hoặc tắt bảng màu tối cũ ngay trên trang, không cần tải lại (tệp `demo-v31-dark.css`, chỉ có ở demo, không cài lên web).

#### 14.00.1 Bảng màu "Rêu kim sáng"
Nền xanh lá nhạt (sage) và nền ngà xen kẽ nhau. Rêu đậm chỉ dùng cho chân trang và khung form. Khối Tết vẫn đỏ son.

| Biến | Màu | Dùng cho |
|---|---|---|
| `--bk-bg` | `#e8ede1` | Nền chính (xanh lá nhạt) |
| `--bk-bg-alt` | `#faf6ec` | Nền xen kẽ (ngà) |
| `--bk-header` | `#fffdf8` | Đầu trang |
| `--bk-head` | `#24402c` | Tiêu đề |
| `--bk-text` | `#3a4035` | Chữ thường |
| `--bk-muted` | `#5b6354` | Chữ phụ |
| `--bk-eyebrow`, `--bk-hi` | `#7a5716` | Chữ vàng (tiêu đề nhỏ, nhấn) trên nền sáng |
| `--bk-link` | `#6e4f12` | Liên kết trên nền sáng |
| `--bk-accent` / `--bk-accent-ink` | `#2f5a3a` / `#fffdf8` | Nút rêu (Tư vấn Zalo đầu trang) |
| `--bk-gold` / `--bk-gold-hi` | `#b08a3e` / `#f3dfa6` | Viền, đường kẻ trang trí (không dùng cho chữ trên nền sáng) |
| `--bk-moss` → `--bk-moss-2` | `#24402c` → `#16231b` | Chân trang (dải chuyển), khung form |
| `--bk-deep` → `--bk-deep-2` | `#6e1519` → `#470c0f` | Khối Tết đỏ son (không đổi) |
| `--bk-line` | `rgba(36,64,44,.16)` | Đường kẻ trên nền sáng |

Trên nền tối (khối Tết, khung form, chân trang, dải pháp lý), các biến chữ được đặt lại thành chữ sáng: tiêu đề `#ecd39a`, chữ `#ddd6c7`, chữ phụ `#b3ad9d`, chữ vàng `#e3c47e` / `#f3dfa6`, chữ đậm `#f6ead0`.

#### 14.00.2 Độ tương phản (WCAG AA, chữ thường cần 4,5:1)
| Cặp màu | Tỉ lệ (ước tính) |
|---|---|
| Chữ `#3a4035` trên `#e8ede1` | ≈ 10:1 |
| Tiêu đề `#24402c` trên `#e8ede1` | ≈ 9,5:1 |
| Chữ phụ `#5b6354` trên `#e8ede1` | ≈ 5,2:1 |
| Chữ vàng `#7a5716` trên `#e8ede1` | ≈ 5,5:1 (trên nền ngà cao hơn) |
| Chữ nút `#fffdf8` trên nút `#2f5a3a` | ≈ 7,5:1 |
| Chữ `#ddd6c7` trên rêu `#24402c` | ≈ 8:1 |

Chữ vàng trên nền sáng được làm đậm từ `#c9a24e` (v3.1) thành `#7a5716`. Vàng sáng chỉ còn dùng trên nền tối.
Nút viền (ghost) dùng `inset 0 0 0 1.5px currentColor`, nên viền luôn cùng màu với chữ và đủ tương phản trên cả nền sáng lẫn nền tối.

#### 14.00.3 Những chỗ khác đã đổi
- **Nút "Tư vấn Zalo" ở đầu trang.** Ảnh chụp trang đã cập nhật theo markup đang chạy trên web thật (`<a href="https://zalo.me/0777122468" class="button primary" …>Tư vấn Zalo</a>`).
  - CSS: nút viên thuốc màu rêu `--bk-accent`, cao 40px, viền vàng mảnh bên trong, rê chuột thì sang `--bk-moss`.
  - Điện thoại ≤549px: cao 34px.
  - Bỏ luật cũ ẩn nút này trên điện thoại.
- **Hero.** Nền là vầng vàng nhạt trên dải chuyển ngà → sage. Chữ "2027" chuyển vàng đậm `#7a5716` → `#a98235`.
- **Thẻ sản phẩm.** Bóng nhẹ hơn. Viền `#e2e0d2`. Thẻ `.box-shadow-col` có thêm viền.
- **Ô chứng nhận ISO/HACCP.** Dùng nền `var(--bk-tint)`, nên tự sáng hoặc tối theo nền bên ngoài.
- **Địa chỉ văn phòng.** Thống nhất là "Số 20 Ngõ 166 Trần Duy Hưng, Phường Yên Hòa, TP Hà Nội, Việt Nam" ở chân trang (UX block 30), cột thông tin trang Liên hệ và bản đồ.
- **Bản đồ trang Liên hệ (page 45).**
  - Thay bản đồ cũ đang ghim 23 Nghiêm Xuân Yêm.
  - Bản mới nhúng `https://maps.google.com/maps?q=<địa chỉ mã hoá URL>&hl=vi&z=16&output=embed`, không cần API key.
  - Có `loading="lazy"`, `title`, khung tỉ lệ 4:3 bo góc.
  - Dưới bản đồ có dòng địa chỉ và nút **"Chỉ đường"**. Nút mở `https://www.google.com/maps/dir/?api=1&destination=<địa chỉ>` ở tab mới, cao 44px, rộng hết hàng trên điện thoại.
  - Shortcode mới: `cai-dat/lien-he-page-45-cot-ban-do.shortcode.txt`. Dán vào cột bản đồ của page 45, thay đoạn `<iframe>` cũ.
- **Quy tắc ảnh.** srcset chỉ dùng cỡ ảnh đã kiểm tra là có thật (curl hoặc REST media sizes). Ảnh bìa: `1-768x512 768w, 1-1024x682 1024w, 1-1536x1023 1536w, 1-scaled.jpg 2560w`. Cỡ `1-2048x1364` không tồn tại (404) nên đã bỏ.

#### 14.00.4 Cách cài
Giống mục 14.0.6. Khác ở 3 điểm:
1. Dán `motion-vn.css` mới thay bản cũ.
2. Dán lại `footer-ux-block-30.shortcode.txt` và `lien-he-page-45-cot-thong-tin.shortcode.txt`, vì địa chỉ đã đổi.
3. Dán thêm `lien-he-page-45-cot-ban-do.shortcode.txt`.

Không thêm JS mới. Ước tính công cài vẫn khoảng 5 giờ.

#### 14.00.5 Đã kiểm tra (Chrome headless, 19/12/2026)
- **Trang chủ.**
  - Máy tính 1440 và điện thoại 390, đều ở deviceScaleFactor 2.
  - 91/91 khối hiệu ứng hiện đủ.
  - Không có ảnh hỏng (naturalWidth 0).
  - Không có phản hồi HTTP lỗi (≥400), không có lỗi console.
- **Cửa hàng, sản phẩm, Liên hệ.** Máy tính và điện thoại, DPR 2: không có ảnh hỏng, không có lỗi console.
- **Bản đồ.**
  - Ở DPR 1, bản đồ ghim đúng 20 Ngõ 166 Trần Duy Hưng.
  - Khi giả lập DPR 2 trong Chrome headless, khung Google Maps chỉ vẽ một phần. Đây là hạn chế của chế độ giả lập với iframe bên ngoài. Cần anh hoặc người dùng thật mở bằng trình duyệt thường để xác nhận.
- **URL.** Mọi URL ảnh và logo trong `parts/` và `cai-dat/` đều trả về 200.

### 14.01 Các trang còn lại theo v3.2 (19/12/2026): Giới thiệu, Gia công, Blog, bài viết, danh mục, chính sách, 404

> Trạng thái: **CHỜ CEO DUYỆT DEMO**. CEO hỏi (nguyên văn): *"hình như em chỉ mới chỉnh ở trang chủ, còn các trang khác chưa làm lại đúng không?"*. CEO muốn cả web đồng bộ, đẹp như trang chủ. Góp ý thêm về trang Gia công (nguyên văn): *"Sửa lại giúp a, giờ là mùa tết thì nhận gia công bánh kẹo tết em nhé"*.
> Demo: mở `docs/mockup/hieu-ung-vn/index.html`. Bảng góc phải dưới có lưới 11 trang để chuyển qua lại.
> Bản chụp lấy từ bakifood.vn thật lúc 19/12/2026. Script dựng lại: `sh docs/tmp/hieu-ung-vn/build-pages.sh`. Script này gồm `add-d7.mjs` chèn CSS mục D7, `assemble.mjs`, `gen-pages.mjs` sinh trang 47/49 và shortcode, và `build.mjs` với các chế độ `gia-cong`, `gioi-thieu`, `blog`, `post`, `category`, `page`.

#### 14.01.1 Danh sách trang demo

| File demo | Trang thật | Đổi gì (lời cho CEO) | Cách cài |
|---|---|---|---|
| `gioi-thieu.html` | /gioi-thieu/ (page 49) | Bố cục cũ là 3 hàng chữ dồn khối, ảnh to nhỏ lộn xộn, 20 ảnh dồn một lưới. Bản mới có 4 khối: (1) đầu trang "Bánh kẹo ít ngọt, thơm ngon mỗi ngày", ảnh hộp quà và 2 nút Zalo / Xem sản phẩm; (2) Câu chuyện Baki với ảnh hành trình và 2 mốc 2018 khởi nghiệp, 2020 thành lập công ty; (3) ISO 22000 và HACCP với ảnh giấy chứng nhận và 2 ô chứng nhận; (4) 8 ảnh sản phẩm cùng tỉ lệ 3:2 và 2 nút. Bỏ chữ "nguyên liệu sạch" (khó chứng minh). Thống nhất cách viết "Baki Foods" | `cai-dat/gioi-thieu-page-49.shortcode.txt`. Đổi Template sang "Page - Full Width" |
| `gia-cong.html` | /bakerbaking/ (page 47) | Đổi đầu trang sang mùa Tết (14.01.2). Bỏ font máy chữ, khung trắng mờ, ô xanh lá và emoji 👉. Lỗi gõ "s tiến hành" sửa thành "Baki tiến hành". Logo đối tác trước bị trống, nay là lưới 6 ô đều nhau. Nội dung trung thu chỉ còn 1 thẻ "Bánh trung thu (nhận đơn theo mùa)" | `cai-dat/gia-cong-page-47-day-du.shortcode.txt`. File này thay cả trang và thay luôn `gia-cong-page-47-them-banner.shortcode.txt` |
| `blog.html` | /blog-tin-tuc/ | Bỏ cột trống bên trái. Bài viết hiện thành lưới 3 cột (điện thoại 1 cột), ảnh cùng tỉ lệ 3:2, nhãn ngày màu rêu. Thêm đầu trang "Blog & tin tức" (trước đây trang không có tiêu đề) | CSS D7.3, `cai-dat/blog-dau-trang.html.txt` |
| `bai-viet.html` | /chinh-sach-doi-tra-hoan-tien/ (bài mẫu) | Cột đọc rộng 800px. Tiêu đề Playfair. Chữ phụ đạt AA (trước là chữ xanh lá nhạt trên nền xanh). Bỏ nhãn ngày đè lên ảnh vì ngày đã có ở dòng "Đã đăng trên". Nút chia sẻ một màu. Ô bình luận đổi nền ngà (đề xuất tắt hẳn, mục 15). Có sẵn kiểu cho trích dẫn và bảng | CSS D7.4 |
| `danh-muc.html` | /san-pham-banh-keo-tet/ | Thêm tiêu đề danh mục (trước không có h1). Phân trang dạng viên tròn màu rêu, ẩn "sắp xếp theo giá" (web không bán), số đếm màu chữ phụ | CSS D7.2 và D7.5. Bật tiêu đề trong Flatsome > WooCommerce > Category Page |
| `chinh-sach.html` | /chinh-sach-bao-mat/ (page 3) | Cột đọc 800px, căn giữa. Khoảng cách giữa các đề mục và danh sách thoáng hơn | CSS D7.4 |
| `404.html` | trang không tồn tại | Chữ "404" Playfair màu kim. Nút tìm kiếm màu rêu thay màu cam | CSS D7.5 |

Giữ nguyên như v3.2: `index.html`, `cua-hang.html`, `san-pham.html`, `lien-he.html`. Chỉ thêm sửa ảnh trống trong slider (14.01.4).

#### 14.01.2 Nội dung mới của đầu trang Gia công (page 47)
- **Nhãn nhỏ:** Gia công & Sản xuất · Tết 2027
- **Tiêu đề (h1, Playfair):** Gia công bánh kẹo *Tết 2027* & quà tặng doanh nghiệp theo yêu cầu
- **Đoạn dẫn:** Baki Foods nhận gia công OEM/ODM bánh kẹo Tết theo yêu cầu: đa dạng mẫu mã, hương vị theo công thức riêng, thiết kế bao bì riêng cho thương hiệu của bạn.
- **Nút:**
  - "Nhận báo giá gia công Tết" (vàng kim) → Zalo 0777 122 468.
  - "Gửi yêu cầu" (viền) → kéo xuống form Liên hệ - Hợp tác ở chân trang (neo `#form-contact` có sẵn).
- **Ảnh:** banner "Nhận gia công bánh kẹo Tết 2027" (id 974, dời từ trang chủ). Ảnh giữ đúng tỉ lệ gốc, bo góc 20px. Máy tính: ảnh bên phải. Điện thoại: ảnh nằm trên chữ.
- **Thứ tự các khối sau:**
  1. Vì sao chọn gia công tại Baki: 4 lợi ích dời từ trang chủ.
  2. Baki gia công những gì: 3 thẻ đánh số 01–03, kèm dải số liệu 2 / 100+ / 200+.
  3. Dịch vụ: 3 thẻ ảnh "Bánh kẹo Tết", "Đóng gói & sản xuất theo yêu cầu", "Bánh trung thu (nhận đơn theo mùa)".
  4. Hồ sơ năng lực: 8 trang, bấm vào trang nào thì mở ảnh lớn trang đó.
  5. Quy trình 4 bước.
  6. Ô rêu mời liên hệ, có 2 nút.
  7. Đối tác.

Mọi chữ lấy từ trang hiện tại và khối Gia công của trang chủ cũ. Không thêm số liệu mới.

#### 14.01.3 CSS mới: mục D7 trong `motion-vn.css` (thêm khoảng 17 KB, không đổi mục cũ)
- **D7.0 Cột nền trắng cũ của Flatsome.** Trước đây luật "ô nền màu → ô rêu tối" biến mọi cột nền trắng thành ô tối, kể cả 3 thẻ Gia công cũ. Nay các cột này thành thẻ ngà sáng.
- **D7.1 Thành phần dùng chung cho trang 47 và 49.**
  - Đầu trang `bk-hero--page`.
  - Tiêu đề khối `bk-sec-head`.
  - Lưới `bk-grid`: 3 hoặc 4 cột, máy tính bảng 2 cột, điện thoại 1 cột. Lưới ảnh và lưới hồ sơ giữ 2 cột trên điện thoại.
  - Thẻ `bk-card`, kèm biến thể có ảnh 3:2.
  - Danh sách dấu tích `bk-checks`, số liệu `bk-stats`, các bước `bk-steps`.
  - Ô mời liên hệ `bk-band` (ô rêu bo góc, chữ sáng).
  - Lưới logo `bk-logos` (6 ô đều nhau), lưới ảnh `bk-gallery` (3:2), lưới hồ sơ `bk-docs` (tỉ lệ A4), mốc năm `bk-miles`.
- **D7.2 Đầu trang Blog và danh mục.**
- **D7.3 Lưới bài viết.**
- **D7.4 Kiểu chữ cho bài viết và trang chính sách.**
  - Cột đọc 800px; h2 22–28px, h3 20px.
  - Danh sách: chấm màu kim.
  - Trích dẫn: viền trái kim, nền ngà, chữ nghiêng Playfair.
  - Bảng: nền ngà, hàng tiêu đề tô màu. Trên điện thoại bảng cuộn ngang.
  - Liên kết: gạch chân.
  - Ô bình luận và nút chia sẻ.
- **D7.5 Phân trang, ô tìm kiếm, trang 404.**

Độ tương phản: chữ mới dùng các cặp màu đã đo ở 14.00.2. Số thứ tự và số năm màu vàng đậm `#7a5716` trên thẻ ngà ≈ 6:1. Chữ phụ trên nền sage `#5b6354` ≈ 5,2:1.

#### 14.01.4 JS (`motion-vn.js`)
- **Hiệu ứng hiện dần và đổi màu nền khi cuộn:** nay chạy ở trang chủ, Gia công (page 47) và Giới thiệu (page 49). Bài viết, chính sách, Cửa hàng, danh mục đứng yên cho dễ đọc. Thêm nhóm `.bk-rv`: các phần tử con trong nhóm hiện lần lượt.
- **Sửa ảnh lazy trong slider:** logo đối tác ở trang chủ và sản phẩm liên quan ở trang sản phẩm bị bỏ trống vì lazy-load của Flatsome không tải ảnh nằm trong slider. Lỗi này thấy cả trên web thật trong Chrome headless ngày 19/12. JS mới tự tải các ảnh này khi slider sắp vào màn hình.

#### 14.01.5 Đã kiểm tra (Chrome headless, 19/12/2026, script `docs/tmp/hieu-ung-vn/shot2.mjs`)
- **Phạm vi:** 7 trang mới. Mỗi trang chạy 6 lượt:
  - máy tính 1440×900 ở DPR 1 và DPR 2;
  - điện thoại 390×844 ở DPR 1 và DPR 2;
  - điện thoại ở chế độ giảm chuyển động;
  - máy tính khi tắt JS.
- **Kết quả:** không ảnh hỏng, không phản hồi HTTP ≥400, không lỗi console, không khối trống, không tràn ngang. Khối hiệu ứng hiện đủ: Giới thiệu 31/31, Gia công 57/57. Giảm chuyển động: không phần tử nào bị ẩn.
- **Tắt JS:** nội dung đủ. Ảnh thẻ bài viết và thẻ sản phẩm chờ lazy-load của Flatsome, giống web hiện tại.
- **Kiểm tra lại 4 trang cũ** (trang chủ, Cửa hàng, sản phẩm, Liên hệ) ở DPR 2: không lỗi. Logo đối tác nay hiện đủ.
- **Ảnh:** mọi ảnh dùng trong shortcode mới đã kiểm tra bằng `curl -I`, đều trả 200. Phát hiện cỡ `Artboard-6-724x1024` không tồn tại, cỡ thật là `725x1024`; đã dùng cỡ thật. Ảnh có đuôi `-scaled` thì tên các cỡ nhỏ không có chữ `-scaled` (ví dụ `26-300x201.jpeg`).
- **Từ cấm:** chữ mới (trang 47, 49, đầu Blog, tên sản phẩm đề xuất) đã chạy qua đúng 33 quy tắc của `content-claims.test.ts`. Kết quả: 0 vi phạm.
- **Chưa thử:** Safari iPhone thật, Firefox.

#### 14.01.6 Cách cài thêm (sau 14.0.6 và 14.00.4)
1. Dán `motion-vn.css` và `motion-vn.js` bản mới (thay bản cũ).
2. **Page 47:** UX Builder → `</>` → xoá hết → dán `gia-cong-page-47-day-du.shortcode.txt` (từ dòng `[section` đầu tiên trở xuống) → Update. Bỏ bước 7 cũ (`them-banner`).
3. **Page 49:**
   - Page Attributes > Template chọn "Page - Full Width".
   - UX Builder → `</>` → xoá hết → dán `gioi-thieu-page-49.shortcode.txt` → Update.
4. **Blog:** Flatsome > Blog > Blog Homepage Header → dán `blog-dau-trang.html.txt`.
5. **Danh mục:** Flatsome > WooCommerce > Category Page → bật hiện tiêu đề.
6. Xoá cache. Kiểm tra trên máy tính và điện thoại: Giới thiệu, Gia công (bấm thử "Gửi yêu cầu" xem có kéo tới form không), Blog, 1 bài viết, 1 danh mục, Chính sách bảo mật, 1 địa chỉ không tồn tại.

**Gỡ:** dùng Revisions của page 47 và 49, đổi Template page 49 về Default, xoá nội dung ô Blog Homepage Header.

**Ước lượng giờ cài v3.2 trọn bộ** (thay bảng 14.0.6):

| Việc | Giờ |
|---|---|
| Font (nếu chưa làm), dán CSS và JS | 0,5 |
| Trang chủ (page 2) | 0,75 |
| Chân trang (UX block 30) | 0,5 |
| Liên hệ (page 45): cột thông tin và bản đồ | 0,5 |
| Gia công (page 47) bản đầy đủ | 0,5 |
| Giới thiệu (page 49): đổi Template và dán shortcode | 0,5 |
| Đầu trang Blog, bật tiêu đề danh mục | 0,25 |
| Soát trang trong (bài viết, chính sách, danh mục, 404, giỏ hàng/tài khoản nếu còn mở) | 0,5 |
| Kiểm tra máy tính, điện thoại, Safari, giảm chuyển động, gửi thử form | 1 |
| Xoá cache, kiểm tra lại | 0,25 |
| **Tổng giao diện** | **≈ 5,25 giờ** |
| Sắp xếp lại web theo mục 15 (chạy kế hoạch REST và các việc làm tay mùa Tết) | 2 |
| **Tổng nếu làm cả hai** | **≈ 7,25 giờ** |

#### 14.01.7 Cần CEO quyết (trang trong)
1. **Duyệt demo 7 trang mới.** Riêng trang Gia công: đầu trang Tết dùng banner 974 có sẵn chữ in trong ảnh, nên chữ HTML bên trái và chữ trên banner nói cùng một ý. Nếu anh muốn gọn hơn, em đổi sang ảnh bánh kẹo Tết không có chữ (ví dụ id 1042, nougat trên nền đỏ).
2. **Số liệu trang Gia công** "100+ đối tác lâu năm" và "200+ loại bánh kẹo đã sản xuất" đang có trên web, em giữ nguyên. Anh xác nhận hai số này còn đúng.
3. **Hiệu ứng hiện dần** em bật thêm cho Giới thiệu và Gia công, còn trang đọc (bài viết, chính sách) đứng yên. Anh đồng ý không.

### 14.0 Bản v3.1 (góp ý CEO 18/12/2026, tối) — bản trước của v3.2 (bố cục, nội dung, cách cài vẫn dùng)

> Trạng thái: **CHỜ CEO DUYỆT DEMO v3.1**. Bản v3.1 ghi đè v3 (v2 vẫn giữ ở `index-v2.html`). Các mục 14.1–14.9 bên dưới là tài liệu v3; chỗ nào mâu thuẫn thì theo mục 14.0 này.
> Góp ý CEO (nguyên văn): *"đổi cho a phần bánh kẹo tết ít ngọt lên trên nhé, sau đó đến set quà tết, phần gia công để sang mục khác. a muốn tập trung vào thương hiệu baki. phần chân trang các thông tin cũng sắp xếp lại gọn gàng hơn"* và *"thay bằng ảnh bánh kẹo tết nhé. dùng bản xanh rêu nhé. Với em xem có phần nào chưa đẹp, chưa hay thì chỉnh luôn giúp a"*.
> Demo: `docs/mockup/hieu-ung-vn/index.html` (trang chủ), `cua-hang.html`, `san-pham.html`, `lien-he.html` (trang trong, dùng chung CSS để soát). Bảng góc phải dưới: chuyển trang, Giảm chuyển động, Xem lại, Xem bản v2, Mở bakifood.vn.
> Nguồn nội dung: bản sao lưu nội dung WordPress lúc 18/12/2026 14:52 (`docs/tmp/bakifood-vn/backup-20261218-145220/`: trang chủ page 2, UX block 30) và Store API công khai. Không có số liệu nào tự đặt ra.

#### 14.0.1 Quyết định đã chốt
- **Màu: chỉ còn "Rêu kim"** (nền xanh rêu đậm, vàng kim, khối Tết đỏ son). Đã xoá phương án A khỏi CSS và bỏ nút đổi màu.
- **Ảnh bìa mới: ảnh bánh kẹo Tết của Baki** (Thư viện Media id **1025**, `2026/12/1-scaled.jpg`, 2560×1706). Đây là ảnh bày bánh kẹo Tết trên bàn đỏ, nền xanh, có cành hoa đào; hợp màu Rêu kim và đủ nét cho màn rộng. Chữ và nút dựng bằng HTML (không in lên ảnh). Ngoại lệ chỉ cho bakifood.vn; ảnh bìa bakifood.com giữ nguyên.
  - Bố cục: trái là chữ (nhãn "Baki Foods · Xuân Đinh Mùi 2027", tiêu đề "Bánh kẹo Tết *2027*", một câu dẫn, nút vàng "Tư vấn quà Tết" → Zalo 0777 122 468, nút viền "Xem bánh kẹo Tết" → khối Tết). Phải là ảnh 3:2 bo góc 20px, viền kim mảnh bên trong. Điện thoại: ảnh trên, chữ dưới.
  - Không phóng, không parallax; chữ hiện mềm một lần khi vào trang (CSS), ảnh chỉ rõ dần.
  - Ảnh dự phòng có sẵn cùng loại (2560px): id 1029 `2026/12/1-1-scaled.jpg`, 1037 `2026/12/1-2-scaled.jpg`, 1028 `2026/12/54-1-scaled.jpg` (BST Đại Việt Khai Xuân), 1042 `2026/12/25-scaled.jpg` (nougat trên nền đỏ). Không cần chụp mới cho Tết 2027. **Đề xuất cho sau Tết:** chụp một ảnh ngang 21:9 nền xanh rêu có khoảng trống bên trái để đặt chữ, dùng được quanh năm.
- **Banner "Nhận gia công bánh kẹo Tết 2027"** (id 974) chuyển sang trang Gia công & Sản xuất (page 47, `/bakerbaking/`), đặt trên cùng, kèm đoạn "Gia công bánh kẹo Tết" và 4 lợi ích chuyển từ trang chủ: `cai-dat/gia-cong-page-47-them-banner.shortcode.txt`. Menu "Gia công & Sản xuất" giữ nguyên.

#### 14.0.2 Thứ tự trang chủ mới

| # | Khối | Trước | Sau |
|---|---|---|---|
| 1 | Ảnh bìa | Banner "Nhận gia công…" + 3 ảnh set quà | **Ảnh bìa bánh kẹo Tết** (14.0.1) |
| — | Ô xanh "Đối tác tin cậy… Giải pháp quà tặng trọn gói / Liên hệ nhận catalogue" | Có | **Bỏ** (nội dung B2B; nút catalogue đã có ở form Liên hệ - Hợp tác cuối trang) |
| 2 | **Bánh kẹo Tết ít ngọt** | Chưa có | 8 món, nút "Tư vấn bánh kẹo Tết" (Zalo) + "Xem tất cả bánh kẹo Tết" |
| 3 | **Set quà Tết 2027** | Chưa có | 8 set, nút "Liên hệ tư vấn quà Tết" (Zalo) + "Xem tất cả set quà Tết". Chung một nền đỏ son với khối 2, ngăn bằng hoạ tiết vạch kim hình thoi: một điểm nhấn lớn thay vì hai khối đỏ rời |
| — | "Gia công bánh trung thu" + bộ 3 ảnh + 4 lợi ích B2B | Có | **Dời sang trang Gia công** |
| 4 | **Câu chuyện Baki** | Chưa có | Ảnh + "Món ngon bắt nguồn từ nguyên liệu", câu chuyện và 2 ô chứng nhận **ISO 22000:2018 / HACCP** (lấy đúng chữ đang dùng trên bakifood.com), link "Tìm hiểu về Baki" → /gioi-thieu/ |
| 5 | Cam kết (3 thẻ) | Có emoji, khoảng trống thừa, chữ dán kèm mã HTML rác | Giữ nội dung, bỏ emoji, bỏ khoảng trống, làm sạch mã |
| 6 | BST "Đại Việt Khai Xuân" (tiêu đề + ảnh) | Có | Giữ nguyên |
| 7 | Đối tác tiêu biểu | Có | Giữ nguyên |
| — | Banner + ô xanh "Gia công BÁNH KẸO TẾT" | Có | **Dời sang trang Gia công** |
| 8 | Sản phẩm (slider) | Danh mục bánh kẹo Tết (trùng khối 2) | **10 sản phẩm Baki khác, không trùng khối Tết** |
| 9 | Tin tức | Có | Giữ nguyên |
| 10 | Form "Liên hệ - Hợp tác" (UX block 30) | Có | Giữ, đổi màu ô nhập cho dễ đọc trên nền tối |
| 11 | Chân trang (UX block 30) | 3 cột lộn xộn | **4 cột + dải pháp nhân** (14.0.4) |

#### 14.0.3 Sản phẩm từng khối (ID WooCommerce)
- **Bánh kẹo Tết ít ngọt** (danh mục "Sản phẩm bánh kẹo Tết"): 1059 Xoài Sấy Phủ Socola Hạt Điều · 1061 Táo Đỏ Phủ Socola Dừa · 1055 Kẹo Nougat Việt Quất Kem Sữa · 1057 Kẹo Nougat Cam Vàng · 1045 Kẹo Nougat Matcha Latte · 1075 Bánh Cookies Bơ Hạt Điều · 1071 Bánh Bông Lan Mochi Trứng Muối · 1069 Táo Đỏ Kẹp Sữa Hạt Điều.
- **Set quà Tết 2027** (danh mục "BST Set quà Tết"): 1020 Khai Ngọc Cát Vượng · 1014 Khai Long Tụ Vận · 986 Khai Diệu Hoàng Kim · 1004 Khai Hoa Phú Quý · 1001 Khai Xuân Cát Tường · 980 Khai Vận Tinh Hoa · 1007 Khai Song Phượng Vũ · 998 Khai Phúc Dương Thịnh.
- **Sản phẩm (slider):** 772 Bánh Táo Đỏ Mè Đen Óc Chó · 778 Bánh Bông Lan Mochi Trứng Chảy · 766 Thanh Rong Biển Kẹp Hạt · 731 Bánh Biscotti Mix Vị · 755 Bagel Chips Bơ Tỏi Giòn Tan Thơm Ngon (5 món danh mục "Bánh quy & kẹo ít ngọt", bỏ Bánh Trung Thu vì hết mùa) · 1073 Bánh Bông Lan Mochi Chocolate · 1067 Kẹo Sữa Táo Đỏ · 1065 Kẹo Trà Xanh Nho Dẻo · 1063 Kẹo Sữa Xoài Dẻo · 1053 Bagel Chips Bơ Tỏi.
- Tên sản phẩm lấy nguyên từ web. Ghi chú cho người nhập liệu: 1045 đang viết hoa toàn bộ, 1049 bị gõ sai "Baki Fô".

#### 14.0.4 Chân trang mới (UX block 30, phần "Footer")
| Cột | Nội dung (lấy từ footer hiện tại và dữ liệu thương hiệu) |
|---|---|
| Thương hiệu | Logo Baki (id 928), slogan "Ăn ngon - Dáng thon - Sống trọn", 1 câu giới thiệu (câu đang dùng trên bakifood.com), biểu tượng Facebook và Instagram |
| Liên hệ | Hotline 0777 333 868 · Zalo 0777 122 468 · Email bakerbakingfood@gmail.com · Facebook "Fanpage Baki Foods" (facebook.com/bakihealthyfoods) · Giờ làm việc Thứ 2 - Thứ 7: 8:00 - 17:30 |
| Địa chỉ | Văn phòng: Số 20 Ngõ 166 Trần Duy Hưng, phường Yên Hòa, Thành phố Hà Nội · Nhà xưởng: Cụm Công Nghiệp Lại Yên, Xã Sơn Đồng, Thành phố Hà Nội, Việt Nam |
| Chính sách | Điều khoản, Chính sách bảo mật, thanh toán, giao hàng, đổi trả hoàn tiền, kiểm hàng (đúng 6 link hiện có) |
| Dải cuối | Tên pháp nhân, mã số doanh nghiệp 0109342611 (Sở Tài chính TP Hà Nội cấp lần đầu 15/09/2020), logo "Đã đăng ký Bộ Công Thương" (id 799). Dòng "Copyright 2026 © Bakifood \| Website by Xuân Media" là phần *Absolute footer* của Flatsome, giữ nguyên |

Đã bỏ: cột "Về chúng tôi" (Giới thiệu, Cửa hàng, Blog trùng menu chính), nút "Khám phá ngay" (rời rạc, dẫn tới trang Gia công), khối chữ dồn một đoạn dài. Form "Liên hệ - Hợp tác" phía trên giữ nguyên.

Hai điểm cần CEO biết:
- Footer cũ dẫn Facebook tới `facebook.com/bakifood.vn`; theo đầu bài em đổi sang `facebook.com/bakihealthyfoods` (trùng với bakifood.com). Instagram giữ `instagram.com/bakifood.vn`. Chữ hiển thị là "Fanpage Baki Foods" vì địa chỉ có chữ "healthy" nằm trong danh sách từ cấm.
- Tên pháp nhân có chữ "SỨC KHỎE". Đây là tên đăng ký kinh doanh nên giữ nguyên (bakifood.com cũng hiển thị y vậy); danh sách từ cấm chỉ áp cho chữ quảng cáo.

#### 14.0.5 Tự soát thẩm mỹ và đã sửa
1. Nút vàng kim và nút viền dùng chung một kiểu cho cả trang (cao 50px, bo tròn, không viết hoa toàn bộ); ánh kim lướt chỉ chạy khi nút đang trong màn hình.
2. Khối Tết: bớt khoảng trống trên và dưới hoạ tiết phân cách, cách đáy khối, đầu khối Câu chuyện.
3. Cam kết: bỏ emoji 🔹🚚🔄 và khoảng trống thừa phía trên 3 thẻ.
4. Slider "Sản phẩm" không còn lặp lại sản phẩm của khối Tết.
5. Chân trang: chữ link màu ngà (hover vàng) thay vì vàng toàn bộ; slogan không bị ngắt giữa chữ; điện thoại bớt khoảng cách giữa các cột.
6. Form Liên hệ - Hợp tác: ô nhập nền ngà, chữ nâu đậm, viền vàng khi chọn; nút Gửi vàng kim; nhãn chữ sáng. Trước đó nhãn form sẽ là chữ tối trên nền tối.
7. Trang Liên hệ: cột thông tin đang **trống** (chỉ có "Địa chỉ:", "Hotline:", "Email:" không có nội dung). Đã soạn nội dung đầy đủ + nút Zalo: `cai-dat/lien-he-page-45-cot-thong-tin.shortcode.txt`.
8. Trang Cửa hàng, danh mục: ô sắp xếp tối cùng nền, bỏ viền phát sáng xanh; tiêu đề widget màu kim; link danh mục sáng, mục đang chọn màu kim.
9. Trang sản phẩm: tên sản phẩm Playfair màu kim, ảnh bo góc, tab Mô tả/Đánh giá đổi màu theo trạng thái, nội dung mô tả đọc rõ trên nền tối.
10. Điện thoại: nhãn nhỏ (eyebrow) thu nhỏ, bỏ gạch trang trí để không xuống dòng lẻ.
11. Header giữ ngà sáng để logo xanh và nút "SẢN PHẨM" đúng màu thương hiệu.

**Còn tồn, cần người quản trị nội dung (không sửa bằng CSS được):**
- Bản đồ trang Liên hệ đang ghim **23 Nghiêm Xuân Yêm, Thanh Liệt**, không khớp địa chỉ văn phòng (Số 20 Ngõ 166 Trần Duy Hưng). Cần CEO xác nhận địa chỉ đúng rồi thay mã nhúng Google Maps.
- Logo đối tác: slide thứ hai vẫn lặp 7 logo của slide đầu (đã báo từ v2).

#### 14.0.6 Cách cài (sau khi CEO duyệt)
Tất cả file nằm trong `docs/mockup/hieu-ung-vn/` và `docs/mockup/hieu-ung-vn/cai-dat/`.
1. **Sao lưu:** ô Custom CSS, Header Scripts, Footer Scripts ra file txt. Nội dung trang chủ, trang Liên hệ, trang Gia công, UX block 30 đã có bản sao lưu lúc 14:52 ngày 18/12/2026; WordPress cũng giữ bản sửa (Revisions) để khôi phục.
2. **Font:** upload 12 file vào `/wp-content/uploads/baki-fonts/` (mục v2-14.2), bỏ qua nếu đã làm.
3. **CSS:** dán toàn bộ `motion-vn.css` vào *Flatsome > Advanced > Custom CSS* (All screens). Đã cài v2/v3 thì xoá khối cũ trước.
4. **JS:** *Global Settings > Footer Scripts*: thay nội dung `<script id="baki-motion-vn">…</script>` bằng `motion-vn.js`.
5. **Trang chủ (page 2):** mở UX Builder → biểu tượng `</>` → **xoá toàn bộ** và dán `trang-chu-page-2.shortcode.txt` → kiểm tra 4 chỗ: ảnh bìa id 1025, ảnh Câu chuyện id 1026, 2 phần tử *Products* hiện đúng 8 món, slider *Sản phẩm* hiện đúng 10 món → *Update*. Tên thuộc tính `[ux_products]` em viết theo Flatsome 3.x; nếu UX Builder đọc khác thì chỉnh trong bảng thuộc tính (4 cột máy tính, 2 cột điện thoại, không giá, không nút giỏ).
6. **Chân trang:** *UX Blocks* → block id 30 → `</>` → dán `footer-ux-block-30.shortcode.txt` (đã gồm nguyên phần form Liên hệ - Hợp tác ở trên).
7. **Trang Gia công (page 47):** dán `gia-cong-page-47-them-banner.shortcode.txt` lên **đầu** trang, trên section "Hero".
8. **Trang Liên hệ (page 45):** trong cột phải, xoá tiêu đề "Liên hệ với BakiFood" và đoạn Địa chỉ/Hotline/Email trống, thêm phần tử HTML và dán `lien-he-page-45-cot-thong-tin.shortcode.txt`. Bản đồ: chờ CEO xác nhận địa chỉ.
9. Purge cache (plugin cache, Cloudflare nếu có); plugin "delay JS" thì loại trừ `baki-motion-vn`. Kiểm tra ẩn danh trên máy tính, điện thoại, iPhone Safari: trang chủ, Cửa hàng, 2 danh mục Tết, 1 trang sản phẩm, Liên hệ (gửi thử form), Gia công, Giới thiệu, 1 bài viết; bật giảm chuyển động rồi tải lại.

**Gỡ:** khôi phục bản sửa trước của trang chủ, trang Liên hệ, trang Gia công, UX block 30 (Revisions); xoá khối CSS và JS; purge cache.

**Ước lượng giờ cài:**

| Việc | Giờ |
|---|---|
| Font (nếu chưa làm), dán CSS và JS | 0,5 |
| Thay nội dung trang chủ bằng shortcode, kiểm ảnh và 3 phần tử sản phẩm | 0,75 |
| Chân trang (UX block 30) | 0,5 |
| Trang Gia công (banner) và trang Liên hệ (cột thông tin) | 0,5 |
| Soát các trang còn lại trên nền tối và chỉnh chỗ lệch (Giới thiệu, Gia công, bài viết, danh mục, giỏ hàng/tài khoản nếu còn mở) | 1,5 |
| Kiểm tra máy tính, điện thoại, Safari, giảm chuyển động, gửi thử form | 1 |
| Purge cache, kiểm tra lại | 0,25 |
| **Tổng** | **≈ 5 giờ** |

#### 14.0.7 Đã kiểm tra (Chrome headless)
- Trang chủ máy tính 1440×900 và điện thoại 390×844: 91/91 phần tử hiện, không khối trống, console không lỗi.
- Giảm chuyển động: không phần tử nào bị ẩn. Tắt JS: nội dung và nền đủ (ảnh sản phẩm chờ lazy-load của Flatsome, giống web hiện tại).
- Cửa hàng, trang sản phẩm, Liên hệ (có form thật, đã khoá nút gửi trong demo): máy tính và điện thoại, không lỗi.
- Chữ hiển thị mới đã soát với 33 quy tắc từ cấm: không vi phạm.
- Chưa thử: Safari iPhone thật, Firefox; trang Giới thiệu, Gia công, bài viết (chưa dựng bản chụp).

### 14.1 v2 → v3

| | v2 | v3 | Vì sao |
|---|---|---|---|
| Màu nền | Trắng/kem của Flatsome, xanh #7fbc41 | **2 phương án để CEO chọn** (14.2). Em đề xuất **B "Rêu kim"**: nền xanh rêu đậm, chữ tiêu đề vàng kim, khối Tết đỏ son | CEO cho đổi màu nền và muốn "xịn, sang" |
| Khối Tết | Không có. Set quà Tết nằm lẫn trong slider sản phẩm | **Khối "Bộ sưu tập quà Tết 2027" ngay sau ảnh bìa**: nền đỏ son, tiêu đề chữ vàng, 8 set quà + 4 bánh kẹo Tết, nút "Liên hệ tư vấn quà Tết" mở Zalo (14.3) | CEO: sản phẩm Tết cần nổi bật |
| Nhãn Tết | Không có | Nhãn nhỏ **"Tết 2027"** góc trái ảnh của mọi sản phẩm thuộc 2 danh mục Tết, **trên toàn site** (trang chủ, Cửa hàng, danh mục) | Khách lướt đâu cũng nhận ra hàng Tết |
| Kiểu hiệu ứng | 3 kiểu: hiện mềm (có nhoè 10px), hé mở chéo bằng `mask-image`, kẻ gạch | Vẫn 3 kiểu nhưng **chỉ dùng `transform` và `opacity`**: chữ và thẻ mờ thành rõ, nhích lên 28px; ảnh **hé mở bằng màn mép mềm trượt chéo** và ảnh thu nhẹ 1,08 → 1; gạch dưới tiêu đề màu kim kẻ ra từ giữa | Bỏ nhoè và mặt nạ để chạy 60fps trên điện thoại tầm trung |
| Nhịp | 1,1–1,6 giây, 90ms giữa các thẻ, `cubic-bezier(.22,1,.36,1)` | **1,2–2,2 giây, 110ms**, `cubic-bezier(.25,1,.5,1)` cho cả trang | Dài và mềm hơn, một nhịp chung |
| Nền theo cuộn | Đứng yên | **Màu nền đổi êm theo khối đang ở giữa màn hình**: rêu → rêu sáng hơn → đỏ son ở khối Tết (đổi bằng `opacity` của 3 lớp nền cố định, 1,4 giây) | Cảm giác "mướt" khi cuộn |
| Trang trí | Không | **Ở khối Tết:** mây cát tường, cành hoa đào, 2 đèn lồng, vẽ nét mảnh màu kim. Đèn lồng đung đưa rất chậm (±2,5°). Nút Zalo có **ánh kim lướt** 6,5 giây một lần. Cả hai chỉ chạy khi khối đang trong màn hình. **Không có hoa mai rơi** (đó là của bakifood.com) | Không khí Tết mà vẫn sang |
| Hover | Thẻ nổi 4px, bóng đổ đổi trực tiếp | Thẻ nổi 5px; bóng đổ là lớp riêng chỉ đổi `opacity`, ảnh phóng chậm 1,045 | Mượt hơn, không vẽ lại bóng mỗi khung hình |
| `will-change` | Không dùng | Chỉ bật khi phần tử còn cách khoảng 1 màn hình, tắt ngay khi hiện xong | Không giữ bộ nhớ GPU thừa |
| Header | Trắng | Ngà sáng #fffdf8 ở cả hai phương án, chữ menu nâu đậm | Logo Baki có nền trắng: để header sáng thì logo và xanh thương hiệu vẫn đúng |
| Ô nền xanh (Giải pháp quà tặng, Gia công, Liên hệ) | Xanh #7fbc41 | B: rêu sậm viền kim mảnh. A: đỏ son | Hợp bảng màu mới, chữ trắng vẫn đọc rõ |
| Lỗi dòng Zalo trên header điện thoại | Chỉ báo | **Ẩn dòng này ở màn ≤ 849px** (số Zalo vẫn có ở nút nổi góc trái) | Lỗi sẵn có, sửa luôn được bằng CSS, không đổi nội dung |

Giữ nguyên từ v2: font Playfair Display + Be Vietnam Pro, đồng bộ ảnh (sản phẩm 1:1, tin tức 3:2, logo 3:2, bộ ảnh giới thiệu), ảnh bìa không đụng, mọi lưới an toàn, giảm chuyển động, tự tải trước ảnh lazy, cài bằng ô Custom CSS và Footer Scripts.

### 14.2 Hai phương án màu (CEO chọn một)

Cả hai đều khác bakifood.com (kem, nâu, xanh #80BD41). Thẻ sản phẩm, tin tức, cam kết, logo đối tác luôn **nền ngà sáng** ở cả hai, để ảnh sản phẩm lên màu đúng.

| Vai trò | **B "Rêu kim" (đề xuất)** | A "Ngà son" |
|---|---|---|
| Nền chính / nền xen kẽ | `#15201a` / `#1b2920` | `#fbf6ec` / `#f3e8d4` |
| Tiêu đề | vàng nhạt `#ecd39a` | đỏ son `#8e1c20` |
| Chữ thường | `#ddd6c7` | `#3d2e28` |
| Nhãn nhỏ, gạch tiêu đề | vàng kim `#c9a24e` | vàng đồng `#87621f` / `#b8893e` |
| Nút chính | vàng kim, chữ đen nâu | đỏ son `#a31f24`, chữ ngà |
| Khối Tết | đỏ son đậm `#6e1519` → `#470c0f` | đỏ son `#7d151a` → `#520d10` |
| Ô nền màu | rêu `#213128`, viền kim | đỏ son `#8e1c20` |
| Thẻ | ngà `#fffdf8` | ngà `#fffdf8` |
| Header | ngà `#fffdf8` | ngà `#fffdf8` |

**Vì sao em đề xuất B:**
1. **Khác hẳn bakifood.com.** A (kem + đỏ + vàng) rất gần với theme kem của bakifood.com, khách vào hai web sẽ thấy na ná. B tối sang, nhìn là biết web khác.
2. **Khối Tết nổi nhất trên nền tối.** Đỏ son và chữ vàng trên nền rêu đậm là cặp màu sơn mài, đúng chất quà biếu cao cấp. Trên nền kem của A, khối đỏ vẫn nổi nhưng phần còn lại của trang cũng đỏ (tiêu đề đỏ, nút đỏ), nên khối Tết bớt nổi bật.
3. **Hợp với xanh thương hiệu.** Rêu là họ hàng của xanh #7fbc41, nên logo, nút "SẢN PHẨM" màu xanh và nền rêu đi cùng nhau tự nhiên.
4. Ảnh sản phẩm của Baki (hộp đỏ, nền be) nằm trên thẻ ngà, giữa nền tối, trông như đặt trong tủ trưng bày.

Điểm cần biết của B: trang tối hơn hẳn web hiện tại, có thể khách quen thấy lạ trong vài ngày đầu. Chữ thường trên nền tối đã chọn đủ tương phản (≈ 11:1 với `#ddd6c7` trên `#15201a`; tiêu đề vàng cũng ≈ 11:1).

Đổi phương án trên web thật: mặc định file CSS là **B**. Muốn dùng A, trong `motion-vn.css` mục 0, đổi `html.bk-theme-a` thành `:root` và xoá khối biến B ngay phía trên (chú thích có ghi sẵn).

### 14.3 Khối "Bộ sưu tập quà Tết 2027"

**Vị trí:** ngay sau hàng "Giải pháp quà tặng trọn gói" (hàng đè lên mép dưới ảnh bìa), trước phần giới thiệu. Ảnh bìa giữ nguyên.

```
┌──────────────────────── nền đỏ son, mây và hoa đào nét kim ──── đèn lồng ┐
│                    ── XUÂN ĐINH MÙI 2027 ──                              │
│                  Bộ sưu tập quà Tết 2027   (chữ vàng kim)                │
│   Set quà biếu và bánh kẹo Tết của Baki Foods, đóng hộp sẵn để trao     │
│   tặng gia đình, đối tác và khách hàng dịp đầu xuân.                    │
│   [ Liên hệ tư vấn quà Tết ]  ( Xem tất cả set quà Tết )                │
│                                                                          │
│   [Tết 2027]  [Tết 2027]  [Tết 2027]  [Tết 2027]     4 cột máy tính,    │
│   [Tết 2027]  [Tết 2027]  [Tết 2027]  [Tết 2027]     2 cột điện thoại   │
│                                                                          │
│            Bánh kẹo Tết   Xem tất cả bánh kẹo Tết                       │
│   [Tết 2027]  [Tết 2027]  [Tết 2027]  [Tết 2027]                        │
└──────────────────────────────────────────────────────────────────────────┘
```

**Sản phẩm (thật, lấy từ bakifood.vn 18/12/2026):** chỉ có ảnh, tên, link. Không giá, không nút giỏ.

| Nhóm | ID | Tên |
|---|---|---|
| Set quà Tết (danh mục "BST Set quà Tết") | 1020 | Set Quà Tết Khai Ngọc Cát Vượng |
| | 1014 | Set Quà Tết Khai Long Tụ Vận |
| | 986 | Set Quà Tết Khai Diệu Hoàng Kim |
| | 1004 | Set Quà Tết Khai Hoa Phú Quý |
| | 1001 | Set Quà Tết Khai Xuân Cát Tường |
| | 980 | Set Quà Tết Khai Vận Tinh Hoa |
| | 1007 | Set Quà Tết Khai Song Phượng Vũ |
| | 998 | Set Quà Tết Khai Phúc Dương Thịnh |
| Bánh kẹo Tết (danh mục "Sản phẩm bánh kẹo Tết") | 1059 | Xoài Sấy Phủ Socola Hạt Điều |
| | 1061 | Táo Đỏ Phủ Socola Dừa |
| | 1055 | Kẹo Nougat Việt Quất Kem Sữa Baki Foods |
| | 1057 | Kẹo Nougat Cam Vàng Baki Foods |

Chọn 8 set có ảnh hộp rõ, màu đa dạng; 4 bánh kẹo **chưa có** trong slider "Sản phẩm" ở dưới để không lặp. Danh mục có 15 set và 16 bánh kẹo; nút "Xem tất cả" dẫn tới `https://bakifood.vn/bst-set-qua-tet/` và `https://bakifood.vn/san-pham-banh-keo-tet/`. Muốn đổi sản phẩm thì chỉ cần sửa dãy `ids="…"` trong shortcode.

**Nút:** "Liên hệ tư vấn quà Tết" → `https://zalo.me/0777122468` (mở tab mới), nền vàng kim có ánh kim lướt. "Xem tất cả set quà Tết" → trang danh mục, nút viền.

**Chữ:** đã soát với danh sách từ cấm (`source/tests/unit/content-claims.test.ts`, 33 quy tắc): không vi phạm. Không ghi số lượng sản phẩm (sẽ thay đổi).

**Cách cài khối Tết: sửa nội dung trang chủ bằng UX Builder** (không cần JS, không sửa theme):
1. Mở trang chủ bằng UX Builder (*Trang > Trang chủ > Edit with UX Builder*; trang chủ là page id 2).
2. Bấm biểu tượng `</>` (*Edit HTML/shortcode*) ở thanh trên, tìm đoạn kết thúc hàng "Giải pháp quà tặng trọn gói" (`[/row]` đầu tiên sau `[/section]` của ảnh bìa), dán toàn bộ `tet-block.shortcode.txt` ngay sau đó. Hoặc thêm phần tử *Section* rồi dán vào ô *Class* chữ `bk-tet`, trong đó thêm *HTML* và *Products* với cùng thông số.
3. Kiểm tra trong UX Builder: phần tử *Products* hiện đúng 8 và 4 sản phẩm, đúng thứ tự (`orderby="post__in"`). Tên thuộc tính trong shortcode (`show_price`, `show_add_to_cart`, `show_quick_view`, `columns__sm`, `col_spacing`) em viết theo Flatsome 3.x; nếu UX Builder báo khác thì chỉnh trong bảng thuộc tính của phần tử, kết quả cần là: 4 cột máy tính, 3 cột máy tính bảng, 2 cột điện thoại, không giá, không nút giỏ, không xem nhanh. Catalog Mode đang bật nên dù quên tắt giá cũng không hiện giỏ.
4. *Update*. Không sửa khối ảnh bìa.

Phương án dự phòng (không khuyên): gửi nội dung qua REST API (`/wp-json/wp/v2/pages/2`) — phải có tài khoản quản trị và mật khẩu ứng dụng, dễ ghi đè cả trang nếu sai. UX Builder an toàn hơn vì xem trước được và có lịch sử bản sửa.

Nhãn "Tết 2027" là CSS thuần dựa vào class danh mục mà WooCommerce gắn sẵn (`product_cat-bst-set-qua-tet`, `product_cat-san-pham-banh-keo-tet`), không cần sửa sản phẩm. Hết Tết thì xoá 6 dòng CSS này (có chú thích) hoặc đổi chữ.

### 14.4 Hiệu ứng v3 chi tiết

| # | Chỗ | Hiệu ứng |
|---|---|---|
| 1 | Ảnh bìa | **Giữ nguyên**: không đánh dấu, không phóng, không parallax |
| 2 | Khối Tết: nhãn, tiêu đề, đoạn dẫn, nút | Mờ → rõ, nhích lên 28px, lần lượt 110ms; 1,2 giây (opacity) / 1,5 giây (transform) |
| 3 | Thẻ set quà, bánh kẹo Tết | Như trên, từng hàng lần lượt |
| 4 | Đèn lồng | Đung đưa ±2,5°, chu kỳ 7 và 8,5 giây, lệch pha. Dừng khi khối ra khỏi màn hình |
| 5 | Nút "Liên hệ tư vấn quà Tết" | Ánh kim lướt qua 1 lần mỗi 6,5 giây; rê chuột thì lướt ngay. Dừng khi ra khỏi màn hình |
| 6 | Ảnh (bộ ảnh giới thiệu, banner Gia công, ảnh BST, 3 ảnh trong hàng CTA) | **Màn mép mềm** cùng màu nền trượt chéo sang phải trong 1,9 giây, ảnh bên trong thu 1,08 → 1 trong 2,2 giây. Xong thì gỡ màn |
| 7 | Tiêu đề khối, đoạn chữ, danh sách | Mờ → rõ, nhích lên; danh sách từng dòng |
| 8 | Gạch dưới tiêu đề | Dải kim kẻ ra từ giữa |
| 9 | Nền trang | Đổi màu êm 1,4 giây theo khối ở giữa màn hình |
| 10 | Hover thẻ (máy có chuột) | Nổi 5px, bóng mềm hiện dần, ảnh phóng 1,045 trong 1,6 giây |
| 11 | Header khi cuộn | Trượt xuống và rõ dần 0,7 giây |

Không cuộn giả, không chặn cuộn, listener `passive`. Không thư viện ngoài.

### 14.5 Ràng buộc và an toàn (giữ như v2, thêm phần mới)
- Nội dung không bao giờ bị ẩn khi JS lỗi: CSS chỉ ẩn phần tử có `data-mv` khi có `html.mv-on`; `try/catch`; lưới an toàn JS sau 3 giây, khi ngừng cuộn, `resize`, `load`, `pageshow`; lưới an toàn CSS `bkSafety` (và gỡ màn ảnh bằng `bkSafetyOut`); Tab bàn phím vào đâu thì phần đó hiện ngay.
- Nền theo cuộn: chỉ bật khi JS chạy (`html.bk-tone-on`). JS không chạy hoặc giảm chuyển động thì các khối dùng nền tĩnh (nền chính, khối Tết đỏ son), không có khối nào mất nền.
- **Giảm chuyển động:** không hiện dần, không đổi nền theo cuộn, đèn lồng và ánh kim đứng yên, hover không dịch chuyển. Màu, font, khối Tết, nhãn vẫn đủ.
- Hiện dần và nền theo cuộn **chỉ ở trang chủ**. Màu, font, đồng bộ ảnh, nhãn "Tết 2027", hover áp dụng toàn site.
- Tiếp cận: chữ thường đủ tương phản ở cả hai phương án (≥ 4,5:1); nút có viền focus của Flatsome; khối Tết có `aria-labelledby` tới tiêu đề (trong bản demo; shortcode `[ux_html]` giữ nguyên thẻ `h2`); trang trí là pseudo-element nên trình đọc màn hình bỏ qua.
- Không đụng giỏ hàng, form. Chỉ dùng class chuẩn của Flatsome và class `bk-tet` tự đặt.
- Kích thước: CSS 30 KB (7,7 KB gzip, gồm 12 khai báo font và 3 hình trang trí SVG nét mảnh), JS 12,6 KB (4,4 KB gzip).

### 14.6 Đã kiểm tra (Chrome headless; ảnh trong `docs/tmp/hieu-ung-vn/`)
- Máy tính 1440×900, phương án B và A: cuộn hết trang, 79/79 phần tử hiện, không khối trống, console không lỗi. Chụp khối Tết, các khối giữa trang, chân trang, rê chuột lên thẻ set quà.
- Điện thoại 390×844, B và A: 79/79 hiện; khối Tết 2 cột, nút xếp dọc full chiều ngang; dòng Zalo header không còn đè ảnh bìa.
- Giảm chuyển động: 0 phần tử bị ẩn, khối Tết đủ nền đỏ. Tắt JS: nội dung và nền đủ (ảnh sản phẩm chờ lazy-load của Flatsome như web hiện tại).
- Bản v2 (`index-v2.html`) vẫn chạy: 62/62, không lỗi.
- Lỗi tìm ra và đã sửa trong lúc kiểm: banner Gia công bị trắng khi bật hiệu ứng (do đổi `position` của `.banner-inner`), chân trang nền xanh nhạt chữ sáng ở B, nút "Xem thêm" dạng gạch chân bị mất chữ, nền khối Tết mất khi tắt JS.
- Chưa thử: Safari iPhone thật, Firefox. Phải thử khi cài.

### 14.7 Cách cài lên Flatsome (sau khi CEO duyệt và chọn màu)
1. **Sao lưu:** chép ô *Flatsome > Advanced > Custom CSS*, *Header Scripts*, *Footer Scripts* ra file txt. Trong UX Builder trang chủ, ghi lại thời điểm sửa (WordPress tự giữ bản sửa để khôi phục).
2. **Font** (nếu chưa làm ở v2): upload 12 file vào `/wp-content/uploads/baki-fonts/` (mục v2-14.2).
3. **Chọn màu:** CEO chọn A thì sửa mục 0 của `motion-vn.css` như ở 14.2. Chọn B thì giữ nguyên.
4. **CSS:** dán toàn bộ `motion-vn.css` vào *Custom CSS* (ô All screens). Nếu đã cài v2 thì **xoá khối v2 trước** (từ dòng chú thích "Giao diện Mềm v2" tới hết khối).
5. **JS:** trong *Footer Scripts*, thay nội dung `<script id="baki-motion-vn"> … </script>` bằng `motion-vn.js`.
6. **Khối Tết:** làm theo 14.3 (UX Builder, dán `tet-block.shortcode.txt`).
7. Purge cache (plugin cache, Cloudflare nếu có). Plugin "delay JS" thì loại trừ `baki-motion-vn`. Kiểm tra ẩn danh: trang chủ máy tính và điện thoại, iPhone Safari, trang Cửa hàng (nhãn Tết), trang sản phẩm, trang Liên hệ (form vẫn đọc rõ trên nền mới), bật giảm chuyển động rồi tải lại.

**Gỡ:** xoá khối CSS, khối JS, và section "Quà Tết 2027" trong UX Builder (hoặc khôi phục bản sửa trước). Không có gì khác ghi vào cơ sở dữ liệu.

**Ước lượng giờ cài:**

| Việc | Giờ |
|---|---|
| Upload font, kiểm tra link (bỏ qua nếu đã làm ở v2) | 0,3 |
| Dán CSS, JS, chọn màu | 0,3 |
| Dán shortcode khối Tết, chỉnh thuộc tính *Products* trong UX Builder | 0,5 |
| Soát các trang khác trên nền mới (Cửa hàng, danh mục, sản phẩm, bài viết, Liên hệ, Giới thiệu, Gia công) và chỉnh màu chỗ lệch | 1,5 |
| Kiểm tra máy tính, điện thoại, Safari, giảm chuyển động | 1 |
| Purge cache, kiểm tra lại | 0,3 |
| **Tổng** | **≈ 4 giờ** (v2 là 2,5 giờ; thêm phần đổi màu toàn site và khối Tết) |

### 14.8 Rủi ro khi cài

| Rủi ro | Mức | Cách giữ |
|---|---|---|
| Đổi màu nền toàn site: các trang em chưa chụp (sản phẩm, bài viết, Liên hệ, trang Gia công) có thể còn chỗ chữ tối trên nền tối ở B | **Trung bình** | Bước 7 soát từng trang; đã tính 1,5 giờ chỉnh. Phương án A ít rủi ro này hơn vì nền sáng |
| Form Fluent Forms (Liên hệ) trên nền tối | Trung bình | Demo không có form thật. Khi cài phải xem form; nếu ô nhập khó đọc thì thêm vài dòng CSS cho `.fluentform` |
| Thuộc tính shortcode `[ux_products]` khác tên ở bản Flatsome đang dùng | Thấp | Chỉnh trong bảng thuộc tính UX Builder (14.3 bước 3) |
| Cấu trúc trang chủ đổi sau này (thêm, bớt section) | Thấp | Nền xen kẽ tự tính lại theo thứ tự section; khối Tết nhận ra nhờ class `bk-tet` |
| Hết Tết quên gỡ nhãn "Tết 2027" và khối Tết | Thấp | Đặt lịch gỡ sau Rằm tháng Giêng (khoảng 20/02/2027) |
| Điện thoại yếu | Thấp | Chỉ `transform` và `opacity`; `will-change` bật tắt đúng lúc; trang trí dừng khi ngoài màn hình |

### 14.9 Cần CEO quyết
1. Duyệt bản v3. Cách xem: mở demo, cuộn chậm hết trang; bấm **"Đổi sang màu A"** để xem phương án còn lại; bấm "Xem bản v2" để so.
2. **Chọn màu: B "Rêu kim" (em đề xuất) hay A "Ngà son".**
3. 12 sản phẩm trong khối Tết (14.3): giữ hay đổi.
4. Đồng ý ẩn dòng "Liên hệ tư vấn: Zalo…" ở header trên điện thoại (nút Zalo nổi vẫn còn).
5. Ngày gỡ khối Tết và nhãn "Tết 2027" sau Tết.

### 14.10 Lưu trữ: bản v2 (phần font và đồng bộ ảnh vẫn áp dụng cho v3)

Các mục dưới đây là tài liệu bản v2, giữ để tra cứu. Số mục được đổi thành `v2-14.x`; chỗ nào trong phần này nhắc "14.x" là nói mục v2-14.x.

#### v2 — giới thiệu bản v2
> 18/12/2026 · ui-ux-designer (Phạm Ngọc Linh) · Trạng thái: **CHỜ CEO DUYỆT DEMO v2**. Chưa duyệt thì không cài lên web thật.
> Góp ý của CEO về bản 1 "Mở quà" (nguyên văn): *"hiệu ứng này chưa đẹp lắm, sửa lại giúp a nhé, các hình ảnh xem chưa đồng bộ kích thì chỉnh lại giúp anh luôn. phông chữ có thể làm giống như bakifood.com nhé"*. Bản 2 làm lại cả ba phần: hiệu ứng, kích thước ảnh, phông chữ.
> Demo: `docs/mockup/hieu-ung-vn/index.html` (mở thẳng bằng trình duyệt, cần có mạng; có link trong `docs/mockup/index.html`). Đây là bản chụp HTML trang chủ bakifood.vn **chụp lại lúc 18/12/2026 tối, sau khi đã bật Catalog Mode** (không giá, không giỏ). Ảnh, CSS, JS của Flatsome lấy từ bakifood.vn. Hai file `motion-vn.css` và `motion-vn.js` nạp đè lên, chính là hai khối sẽ dán vào Flatsome. Ba file chỉ có ở demo, **không cài**: `demo-fonts.css` (trỏ font về `assets/baki-fonts/`, vì mở bằng file thì đường dẫn `/wp-content/…` không có), `demo-panel.js`, và dòng script `[DEMO]` trong `<head>`.
> Đã gỡ khỏi bản chụp: script WooCommerce, giỏ hàng, popup đăng nhập, form Fluent Forms (thay bằng ô ghi chú), JSON-LD, speculation rules, emoji. Trang có `noindex`.
> Bảng góc phải dưới (chỉ có ở demo): **Giảm chuyển động** · **Xem lại từ đầu** · **Mở bakifood.vn hiện tại**. Bấm tiêu đề bảng để thu gọn; trên điện thoại bảng thu gọn sẵn.
> Dựng lại bản chụp: `curl` trang chủ vào `docs/tmp/hieu-ung-vn/raw/`, rồi chạy `node docs/tmp/hieu-ung-vn/build.mjs <file tải về> docs/mockup/hieu-ung-vn/index.html` (script tạm).

#### v2-14.1 Thay đổi so với bản 1

| Bản 1 "Mở quà" | Bản 2 | Vì sao |
|---|---|---|
| 5 kiểu hiệu ứng: mở giấy gói, mặt nạ tròn, lật nắp hộp, lật thẻ bài, nhoè | **3 kiểu**: *hiện mềm* (chữ, thẻ, logo, ô màu), *hé mở chéo* (ảnh, banner), *kẻ gạch* (gạch dưới tiêu đề) | Bản 1 nhiều kiểu, trông "đồ chơi". Ít kiểu thì trang có một nhịp chung, nhìn sang hơn |
| Ảnh mở bằng mặt nạ tròn từ tâm | Ảnh **hé mở bằng mặt nạ chéo mép mềm**, đi từ góc trái dưới lên góc phải trên trong 1,6 giây; ảnh bên trong thu rất nhẹ 1,06 → 1 | Mép mềm không có đường cắt cứng, giống ánh sáng lướt qua |
| Thẻ lật xuống, logo lật như thẻ bài | Thẻ và logo **hiện mềm** (mờ + nhoè + phóng 0,985 → 1, nhích lên 18px), lần lượt **đều nhịp 90ms** | Bỏ chuyển động xoay 3D |
| Viền chỉ tự vẽ ở 3 chỗ, ruy-băng tiến trình dưới header | **Bỏ hết** | CEO thấy chưa đẹp; đây là chi tiết trang trí thừa |
| Hover: ảnh xoay -2° | Hover: thẻ nổi 4px, **bóng đổ mềm nâu ấm**, ảnh phóng chậm 1,04 trong 1,4 giây | Không xoay ảnh |
| Font Nunito (Flatsome) | **Playfair Display** cho tiêu đề và **Be Vietnam Pro** cho chữ, **giống bakifood.com** | CEO yêu cầu |
| Ảnh lệch cỡ (mục 14.3) | Mỗi lưới một tỉ lệ khung, bo góc 16px, khoảng cách 20px | CEO yêu cầu |
| Đường cong `cubic-bezier(.22,.8,.24,1)`, 0,8–1,3 giây | `cubic-bezier(.22,1,.36,1)`, 1,1–1,6 giây | Chậm và êm hơn |

Giữ nguyên từ bản 1: ảnh bìa đầu trang không đụng, header thu gọn mượt, mọi lưới an toàn, cơ chế giảm chuyển động, tự tải trước ảnh lazy.

#### v2-14.2 Phông chữ giống bakifood.com

Lấy từ `source/src/layouts/BaseLayout.astro` (gói `@fontsource`) và `source/src/styles/site.css` (bakifood.com đang chạy theme B, `data-theme="b"`):

| Chỗ trên bakifood.vn | bakifood.com dùng | Áp vào bakifood.vn |
|---|---|---|
| Tiêu đề h1–h6, tiêu đề khối, footer h4 | Playfair Display 600, `line-height: 1.15`, `letter-spacing: -0.01em` | Như vậy. Chữ trong tiêu đề có font riêng dán từ Word (vd "Giải pháp quà tặng trọn gói" đang là Times New Roman) chuyển theo Playfair |
| Tiêu đề khối (h2 trong `.text`) | `--fs-h2: clamp(1.75rem, 1.25rem + 2vw, 3rem)` | Như vậy. Riêng h2 trong ô nền màu (Gia công): `clamp(1.5rem, 1.1rem + 1.4vw, 2.25rem)` để không tràn ô |
| Tiêu đề thẻ cam kết (h3) | `--fs-h3: clamp(1.125rem, 1rem + 0.4vw, 1.375rem)` | Như vậy |
| Nhãn nhỏ trên tiêu đề (h6 "Đối tác tin cậy…") | `.eyebrow`: Be Vietnam Pro 600, 0,875rem, `letter-spacing: .08em`, in hoa | Như vậy |
| Chữ thường | Be Vietnam Pro 400, 1rem, `line-height: 1.65` | Như vậy (Flatsome đang để 105%, đổi về 100%) |
| Menu | Be Vietnam Pro 500 | Như vậy |
| Nút | Be Vietnam Pro 600 | Như vậy, `letter-spacing: .02em` |
| Tên sản phẩm, tên bài viết | Be Vietnam Pro 600, 1,0625rem/1,35 | Như vậy; điện thoại 0,9375rem |

Màu chữ giữ của bakifood.vn (xanh #7fbc41, cam #fe9705), không đổi.

**Cần upload 12 file font** (tổng ≈ 212 KB, nhưng mỗi trang chỉ tải những file thật sự dùng, thường 4–6 file, khoảng 70–100 KB). Nguồn: `source/node_modules/@fontsource/…/files/`, đã chép sẵn vào `docs/mockup/hieu-ung-vn/assets/baki-fonts/`:
- `be-vietnam-pro-latin-{400,500,600,700}-normal.woff2`
- `be-vietnam-pro-vietnamese-{400,500,600,700}-normal.woff2`
- `playfair-display-latin-600-normal.woff2`, `playfair-display-vietnamese-600-normal.woff2`
- `playfair-display-latin-600-italic.woff2`, `playfair-display-vietnamese-600-italic.woff2`

Upload vào **`/wp-content/uploads/baki-fonts/`** bằng File Manager của hosting Mắt Bão (hoặc FTP), giữ nguyên tên file. Không dùng Thư viện Media vì WordPress thường chặn upload `.woff2` và sẽ đổi tên file theo tháng. Không trỏ thẳng tới font trên bakifood.com được: bakifood.com không gửi header `Access-Control-Allow-Origin` (đã kiểm tra), nên trình duyệt chặn font gọi từ bakifood.vn.

Mỗi kiểu chữ có hai file chia theo `unicode-range`: file *latin* cho chữ không dấu, file *vietnamese* cho chữ có dấu tiếng Việt. Thiếu file nào thì chữ có dấu sẽ lẫn font dự phòng.

**Chữ nhảy khi tải trang (FOUT) và cách tránh:**
- `font-display: swap`: chữ hiện ngay bằng font dự phòng (Georgia cho tiêu đề, font hệ thống cho chữ), font tải xong thì đổi. Không bao giờ có chữ trắng, nhưng lần đầu vào trang có thể thấy chữ đổi kiểu và xê dịch nhẹ trong khoảng 0,1–0,5 giây. Font đã có trong cache thì không còn thấy.
- Giảm nhảy: **preload 3 file dùng nhiều nhất** bằng cách dán vào *Flatsome > Advanced > Global Settings > Header Scripts* (bước tuỳ chọn, nên làm):
  ```html
  <link rel="preload" href="/wp-content/uploads/baki-fonts/be-vietnam-pro-latin-400-normal.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="preload" href="/wp-content/uploads/baki-fonts/be-vietnam-pro-vietnamese-400-normal.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="preload" href="/wp-content/uploads/baki-fonts/playfair-display-latin-600-normal.woff2" as="font" type="font/woff2" crossorigin>
  ```
  Chỉ preload 3 file; preload nhiều hơn sẽ làm chậm ảnh đầu trang.
- Nunito (font cũ của Flatsome) sẽ không tải nữa vì không còn chữ nào dùng nó. Không cần đổi gì trong *Flatsome > Style > Typography*. Nếu sau này muốn gọn hơn thì có thể chọn luôn "Be Vietnam Pro" ở đó, nhưng không bắt buộc.
- Plugin cache, tối ưu: không bật "gộp font Google" hay "tải font sau" cho thư mục `baki-fonts`.

#### v2-14.3 Đồng bộ kích thước ảnh

Số đo lấy trên trang thật (Chrome 1440px):

| Lưới | Trước | Sau |
|---|---|---|
| **Bộ 3 ảnh giới thiệu** (cạnh danh sách lợi ích) | 3 khung lệch nhau: 276×323, 189×189, 189×142, nằm chênh vênh 2 cột | **Ảnh lớn 3:2 ở trên, 2 ảnh vuông 1:1 bên dưới**, cùng bo góc 16px, cách nhau 20px, thẳng mép hai bên. Ảnh lớn đúng tỉ lệ gốc (1024×682) nên không bị cắt. JS gắn class `.bk-collage` vào hàng này; JS không chạy thì giữ bố cục cũ |
| **Sản phẩm** | Ảnh vuông, không có khung thẻ, tên sát mép | Thẻ trắng viền mảnh, bo 16px; ảnh **1:1** `object-fit: cover` (ảnh gốc 300×300 nên không cắt mất chữ hay logo in trên ảnh); chữ cách mép 16px |
| **Tin tức** | Khung 16:9 (330×186) chứa ảnh 3:2 nên **bị cắt mất logo Baki ở mép trên ảnh** | Khung **3:2** đúng tỉ lệ ảnh gốc 300×200: hết bị cắt. Thẻ trắng viền mảnh, bo 16px |
| **Logo đối tác** | Mỗi logo một cỡ: cao từ 46px đến 290px | Ô đều nhau **3:2**, nền trắng, viền mảnh, bo 16px; logo `object-fit: contain` (không cắt), căn giữa, chừa lề 12–14% |
| Ảnh BST lớn | Góc vuông | Bo 16px như các lưới khác |
| Ảnh bìa đầu trang | — | **Không đụng** |

Nền kem `#fbf8f1` lót sau khung ảnh, nên ảnh chưa tải xong hoặc ảnh dùng `contain` không để lộ khoảng trắng gắt.

**Ảnh nên thay ảnh gốc** (không sửa được bằng CSS mà không làm xấu):

| Ảnh (trong `wp-content/uploads/`) | Chỗ | Vấn đề | Nên thay bằng |
|---|---|---|---|
| `2025/12/Asset-29.png` (TAS Vietnam) | Logo đối tác | Logo nhỏ nằm giữa ảnh vuông nhiều nền trắng nên hiện rất bé | Logo đã cắt sát mép, PNG nền trong, ngang khoảng 600×300 |
| `2025/12/Logo-Petalz-Ngang-300x300.png` | Logo đối tác | Logo ngang đặt trong ảnh vuông 300×300 | Như trên |
| `2025/12/Asset-38-212x300.png` | Logo đối tác | Logo dọc (212×300), trong ô ngang bị nhỏ | Bản logo ngang, hoặc bản dọc cắt sát mép |
| `2025/03/LOGO-XUAN-MEDIA-300x232.png` | Logo đối tác | Nhiều khoảng trống quanh chữ, chữ nhỏ | Bản cắt sát mép |
| `2025/12/Asset-17.png` (MICC Group) | Logo đối tác | Chữ vàng nhạt trên nền trắng, khó đọc | Bản màu đậm hoặc bản một màu |
| `2026/11/32-300x300.jpg` | Ảnh bài viết (slide thứ 5) | Ảnh vuông trong khung 3:2 nên bị cắt trên dưới | Ảnh đại diện 3:2 (vd 1200×800) |
| `2026/12/11-768x512.jpg` | Ô vuông trái dưới của bộ ảnh giới thiệu | Ảnh 3:2 trong ô vuông, bị cắt hai bên (đã căn giữa, logo trên vẫn còn) | Bản cắt vuông 1:1, ≥ 800×800 |
| `2026/12/1-scaled.jpg` | Banner Gia công (toàn chiều ngang, cao 500px) | Ảnh 3:2 bị cắt mạnh trên dưới (có từ trước, em chưa đổi) | Nếu muốn đẹp hơn: ảnh ngang 2560×900 |

Ngoài ra: slide logo thứ hai đang lặp lại 7 logo của slide đầu (velasboost, nhanh.vn, VTVcab, Xuân Media, VIETSKY, TAS, Mai Sơn). Người quản trị nội dung nên dọn lại.

#### v2-14.4 Bảng hiện tại → mới (hiệu ứng v2)

| # | Chỗ (class Flatsome) | Hiện tại | Mới |
|---|---|---|---|
| 1 | Ảnh bìa đầu trang: section đầu tiên trong `#content` | Đứng yên | **GIỮ NGUYÊN**: không đánh dấu, không phóng, không parallax, không mặt nạ |
| 2 | Header `.header-wrapper.stuck` | Hiện ra hơi giật | Thu gọn mượt 0,5 giây, trượt xuống và rõ dần, bóng đổ mềm |
| 3 | Tiêu đề, đoạn chữ, danh sách lợi ích | Đứng yên | **Hiện mềm**: mờ + nhoè 10px + phóng 0,985 → rõ, nhích lên 18px, 1,1–1,3 giây; danh sách hiện từng dòng đều nhịp |
| 4 | Gạch dưới tiêu đề `.is-divider` | Đứng yên | Kẻ ra từ giữa, 1,4 giây |
| 5 | Bộ 3 ảnh giới thiệu, banner Gia công, ảnh BST | Đứng yên | **Hé mở chéo mép mềm** + ảnh thu nhẹ 1,06 → 1; bộ 3 ảnh mở lần lượt đều nhịp |
| 6 | Thẻ cam kết, thẻ sản phẩm, tin tức, logo đối tác | Đứng yên | **Hiện mềm lần lượt, 90ms/thẻ**. Thẻ ngoài khung slider hiện cùng lúc nên kéo slider không gặp thẻ trống |
| 7 | Ô nền xanh (Giải pháp quà tặng, Gia công, Liên hệ) | Đứng yên | Cả ô hiện mềm như khối chữ |
| 8 | Hover thẻ sản phẩm, tin tức, logo (máy có chuột) | Flatsome mặc định | Nổi 4px, bóng đổ mềm nâu ấm, viền tan đi; ảnh phóng chậm 1,04 |
| 9 | Nút | Flatsome mặc định | Nhấc 2px, bóng mềm khi rê chuột |
| 10 | Chân trang | Đứng yên | Các cột hiện mềm lần lượt |

#### v2-14.5 Khác bakifood.com ở đâu

| bakifood.com (mục 13) | bakifood.vn v2 |
|---|---|
| Chữ trồi từng chữ sau mặt nạ, nghiêng 3,5° | Không tách chữ. Cả khối hiện từ mờ nhoè thành rõ |
| Màn `clip-path` mép cứng quét từ dưới lên, ảnh thu 1,22 → 1 | Mặt nạ **chéo, mép mềm** (`mask-image` dải mờ), đi từ góc; ảnh thu rất nhẹ 1,06 → 1 |
| Hoa mai rơi, hạt bokeh, Ken Burns | Không có vật trôi, không chuyển động lặp |
| Thẻ nghiêng 3D theo chuột, vệt sáng theo con trỏ, vòng "Xem/Kéo", nút hút theo chuột | Không có gì bám theo chuột. Hover chỉ nổi lên và đổ bóng |
| Băng chạy, đường quy trình theo cuộn, đếm số | Không có |
| Đường cong expo, nhịp nhanh hơn | Nhịp chậm, đều 90ms, chạy một lần rồi đứng yên |

Hai web **dùng chung font** (theo yêu cầu CEO) nhưng cách chuyển động khác nhau: bakifood.com sống động, theo chuột; bakifood.vn tĩnh và mềm.

#### v2-14.6 Ràng buộc đã theo
- **Ảnh bìa giữ nguyên.** JS bỏ qua section đầu của `#content`. Muốn loại trừ thêm phần tử nào thì điền class `no-motion` vào ô *Class* của phần tử đó trong UX Builder.
- Không thư viện ngoài. JS thuần (≈ 3,7 KB gzip), CSS ≈ 4,2 KB gzip (gồm 12 khai báo font).
- Không cuộn giả, không chặn cuộn; listener `passive`.
- Chỉ animate `opacity`, `transform`, `filter` (một lần khi hiện), `mask-position` (một lần cho mỗi ảnh, xong thì gỡ mặt nạ bằng class `mv-done`). `box-shadow` chỉ đổi khi hover.
- **Nội dung không bao giờ bị ẩn khi JS lỗi:**
  1. CSS chỉ ẩn phần tử JS đã gắn `data-mv`, và chỉ khi có `html.mv-on`. Đã thử tắt JS: trang hiện đủ.
  2. JS chỉ đánh dấu phần tử nằm dưới màn hình lúc tải, nên tải lại giữa trang không bị nháy.
  3. Lưới an toàn JS `sweep()`: sau 3 giây, khi ngừng cuộn 220ms, `resize`, `load`, `pageshow`.
  4. Lưới an toàn CSS `bkSafety`: JS đánh dấu xong mà lỗi trước khi gắn `mv-ready` thì 3 giây sau mọi thứ hiện. Lỗi trong lúc đánh dấu thì `try/catch` hiện ngay.
  5. Mặt nạ đặt ở con (`.img-inner`, `.banner-inner`), không ở phần tử được theo dõi.
  6. Ảnh lazy của Flatsome: JS tự tải trước khi còn cách khoảng 1 màn hình (`data-src` → `src`, `lazy-load-active`, `bg-loaded`, đúng như Flatsome làm); ảnh tải xong mới mở, chậm thì tối đa 1,5 giây.
  7. Ô màu có margin âm (ô Gia công) được bắt sớm hơn đúng bằng phần thò lên.
  8. Tab bàn phím vào phần chưa hiện thì phần đó hiện ngay.
- **Giảm chuyển động** (`prefers-reduced-motion: reduce`): JS không đánh dấu gì, header không trượt, hover không dịch chuyển. Font và đồng bộ ảnh vẫn áp dụng. Ở demo, nút "Giảm chuyển động" gắn `html.mv-rm` để mô phỏng.
- Hiện dần khi cuộn **chỉ ở trang chủ** (`ONLY_HOME`). Font, đồng bộ ảnh (sản phẩm, tin tức, logo), hover, header áp dụng toàn site, nên trang Cửa hàng và trang danh mục cũng có thẻ sản phẩm đều nhau.
- Không đụng giỏ hàng, form. Không dùng ID do UX Builder sinh ra; chỉ dùng class chuẩn của Flatsome.

#### v2-14.7 Đã kiểm tra (Chrome headless, ảnh trong `docs/tmp/hieu-ung-vn/`)
- Desktop 1440×900: cuộn hết trang, 62/62 phần tử hiện, không khối trống, console không lỗi. Có chụp khung giữa chừng (ảnh đang hé mở chéo, ô xanh đang hiện) và khi rê chuột lên thẻ sản phẩm.
- Điện thoại 390×844: 62/62 hiện, không lỗi; bộ ảnh giới thiệu, logo, sản phẩm, tin tức đều thẳng hàng.
- Giảm chuyển động: 0 phần tử bị ẩn. Tắt JS: nội dung hiện đủ.
- Chưa thử: Safari iPhone thật, Firefox (`mask-image` có tiền tố `-webkit-` cho Safari). Phải thử khi cài (14.8 bước 6).
- Lỗi có sẵn trên web thật, **không do bản này gây ra**: trên điện thoại, dòng "Liên hệ tư vấn: Zalo 0777 122 468" ở header bị ép thành cột hẹp, chữ đè lên ảnh bìa. Đã so với bản không có CSS mới: lỗi vẫn có. Đề xuất người sửa nội dung ẩn dòng này trên điện thoại (*Header > Mobile*) hoặc rút gọn thành nút gọi.

#### v2-14.8 Cách cài lên Flatsome (sau khi CEO duyệt)
Không sửa theme gốc, không sửa child theme, không cài plugin.
1. **Sao lưu:** chép nội dung ô *Flatsome > Advanced > Custom CSS*, ô *Global Settings > Header Scripts* và ô *Footer Scripts* ra file txt.
2. **Font:** tạo thư mục `/wp-content/uploads/baki-fonts/` bằng File Manager của hosting, upload 12 file trong `docs/mockup/hieu-ung-vn/assets/baki-fonts/`. Mở thử một link, vd `https://bakifood.vn/wp-content/uploads/baki-fonts/be-vietnam-pro-latin-400-normal.woff2`: phải tải được file, không ra lỗi 404.
3. **CSS:** *Flatsome > Advanced > Custom CSS*, ô **All screens**, dán xuống cuối toàn bộ `motion-vn.css` (giữ dòng chú thích đầu để sau này dễ tìm). *Publish*.
4. **JS:** *Advanced > Global Settings > Footer Scripts*, dán xuống cuối `<script id="baki-motion-vn">`, rồi toàn bộ `motion-vn.js`, rồi `</script>`. *Save*.
5. (Nên làm) **Preload font:** dán 3 dòng `<link rel="preload" …>` ở 14.2 vào *Header Scripts*.
6. Purge cache (LiteSpeed hoặc plugin cache; có Cloudflare thì purge luôn). Có plugin "delay JS" thì loại trừ `baki-motion-vn`. Kiểm tra bằng cửa sổ ẩn danh: trang chủ desktop, điện thoại, iPhone Safari; F12 không có lỗi mới; chữ có dấu không lẫn font khác; bật giảm chuyển động rồi tải lại; mở trang Cửa hàng, sản phẩm, Liên hệ.

**Gỡ:** xoá khối CSS (từ dòng chú thích "Giao diện Mềm v2" tới hết khối), khối `<script id="baki-motion-vn">` và 3 dòng preload, rồi purge cache. Web trở lại như cũ, vì không có gì ghi vào cơ sở dữ liệu hay nội dung trang. Thư mục font để lại cũng không ảnh hưởng gì. Muốn tắt riêng hiệu ứng mà giữ font và ảnh đồng bộ: chỉ xoá khối JS. Khi đó bộ ảnh giới thiệu về bố cục cũ, các lưới khác vẫn đều.

**Ước lượng:** upload font và kiểm tra link 20 phút; dán CSS, JS, preload 15 phút; kiểm tra desktop, điện thoại, Safari, giảm chuyển động 1 giờ; chỉnh nếu trang thật khác bản chụp 45 phút; purge cache và kiểm tra lại 15 phút. **Tổng ≈ 2,5 giờ.**

#### v2-14.9 Rủi ro khi cài

| Rủi ro | Mức | Cách giữ |
|---|---|---|
| Quên upload font, sai thư mục hoặc sai tên file | Trung bình | Chữ hiện bằng font dự phòng (Georgia, font hệ thống), không mất chữ. Bước 2 có kiểm tra link |
| Chữ nhảy khi tải lần đầu (FOUT) | Thấp | `font-display: swap` + preload 3 file (14.2) |
| Font Playfair to hơn Nunito: tiêu đề in hoa dài xuống 2 dòng (BST "Đại Việt Khai Xuân", "Đối tác tiêu biểu…") | Thấp | Đã giới hạn bằng `clamp()`; trên điện thoại đã chụp kiểm tra. Nếu CEO thấy to thì giảm `--bk-fs-h2` |
| Bộ ảnh giới thiệu dựa vào cấu trúc "1 cột 1 banner + 1 cột 2 banner" | Thấp | Ai sửa khối này trong UX Builder mà khác cấu trúc thì JS không gắn `.bk-collage`, bố cục về như cũ, không vỡ |
| `padding-top` của khung ảnh tin tức dùng `!important` để đè style của Flatsome | Thấp | Chỉ áp cho `.post-item .image-cover` |
| Plugin "delay JS" | Trung bình | Nội dung không mất; loại trừ `baki-motion-vn` (bước 6) |
| Safari: `mask-image` | Thấp | Đã viết kèm `-webkit-mask-*`; trình duyệt nào không hỗ trợ thì ảnh hiện ngay, không ẩn |
| Điện thoại yếu: blur 10px khi hiện | Thấp | Mỗi phần tử chạy 1 lần, xong thì `filter` về `none` |

#### v2-14.10 Cần CEO quyết
1. Duyệt bản v2: font, ảnh đồng bộ, hiệu ứng. Cách xem: mở demo, cuộn chậm hết trang, rê chuột lên thẻ, bấm "Mở bakifood.vn hiện tại" để so.
2. Cỡ tiêu đề khối (Playfair, tối đa 48px như bakifood.com): giữ hay giảm cho các tiêu đề in hoa dài.
3. Bố cục mới của bộ 3 ảnh giới thiệu (ảnh lớn trên, 2 ảnh vuông dưới): đồng ý không.
4. Giao người quản trị nội dung thay các ảnh ở 14.3, dọn logo lặp, sửa dòng Zalo ở header điện thoại (14.7).

## 15. Rà soát và sắp xếp lại bakifood.vn (19/12/2026)

> ui-ux-designer (Phạm Ngọc Linh) · Trạng thái: **ĐỀ XUẤT, CHỜ CEO DUYỆT**. Chưa ghi gì lên web.
> CEO (nguyên văn): *"Với em ra soát lại toàn bộ web sắp xếp lại giúp a nhé"*.
> Nguồn dữ liệu:
> - Bản sao lưu WordPress lúc 18/12/2026 14:52 (`docs/tmp/bakifood-vn/backup-20261218-145220/`: menu, trang, bài viết, danh mục, 58 sản phẩm, widget, cài đặt).
> - Đối chiếu với web thật ngày 19/12/2026: 28 trang, 132 link nội bộ.
>
> Kế hoạch chạy được: `docs/tmp/bakifood-vn/sap-xep/ke-hoach.json` (128 thao tác REST, mỗi thao tác có giá trị "trước" để hoàn tác) và `ke-hoach.csv` (bảng mở bằng Excel). File sinh ra từ `gen-ke-hoach.mjs`.
> Ký hiệu: **[Tết]** = làm ngay mùa Tết · **[Sau]** = làm sau Tết · **[CEO]** = cần CEO chọn.

### 15.1 Phát hiện quan trọng nhất (nên xử lý trước)
1. **[Tết][CEO] Web đang chặn Google.** `robots.txt` ghi `Disallow: /` cho mọi máy tìm kiếm, trong khi Rank Math lại để "index". Nếu bakifood.vn cần lên Google mùa Tết thì phải mở. Nếu cố ý chặn (ví dụ để tránh trùng với bakifood.com) thì giữ, nhưng nên ghi rõ lý do.
2. **[Tết] Mục "BST Set quà Tết" trong menu SẢN PHẨM** đang gắn vào một mục cha đã bị xoá (id 64). Mục vẫn hiện, nhưng có thể mất bất cứ lúc nào khi sửa menu. Cần đưa về cấp 1.
3. **[Tết] Cửa hàng xếp sản phẩm theo vần A-Z**, vì cả 58 sản phẩm đều có thứ tự bằng 0. Hàng Tết vì thế nằm lẫn với bánh trung thu.
4. **[Tết][CEO] Tên web là "Bakifood - Quà Biếu Trao Sức Khỏe".** Tên này hiện trên tab trình duyệt và trên Google, và có chữ "Sức Khỏe" thuộc danh sách từ cấm trong chữ quảng cáo.
5. **[Tết] Không tìm thấy link nội bộ nào bị 404.** Có 16 link chuyển hướng 301 vô hại: link `/bakerbaking` thiếu dấu "/" cuối, shortlink `?p=`, một link `http://`.

### 15.2 Menu
**Hiện tại**
- Menu chính: Trang chủ · Giới thiệu · Cửa hàng · Gia công & Sản xuất · Blog & tin tức · Liên Hệ.
- Nút "SẢN PHẨM" thả xuống:
  - Bánh quy & kẹo ít ngọt, gồm 2 mục con: Bánh quy ít ngọt, Kẹo nougat, kẹo táo đỏ;
  - Bánh Trung Thu;
  - Sản phẩm bánh kẹo Tết;
  - BST Set quà Tết.
- Menu điện thoại có thêm mục "Đăng nhập".

**Đề xuất mùa Tết**

| Menu | Hiện tại | Đề xuất | Ưu tiên |
|---|---|---|---|
| Chính | Trang chủ, Giới thiệu, Cửa hàng, Gia công & Sản xuất, Blog & tin tức, Liên Hệ | Trang chủ · **Quà Tết 2027** (mục mùa vụ, gỡ sau Tết) · **Sản phẩm** · Gia công & Sản xuất · Giới thiệu · **Tin tức & chính sách** · **Liên hệ** | [Tết][CEO] |
| "Cửa hàng" | Tên gợi ý web có bán hàng | Đổi thành "Sản phẩm", đường dẫn /cua-hang/ giữ nguyên. Đổi chữ nút thả xuống "SẢN PHẨM" thành "DANH MỤC" để hai mục không trùng tên | [Tết][CEO] |
| "Blog & tin tức" | Chỉ có 7 bài, cả 7 là chính sách, không có tin tức nào | Phương án A: đổi tên thành "Tin tức & chính sách". Phương án B: gỡ khỏi menu chính cho tới khi có tin thật, vì cột Chính sách ở chân trang đã dẫn tới đủ 6 chính sách | [Tết][CEO] |
| Thả xuống SẢN PHẨM | Hàng Tết nằm cuối, 2 mục con dẫn tới danh mục rỗng | Bánh kẹo Tết · Set quà Tết 2027 · Bánh quy & kẹo ít ngọt · Bánh trung thu. Gỡ 2 mục con rỗng | [Tết] |
| Điện thoại | Có "Đăng nhập" (trang tài khoản) | Gỡ mục này và biểu tượng tài khoản ở đầu trang | [Tết] |

### 15.3 Danh mục sản phẩm (6 danh mục)

| ID | Tên hiện tại | Số SP | Đề xuất | Ưu tiên |
|---|---|---|---|---|
| 28 | Sản phẩm bánh kẹo Tết | 16 | Đổi tên "Bánh kẹo Tết", xếp thứ 1, thêm ảnh đại diện id 1042 (hiện chưa có ảnh) | [Tết][CEO] tên |
| 22 | BST Set quà Tết | 15 | Đổi tên "Set quà Tết 2027", xếp thứ 2, thêm ảnh id 1028 (hiện chưa có ảnh) | [Tết][CEO] tên |
| 15 | Bánh quy & kẹo ít ngọt | 6 | Giữ tên, xếp thứ 3. Chuyển sản phẩm 754 (bánh trung thu) sang danh mục 24 | [Tết] |
| 16 | Bánh quy ít ngọt (con của 15) | 0 | Danh mục rỗng: gỡ khỏi menu. Thanh bên Cửa hàng đã tự ẩn danh mục rỗng | [Tết] |
| 17 | Kẹo nougat, kẹo táo đỏ (con của 15) | 0 | Như danh mục 16 | [Tết] |
| 24 | Bánh Trung Thu | 21 | Viết thường "Bánh trung thu" cho đồng bộ, xếp cuối vì hết mùa | [Tết] |

- Thanh bên "Danh mục sản phẩm" của Cửa hàng đang xếp theo tên. Đổi sang xếp theo thứ tự danh mục để hàng Tết lên đầu. [Tết]
- Sản phẩm 770 "Bơ Đậu Phộng" đang nằm trong danh mục Tết và có nhãn "Tết 2027". Đề xuất chuyển sang "Bánh quy & kẹo ít ngọt". [Tết][CEO] (anh xác nhận món này có bán dịp Tết không)
- Đường dẫn danh mục còn chữ cũ (`banh-quy-keo-healthy`, `banh-quy-it-ngot-giau-dinh-duong`). Không đổi ngay vì sẽ hỏng link cũ. Nếu đổi thì phải đặt chuyển hướng 301. [Sau]

### 15.4 Sản phẩm (58 sản phẩm)

**Nguyên tắc đặt tên**
- Viết hoa chữ đầu mỗi từ, theo cách đa số sản phẩm đang dùng.
- Bỏ đuôi "Baki Foods", vì thương hiệu đã hiện khắp trang và đuôi này làm tên trên thẻ bị cắt.
- Bỏ chữ quảng cáo.
- Đường dẫn (slug) giữ nguyên nên link cũ không hỏng.

Tổng cộng 35 tên cần sửa. Bảng đầy đủ nằm ở `ke-hoach.csv`, nhóm `ten-san-pham`. Các trường hợp tiêu biểu:

| ID | Tên cũ | Tên mới đề xuất | Danh mục |
|---|---|---|---|
| 1049 | Bagel Chips Phô Mai Baki Fô␣ | Bagel Chips Phô Mai | Bánh kẹo Tết |
| 1045 | KẸO NOUGAT MATCHA LATTE BAKI FOODS | Kẹo Nougat Matcha Latte | Bánh kẹo Tết |
| 1075 | Bánh Cookies Bơ Hạt Điều Baki Foods | Bánh Cookies Bơ Hạt Điều | Bánh kẹo Tết |
| 1053 | Bagel Chips Bơ Tỏi Baki Foods | Bagel Chips Bơ Tỏi | Bánh kẹo Tết |
| 755 | Bagel Chips Bơ Tỏi Giòn Tan Thơm Ngon | Bagel Chips Bơ Tỏi (gói cũ), có thể trùng 1053 [CEO] | Bánh quy & kẹo ít ngọt |
| 772 | Bánh Táo Đỏ Mè Đen Óc Chó Baki Foods | Bánh Táo Đỏ Mè Đen Óc Chó | Bánh quy & kẹo ít ngọt |
| 754 | Bánh Trung Thu Hạt Cao Cấp | giữ tên, **chuyển danh mục** | Bánh quy & kẹo ít ngọt → Bánh trung thu |
| 888 | Combo 6 bánh trung thu 75g | Combo 6 Bánh Trung Thu 75g | Bánh trung thu |
| 807–884 (17 món) | Bánh trung thu …, Bánh dẻo … | Bánh Trung Thu …, Bánh Dẻo … | Bánh trung thu [Sau] |

**Thứ tự trong Cửa hàng** [Tết] (thứ tự hiển thị đặt cách nhau 10 đơn vị để sau này dễ chen thêm):
1. 15 món bánh kẹo Tết. 8 món đầu theo đúng thứ tự khối Tết trên trang chủ.
2. 15 set quà Tết. 8 set đầu theo trang chủ.
3. 6 món bánh quy & kẹo ít ngọt.
4. 22 món bánh trung thu.

Cài đặt WooCommerce đang xếp theo thứ tự này, nên đổi xong là Cửa hàng hiện đúng.

**Sản phẩm có thể trùng** [Sau][CEO]. Đề nghị ẩn (Catalog visibility: Hidden), không xoá:
- 884 và 816: cùng tên "Khoai Môn Mochi Chà Bông Trứng Muối";
- 880 và 861: Thập Cẩm Đặc Biệt;
- 872 và 845: Đậu Xanh Trứng Muối;
- 868 với 842 và 837: Trà Xanh Hạt Điều;
- 755 và 1053: Bagel Chips Bơ Tỏi;
- 695 "Bánh Trung Thu 300g" và 754 "Bánh Trung Thu Hạt Cao Cấp": tên chung chung.

**Ảnh đại diện**
- Hàng Tết dùng ảnh chụp studio (đa số ngang 3:2, vài ảnh vuông). Thẻ sản phẩm cắt vuông đều nhau, nhìn ổn.
- 17 bánh trung thu dùng **ảnh chụp màn hình** (PNG dọc, tỉ lệ khoảng 0,85, độ nét thấp).
- Riêng 1075 là ảnh dọc 2:3.
- Mùa Trung thu 2027 nên chụp lại theo khung vuông hoặc 3:2. [Sau]

### 15.5 Trang và bài viết

| Mục | Hiện tại | Đề xuất | Ưu tiên |
|---|---|---|---|
| Giỏ hàng (10), Thanh toán (11), Tài khoản (12) | Vẫn có trong sitemap. Thanh toán tự chuyển về Giỏ hàng. Có link "Đăng nhập" | Giữ 3 trang (WooCommerce bắt buộc phải có). Đặt noindex, bỏ khỏi sitemap Rank Math, gỡ khỏi menu và đầu trang | [Tết] |
| "blocks-sitemap.xml" | Rank Math đưa UX Block (khối dựng sẵn) vào sitemap | Bỏ khỏi sitemap | [Tết] |
| Giới thiệu (49) | Mẫu trang mặc định, nội dung dồn khối | Template "Page - Full Width" + shortcode mới (14.01) | [Tết] |
| Gia công (47) | Đầu trang trung thu | Bản Tết (14.01.2) | [Tết] |
| Bài 396 "Chính sách bảo mật" | Cùng đường dẫn với trang 3, nên bài không mở được, bấm vào lại ra trang 3 | Chuyển về nháp | [Tết] |
| Trang 13 "Refund and Returns Policy" | Trang mẫu tiếng Anh, đang ở nháp | Bỏ vào thùng rác | [Sau] |
| Danh mục bài viết "Chưa phân loại" | Chữ "CHƯA PHÂN LOẠI" hiện trên đầu mọi bài | Đổi tên "Chính sách & hướng dẫn" | [Tết] |
| Bình luận | Đang mở dưới 7 bài chính sách | Tắt bình luận ở 7 bài và tắt mặc định cho bài mới | [Tết] |
| Định dạng ngày | "17 Tháng 6, 2026" | dd/mm/yyyy | [Tết] |
| Đổi trả (787) | Ghi hotline **0777 333 888**, các trang khác ghi 0777 333 868 | Anh xác nhận số đúng, rồi sửa | [Tết][CEO] |
| Hướng dẫn mua hàng (408) | Đầu bài đã ghi "không nhận đặt hàng trực tuyến", nhưng bên dưới còn 5 bước giỏ hàng, thanh toán, tài khoản | Viết lại: các bước tư vấn qua Zalo hoặc Hotline | [Sau][CEO] |
| Điều khoản (bài 404) và Điều khoản & Điều kiện (trang 964) | Hai trang trùng ý. Trang 964 ghi "đơn hàng xác nhận sau khi thanh toán thành công" | Gộp làm một, viết lại theo việc web không bán hàng. Chân trang trỏ về bản giữ lại | [Sau][CEO] |
| Kiểm hàng (785) | "đặt hàng thành công tại website… nhận email xác nhận" | Viết lại theo đặt hàng qua tư vấn | [Sau][CEO] |
| Bảo mật (trang 3) | Còn nhắc "cổng thanh toán", địa chỉ cũ "Cầu Giấy", email contact@bakifood.vn (chân trang ghi bakerbakingfood@gmail.com) | Cập nhật địa chỉ Phường Yên Hòa, thống nhất email | [Tết] địa chỉ, [Sau] phần còn lại |
| Giao hàng (401), Thanh toán (790) | Dùng được | Giữ | |

Phần viết lại chính sách là nội dung có tính pháp lý. Em đề nghị Manager giao Phòng Sản phẩm soạn, rồi CEO duyệt. Em chỉ đánh dấu chỗ sai.

### 15.6 Chân trang, widget, thanh bên
- **Chân trang mới** (UX block 30, mục 14.0.4) đã bỏ cột trùng menu. 6 link chính sách đều trả về 200. Nếu bài 396 được chuyển về nháp, link "Chính sách bảo mật" vẫn đúng vì nó trỏ tới trang 3.
- **Vùng widget "Chân trang 1"** còn 2 khối "Lưu trữ" và "Danh mục" của WordPress. Hiện không hiển thị, vì Flatsome dùng UX block làm chân trang. Để vậy cũng không sao, dọn sau. [Sau]
- **Thanh bên Blog và thanh bên bài viết** trống. Cột trống bên trái trang Blog đã được CSS D7.3 ẩn đi.
- **Link Facebook không thống nhất:** đầu trang (menu điện thoại) dẫn `facebook.com/bakifood.vn`, chân trang mới dẫn `facebook.com/bakihealthyfoods`. Anh chọn một địa chỉ. [Tết][CEO]

### 15.7 Liên kết hỏng
- Đã quét 132 link nội bộ trên 28 trang: trang chủ, Cửa hàng, 6 danh mục, 1 sản phẩm, Giới thiệu, Gia công, Liên hệ, Blog, 7 bài chính sách, Điều khoản & Điều kiện, Giỏ hàng, Thanh toán, Tài khoản, trang 404.
- Kết quả: **0 link 404**, 16 link chuyển hướng 301 vô hại. Kết quả đầy đủ: `docs/tmp/bakifood-vn/sap-xep/linkscan.json`.
- Hai danh mục con rỗng vẫn trả 200 nhưng trang trống, xem mục 15.3.

### 15.8 Cách chạy (sau khi CEO duyệt)
1. Sao lưu lại web (script `docs/tmp/bakifood-vn/backup.mjs`).
2. **Manager chạy `ke-hoach.json` qua REST.**
   - Chỉ chạy các mục `priority: "tet"`.
   - Mục `needsCeo: true` chỉ chạy khi anh đã chọn.
   - Ghi kết quả từng thao tác. Hoàn tác bằng trường `before`.
3. **Lưu ý về widget:** riêng thao tác đổi widget thanh bên, nếu REST không cho sửa (widget cũ của WooCommerce) thì làm tay: Giao diện > Widget > Danh mục sản phẩm > Sắp xếp theo "Thứ tự danh mục".
4. **Việc làm tay trong wp-admin** (danh sách `manual` trong file JSON): robots.txt và sitemap, gỡ biểu tượng tài khoản, đổi chữ nút "SẢN PHẨM", bật tiêu đề danh mục, đầu trang Blog, link Facebook.
5. Xoá cache. Kiểm tra menu trên máy tính và điện thoại, thứ tự Cửa hàng, danh mục Tết.

**Giờ cài phần sắp xếp:**

| Việc | Giờ |
|---|---|
| REST: viết lệnh chạy, sao lưu, chạy, kiểm tra | ≈ 1 |
| Làm tay trong wp-admin | ≈ 1 |
| **Tổng phần sắp xếp mùa Tết** | **≈ 2 giờ** |

Cộng với giao diện 5,25 giờ thì tổng là **≈ 7,25 giờ**. Phần viết lại chính sách (làm sau) chưa tính.

### 15.9 Cần CEO quyết
1. bakifood.vn có cần hiện trên Google không (robots.txt đang chặn).
2. Menu chính:
   - có thêm mục "Quà Tết 2027" không;
   - có đổi "Cửa hàng" thành "Sản phẩm" không;
   - "Blog & tin tức" chọn phương án A (đổi tên "Tin tức & chính sách") hay B (gỡ khỏi menu chính).
3. Tên danh mục mới: "Bánh kẹo Tết", "Set quà Tết 2027".
4. Bỏ đuôi "Baki Foods" khỏi tên sản phẩm. Nếu anh muốn giữ đuôi vì lý do tìm kiếm, em chỉ sửa 3 tên lỗi: 1049, 1045, 755.
5. Tên web mới đề xuất: "Bakifood - Bánh kẹo ít ngọt và quà Tết Baki Foods".
6. Sản phẩm 770 "Bơ Đậu Phộng" có thuộc hàng Tết không. Các sản phẩm có thể trùng (mục 15.4) có ẩn không.
7. Hotline đúng trong chính sách đổi trả: 0777 333 868 hay 0777 333 888.
8. Link Facebook chính thức: bakifood.vn hay bakihealthyfoods.
