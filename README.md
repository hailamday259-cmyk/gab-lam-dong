# GAB Kỷ Lục Lâm Đồng — bản dựng mẫu (style design-gab-heritage)

Mở `docs/index.html` (GitHub Pages phát hành từ thư mục `docs/`) bằng trình duyệt. `docs/index.html` là bản mẫu mới: liên kết kỷ lục tỉnh với Kỷ lục gia, có Phòng 3D. File này dựng riêng, `build.py` không ghi đè. `build.py` chỉ dựng các trang còn lại: Tour trải nghiệm, Khám phá kỷ lục GAB, Nguồn ảnh.

- Sửa dữ liệu (kỷ lục, tour, giỏ, đối tác): `src/data.js`, rồi chạy `python3 build.py`.
- Đổi tỉnh: ngoài `src/data.js`, sửa các câu chữ có tên tỉnh trong `build.py` và khóa giỏ hàng trong `src/app.js`.

## Trước khi đưa lên mạng
- Toàn bộ kỷ lục, đơn vị, số liệu, giá, lịch trình, FAQ là dữ liệu minh họa. Thay bằng hồ sơ đã duyệt rồi mới bỏ dải "BẢN DỰNG MẪU".
- Ảnh trong `docs/img/` là ảnh minh họa từ Wikimedia Commons (nhiều ảnh chụp ngoài Lâm Đồng). Thay bằng ảnh thật của từng kỷ lục. Giữ trang nguồn ảnh và `src/credits.json` khi còn dùng.
- Nút đặt giỏ và gửi kết nối chưa nối máy chủ.
