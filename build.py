"""Ghép CSS + dữ liệu + JS vào từng trang: python3 build.py -> thư mục docs/ (mỗi file chạy độc lập)."""
import json
from pathlib import Path

ROOT = Path(__file__).parent
SRC, DIST = ROOT / "src", ROOT / "docs"
read = lambda name: (SRC / name).read_text(encoding="utf-8")
NAV = [("index.html", "TRANG CHỦ"), ("tour-trai-nghiem.html", "TOUR TRẢI NGHIỆM"), ("kham-pha.html", "KHÁM PHÁ KỶ LỤC GAB")]


def page(file, title, body):
    current = ' class="active" aria-current="page"'
    nav = "".join(f'<a href="{f}"{current if f == file else ""}>{t}</a>' for f, t in NAV)
    links = "".join(f'<li><a href="{f}">{t.capitalize().replace("gab", "GAB")}</a></li>' for f, t in NAV)
    return f"""<!DOCTYPE html>
<html lang="vi">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<meta name="robots" content="noindex">
<title>{title} — GAB Kỷ Lục Lâm Đồng (bản mẫu)</title>
<link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600;700;800;900&display=swap" rel="stylesheet">
<style>
{read("theme.css")}
{read("pages.css")}
</style>
</head>
<body>
<canvas id="gold-canvas"></canvas>
<div class="demo-strip">BẢN DỰNG MẪU — kỷ lục, đơn vị, số liệu và giá đều là dữ liệu minh họa, chưa được xác lập. Ảnh chỉ để minh họa, <a href="nguon-anh.html">xem nguồn ảnh</a>.</div>
<header class="header"><div class="header-inner">
  <a class="brand" href="index.html">
    <img class="gab-logo" alt="" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 40 40'%3E%3Crect width='40' height='40' rx='10' fill='%23e5be57'/%3E%3Ctext x='20' y='25' font-family='sans-serif' font-size='13' font-weight='bold' text-anchor='middle' fill='%23070d19'%3EGAB%3C/text%3E%3C/svg%3E">
    <div><div class="header-brand-title">GAB KỶ LỤC</div><div class="header-brand-subtitle">Tỉnh Lâm Đồng</div></div>
  </a>
  <nav class="nav" id="primary-nav" aria-label="Điều hướng chính">{nav}</nav>
  <div class="header-actions">
    <button class="btn btn-gold" id="cart-trigger" data-action="open-cart" aria-label="Mở Giỏ Kỷ Lục"><span class="cart-label">Giỏ Kỷ Lục</span><span class="cart-pill" id="cart-count">0</span></button>
    <button class="menu-toggle" id="menu-toggle" type="button" data-action="menu" aria-label="Mở menu" aria-controls="primary-nav" aria-expanded="false"><span></span><span></span><span></span></button>
  </div>
</div></header>

<main class="container" id="top">
{body}
</main>

<footer class="footer">
  <div class="footer-inner">
    <div><div class="header-brand-title">GAB KỶ LỤC LÂM ĐỒNG</div><p class="footer-note">Kể câu chuyện kỷ lục của địa phương, rồi kết nối người xem với trải nghiệm và sản phẩm.</p></div>
    <div><div class="footer-title">Trang</div><ul class="footer-links">{links}</ul></div>
    <div><div class="footer-title">Hệ sinh thái</div><ul class="footer-links"><li><a href="https://stephensouth13.github.io/gab-trading/index.html" target="_blank" rel="noopener">Cộng đồng Kỷ lục gia ↗</a></li><li><a href="https://stephensouth13.github.io/gab-trading/trading.html" target="_blank" rel="noopener">GAB Trading ↗</a></li></ul></div>
    <div><div class="footer-title">Xác thực</div><p class="footer-note">Chỉ công bố kỷ lục sau khi có nguồn và minh chứng được duyệt.</p></div>
  </div>
  <div class="footer-bottom"><span>© 2026 GAB · Bản mẫu.</span><span><a href="nguon-anh.html">Nguồn ảnh &amp; giấy phép</a></span></div>
</footer>

<div class="backdrop" id="backdrop" data-action="close-cart"></div>
<aside class="drawer" id="drawer" aria-label="Giỏ Kỷ Lục">
  <div class="drawer-head"><h3 class="drawer-title">Giỏ Kỷ Lục</h3><button class="btn" data-action="close-cart">Đóng</button></div>
  <div id="cart-progress"></div>
  <div class="drawer-items" id="drawer-items"></div>
  <div class="drawer-foot">
    <div class="drawer-total-row"><span>Tạm tính</span><span class="drawer-total" id="drawer-total">0 ₫</span></div>
    <button class="btn btn-blue btn-block" data-action="checkout">Gửi yêu cầu đặt giỏ</button>
    <p class="drawer-note">Bản demo: đơn chưa được gửi đi đâu.</p>
  </div>
</aside>
<div class="modal" id="modal" role="dialog" aria-modal="true"><div class="modal-card" id="modal-card"></div></div>
<div class="toast" id="toast" role="status"></div>
<script>
{read("data.js")}
{read("app.js")}
</script>
</body>
</html>
"""


def head(title, text="", eyebrow="", link=""):
    return (f'<div class="sec-header"><div>{f"<div class=eyebrow>{eyebrow}</div>" if eyebrow else ""}<h2>{title}</h2>'
            f'{f"<p>{text}</p>" if text else ""}</div>{link}</div>')


more = lambda href, text: f'<a class="more" href="{href}">{text} →</a>'
divider = lambda text: f'<div class="divider">{text}</div>'
combos = (f'<section class="block" id="combo">{head("Giỏ Kỷ Lục Lâm Đồng", "Vé, đặc sản và quà gắn với từng kỷ lục. Chọn lẻ hoặc theo bộ.", "Mua sắm")}'
          '<div class="pkg-grid" id="combo-grid"></div></section>')
partners = (f'<section class="block" id="ket-noi">{head("Cùng làm dày bản đồ kỷ lục", "Ba cách để tham gia cùng địa phương.", "Kết nối")}'
            '<div class="pkg-grid" id="partner-grid"></div></section>')

HOME = f"""
<section class="hero">
  <div>
    <div class="eyebrow">Bản đồ kỷ lục địa phương</div>
    <h1>Lâm Đồng, miền đất của <span>những kỷ lục</span></h1>
    <p class="hero-desc">Từ đồi chè Bảo Lộc, hang núi lửa Gia Nghĩa đến đồi cát Mũi Né: tìm hiểu ai đã làm nên điều nhất của tỉnh, ở đâu và bằng cách nào.</p>
    <div class="metrics">
      <div class="metric"><div class="metric-num">9</div><div class="metric-lbl">Kỷ lục (mẫu)</div></div>
      <div class="metric"><div class="metric-num">5</div><div class="metric-lbl">Khu vực</div></div>
      <div class="metric"><div class="metric-num">6</div><div class="metric-lbl">Lĩnh vực</div></div>
    </div>
    <div class="hero-actions"><a class="btn btn-gold" href="#ky-luc">Xem kỷ lục của tỉnh</a><a class="btn btn-blue" href="tour-trai-nghiem.html">Đi tour trải nghiệm</a></div>
  </div>
  <div class="artist-frame" id="artist-card">
    <img data-art="tea" alt="Minh họa đồi chè">
    <div class="artist-sub">Kỷ lục tiêu biểu</div>
    <div class="artist-title">Đồi chè liền dải rộng nhất</div>
    <div class="artist-loc">Bảo Lộc · 1.200 ha (mẫu)</div>
    <p><button class="btn" data-action="record" data-id="r1">Đọc hồ sơ</button></p>
  </div>
</section>

<section class="block" id="ky-luc">
  {head("Kỷ lục của Lâm Đồng", "Lọc theo lĩnh vực, bấm vào ảnh để đọc hồ sơ.", "", more("kham-pha.html", "Khám phá tất cả"))}
  <div class="filter-bar"><div class="chips" id="chips-cat"></div><input class="search-input" id="search" placeholder="Tìm kỷ lục, địa danh..." aria-label="Tìm kỷ lục"></div>
  <div class="gallery-grid" id="record-grid"></div>
</section>

<section class="block">{head("Kỷ lục theo khu vực", "Chọn nơi bạn sắp đến.")}<div class="area-grid" id="area-grid"></div></section>
<section class="block">{head("Dòng thời gian xác lập", "Các mốc theo năm (dữ liệu mẫu).")}<div class="timeline" id="timeline"></div></section>

<section class="gab-profile-section">
  <div class="gab-profile-panel">
    <div class="gab-profile-heading"><div><div class="eyebrow">Hồ sơ tỉnh</div><h2>Một kỷ lục được công nhận thế nào?</h2></div><p>Quy trình gợi ý, cần đơn vị xác lập duyệt trước khi công bố.</p></div>
    <div class="why">
      <div><b>01 · Đề cử</b><p>Chủ thể hoặc địa phương gửi thông tin và tư liệu.</p></div>
      <div><b>02 · Thẩm định</b><p>Đo đếm thực địa, đối chiếu các kỷ lục đã có.</p></div>
      <div><b>03 · Xác lập</b><p>Đơn vị có thẩm quyền cấp chứng nhận.</p></div>
      <div><b>04 · Công bố</b><p>Đưa lên bản đồ kỷ lục kèm nguồn và minh chứng.</p></div>
    </div>
  </div>
</section>

{divider("Trải nghiệm · Mua sắm · Kết nối")}
<section class="block">{head("Tour trải nghiệm nổi bật", "Đến tận nơi, gặp người giữ kỷ lục.", "", more("tour-trai-nghiem.html", "Tất cả tour"))}<div class="gallery-grid" id="tour-grid" data-limit="3"></div></section>
{combos}
{partners}
"""

TOUR = f"""
<section class="hero">
  <div>
    <div class="eyebrow">Tour trải nghiệm</div>
    <h1>Đi để gặp <span>kỷ lục tận mắt</span></h1>
    <p class="hero-desc">Mỗi cung đường được xếp quanh các kỷ lục của Lâm Đồng. Xem trước bạn sẽ gặp gì, rồi mới chọn ngày đi.</p>
    <div class="hero-actions"><a class="btn btn-gold" href="#cung-duong">Xem kỷ lục trên cung đường</a><a class="btn btn-blue" href="#tour">Chọn tour</a></div>
  </div>
  <div class="artist-frame" id="artist-card">
    <img data-art="cave" alt="Minh họa hang núi lửa">
    <div class="artist-sub">Cung nổi bật</div>
    <div class="artist-title">Lòng núi lửa Gia Nghĩa</div>
    <div class="artist-loc">2 ngày 1 đêm</div>
    <p><button class="btn" data-action="tour" data-id="t4">Xem lịch trình</button></p>
  </div>
</section>

<section class="block" id="cung-duong">{head("Kỷ lục trên từng cung đường", "Bấm vào một kỷ lục để đọc hồ sơ trước chuyến đi.")}<div class="route-list" id="route-list"></div></section>

<section class="block" id="tour">
  {head("Chọn tour", "Giá mẫu tính trên một khách.")}
  <div class="filter-bar"><div class="chips" id="chips-len"></div></div>
  <div class="gallery-grid" id="tour-grid"></div>
</section>

<section class="block">
  {head("Cần biết trước khi đi")}
  <div class="faq">
    <details><summary>Nên đi mùa nào?</summary><p>Gợi ý mẫu: tháng 11 đến tháng 3 khô ráo, hợp đi hang và đồi cát; mùa mưa hoa và chè xanh hơn.</p></details>
    <details><summary>Trẻ em và người lớn tuổi có tham gia được không?</summary><p>Các tour vườn hoa, làng nghề đi nhẹ. Tour hang động cần thể lực, sẽ ghi rõ độ tuổi khi mở bán.</p></details>
    <details><summary>Đổi ngày hoặc hủy tour thế nào?</summary><p>Chính sách đổi, hủy cần đơn vị lữ hành xác nhận trước khi nhận đặt chỗ thật.</p></details>
  </div>
</section>

{divider("Mua thêm · Kết nối")}
{combos}
{partners}
"""

EXPLORE = f"""
<section class="hero search-hero">
  <div class="eyebrow">Khám phá kỷ lục GAB</div>
  <h1>Bạn muốn tìm <span>điều nhất</span> nào?</h1>
  <p class="hero-desc">Tìm theo tên kỷ lục, địa danh hoặc người giữ kỷ lục tại Lâm Đồng.</p>
  <form class="search-big" id="search-form"><input class="search-input" id="search" placeholder="Ví dụ: chè, cà phê, Mũi Né..." aria-label="Tìm kỷ lục"><button class="btn btn-gold">Tìm kỷ lục</button></form>
  <div class="tags">
    <a class="chip" href="#all" data-action="pick" data-key="area" data-value="dalat">Đà Lạt</a>
    <a class="chip" href="#all" data-action="pick" data-key="area" data-value="muine">Mũi Né</a>
    <a class="chip" href="#all" data-action="pick" data-key="cat" data-value="amthuc">Ẩm thực</a>
    <a class="chip" href="#all" data-action="pick" data-key="cat" data-value="thiennhien">Thiên nhiên</a>
  </div>
</section>

<section class="block"><div class="cat-icons" id="cat-icons"></div></section>
<section class="block">{head("Mới xác lập", "Vuốt ngang để xem thêm.")}<div class="rail" id="rail"></div></section>
<section class="block">{head("Điểm đến có kỷ lục")}<div class="area-grid" id="area-grid"></div></section>

<section class="block" id="all">
  {head("Tất cả kỷ lục")}
  <div class="listing">
    <aside class="sidebar" aria-label="Bộ lọc"><h4>Lĩnh vực</h4><div class="chips" id="chips-cat"></div><h4>Khu vực</h4><div class="chips" id="chips-area"></div></aside>
    <div>
      <div class="listing-bar"><span id="result-count"></span><select id="sort" aria-label="Sắp xếp"><option value="new">Mới xác lập</option><option value="name">Tên A–Z</option><option value="low">Giá trải nghiệm thấp</option></select></div>
      <div class="gallery-grid" id="record-grid"></div>
    </div>
  </div>
</section>

<section class="block">{head("Cẩm nang khám phá", "Bài viết mẫu.")}<div class="gallery-grid" id="article-grid"></div></section>

{divider("Trải nghiệm · Mua sắm · Kết nối")}
<section class="block">{head("Tour đi cùng kỷ lục", "", "", more("tour-trai-nghiem.html", "Tất cả tour"))}<div class="gallery-grid" id="tour-grid" data-limit="3"></div></section>
{combos}
{partners}
"""

credits = json.loads(read("credits.json"))
CREDITS = ('<section class="block">' + head("Nguồn ảnh và giấy phép", "Ảnh lấy từ Wikimedia Commons, đã thu nhỏ và nén, khi hiển thị có thể bị cắt cho vừa khung. Ảnh giấy phép CC BY-SA sau chỉnh sửa vẫn theo cùng giấy phép. Ảnh chỉ để minh họa, không phải ảnh của các kỷ lục mẫu.")
           + '<div class="gallery-grid">' + "".join(
               f'<article class="art-card"><div class="art-stage still"><img src="img/{c["file"]}.jpg" alt="{c["subject"]}" loading="lazy"></div>'
               f'<div class="art-body"><div><h3 class="art-title">{c["subject"]}</h3><p class="art-spec">Chụp tại: {c["where"]}<br>Tác giả: '
               + (f'<a href="{c["author_url"]}" target="_blank" rel="noopener">{c["author"]}</a>' if "author_url" in c else c["author"])
               + f'<br><a href="{c["source"]}" target="_blank" rel="noopener">Ảnh gốc</a> · <a href="{c["license_url"]}" target="_blank" rel="noopener">{c["license"]}</a></p></div></div></article>'
               for c in credits) + '</div></section>')

DIST.mkdir(exist_ok=True)
# docs/index.html là bản mẫu liên kết Kỷ lục gia + Phòng 3D (file dựng riêng), build này không ghi đè.
for file, title, body in [("nguon-anh.html", "Nguồn ảnh", CREDITS), ("tour-trai-nghiem.html", "Tour trải nghiệm", TOUR), ("kham-pha.html", "Khám phá kỷ lục GAB", EXPLORE)]:
    (DIST / file).write_text(page(file, title, body), encoding="utf-8")
    print("docs/" + file)
