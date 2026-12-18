/* Dữ liệu MẪU cho mockup. Ảnh lấy trực tiếp từ bakifood.vn (URL), tên lấy từ web cũ.
   Phân loại danh mục là giả định để minh hoạ bố cục; bản thật lấy theo danh sách CEO chốt. */
(function () {
  var U = 'https://bakifood.vn/wp-content/uploads/';
  var CONTACT = {
    hotline: '0777.333.868', tel: 'tel:0777333868',
    zalo: 'https://zalo.me/0777122468', zaloText: '0777.122.468',
    facebook: 'https://facebook.com/bakifood.vn', messenger: 'https://m.me/bakifood.vn',
    instagram: 'https://instagram.com/bakifood.vn',
    email: 'bakerbakingfood@gmail.com'
  };
  var CATS = [
    { id: 'set-qua-tet', name: 'BST Set quà Tết', desc: 'Đại Việt Khai Xuân 2027', img: U + '2026/11/32-768x768.jpg', season: true },
    { id: 'banh-trung-thu', name: 'Bánh Trung Thu', desc: 'Ít đường, nhân hạt dinh dưỡng', img: U + '2026/04/6-1024x682.jpeg', season: true },
    { id: 'banh-quy-keo-healthy', name: 'Bánh quy & kẹo healthy', desc: 'Ít ngọt, giàu dinh dưỡng', img: U + '2026/06/3-2-768x764.jpg' },
    { id: 'banh-keo-tet', name: 'Bánh kẹo Tết', desc: 'Nougat, mochi, bagel chips', img: U + '2026/02/12-1024x682.jpg' },
    { id: 'hat-tra', name: 'Hạt dinh dưỡng & trà', desc: 'Nho khô, táo đỏ, hạt điều, trà hoa', img: U + '2026/06/9-2-300x300.jpg' }
  ];
  // [id, tên ngắn, quy cách/phụ đề, ảnh, danh mục[], nổi bật]
  var S = 'Anh-chup-Man-hinh-2026-07-';
  var raw = [
    ['banh-tao-do-me-den-oc-cho-240g', 'Bánh Táo Đỏ Mè Đen Óc Chó', 'Hộp 240g · Ít ngọt', '2026/06/3-2-600x597.jpg', ['banh-quy-keo-healthy'], 1],
    ['banh-bong-lan-mochi-trung-chay', 'Bánh Bông Lan Mochi Trứng Chảy', 'Mềm mịn, nhân chảy', '2026/06/z7383722736026_17a61a9eac85cce0011e12f50a36f9d2-1-600x600.jpg', ['banh-quy-keo-healthy'], 1],
    ['thanh-rong-bien', 'Thanh Rong Biển Kẹp Hạt', 'Snack dinh dưỡng giòn ngon', '2026/06/5-2-300x300.jpg', ['banh-quy-keo-healthy'], 1],
    ['bagel-chips-bo-toi-gion-tan', 'Bagel Chips Bơ Tỏi Giòn Tan', 'Healthy snack', '2026/05/15.5-3-300x300.png', ['banh-quy-keo-healthy'], 1],
    ['banh-healthy-biscotti-mix-vi', 'Bánh Healthy Biscotti Mix Vị', 'Eat clean', '', ['banh-quy-keo-healthy'], 0],
    ['bo-dau-phong', 'Bơ Đậu Phộng', 'Béo thơm tự nhiên', '2026/06/9-2-300x300.jpg', ['banh-quy-keo-healthy', 'hat-tra'], 0],
    ['banh-trung-thu-healthy-it-duong', 'Bánh Trung Thu Healthy Ít Đường', 'Hạt dinh dưỡng cao cấp', '2026/04/6-300x300.jpeg', ['banh-trung-thu'], 1],
    ['banh-trung-thu-300g', 'Bánh Trung Thu 300g', 'Vị ngon thanh tao', '2026/04/703479604_880458278405605_4839633971785807120_n-300x300.jpg', ['banh-trung-thu'], 0],
    ['combo-6-banh-trung-thu-75g', 'Combo 6 Bánh Trung Thu 75g', 'Hộp 6 bánh', '2026/07/19-600x600.jpg', ['banh-trung-thu'], 0],
    ['banh-deo-dau-xanh-trung-muoi', 'Bánh dẻo Đậu Xanh Trứng Muối', 'Bánh dẻo', '2026/07/' + S + '27-luc-17.40.01-300x300.png', ['banh-trung-thu'], 0],
    ['banh-deo-dau-xanh-trung-muoi-hoang-kim-320g', 'Bánh dẻo Đậu Xanh Trứng Muối Hoàng Kim', '320g', '2026/07/23-300x300.jpg', ['banh-trung-thu'], 0],
    ['banh-deo-khoai-mon-mochi', 'Bánh dẻo Khoai Môn Mochi Chà Bông Trứng Muối', 'Bánh dẻo', '2026/07/' + S + '28-luc-10.33.59-300x300.png', ['banh-trung-thu'], 0],
    ['banh-deo-tra-xanh-hat-dieu', 'Bánh dẻo Trà Xanh Hạt Điều', 'Bánh dẻo', '2026/07/' + S + '27-luc-17.36.06-300x300.png', ['banh-trung-thu'], 0],
    ['banh-trung-thu-bac-xiu-latte', 'Bánh trung thu Bạc Xỉu Latte', 'Bánh nướng', '2026/07/' + S + '27-luc-16.52.06-300x300.png', ['banh-trung-thu'], 0],
    ['banh-trung-thu-cam-vi-chay-ngu-hat', 'Bánh trung thu Cẩm Vị Chay Ngũ Hạt', 'Bánh nướng', '2026/07/' + S + '27-luc-17.21.39-300x300.png', ['banh-trung-thu'], 0],
    ['banh-trung-thu-dua-luoi-cam-vang', 'Bánh trung thu Dưa Lưới Cam Vàng', 'Bánh nướng', '2026/07/' + S + '28-luc-09.23.29-300x300.png', ['banh-trung-thu'], 0],
    ['banh-trung-thu-hat-sen-tao-do', 'Bánh trung thu Hạt Sen Táo Đỏ', 'Bánh nướng', '2026/07/' + S + '28-luc-09.09.43-300x300.png', ['banh-trung-thu'], 0],
    ['banh-trung-thu-khoai-mon-mochi', 'Bánh trung thu Khoai Môn Mochi Chà Bông Trứng Muối', 'Bánh nướng', '2026/07/' + S + '27-luc-16.46.59-300x300.png', ['banh-trung-thu'], 0],
    ['banh-trung-thu-socola-luu-sa-macca', 'Bánh trung thu Socola Lưu Sa Macca', 'Bánh nướng', '', ['banh-trung-thu'], 0],
    ['banh-trung-thu-sau-rieng-luu-sa', 'Bánh trung thu Sầu Riêng Lưu Sa Hạnh Nhân', 'Bánh nướng', '2026/07/' + S + '27-luc-15.59.25-300x300.png', ['banh-trung-thu'], 0],
    ['banh-trung-thu-thap-cam-dac-biet', 'Bánh trung thu Thập Cẩm Đặc Biệt', 'Bánh nướng', '2026/07/' + S + '28-luc-09.29.46-300x300.png', ['banh-trung-thu'], 0],
    ['banh-trung-thu-tra-xanh-luu-sa', 'Bánh trung thu Trà Xanh Lưu Sa Hạt Điều', 'Bánh nướng', '2026/07/' + S + '27-luc-17.29.00-300x300.png', ['banh-trung-thu'], 0],
    ['banh-trung-thu-tuyet-nuong-ba-tuoc', 'Bánh trung thu Tuyết Nướng Bá Tước Hạt Dẻ Cười', 'Bánh nướng', '2026/07/' + S + '27-luc-17.13.57-300x300.png', ['banh-trung-thu'], 0],
    ['banh-trung-thu-dau-xanh-hoang-kim', 'Bánh trung thu Đậu Xanh Trứng Muối Hoàng Kim', 'Bánh nướng', '2026/07/' + S + '27-luc-16.07.34-300x300.png', ['banh-trung-thu'], 0],
    ['set-qua-tet-khai-gio-loc-vang', 'Set Quà Tết Khai Giỏ Lộc Vàng', 'Giỏ quà mây', '2026/11/32-300x300.jpg', ['set-qua-tet'], 1],
    ['set-qua-tet-khai-xuan-cat-tuong', 'Set Quà Tết Khai Xuân Cát Tường', 'Hộp quà Tết', '2026/11/34-300x300.jpg', ['set-qua-tet'], 0],
    ['set-qua-tet-khai-bao-danh-gia', 'Set Quà Tết Khai Bảo Danh Gia', 'Hộp quà Tết', '2026/11/9-300x300.jpg', ['set-qua-tet'], 0],
    ['set-qua-tet-khai-dieu-hoang-kim', 'Set Quà Tết Khai Diệu Hoàng Kim', 'Hộp quà Tết', '2026/11/11-300x300.jpg', ['set-qua-tet'], 0],
    ['set-qua-tet-khai-duong-minh-nguyet', 'Set Quà Tết Khai Dương Minh Nguyệt', 'Hộp quà Tết', '2026/11/25-300x300.jpg', ['set-qua-tet'], 0],
    ['set-qua-tet-khai-duong-tan-loc', 'Set Quà Tết Khai Dương Tấn Lộc', 'Hộp quà Tết', '2026/11/13-300x300.jpg', ['set-qua-tet'], 0],
    ['set-qua-tet-khai-hoa-phu-quy', 'Set Quà Tết Khai Hoa Phú Quý', 'Hộp quà Tết', '2026/11/49-300x300.jpg', ['set-qua-tet'], 0],
    ['set-qua-tet-khai-hoi-vinh-quy', 'Set Quà Tết Khai Hội Vinh Quy', 'Hộp quà Tết', '2026/11/5-300x300.jpg', ['set-qua-tet'], 0],
    ['set-qua-tet-khai-long-tu-van', 'Set Quà Tết Khai Long Tụ Vận', 'Hộp quà Tết', '2026/11/24-300x300.jpg', ['set-qua-tet'], 0],
    ['set-qua-tet-khai-ngoc-cat-vuong', 'Set Quà Tết Khai Ngọc Cát Vượng', 'Hộp quà Tết', '2026/11/39-300x300.jpg', ['set-qua-tet'], 0],
    ['set-qua-tet-khai-phuc-duong-thinh', 'Set Quà Tết Khai Phúc Dương Thịnh', 'Hộp quà Tết', '', ['set-qua-tet'], 0],
    ['set-qua-tet-khai-song-phuong-vu', 'Set Quà Tết Khai Song Phượng Vũ', 'Hộp quà Tết', '2026/11/26-300x300.jpg', ['set-qua-tet'], 0],
    ['set-qua-tet-khai-sac-ngoc-xuan', 'Set Quà Tết Khai Sắc Ngọc Xuân', 'Hộp quà Tết', '2026/11/16-1-300x300.jpg', ['set-qua-tet'], 0],
    ['set-qua-tet-khai-tam-nhu-y', 'Set Quà Tết Khai Tâm Như Ý', 'Hộp quà Tết', '2026/11/17-300x300.jpg', ['set-qua-tet'], 0],
    ['set-qua-tet-khai-van-tinh-hoa', 'Set Quà Tết Khai Vận Tinh Hoa', 'Hộp quà Tết', '2026/11/7-300x300.jpg', ['set-qua-tet'], 0],
    ['bagel-chips-bo-toi', 'Bagel Chips Bơ Tỏi', 'Baki Foods', '2026/12/8-300x300.jpg', ['banh-keo-tet'], 0],
    ['bagel-chips-pho-mai', 'Bagel Chips Phô Mai', 'Baki Foods', '2026/12/6-300x300.jpg', ['banh-keo-tet'], 0],
    ['bagel-chips-rong-bien', 'Bagel Chips Rong Biển', 'Baki Foods', '2026/12/7-300x300.jpg', ['banh-keo-tet'], 0],
    ['banh-bong-lan-mochi-chocolate', 'Bánh Bông Lan Mochi Chocolate', 'Baki Foods', '2026/12/13-1-300x300.jpg', ['banh-keo-tet'], 0],
    ['banh-bong-lan-mochi-trung-muoi', 'Bánh Bông Lan Mochi Trứng Muối', 'Baki Foods', '2026/12/12-300x300.jpg', ['banh-keo-tet'], 0],
    ['banh-cookies-bo-hat-dieu', 'Bánh Cookies Bơ Hạt Điều', 'Baki Foods', '2026/12/9-300x300.jpg', ['banh-keo-tet'], 0],
    ['keo-nougat-matcha-latte', 'Kẹo Nougat Matcha Latte', 'Baki Foods', '2026/12/22-300x300.jpg', ['banh-keo-tet'], 1],
    ['keo-nougat-cam-vang', 'Kẹo Nougat Cam Vàng', 'Baki Foods', '2026/12/14-300x300.jpg', ['banh-keo-tet'], 0],
    ['keo-nougat-viet-quat-kem-sua', 'Kẹo Nougat Việt Quất Kem Sữa', 'Baki Foods', '2026/12/18-300x300.jpg', ['banh-keo-tet'], 0],
    ['keo-sua-tao-do', 'Kẹo Sữa Táo Đỏ', 'Baki Foods', '', ['banh-keo-tet'], 0],
    ['keo-sua-xoai-deo', 'Kẹo Sữa Xoài Dẻo', 'Baki Foods', '2026/12/15-300x300.jpg', ['banh-keo-tet'], 0],
    ['keo-tra-xanh-nho-deo', 'Kẹo Trà Xanh Nho Dẻo', 'Baki Foods', '2026/12/21-300x300.jpg', ['banh-keo-tet'], 0],
    ['tao-do-kep-sua-hat-dieu', 'Táo Đỏ Kẹp Sữa Hạt Điều', 'Baki Foods', '2026/12/11-1-300x300.jpg', ['banh-keo-tet'], 0],
    ['tao-do-phu-socola-dua', 'Táo Đỏ Phủ Socola Dừa', 'Baki Foods', '2026/12/16-1-300x300.jpg', ['banh-keo-tet'], 1],
    ['xoai-say-phu-socola-hat-dieu', 'Xoài Sấy Phủ Socola Hạt Điều', 'Baki Foods', '2026/12/20-1-300x300.jpg', ['banh-keo-tet'], 0]
  ];
  var SEASON = { 'banh-trung-thu': 1, 'set-qua-tet': 1 };
  var PRODUCTS = raw.map(function (r) {
    return {
      id: r[0], name: r[1], sub: r[2], img: r[3] ? U + r[3] : '', cats: r[4], featured: !!r[5],
      seasonal: r[4].some(function (c) { return SEASON[c]; })
    };
  });
  var PARTNERS = [
    '2025/12/Asset-9-300x97.png', '2025/12/Asset-11-300x100.png', '2025/12/Asset-12-300x145.png',
    '2025/12/Asset-15-300x93.png', '2025/12/Asset-17-300x68.png', '2025/12/VTVcab_logo_2023_2.svg-300x76.png',
    '2025/12/nhanh_vn_logo_v2_20230601094323-300x84.png', '2025/12/velasboost-300x130.png',
    '2025/12/z6739183129064_a2d501e680b17f5df0b9abf2379dd86b-300x98.jpg', '2025/12/Logo-Petalz-Ngang-300x300.png',
    '2025/12/Asset-14-150x150.png', '2025/12/Asset-20-150x150.png', '2025/12/Asset-25-150x150.png', '2025/12/Asset-29-150x150.png'
  ].map(function (p) { return U + p; });
  window.BAKI = { U: U, CONTACT: CONTACT, CATS: CATS, PRODUCTS: PRODUCTS, PARTNERS: PARTNERS };
})();
