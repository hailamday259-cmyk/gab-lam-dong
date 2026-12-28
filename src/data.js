/* TOÀN BỘ DỮ LIỆU MẪU. Đổi tỉnh: sửa file này rồi chạy lại build.py. */
const PROVINCE = "Lâm Đồng";

const AREAS = [
  { id: "dalat", name: "Đà Lạt", note: "Cao nguyên hoa và sương", art: "flower" },
  { id: "baoloc", name: "Bảo Lộc", note: "Xứ trà, tơ lụa", art: "tea" },
  { id: "ductrong", name: "Đức Trọng", note: "Thác nước và làng nghề", art: "waterfall" },
  { id: "muine", name: "Phan Thiết – Mũi Né", note: "Biển, cát và gió", art: "kite" },
  { id: "gianghia", name: "Gia Nghĩa", note: "Miền đất núi lửa", art: "cave" }
];

const CATS = [
  { id: "thiennhien", name: "Thiên nhiên", icon: "⛰️" },
  { id: "nongnghiep", name: "Nông nghiệp – OCOP", icon: "🌱" },
  { id: "amthuc", name: "Ẩm thực", icon: "☕" },
  { id: "vanhoa", name: "Văn hóa – Lễ hội", icon: "🥁" },
  { id: "congtrinh", name: "Công trình", icon: "🏛️" },
  { id: "nghethuat", name: "Con người – Nghệ thuật", icon: "🎨" }
];

// offer = sản phẩm/vé gắn với kỷ lục, là thứ được bỏ vào Giỏ Kỷ Lục
const RECORDS = [
  { id: "r1", area: "baoloc", cat: "nongnghiep", art: "tea", year: 2025, level: "Cấp Việt Nam", measure: "1.200 ha", measureLabel: "liền dải",
    title: "Đồi chè canh tác liền dải rộng nhất", holder: "HTX Trà Cao Nguyên (mẫu)",
    story: "Những luống chè nối nhau qua nhiều quả đồi, do các hộ liên kết cùng canh tác theo một quy trình. Buổi sớm có sương phủ, là lúc đẹp nhất để xem toàn cảnh.",
    offer: { type: "Đặc sản", name: "Hộp trà Ô Long Đồi Kỷ Lục 250g", price: 280000 } },
  { id: "r2", area: "dalat", cat: "thiennhien", art: "flower", year: 2024, level: "Cấp Việt Nam", measure: "15.000 m²", measureLabel: "diện tích hoa",
    title: "Thảm hoa cẩm tú cầu lớn nhất", holder: "Làng hoa Sương Mai (mẫu)",
    story: "Cẩm tú cầu được trồng theo dải màu từ trắng, xanh đến tím. Hoa nở rộ nhất vào mùa mưa.",
    offer: { type: "Vé tham quan", name: "Vé vào vườn hoa Kỷ Lục", price: 90000 } },
  { id: "r3", area: "dalat", cat: "amthuc", art: "coffee", year: 2025, level: "Cấp Tỉnh", measure: "3.000 lít", measureLabel: "một mẻ pha",
    title: "Phin cà phê Arabica khổng lồ", holder: "Hội Cà phê Cầu Đất (mẫu)",
    story: "Chiếc phin cao hơn đầu người pha một mẻ cà phê mời khách trong ngày hội. Hạt Arabica được rang tại chỗ.",
    offer: { type: "Đặc sản", name: "Cà phê Arabica rang mộc 500g", price: 220000 } },
  { id: "r4", area: "dalat", cat: "vanhoa", art: "gong", year: 2023, level: "Cấp Việt Nam", measure: "500", measureLabel: "nghệ nhân",
    title: "Màn hòa tấu cồng chiêng đông nghệ nhân nhất", holder: "Đội cồng chiêng Lang Biang (mẫu)",
    story: "Nghệ nhân nhiều buôn làng cùng diễn tấu quanh ngọn lửa lớn. Khách có thể ngồi quanh và học vài nhịp chiêng.",
    offer: { type: "Vé tham quan", name: "Vé đêm cồng chiêng và rượu cần", price: 180000 } },
  { id: "r5", area: "gianghia", cat: "thiennhien", art: "cave", year: 2022, level: "Cấp Đông Nam Á", measure: "10 km", measureLabel: "tuyến khảo sát",
    title: "Tuyến hang động núi lửa dài nhất", holder: "Ban quản lý Công viên địa chất (mẫu)",
    story: "Dòng dung nham nguội để lại những vòm hang rộng dưới tán rừng. Đoàn tham quan đi cùng hướng dẫn viên địa chất.",
    offer: { type: "Vé tham quan", name: "Vé khám phá hang có hướng dẫn", price: 250000 } },
  { id: "r6", area: "muine", cat: "vanhoa", art: "kite", year: 2025, level: "Cấp Việt Nam", measure: "1.000", measureLabel: "cánh diều",
    title: "Lễ hội nhiều diều cùng bay trên đồi cát nhất", holder: "CLB Diều Biển Xanh (mẫu)",
    story: "Diều đủ hình dáng cùng cất cánh lúc chiều gió mạnh. Du khách được hướng dẫn tự làm và thả diều.",
    offer: { type: "Workshop", name: "Workshop làm diều tre", price: 150000 } },
  { id: "r7", area: "muine", cat: "amthuc", art: "barrel", year: 2024, level: "Cấp Việt Nam", measure: "20 tấn", measureLabel: "sức chứa",
    title: "Thùng gỗ ủ nước mắm truyền thống lớn nhất", holder: "Làng nghề Biển Phan (mẫu)",
    story: "Thùng ghép từ gỗ và niềng mây, ủ cá cơm với muối biển trong nhiều tháng. Nghệ nhân giới thiệu từng công đoạn.",
    offer: { type: "Đặc sản", name: "Bộ 3 chai nước mắm nhĩ", price: 195000 } },
  { id: "r8", area: "baoloc", cat: "nghethuat", art: "mosaic", year: 2025, level: "Cấp Việt Nam", measure: "64 m²", measureLabel: "kích thước tranh",
    title: "Bức tranh ghép từ hạt cà phê lớn nhất", holder: "Nghệ nhân Nguyễn Văn A (mẫu)",
    story: "Hạt cà phê rang ở nhiều mức độ tạo thành các sắc nâu khác nhau. Tranh vẽ toàn cảnh cao nguyên.",
    offer: { type: "Quà lưu niệm", name: "Tranh hạt cà phê mini 20×30", price: 350000 } },
  { id: "r9", area: "ductrong", cat: "congtrinh", art: "longhouse", year: 2023, level: "Cấp Tỉnh", measure: "100 m", measureLabel: "chiều dài",
    title: "Nhà dài truyền thống dài nhất", holder: "Buôn văn hóa K’Ho (mẫu)",
    story: "Nhà dựng bằng gỗ, tre và mái tranh theo lối cổ truyền. Bên trong trưng bày khung dệt và vật dụng sinh hoạt.",
    offer: { type: "Quà lưu niệm", name: "Khăn thổ cẩm dệt tay", price: 240000 } }
];

const TOURS = [
  { id: "t1", area: "dalat", len: "1 ngày", art: "flower", price: 690000, records: ["r2", "r3", "r4"], title: "Một ngày chạm 3 kỷ lục Đà Lạt",
    plan: [["07:30", "Đón khách tại trung tâm Đà Lạt"], ["09:00", "Vườn cẩm tú cầu kỷ lục"], ["11:30", "Ăn trưa đặc sản"], ["14:00", "Thử pha cà phê bên phin khổng lồ"], ["18:00", "Đêm cồng chiêng Lang Biang"]] },
  { id: "t2", area: "baoloc", len: "1 ngày", art: "tea", price: 750000, records: ["r1", "r8"], title: "Hương trà và tranh hạt cà phê Bảo Lộc",
    plan: [["07:00", "Săn sương trên đồi chè"], ["09:30", "Hái và sao trà cùng nông hộ"], ["13:30", "Xem tranh ghép hạt cà phê"], ["15:00", "Tự làm tranh mini"]] },
  { id: "t3", area: "muine", len: "2N1Đ", art: "kite", price: 1890000, records: ["r6", "r7"], title: "Gió biển: diều và làng nước mắm",
    plan: [["Ngày 1 · 09:00", "Tham quan làng nghề và thùng ủ kỷ lục"], ["Ngày 1 · 15:30", "Làm diều và thả trên đồi cát"], ["Ngày 2 · 06:00", "Đón bình minh, chợ cá"], ["Ngày 2 · 11:00", "Trở về"]] },
  { id: "t4", area: "gianghia", len: "2N1Đ", art: "cave", price: 2150000, records: ["r5"], title: "Thám hiểm lòng núi lửa Gia Nghĩa",
    plan: [["Ngày 1 · 08:00", "Phổ biến an toàn, nhận thiết bị"], ["Ngày 1 · 09:30", "Đi tuyến hang cùng chuyên gia địa chất"], ["Ngày 1 · 18:00", "Cắm trại"], ["Ngày 2 · 08:00", "Thác và rừng ven hang"]] },
  { id: "t5", area: "ductrong", len: "Nửa ngày", art: "longhouse", price: 390000, records: ["r9"], title: "Nửa ngày ở nhà dài K’Ho",
    plan: [["08:00", "Đón khách"], ["09:00", "Tham quan nhà dài kỷ lục"], ["10:00", "Học dệt thổ cẩm"], ["11:30", "Cơm lam, gà nướng"]] }
];

const COMBOS = [
  { id: "c1", tier: "Giỏ Đà Lạt", name: "3 kỷ lục phố núi", price: 450000, label: "450.000 ₫", summary: "Vé vườn hoa, đêm cồng chiêng và cà phê mang về.", records: ["r2", "r3", "r4"] },
  { id: "c2", tier: "Giỏ Đặc sản", name: "Quà kỷ lục mang về", price: 620000, label: "620.000 ₫", summary: "Trà, cà phê và nước mắm từ ba đơn vị giữ kỷ lục.", records: ["r1", "r3", "r7"], hot: true },
  { id: "c3", tier: "Giỏ Di sản", name: "Chạm vào bản làng", price: 560000, label: "560.000 ₫", summary: "Cồng chiêng, khăn thổ cẩm và workshop làm diều.", records: ["r4", "r9", "r6"] },
  { id: "c4", tier: "Giỏ Trọn tỉnh", name: "Hộ chiếu 9 kỷ lục", price: 1690000, label: "1.690.000 ₫", summary: "Đủ vé, đặc sản và quà của cả 9 kỷ lục.", records: RECORDS.map(r => r.id) }
];

const PARTNERS = [
  { tier: "Chủ thể kỷ lục", name: "Đăng ký hồ sơ", summary: "Cá nhân, làng nghề, HTX có thành tựu muốn được thẩm định.", perks: ["Hướng dẫn lập hồ sơ", "Trang giới thiệu riêng", "Gắn sản phẩm vào Giỏ Kỷ Lục"] },
  { tier: "Lữ hành & lưu trú", name: "Đưa khách đến", summary: "Đơn vị tour, khách sạn, homestay trong và ngoài tỉnh.", perks: ["Bán tour kỷ lục", "Bộ tư liệu thuyết minh", "Hiển thị theo khu vực"] },
  { tier: "Doanh nghiệp đồng hành", name: "Tài trợ & quà tặng", summary: "Doanh nghiệp muốn gắn thương hiệu với niềm tự hào địa phương.", perks: ["Quà tặng theo bộ kỷ lục", "Đồng tổ chức ngày hội", "Gắn tên trên hành trình"] }
];

const ARTICLES = [
  { art: "tea", tag: "Lịch trình", title: "48 giờ theo dấu kỷ lục: Đà Lạt – Bảo Lộc", text: "Sáng săn sương đồi chè, tối nghe cồng chiêng." },
  { art: "kite", tag: "Mùa đẹp", title: "Đi mùa nào để gặp đúng kỷ lục?", text: "Mùa gió cho diều, mùa mưa cho cẩm tú cầu." },
  { art: "barrel", tag: "Mua sắm", title: "Chọn đặc sản từ đơn vị giữ kỷ lục", text: "Cách đọc nhãn, hạn dùng và đóng gói mang lên máy bay." }
];

/* Ảnh thật trong docs/img/, nguồn và giấy phép ở src/credits.json */
const art = kind => `img/${kind}.jpg`;
