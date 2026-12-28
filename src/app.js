(() => {
  const $ = id => document.getElementById(id);
  const esc = s => String(s ?? "").replace(/[&<>"']/g, m => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]));
  const money = n => new Intl.NumberFormat("vi-VN").format(n) + " ₫";
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const rec = id => RECORDS.find(r => r.id === id);
  const areaName = id => AREAS.find(a => a.id === id)?.name ?? "Nhiều khu vực";
  const catName = id => CATS.find(c => c.id === id).name;
  const norm = s => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/gi, "d").toLowerCase();
  const KEY = "gab_gio_ky_luc_lamdong_v1";
  const NOT_SENT = "Bản demo: chưa kết nối máy chủ, yêu cầu CHƯA được gửi";
  const params = new URLSearchParams(location.search);
  const filter = { cat: params.get("cat") || "", area: params.get("area") || "", q: "", sort: "new", len: "" };
  let cart = [];
  try { cart = JSON.parse(localStorage.getItem(KEY) || "[]"); } catch {}

  function toast(msg) {
    const el = $("toast");
    el.textContent = msg; el.classList.add("show");
    clearTimeout(el._t); el._t = setTimeout(() => el.classList.remove("show"), 2800);
  }

  /* ---------- Giỏ Kỷ Lục ---------- */
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(cart)); } catch {}
    $("cart-count").textContent = cart.reduce((s, x) => s + x.qty, 0);
    renderDrawer();
  }

  function renderDrawer() {
    const chosen = new Set(cart.flatMap(x => x.records));
    $("cart-progress").innerHTML = `
      <div class="progress-label"><span>Hộ chiếu kỷ lục ${esc(PROVINCE)}</span><b>${chosen.size}/${RECORDS.length}</b></div>
      <div class="progress"><i style="width:${chosen.size / RECORDS.length * 100}%"></i></div>`;
    const groups = {};
    cart.forEach(x => (groups[x.area] ||= []).push(x));
    $("drawer-items").innerHTML = cart.length ? Object.entries(groups).map(([area, list]) => `
      <div class="cart-group">📍 ${esc(areaName(area))}</div>
      ${list.map(x => `
        <div class="cart-item">
          <img src="${art(x.art)}" alt="">
          <div>
            <div class="cart-item-title">${esc(x.title)}</div>
            <div class="cart-item-meta">${esc(x.meta)}</div>
            <div class="cart-item-price">${money(x.price)}</div>
          </div>
          <div class="qty">
            <button class="btn" data-action="qty" data-id="${esc(x.id)}" data-d="1" aria-label="Thêm">+</button>
            <span>${x.qty}</span>
            <button class="btn" data-action="qty" data-id="${esc(x.id)}" data-d="-1" aria-label="Bớt">-</button>
          </div>
        </div>`).join("")}`).join("")
      : `<p class="drawer-empty">Giỏ đang trống.<br>Chọn một kỷ lục để bắt đầu hộ chiếu của bạn.</p>`;
    $("drawer-total").textContent = money(cart.reduce((s, x) => s + x.price * x.qty, 0));
  }

  function add(entry, qty, img) {
    if (img && !reduced) {
      const r = img.getBoundingClientRect(), t = $("cart-trigger").getBoundingClientRect(), c = img.cloneNode();
      c.className = "fly-clone";
      c.style.cssText = `left:${r.left}px;top:${r.top}px;width:${r.width}px;height:${r.height}px;`;
      document.body.appendChild(c);
      requestAnimationFrame(() => Object.assign(c.style, { left: t.left + 14 + "px", top: t.top + 8 + "px", width: "34px", height: "34px", opacity: "0.2" }));
      setTimeout(() => c.remove(), 750);
    }
    const ex = cart.find(x => x.id === entry.id);
    if (ex) ex.qty += qty; else cart.push({ ...entry, qty });
    save();
    toast(`Đã thêm vào Giỏ Kỷ Lục: ${entry.title}`);
  }

  const offerEntry = r => ({ id: r.id, title: r.offer.name, meta: `${r.offer.type} · Kỷ lục: ${r.title}`, price: r.offer.price, area: r.area, art: r.art, records: [r.id] });

  /* ---------- Khối hiển thị ---------- */
  const recordCard = r => `
    <article class="art-card">
      <div class="art-stage" data-action="record" data-id="${r.id}">
        <span class="badge-top-left">${esc(r.level)} · mẫu</span>
        <span class="badge-top-right">📍 ${esc(areaName(r.area))}</span>
        <img src="${art(r.art)}" alt="Minh họa: ${esc(r.title)}">
      </div>
      <div class="art-body">
        <div>
          <div class="kicker">${esc(catName(r.cat))}</div>
          <h3 class="art-title">${esc(r.title)}</h3>
          <div class="measure"><b>${esc(r.measure)}</b> ${esc(r.measureLabel)} · xác lập ${r.year}</div>
          <p class="art-spec">${esc(r.holder)}</p>
        </div>
        <div class="art-footer">
          <button class="btn btn-gold" data-action="record" data-id="${r.id}">Xem hồ sơ</button>
          <button class="btn" data-action="add-offer" data-id="${r.id}">+ Giỏ · ${money(r.offer.price)}</button>
        </div>
      </div>
    </article>`;

  const tourCard = t => `
    <article class="art-card">
      <div class="art-stage" data-action="tour" data-id="${t.id}">
        <span class="badge-top-left">${esc(t.len)}</span>
        <span class="badge-top-right">📍 ${esc(areaName(t.area))}</span>
        <img src="${art(t.art)}" alt="Minh họa: ${esc(t.title)}">
      </div>
      <div class="art-body">
        <div>
          <div class="kicker">Ghé ${t.records.length} kỷ lục</div>
          <h3 class="art-title">${esc(t.title)}</h3>
          <ul class="record-list">${t.records.map(id => `<li>🏅 ${esc(rec(id).title)}</li>`).join("")}</ul>
        </div>
        <div class="art-footer">
          <div class="art-price">${money(t.price)}<small>/khách</small></div>
          <button class="btn btn-gold" data-action="tour" data-id="${t.id}">Lịch trình & đặt</button>
        </div>
      </div>
    </article>`;

  function renderRecords() {
    const grid = $("record-grid");
    if (!grid) return;
    let list = RECORDS.filter(r => (!filter.cat || r.cat === filter.cat) && (!filter.area || r.area === filter.area)
      && (!filter.q || norm([r.title, r.holder, r.story, areaName(r.area), catName(r.cat)].join(" ")).includes(norm(filter.q))));
    const by = { new: (a, b) => b.year - a.year, low: (a, b) => a.offer.price - b.offer.price, name: (a, b) => a.title.localeCompare(b.title, "vi") };
    list = [...list].sort(by[filter.sort]);
    grid.innerHTML = list.map(recordCard).join("") || `<p class="empty">Chưa có kỷ lục khớp bộ lọc.</p>`;
    if ($("result-count")) $("result-count").textContent = `${list.length} kỷ lục`;
    markChips();
  }

  function markChips() {
    document.querySelectorAll("[data-filter]").forEach(b => {
      const on = filter[b.dataset.filter] === b.dataset.value;
      b.classList.toggle("active", on); b.setAttribute("aria-pressed", on);
    });
  }

  function renderTours() {
    const grid = $("tour-grid");
    if (!grid) return;
    const limit = Number(grid.dataset.limit || 99);
    grid.innerHTML = TOURS.filter(t => !filter.len || t.len === filter.len).slice(0, limit).map(tourCard).join("");
    markChips();
  }

  function renderStatic() {
    const set = (id, html) => { if ($(id)) $(id).innerHTML = html; };
    const count = (key, v) => RECORDS.filter(r => r[key] === v).length;

    set("chips-cat", [["", "Tất cả"], ...CATS.map(c => [c.id, c.name])].map(([v, n]) => `<button class="chip" data-filter="cat" data-value="${v}">${esc(n)}</button>`).join(""));
    set("chips-area", [["", "Toàn tỉnh"], ...AREAS.map(a => [a.id, a.name])].map(([v, n]) => `<button class="chip" data-filter="area" data-value="${v}">${esc(n)}</button>`).join(""));
    set("chips-len", [["", "Tất cả"], ...["Nửa ngày", "1 ngày", "2N1Đ"].map(x => [x, x])].map(([v, n]) => `<button class="chip" data-filter="len" data-value="${v}">${n}</button>`).join(""));
    set("cat-icons", CATS.map(c => `<a class="cat-icon" href="#all" data-action="pick" data-key="cat" data-value="${c.id}"><span>${c.icon}</span><b>${esc(c.name)}</b><small>${count("cat", c.id)} kỷ lục</small></a>`).join(""));
    set("area-grid", AREAS.map(a => `<a class="area-tile" href="${$("record-grid") && $("cat-icons") ? "#all" : "kham-pha.html?area=" + a.id + "#all"}" ${$("cat-icons") ? `data-action="pick" data-key="area" data-value="${a.id}"` : ""}><img src="${art(a.art)}" alt=""><span><b>${esc(a.name)}</b><small>${esc(a.note)} · ${count("area", a.id)} kỷ lục</small></span></a>`).join(""));
    set("rail", [...RECORDS].sort((a, b) => b.year - a.year).slice(0, 6).map(recordCard).join(""));
    set("timeline", [...new Set(RECORDS.map(r => r.year))].sort().map(y => `<div class="tl-item"><div class="tl-year">${y}</div>${RECORDS.filter(r => r.year === y).map(r => `<button data-action="record" data-id="${r.id}">${esc(r.title)}<small>${esc(areaName(r.area))}</small></button>`).join("")}</div>`).join(""));
    set("route-list", TOURS.map(t => `<div class="route"><div class="route-head"><b>${esc(areaName(t.area))}</b><small>${esc(t.len)}</small></div>${t.records.map(id => `<button data-action="record" data-id="${id}"><strong>${esc(rec(id).measure)}</strong>${esc(rec(id).title)}</button>`).join("")}</div>`).join(""));
    set("combo-grid", COMBOS.map((c, i) => `
      <article class="pkg-card ${c.hot ? "highlight" : ""}"><div class="pkg-content">
        <div class="pkg-topline"><span class="pkg-tag">${esc(c.tier)}</span><span class="pkg-index">0${i + 1}</span></div>
        <div><h3 class="pkg-name">${esc(c.name)}</h3><p class="pkg-summary">${esc(c.summary)}</p></div>
        <div class="pkg-price-box"><span class="pkg-price-caption">Giá mẫu</span><span class="pkg-price">${c.label}</span></div>
        <div class="pkg-includes-label">Gồm ${c.records.length} kỷ lục</div>
        <ul class="pkg-list">${c.records.slice(0, 3).map(id => `<li><span class="pkg-check">✓</span><div><strong>${esc(rec(id).offer.name)}</strong><span>${esc(areaName(rec(id).area))}</span></div></li>`).join("")}${c.records.length > 3 ? `<li><span class="pkg-check">+</span><div><strong>${c.records.length - 3} kỷ lục khác</strong></div></li>` : ""}</ul>
      </div><button class="btn pkg-cta ${c.hot ? "btn-gold" : "btn-blue"}" data-action="add-combo" data-id="${c.id}">+ Thêm vào Giỏ Kỷ Lục</button></article>`).join(""));
    set("partner-grid", PARTNERS.map((p, i) => `
      <article class="pkg-card"><div class="pkg-content">
        <div class="pkg-topline"><span class="pkg-tag">${esc(p.tier)}</span><span class="pkg-index">0${i + 1}</span></div>
        <div><h3 class="pkg-name">${esc(p.name)}</h3><p class="pkg-summary">${esc(p.summary)}</p></div>
        <ul class="pkg-list">${p.perks.map(x => `<li><span class="pkg-check">✓</span><div><strong>${esc(x)}</strong></div></li>`).join("")}</ul>
      </div><button class="btn btn-blue pkg-cta" data-action="connect" data-id="${i}">Gửi đề nghị kết nối</button></article>`).join(""));
    set("article-grid", ARTICLES.map(a => `<article class="art-card"><div class="art-stage still"><span class="badge-top-left">${esc(a.tag)}</span><img src="${art(a.art)}" alt=""></div><div class="art-body"><div><h3 class="art-title">${esc(a.title)}</h3><p class="art-spec">${esc(a.text)}</p></div></div></article>`).join(""));
  }

  /* ---------- Cửa sổ chi tiết ---------- */
  let opener;
  function openModal(html) {
    if (!$("modal").classList.contains("open")) opener = document.activeElement;
    $("modal-card").innerHTML = html; $("modal").classList.add("open");
    $("modal-card").querySelector("[data-action=close-modal]").focus();
  }
  function closeModal() {
    if (!$("modal").classList.contains("open")) return;
    $("modal").classList.remove("open"); opener?.focus();
  }

  function showRecord(r) {
    const tours = TOURS.filter(t => t.records.includes(r.id));
    openModal(`<div><img src="${art(r.art)}" alt=""></div>
      <div class="modal-info">
        <div>
          <div class="eyebrow">${esc(r.level)} · hồ sơ mẫu</div>
          <h3 class="modal-title">${esc(r.title)}</h3>
          <dl class="facts">
            <dt>Thông số</dt><dd>${esc(r.measure)} ${esc(r.measureLabel)}</dd>
            <dt>Đơn vị giữ</dt><dd>${esc(r.holder)}</dd>
            <dt>Địa điểm</dt><dd>${esc(areaName(r.area))}, ${esc(PROVINCE)}</dd>
            <dt>Năm xác lập</dt><dd>${r.year}</dd>
            <dt>Xác minh</dt><dd>Chưa xác minh (dữ liệu minh họa)</dd>
          </dl>
          <p class="modal-text">${esc(r.story)}</p>
        </div>
        <div class="modal-actions">
          <button class="btn btn-gold" data-action="add-offer" data-id="${r.id}">+ ${esc(r.offer.name)} · ${money(r.offer.price)}</button>
          ${tours.map(t => `<button class="btn btn-blue" data-action="tour" data-id="${t.id}">Đi tour: ${esc(t.title)}</button>`).join("")}
          <button class="btn" data-action="close-modal">Đóng</button>
        </div>
      </div>`);
  }

  function showTour(t) {
    const d = new Date(Date.now() + 3 * 864e5);
    const iso = x => new Date(x - x.getTimezoneOffset() * 6e4).toISOString().slice(0, 10);
    openModal(`<div><img src="${art(t.art)}" alt="">
        <ol class="plan">${t.plan.map(([time, what]) => `<li><b>${esc(time)}</b>${esc(what)}</li>`).join("")}</ol></div>
      <div class="modal-info">
        <div>
          <div class="eyebrow">${esc(t.len)} · ${esc(areaName(t.area))}</div>
          <h3 class="modal-title">${esc(t.title)}</h3>
          <ul class="record-list">${t.records.map(id => `<li>🏅 ${esc(rec(id).title)}</li>`).join("")}</ul>
          <label class="field">Ngày đi<input class="search-input" type="date" id="tour-date" min="${iso(new Date())}" value="${iso(d)}"></label>
          <label class="field">Số khách<input class="search-input" type="number" id="tour-pax" min="1" max="30" value="2"></label>
          <div class="modal-price">${money(t.price)} <small>/khách</small></div>
        </div>
        <div class="modal-actions">
          <button class="btn btn-gold" data-action="add-tour" data-id="${t.id}">+ Thêm vào Giỏ Kỷ Lục</button>
          <button class="btn" data-action="close-modal">Đóng</button>
        </div>
      </div>`);
  }

  function showConnect(p) {
    openModal(`<div><img src="${art("longhouse")}" alt=""></div>
      <div class="modal-info">
        <div>
          <div class="eyebrow">${esc(p.tier)}</div>
          <h3 class="modal-title">${esc(p.name)}</h3>
          <input class="search-input" id="c-name" placeholder="Họ tên / Đơn vị" aria-label="Họ tên hoặc đơn vị">
          <input class="search-input" id="c-phone" placeholder="Số điện thoại" aria-label="Số điện thoại">
          <input class="search-input" id="c-note" placeholder="Bạn muốn kết nối về việc gì?" aria-label="Nội dung">
        </div>
        <div class="modal-actions">
          <button class="btn btn-gold" data-action="send-connect">Gửi đề nghị</button>
          <button class="btn" data-action="close-modal">Đóng</button>
        </div>
      </div>`);
  }

  function toggleCart(open) {
    $("drawer").classList.toggle("open", open);
    $("backdrop").classList.toggle("open", open);
    $("drawer").inert = !open;
  }
  function setMenu(open) {
    $("menu-toggle").setAttribute("aria-expanded", String(open));
    $("menu-toggle").setAttribute("aria-label", open ? "Đóng menu" : "Mở menu");
    $("primary-nav").classList.toggle("open", open);
  }

  document.addEventListener("click", e => {
    if (e.target.id === "modal") return closeModal();
    if (e.target.closest(".nav a")) setMenu(false);
    const chip = e.target.closest("[data-filter]");
    if (chip) {
      filter[chip.dataset.filter] = chip.dataset.value;
      return chip.dataset.filter === "len" ? renderTours() : renderRecords();
    }
    const el = e.target.closest("[data-action]");
    if (!el) return;
    const { action, id } = el.dataset;
    if (action === "menu") setMenu(el.getAttribute("aria-expanded") !== "true");
    else if (action === "open-cart") toggleCart(true);
    else if (action === "close-cart") toggleCart(false);
    else if (action === "close-modal") closeModal();
    else if (action === "pick") { Object.assign(filter, { cat: "", area: "" }, { [el.dataset.key]: el.dataset.value }); renderRecords(); }
    else if (action === "record") showRecord(rec(id));
    else if (action === "tour") showTour(TOURS.find(t => t.id === id));
    else if (action === "connect") showConnect(PARTNERS[id]);
    else if (action === "add-offer") add(offerEntry(rec(id)), 1, el.closest(".art-card")?.querySelector("img"));
    else if (action === "add-combo") {
      const c = COMBOS.find(x => x.id === id), areas = new Set(c.records.map(r => rec(r).area));
      add({ id: c.id, title: c.name, meta: `Combo · ${c.records.length} kỷ lục`, price: c.price, area: areas.size === 1 ? [...areas][0] : "all", art: rec(c.records[0]).art, records: c.records }, 1);
    }
    else if (action === "add-tour") {
      const t = TOURS.find(x => x.id === id), date = $("tour-date").value, pax = Math.floor(Number($("tour-pax").value));
      if (!date || date < $("tour-date").min || !(pax >= 1 && pax <= 30)) return toast("Chọn ngày từ hôm nay và số khách từ 1 đến 30");
      add({ id: `${t.id}_${date}`, title: t.title, meta: `Tour ${t.len} · đi ngày ${date.split("-").reverse().join("/")}`, price: t.price, area: t.area, art: t.art, records: t.records }, pax);
      closeModal();
    }
    else if (action === "qty") {
      const x = cart.find(i => i.id === id);
      x.qty += Number(el.dataset.d);
      cart = cart.filter(i => i.qty > 0); save();
    }
    else if (action === "checkout") toast(cart.length ? NOT_SENT : "Giỏ Kỷ Lục đang trống");
    else if (action === "send-connect") {
      if (!$("c-name").value.trim() || !$("c-phone").value.trim()) return toast("Nhập tên và số điện thoại");
      toast(NOT_SENT);
    }
  });
  document.addEventListener("keydown", e => { if (e.key === "Escape") { closeModal(); toggleCart(false); setMenu(false); } });
  document.addEventListener("mousemove", e => {
    const el = e.target.closest(".art-card");
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", e.clientX - r.left + "px"); el.style.setProperty("--my", e.clientY - r.top + "px");
  });

  renderStatic(); renderRecords(); renderTours(); save(); $("drawer").inert = true;
  $("search")?.addEventListener("input", e => { filter.q = e.target.value; renderRecords(); });
  $("search-form")?.addEventListener("submit", e => { e.preventDefault(); $("all").scrollIntoView(); });
  $("sort")?.addEventListener("change", e => { filter.sort = e.target.value; renderRecords(); });

  const card = $("artist-card");
  if (card && !reduced) {
    card.addEventListener("mousemove", e => {
      const r = card.getBoundingClientRect();
      card.style.transform = `perspective(900px) rotateX(${(((e.clientY - r.top) / r.height - .5) * -9).toFixed(1)}deg) rotateY(${(((e.clientX - r.left) / r.width - .5) * 9).toFixed(1)}deg)`;
    });
    card.addEventListener("mouseleave", () => card.style.transform = "");
  }
  document.querySelectorAll("img[data-art]").forEach(i => i.src = art(i.dataset.art));

  const c = $("gold-canvas");
  if (c && !reduced) {
    const ctx = c.getContext("2d");
    const size = () => { c.width = innerWidth; c.height = innerHeight; };
    size(); addEventListener("resize", size);
    const pts = Array.from({ length: 48 }, () => ({ x: Math.random() * c.width, y: Math.random() * c.height, r: 1 + Math.random() * 2.2, vy: .22 + Math.random() * .6, a: .2 + Math.random() * .6 }));
    (function loop() {
      ctx.clearRect(0, 0, c.width, c.height);
      for (const p of pts) {
        p.y += p.vy;
        if (p.y > c.height) { p.y = -6; p.x = Math.random() * c.width; }
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(245,208,97,${p.a})`; ctx.fill();
      }
      requestAnimationFrame(loop);
    })();
  }
})();
