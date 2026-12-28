# GAB Kỷ Lục Lâm Đồng — bản dựng mẫu (style design-gab-heritage)

Mở `docs/index.html` (GitHub Pages phát hành từ thư mục `docs/`) bằng trình duyệt. Ba trang: Trang chủ, Tour trải nghiệm, Khám phá kỷ lục GAB.

- Sửa dữ liệu (kỷ lục, tour, giỏ, đối tác): `src/data.js`, rồi chạy `python3 build.py`.
- Đổi tỉnh: ngoài `src/data.js`, sửa các câu chữ có tên tỉnh trong `build.py` và khóa giỏ hàng trong `src/app.js`.

## Trước khi đưa lên mạng
- Toàn bộ kỷ lục, đơn vị, số liệu, giá, lịch trình, FAQ là dữ liệu minh họa. Thay bằng hồ sơ đã duyệt rồi mới bỏ dải "BẢN DỰNG MẪU".
- Ảnh trong `docs/img/` là ảnh minh họa từ Wikimedia Commons (nhiều ảnh chụp ngoài Lâm Đồng). Thay bằng ảnh thật của từng kỷ lục. Giữ trang nguồn ảnh và `src/credits.json` khi còn dùng.
- Nút đặt giỏ và gửi kết nối chưa nối máy chủ.
