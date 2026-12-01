/* Renderer website — membaca window.SITE dari config.js.
   Umumnya file ini TIDAK perlu diubah. */
window.renderSite = function (S) {
  S = S || {};
  const $ = (q, el = document) => el.querySelector(q);
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const on = (sec) => sec && sec.tampil !== false;

  /* ---------- Ikon (SVG garis) ---------- */
  const P = {
    check: "M20 6 9 17l-5-5",
    star: "M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01z",
    heart: "M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7z",
    users: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75",
    book: "M4 19.5A2.5 2.5 0 0 1 6.5 17H20V2H6.5A2.5 2.5 0 0 0 4 4.5v15zM4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5",
    shield: "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z",
    phone: "M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z",
    mail: "M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zM22 6l-10 7L2 6",
    map: "M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0zM12 13a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
    clock: "M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM12 6v6l4 2",
    award: "M12 15a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM8.21 13.89 7 23l5-3 5 3-1.21-9.12",
    target: "M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM12 18a6 6 0 1 0 0-12 6 6 0 0 0 0 12zM12 14a2 2 0 1 0 0-4 2 2 0 0 0 0 4z",
    building: "M3 21h18M5 21V7l8-4v18M19 21V11l-6-4M9 9v.01M9 12v.01M9 15v.01M9 18v.01",
    bulb: "M9 18h6M10 22h4M12 2a7 7 0 0 0-4 12.74V17h8v-2.26A7 7 0 0 0 12 2z",
    globe: "M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z",
    calendar: "M5 4h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zM16 2v4M8 2v4M3 10h18",
    smile: "M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM8 14s1.5 2 4 2 4-2 4-2M9 9h.01M15 9h.01",
    briefcase: "M4 7h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2zM16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16",
    graduation: "M22 10 12 5 2 10l10 5 10-5zM6 12v5c3 3 9 3 12 0v-5",
    medical: "M8 2h8v6h6v8h-6v6H8v-6H2V8h6z",
    leaf: "M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10zM2 21c0-3 1.85-5.36 5.08-6",
    chart: "M3 3v18h18M18 17V9M13 17V5M8 17v-3",
    gift: "M20 12v10H4V12M2 7h20v5H2zM12 22V7M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7zM12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z",
    mushaf: "M2 4h7a3 3 0 0 1 3 3v13a2 2 0 0 0-2-2H2zM22 4h-7a3 3 0 0 0-3 3v13a2 2 0 0 1 2-2h8z",
    moon: "M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9z",
    hand: "M11 14h2a2 2 0 1 0 0-4h-3c-.6 0-1.1.2-1.4.6L3 16M7 20l1.6-1.4c.3-.4.8-.6 1.4-.6h4c1.1 0 2.1-.4 2.8-1.2l4.6-4.4a2 2 0 0 0-2.75-2.91l-4.2 3.9M2 15l6 6",
    copy: "M9 9h11a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-9a2 2 0 0 1-2-2zM5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1",
    share: "M18 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM6 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM18 22a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM8.59 13.51l6.83 3.98M15.41 6.51l-6.82 3.98",
    download: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3",
    link: "M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71",
    qr: "M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h3v3h-3zM20 14v.01M14 20h.01M17 17h4v4h-4",
    bank: "M3 21h18M3 10h18M5 6l7-3 7 3M4 10v11M20 10v11M8 14v3M12 14v3M16 14v3",
    menu: "M3 6h18M3 12h18M3 18h18",
    x: "M18 6 6 18M6 6l12 12",
    prev: "M15 18l-6-6 6-6", next: "M9 18l6-6-6-6",
    images: "M8 3h11a2 2 0 0 1 2 2v11M3 8a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2zM3 17l4-4 5 5M13 13.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3z",
    arrow: "M5 12h14M12 5l7 7-7 7",
    plus: "M12 5v14M5 12h14",
    image: "M5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zM8.5 10a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3zM21 15l-5-5L5 21",
    user: "M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z",
    quote: "M3 21c3 0 7-1 7-8V5H3v8h4c0 4-2 5-4 5zM14 21c3 0 7-1 7-8V5h-7v8h4c0 4-2 5-4 5z",
    facebook: "M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z",
    instagram: "M17 2H7a5 5 0 0 0-5 5v10a5 5 0 0 0 5 5h10a5 5 0 0 0 5-5V7a5 5 0 0 0-5-5zM16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37zM17.5 6.5h.01",
    youtube: "M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33zM9.75 15.02l5.75-3.27-5.75-3.27z",
    tiktok: "M9 12a4 4 0 1 0 4 4V2a5 5 0 0 0 5 5",
    whatsapp: "M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9zM9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1",
  };
  const icon = (n, cls = "") => `<svg class="ic ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${P[n] || P.star}"/></svg>`;

  /* Gambar dengan placeholder otomatis bila kosong / gagal dimuat */
  const ph = (label, ic = "image") => `<div class="ph">${icon(ic)}<span>${esc(label || "")}</span></div>`;
  const img = (src, alt, ic) =>
    src ? `<img src="${esc(src)}" alt="${esc(alt)}" loading="lazy" onerror="this.outerHTML=window.__ph(${JSON.stringify(esc(alt))},'${ic || "image"}')">` : ph(alt, ic);
  window.__ph = ph;

  const waLink = (msg = "") => {
    const n = (S.kontak?.whatsapp || "").replace(/\D/g, "");
    return `https://wa.me/${n}${msg ? "?text=" + encodeURIComponent(msg) : ""}`;
  };
  const href = (h) => (h === "wa" ? waLink(`Halo ${S.identitas?.nama || ""}, saya ingin bertanya.`) : h);
  const ext = (h) => (/^https?:/.test(href(h)) ? ' target="_blank" rel="noopener"' : "");
  const fmtTgl = (d) => {
    const t = new Date(d);
    return isNaN(t) ? esc(d) : t.toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" });
  };
  /* ---------- Donasi: format uang & hitungan kampanye ---------- */
  const rp = (n) => "Rp " + Math.round(Number(n) || 0).toLocaleString("id-ID");
  const rpRingkas = (n) => {
    n = Number(n) || 0;
    const f = (v, s) => "Rp " + (Math.round(v * 10) / 10).toLocaleString("id-ID") + " " + s;
    return n >= 1e12 ? f(n / 1e12, "T") : n >= 1e9 ? f(n / 1e9, "M") : n >= 1e6 ? f(n / 1e6, "jt") : n >= 1e3 ? f(n / 1e3, "rb") : rp(n);
  };
  const KP = S.kampanye || { item: [] };
  const KI = KP.item || [];
  const persen = (k) => (k.target > 0 ? (k.terkumpul / k.target) * 100 : 0);
  const persenTeks = (k) => { const p = persen(k); return (p > 0 && p < 1 ? p.toFixed(1).replace(".", ",") : Math.floor(p)) + "%"; };
  const sisaHari = (k) => {
    if (!k.batasWaktu) return null;
    const d = Math.ceil((new Date(k.batasWaktu + "T23:59:59") - new Date()) / 864e5);
    return isNaN(d) ? null : d;
  };
  const selesai = (k) => k.status === "selesai" || (sisaHari(k) !== null && sisaHari(k) < 0);
  const sisaTeks = (k) => {
    if (selesai(k)) return "Selesai";
    const d = sisaHari(k);
    return d === null ? "Tanpa batas waktu" : d === 0 ? "Hari terakhir" : d + " hari lagi";
  };
  const kpById = (kid) => KI.find((k) => k.id === kid);
  const totals = {
    totalTerkumpul: KI.reduce((a, k) => a + (Number(k.terkumpul) || 0), 0),
    totalDonatur: KI.reduce((a, k) => a + (Number(k.donatur) || 0), 0),
    kampanyeAktif: KI.filter((k) => !selesai(k)).length,
    kampanyeSelesai: KI.filter(selesai).length,
  };
  const baseUrl = () => (id.urlWebsite || location.origin + location.pathname).replace(/\/?$/, "/").replace(/index\.html\/$/, "");
  const kpUrl = (k) => `${baseUrl()}?kampanye=${encodeURIComponent(k.id)}`;
  const shareWA = (k) => {
    const t = `🤲 *${k.judul}*\n\n${k.ringkasan || ""}\n\n💰 Terkumpul *${rp(k.terkumpul)}* dari ${rp(k.target)} (${persenTeks(k)})\n⏳ ${sisaTeks(k)}\n\nYuk bantu donasi & bagikan:\n${kpUrl(k)}`;
    return "https://wa.me/?text=" + encodeURIComponent(t);
  };
  const progressBar = (k) => `<div class="prog"><div class="prog-bar" style="--p:${Math.min(100, persen(k))}%"></div></div>`;

  const head = (sec, center = true) => `
    <div class="sec-head ${center ? "center" : ""}">
      ${sec.label ? `<span class="eyebrow">${esc(sec.label)}</span>` : ""}
      <h2>${esc(sec.judul)}</h2>
      ${sec.deskripsi ? `<p>${esc(sec.deskripsi)}</p>` : ""}
    </div>`;

  /* ---------- Tema, SEO ---------- */
  const id = S.identitas || {}, tm = S.tema || {};
  document.title = `${id.nama || ""}${id.tagline ? " — " + id.tagline : ""}`;
  $('meta[name="description"]').content = id.deskripsiSEO || "";
  if (id.favicon) $('link[rel="icon"]').href = id.favicon;
  const r = document.documentElement.style;
  if (tm.warnaUtama) r.setProperty("--primary", tm.warnaUtama);
  if (tm.warnaKedua) r.setProperty("--accent", tm.warnaKedua);
  if (tm.warnaGelap) r.setProperty("--dark", tm.warnaGelap);
  if (tm.font) {
    const l = document.createElement("link");
    l.rel = "stylesheet";
    l.href = `https://fonts.googleapis.com/css2?family=${encodeURIComponent(tm.font)}:wght@400;500;600;700;800&display=swap`;
    document.head.appendChild(l);
    r.setProperty("--font", `"${tm.font}", system-ui, sans-serif`);
  }

  const brand = () => `
    <a href="#beranda" class="brand">
      ${id.logo ? `<img src="${esc(id.logo)}" alt="Logo ${esc(id.nama)}">` : `<span class="brand-mark">${esc(id.singkatan || (id.nama || "?")[0])}</span>`}
      <span class="brand-text"><strong>${esc(id.nama)}</strong>${id.tagline ? `<small>${esc(id.tagline)}</small>` : ""}</span>
    </a>`;

  /* ---------- Navbar ---------- */
  $("#navbar").innerHTML = `
    <div class="container nav-inner">
      ${brand()}
      <nav class="nav-links" id="navlinks">
        ${(S.menu || []).map((m) => `<a href="${esc(m.href)}">${esc(m.label)}</a>`).join("")}
        ${S.tombolMenu?.tampil ? `<a class="btn btn-primary btn-sm" href="${esc(href(S.tombolMenu.href))}"${ext(S.tombolMenu.href)}>${esc(S.tombolMenu.label)}</a>` : ""}
      </nav>
      <button class="nav-toggle" id="navtoggle" aria-label="Menu">${icon("menu")}</button>
    </div>`;

  /* ---------- Bagian-bagian ---------- */
  const secs = {};
  const h = S.hero;
  if (on(h))
    secs.hero = (`
    <section id="beranda" class="hero" ${h.gambarLatar ? `style="--hero-img:url('${esc(h.gambarLatar)}')"` : ""}>
      <div class="hero-bg"></div>
      <div class="container hero-inner reveal">
        ${h.badge ? `<span class="badge">${icon("award")} ${esc(h.badge)}</span>` : ""}
        <h1>${esc(h.judul)}</h1>
        <p>${esc(h.subjudul)}</p>
        <div class="btn-row">
          ${(h.tombol || []).map((b) => `<a class="btn ${b.gaya === "garis" ? "btn-ghost" : "btn-accent"}" href="${esc(href(b.href))}"${ext(b.href)}>${esc(b.label)} ${b.gaya !== "garis" ? icon("arrow") : ""}</a>`).join("")}
        </div>
      </div>
    </section>`);

  const st = S.statistik;
  if (on(st))
    secs.statistik = (`
    <section class="stats-wrap"><div class="container">
      <div class="stats reveal">
        ${st.item.map((s) => {
          const v = s.sumber && s.sumber in totals ? totals[s.sumber] : Number(s.angka) || 0;
          const fmt = s.sumber === "totalTerkumpul" || s.format === "rupiah" ? "rp" : "";
          return `<div class="stat"><strong data-count="${v}" data-format="${fmt}" data-suffix="${esc(s.akhiran || "")}">0</strong><span>${esc(s.label)}</span></div>`;
        }).join("")}
      </div>
    </div></section>`);

  /* ---------- Kampanye donasi ---------- */
  if (on(KP) && KI.length) {
    const urut = [...KI].sort((a, b) => selesai(a) - selesai(b) || (b.unggulan ? 1 : 0) - (a.unggulan ? 1 : 0));
    const kartu = (k) => {
      const done = selesai(k);
      return `
      <article class="card camp reveal ${done ? "is-done" : ""}" data-status="${done ? "selesai" : "buka"}">
        <div class="camp-img" data-act="detail" data-id="${esc(k.id)}">
          ${img(k.gambar, k.judul, "hand")}
          ${k.kategori ? `<span class="tag">${esc(k.kategori)}</span>` : ""}
          ${done ? `<span class="tag tag-done">${icon("check")} Selesai</span>` : k.unggulan ? `<span class="tag tag-hot">Mendesak</span>` : ""}
        </div>
        <div class="camp-body">
          <h3 data-act="detail" data-id="${esc(k.id)}">${esc(k.judul)}</h3>
          <p>${esc(k.ringkasan)}</p>
          <div class="camp-prog">
            <div class="camp-row"><strong class="money">${rp(k.terkumpul)}</strong><span class="pct">${persenTeks(k)}</span></div>
            ${progressBar(k)}
            <div class="camp-row small"><span>dari target ${rp(k.target)}</span></div>
          </div>
          <div class="camp-meta">
            <span>${icon("users")} ${(Number(k.donatur) || 0).toLocaleString("id-ID")} donatur</span>
            <span>${icon("clock")} ${sisaTeks(k)}</span>
          </div>
          <div class="camp-actions">
            ${done
              ? `<button class="btn btn-soft" data-act="detail" data-id="${esc(k.id)}">Lihat Detail</button>`
              : `<button class="btn btn-primary" data-act="donasi" data-id="${esc(k.id)}">${icon("heart")} Donasi Sekarang</button>`}
            <a class="btn-icon wa" href="${shareWA(k)}" target="_blank" rel="noopener" title="Bagikan ke WhatsApp" aria-label="Bagikan ke WhatsApp">${icon("whatsapp")}</a>
          </div>
        </div>
      </article>`;
    };
    secs.kampanye = (`
    <section id="kampanye" class="section alt"><div class="container">
      ${head(KP)}
      <div class="camp-filter" role="tablist">
        <button class="chip active" data-filter="semua">Semua <b>${KI.length}</b></button>
        <button class="chip" data-filter="buka">Sedang Berjalan <b>${totals.kampanyeAktif}</b></button>
        <button class="chip" data-filter="selesai">Selesai <b>${totals.kampanyeSelesai}</b></button>
      </div>
      <div class="grid g3 camp-grid">${urut.map(kartu).join("")}</div>
    </div></section>`);
  }

  const pf = S.profil;
  if (on(pf))
    secs.profil = (`
    <section id="profil" class="section"><div class="container">
      <div class="split">
        <div class="split-media reveal">${img(pf.gambar, "Foto " + (id.nama || "lembaga"), "building")}
          ${id.tahunBerdiri ? `<div class="since"><strong>${esc(id.tahunBerdiri)}</strong><span>Tahun Berdiri</span></div>` : ""}
        </div>
        <div class="reveal">
          ${head(pf, false)}
          ${(pf.paragraf || []).map((p) => `<p class="lead">${esc(p)}</p>`).join("")}
          <div class="vm">
            ${pf.visi ? `<div class="vm-card"><h3>${icon("target")} Visi</h3><p>${esc(pf.visi)}</p></div>` : ""}
            ${pf.misi?.length ? `<div class="vm-card"><h3>${icon("check")} Misi</h3><ul class="checks">${pf.misi.map((m) => `<li>${icon("check")}<span>${esc(m)}</span></li>`).join("")}</ul></div>` : ""}
          </div>
        </div>
      </div>
    </div></section>`);

  const ly = S.layanan;
  if (on(ly))
    secs.layanan = (`
    <section id="program" class="section alt"><div class="container">
      ${head(ly)}
      <div class="grid prog-grid">
        ${ly.item.map((l) => `<article class="card service reveal">
          <div class="svc-top"><div class="ic-box">${icon(l.ikon)}</div>${l.badge ? `<span class="pill">${esc(l.badge)}</span>` : ""}</div>
          <h3>${esc(l.judul)}</h3><p>${esc(l.teks)}</p>
          ${(l.poin || []).filter(Boolean).length ? `<ul class="checks sm">${l.poin.filter(Boolean).map((x) => `<li>${icon("check")}<span>${esc(x)}</span></li>`).join("")}</ul>` : ""}
        </article>`).join("")}
      </div>
    </div></section>`);

  const ku = S.keunggulan;
  if (on(ku))
    secs.keunggulan = (`
    <section id="keunggulan" class="section"><div class="container">
      <div class="split reverse">
        <div class="split-media reveal">${img(ku.gambar, "Keunggulan", "award")}</div>
        <div class="reveal">
          ${head(ku, false)}
          <div class="features">
            ${ku.item.map((k, i) => `<div class="feature"><span class="num">${String(i + 1).padStart(2, "0")}</span><div><h3>${esc(k.judul)}</h3><p>${esc(k.teks)}</p></div></div>`).join("")}
          </div>
        </div>
      </div>
    </div></section>`);

  const br = S.berita;
  if (on(br))
    secs.berita = (`
    <section id="berita" class="section alt"><div class="container">
      ${head(br)}
      <div class="grid g3">
        ${br.item.map((b, i) => `
          <article class="card news reveal" data-news="${i}" tabindex="0">
            <div class="news-img">${img(b.gambar, b.judul, "image")}${b.kategori ? `<span class="tag">${esc(b.kategori)}</span>` : ""}</div>
            <div class="news-body">
              <time>${icon("calendar")} ${fmtTgl(b.tanggal)}</time>
              <h3>${esc(b.judul)}</h3>
              <p>${esc(b.ringkasan)}</p>
              <span class="more">Baca selengkapnya ${icon("arrow")}</span>
            </div>
          </article>`).join("")}
      </div>
    </div></section>`);

  const gl = S.galeri;
  // Satu kegiatan = satu album. Format lama { gambar, keterangan } tetap didukung.
  const fotoAlbum = (g) => (Array.isArray(g.foto) && g.foto.length ? g.foto : g.gambar ? [{ src: g.gambar, teks: "" }] : [])
    .map((f) => (typeof f === "string" ? { src: f, teks: "" } : f)).filter((f) => f && f.src);
  const judulAlbum = (g) => g.judul || g.keterangan || "Kegiatan";
  if (on(gl))
    secs.galeri = (`
    <section id="galeri" class="section"><div class="container">
      ${head(gl)}
      <div class="gallery">
        ${(gl.item || []).map((g, i) => {
          const f = fotoAlbum(g), n = f.length;
          return `<figure class="g-item reveal" data-gal="${i}" tabindex="0" role="button" aria-label="${esc(judulAlbum(g))}${n ? `, ${n} foto` : ""}">
            ${img(f[0]?.src, judulAlbum(g), "image")}
            ${n > 1 ? `<span class="g-count">${icon("images")} ${n}</span>` : ""}
            <figcaption><strong>${esc(judulAlbum(g))}</strong>${g.tanggal ? `<small>${fmtTgl(g.tanggal)}</small>` : ""}</figcaption>
          </figure>`;
        }).join("")}
      </div>
    </div></section>`);

  const tmn = S.tim;
  if (on(tmn))
    secs.tim = (`
    <section id="tim" class="section alt"><div class="container">
      ${head(tmn)}
      <div class="grid g4">
        ${tmn.item.map((t) => `<div class="card team reveal"><div class="avatar">${img(t.foto, t.nama, "user")}</div><h3>${esc(t.nama)}</h3><p>${esc(t.jabatan)}</p></div>`).join("")}
      </div>
    </div></section>`);

  const ts = S.testimoni;
  if (on(ts))
    secs.testimoni = (`
    <section id="testimoni" class="section"><div class="container">
      ${head(ts)}
      <div class="grid g3">
        ${ts.item.map((t) => `<blockquote class="card testi reveal">${icon("quote", "q")}<p>${esc(t.teks)}</p><footer><span class="initial">${esc((t.nama || "?")[0])}</span><div><strong>${esc(t.nama)}</strong><small>${esc(t.peran)}</small></div></footer></blockquote>`).join("")}
      </div>
      ${ts.catatan ? `<p class="sec-note">${icon("shield")} ${esc(ts.catatan)}</p>` : ""}
    </div></section>`);

  const fq = S.faq;
  if (on(fq))
    secs.faq = (`
    <section id="faq" class="section alt"><div class="container narrow">
      ${head(fq)}
      <div class="faq">
        ${fq.item.map((f) => `<details class="reveal"><summary>${esc(f.tanya)}${icon("plus")}</summary><p>${esc(f.jawab)}</p></details>`).join("")}
      </div>
    </div></section>`);

  const aj = S.ajakan;
  if (on(aj))
    secs.ajakan = (`
    <section class="cta"><div class="container cta-inner reveal">
      <div><h2>${esc(aj.judul)}</h2><p>${esc(aj.teks)}</p></div>
      ${aj.tombol ? `<a class="btn btn-accent" href="${esc(href(aj.tombol.href))}"${ext(aj.tombol.href)}>${esc(aj.tombol.label)} ${icon("arrow")}</a>` : ""}
    </div></section>`);

  const k = S.kontak;
  if (on(k)) {
    const info = [
      k.alamat && ["map", "Alamat", esc(k.alamat)],
      k.telepon && ["phone", "Telepon", `<a href="tel:${esc(k.telepon.replace(/[^\d+]/g, ""))}">${esc(k.telepon)}</a>`],
      k.whatsapp && ["whatsapp", "WhatsApp", `<a href="${waLink()}" target="_blank" rel="noopener">+${esc(k.whatsapp)}</a>`],
      k.email && ["mail", "Email", `<a href="mailto:${esc(k.email)}">${esc(k.email)}</a>`],
      k.jamOperasional && ["clock", "Jam Operasional", esc(k.jamOperasional)],
    ].filter(Boolean);
    secs.kontak = (`
    <section id="kontak" class="section"><div class="container">
      ${head(k)}
      <div class="contact">
        <div class="contact-info reveal">
          ${info.map(([ic, l, v]) => `<div class="ci"><div class="ic-box sm">${icon(ic)}</div><div><small>${l}</small><div>${v}</div></div></div>`).join("")}
          ${k.petaEmbed ? `<div class="map"><iframe src="${esc(k.petaEmbed)}" loading="lazy" referrerpolicy="no-referrer-when-downgrade" title="Peta lokasi"></iframe></div>` : ""}
        </div>
        ${k.formulir ? `
        <form class="card form reveal" id="cform">
          <h3>Kirim Pesan</h3>
          <label>Nama<input name="nama" required placeholder="Nama lengkap"></label>
          <label>Nomor HP<input name="hp" placeholder="08xxxxxxxxxx"></label>
          <label>Pesan<textarea name="pesan" rows="5" required placeholder="Tulis pesan Anda…"></textarea></label>
          <button class="btn btn-primary" type="submit">${icon("whatsapp")} Kirim via WhatsApp</button>
        </form>` : ""}
      </div>
    </div></section>`);
  }
  /* ---------- Khataman Sehari ---------- */
  const kh = S.khataman;
  if (on(kh) && (kh.item || []).length)
    secs.khataman = (`
    <section id="khataman" class="section khatam"><div class="container">
      ${head(kh)}
      <div class="khatam-grid">
        ${(kh.item || []).map((x, i) => `
          <article class="khatam-card reveal">
            <span class="khatam-no">${String(i + 1).padStart(2, "0")}</span>
            <div class="ic-box">${icon(i ? "mushaf" : "book")}</div>
            <h3>${esc(x.judul)}</h3>
            <p>${esc(x.teks)}</p>
            ${x.waktu ? `<div class="khatam-time">${icon("clock")} ${esc(x.waktu)}</div>` : ""}
            ${x.catatan ? `<p class="small muted">${esc(x.catatan)}</p>` : ""}
          </article>`).join("")}
      </div>
      ${kh.penutup || kh.tombol?.label ? `<div class="khatam-foot reveal">
        ${kh.penutup ? `<p>${esc(kh.penutup)}</p>` : ""}
        ${kh.tombol?.label ? `<a class="btn btn-primary" href="${esc(href(kh.tombol.href))}"${ext(kh.tombol.href)}>${icon("whatsapp")} ${esc(kh.tombol.label)}</a>` : ""}
      </div>` : ""}
    </div></section>`);

  /* ---------- Perjalanan hafalan santri ---------- */
  const sn = S.santri;
  if (on(sn) && (sn.item || []).length) {
    const tj = Number(sn.targetJuz) || 30;
    const fj = (n) => String(Number(n) || 0).replace(".", ",");
    secs.santri = (`
    <section id="santri" class="section"><div class="container">
      ${head(sn)}
      ${sn.sorotan ? `<div class="highlight reveal">${icon("award")}<span>${esc(sn.sorotan)}</span></div>` : ""}
      <div class="santri-list">
        ${(sn.item || []).map((x) => `
          <div class="santri reveal">
            <span class="initial">${esc((x.nama || "?")[0])}</span>
            <div class="santri-body">
              <div class="camp-row"><strong>${esc(x.nama)}</strong><span class="juz">${fj(x.juz)} <small>/ ${tj} Juz</small></span></div>
              <div class="prog"><div class="prog-bar" style="--p:${Math.min(100, ((Number(x.juz) || 0) / tj) * 100)}%"></div></div>
              ${x.status ? `<small class="muted">${esc(x.status)}</small>` : ""}
            </div>
          </div>`).join("")}
      </div>
      ${sn.catatan ? `<p class="sec-note">${esc(sn.catatan)}</p>` : ""}
    </div></section>`);
  }

  /* ---------- Transparansi keuangan ---------- */
  const tr = S.transparansi;
  if (on(tr) && (tr.tahun || []).length) {
    const th = tr.tahun || [];
    const mx = Math.max(1, ...th.flatMap((t) => [Number(t.pemasukan) || 0, Number(t.pengeluaran) || 0]));
    const warnaSumber = ["var(--primary)", "var(--accent)", "#7aa7ad", "#c9b28a", "#9b8bb4"];
    let acc = 0;
    const sm = (tr.sumber || []).filter((x) => Number(x.persen) > 0);
    const conic = sm.map((x, i) => { const a = acc; acc += Number(x.persen); return `${warnaSumber[i % 5]} ${a}% ${acc}%`; }).join(",");
    secs.transparansi = (`
    <section id="transparansi" class="section alt"><div class="container">
      ${head(tr)}
      <div class="fin">
        <div class="card fin-chart reveal">
          <div class="fin-legend"><span><i style="background:var(--primary)"></i>Pemasukan</span><span><i style="background:var(--accent)"></i>Pengeluaran</span></div>
          <div class="bars">
            ${th.map((t) => {
              const net = (Number(t.pemasukan) || 0) - (Number(t.pengeluaran) || 0);
              return `<div class="bar-grp">
                <div class="bar-pair">
                  <div class="bar in" style="--h:${((Number(t.pemasukan) || 0) / mx) * 100}%" title="Pemasukan ${rp(t.pemasukan)}"><b>${rpRingkas(t.pemasukan).replace("Rp ", "")}</b></div>
                  <div class="bar out" style="--h:${((Number(t.pengeluaran) || 0) / mx) * 100}%" title="Pengeluaran ${rp(t.pengeluaran)}"></div>
                </div>
                <strong>${esc(t.tahun)}</strong>
                <small class="${net < 0 ? "neg" : "pos"}">${net < 0 ? "−" : "+"}${rpRingkas(Math.abs(net)).replace("Rp ", "Rp")}</small>
                ${t.catatan ? `<small class="muted">${esc(t.catatan)}</small>` : ""}
              </div>`;
            }).join("")}
          </div>
        </div>
        ${sm.length ? `<div class="card fin-mix reveal">
          <h3>${esc(tr.judulSumber || "Sumber pemasukan")}</h3>
          <div class="donut" style="background:conic-gradient(${conic}${acc < 100 ? `,#e5ecec ${acc}% 100%` : ""})"><span></span></div>
          <ul class="mix-list">${sm.map((x, i) => `<li><i style="background:${warnaSumber[i % 5]}"></i><span>${esc(x.label)}</span><b>${String(x.persen).replace(".", ",")}%</b></li>`).join("")}</ul>
        </div>` : ""}
      </div>
      ${tr.catatan ? `<p class="sec-note">${esc(tr.catatan)}</p>` : ""}
    </div></section>`);
  }

  /* ---------- Roadmap ---------- */
  const rm = S.roadmap;
  if (on(rm) && (rm.item || []).length)
    secs.roadmap = (`
    <section id="roadmap" class="section alt"><div class="container">
      ${head(rm)}
      <ol class="road">
        ${(rm.item || []).map((x) => `<li class="reveal"><span class="road-dot"></span><small>${esc(x.tahap)}</small><h3>${esc(x.nama)}</h3><p>${esc(x.teks)}</p></li>`).join("")}
      </ol>
      ${rm.catatan ? `<p class="sec-note">${esc(rm.catatan)}</p>` : ""}
    </div></section>`);

  /* ---------- Susun sesuai urutan ---------- */
  const URUTAN_BAKU = ["hero", "statistik", "layanan", "khataman", "kampanye", "santri", "keunggulan", "transparansi", "profil", "roadmap", "testimoni", "berita", "galeri", "tim", "faq", "ajakan", "kontak"];
  const urut = [...(Array.isArray(S.urutan) && S.urutan.length ? S.urutan : URUTAN_BAKU).map((x) => String(x).trim())];
  URUTAN_BAKU.forEach((x) => { if (!urut.includes(x)) urut.push(x); });
  // Selang-seling latar (putih / abu) agar bagian yang berurutan tidak menyatu
  let alt = false;
  const html = urut.filter((x) => secs[x]).map((x) => {
    let h0 = secs[x];
    if (/class="section( alt)?[ "]/.test(h0)) { h0 = h0.replace(/class="section( alt)?/, `class="section${alt ? " alt" : ""}`); alt = !alt; }
    return h0;
  });
  $("#app").innerHTML = html.join("");


  /* ---------- Footer ---------- */
  const f = S.footer || {};
  const soc = (S.sosial || []).map((s) => `<a href="${esc(s.url)}" target="_blank" rel="noopener" aria-label="${esc(s.jenis)}">${icon(s.jenis)}</a>`).join("");
  $("#footer").innerHTML = `
    <div class="container footer-grid">
      <div>${brand()}<p>${esc(f.tentang)}</p><div class="social">${soc}</div></div>
      <div><h4>Tautan Cepat</h4><ul>${(f.tautanCepat || []).map((t) => `<li><a href="${esc(t.href)}">${esc(t.label)}</a></li>`).join("")}</ul></div>
      <div><h4>Kontak</h4><ul class="fc">
        ${k?.alamat ? `<li>${icon("map")}<span>${esc(k.alamat)}</span></li>` : ""}
        ${k?.telepon ? `<li>${icon("phone")}<span>${esc(k.telepon)}</span></li>` : ""}
        ${k?.email ? `<li>${icon("mail")}<span>${esc(k.email)}</span></li>` : ""}
      </ul></div>
    </div>
    <div class="container copy">© ${new Date().getFullYear()} ${esc(f.hakCipta || id.nama)}</div>`;

  if (S.tombolWAMelayang && k?.whatsapp)
    document.body.insertAdjacentHTML("beforeend", `<a class="wa-float" href="${href("wa")}" target="_blank" rel="noopener" aria-label="Chat WhatsApp">${icon("whatsapp")}</a>`);

  /* ---------- Interaksi ---------- */
  const nav = $("#navbar"), links = $("#navlinks");
  $("#navtoggle").onclick = () => { links.classList.toggle("open"); $("#navtoggle").innerHTML = icon(links.classList.contains("open") ? "x" : "menu"); };
  links.addEventListener("click", (e) => { if (e.target.closest("a")) { links.classList.remove("open"); $("#navtoggle").innerHTML = icon("menu"); } });
  const onScroll = () => nav.classList.toggle("scrolled", scrollY > 20);
  addEventListener("scroll", onScroll, { passive: true }); onScroll();

  // Tandai menu aktif sesuai bagian yang sedang dilihat
  const navA = [...links.querySelectorAll('a[href^="#"]')];
  const spy = new IntersectionObserver((es) => es.forEach((e) => {
    if (e.isIntersecting) navA.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + e.target.id));
  }), { rootMargin: "-45% 0px -50% 0px" });
  document.querySelectorAll("section[id]").forEach((s) => spy.observe(s));

  // Animasi muncul
  const rv = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); rv.unobserve(e.target); } }), { threshold: 0.12 });
  document.querySelectorAll(".reveal").forEach((el) => rv.observe(el));

  // Penghitung angka
  const cnt = new IntersectionObserver((es) => es.forEach((e) => {
    if (!e.isIntersecting) return;
    const el = e.target, to = +el.dataset.count, suf = el.dataset.suffix || "", isRp = el.dataset.format === "rp", t0 = performance.now();
    const step = (t) => {
      const p = Math.min((t - t0) / 1400, 1), v = to * (1 - Math.pow(1 - p, 3));
      el.textContent = (isRp ? rpRingkas(v) : Math.round(v).toLocaleString("id-ID")) + suf;
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step); cnt.unobserve(el);
  }), { threshold: 0.5 });
  document.querySelectorAll("[data-count]").forEach((el) => cnt.observe(el));

  // Modal (berita & galeri)
  const modal = $("#modal"), mc = $("#modal-content");
  const open = (html, wide) => { mc.innerHTML = html; modal.classList.toggle("wide", !!wide); modal.classList.add("show"); modal.setAttribute("aria-hidden", "false"); document.body.style.overflow = "hidden"; };
  const close = () => { modal.classList.remove("show"); modal.setAttribute("aria-hidden", "true"); document.body.style.overflow = ""; if (location.search.includes("kampanye=")) history.replaceState(null, "", location.pathname + location.hash); };
  modal.addEventListener("click", (e) => { if (e.target.closest("[data-close]")) close(); });
  addEventListener("keydown", (e) => { if (e.key === "Escape") close(); });
  /* ---------- Penampil album foto (lightbox) ---------- */
  const bukaAlbum = (al, start = 0) => {
    const f = fotoAlbum(al);
    if (!f.length) return;
    let i = Math.max(0, Math.min(start, f.length - 1));
    const lb = document.createElement("div");
    lb.className = "lb"; lb.setAttribute("role", "dialog"); lb.setAttribute("aria-modal", "true"); lb.setAttribute("aria-label", judulAlbum(al));
    lb.innerHTML = `
      <div class="lb-top">
        <div class="lb-title"><strong>${esc(judulAlbum(al))}</strong>${al.tanggal ? `<small>${fmtTgl(al.tanggal)}</small>` : ""}</div>
        <span class="lb-no"></span>
        <button class="lb-btn lb-x" aria-label="Tutup">${icon("x")}</button>
      </div>
      <div class="lb-stage">
        ${f.length > 1 ? `<button class="lb-btn lb-nav lb-prev" aria-label="Foto sebelumnya">${icon("prev")}</button>` : ""}
        <img class="lb-img" alt="">
        ${f.length > 1 ? `<button class="lb-btn lb-nav lb-next" aria-label="Foto berikutnya">${icon("next")}</button>` : ""}
      </div>
      <p class="lb-cap"></p>
      ${al.keterangan && al.judul ? `<p class="lb-desc">${esc(al.keterangan)}</p>` : ""}
      ${f.length > 1 ? `<div class="lb-thumbs">${f.map((x, k) => `<button data-k="${k}" aria-label="Foto ${k + 1}"><img src="${esc(x.src)}" alt="" loading="lazy"></button>`).join("")}</div>` : ""}`;
    document.body.appendChild(lb);
    document.body.style.overflow = "hidden";
    const im = lb.querySelector(".lb-img"), cap = lb.querySelector(".lb-cap"), no = lb.querySelector(".lb-no");
    const show = () => {
      im.classList.remove("in");
      im.onload = () => im.classList.add("in");
      im.src = f[i].src; im.alt = f[i].teks || judulAlbum(al);
      cap.textContent = f[i].teks || ""; cap.hidden = !f[i].teks;
      no.textContent = f.length > 1 ? `${i + 1} / ${f.length}` : "";
      lb.querySelectorAll(".lb-thumbs button").forEach((b, k) => { b.classList.toggle("on", k === i); if (k === i) b.scrollIntoView({ block: "nearest", inline: "center", behavior: "smooth" }); });
      [f[i + 1], f[i - 1]].forEach((x) => { if (x) new Image().src = x.src; }); // muat lebih awal
    };
    const go = (d) => { i = (i + d + f.length) % f.length; show(); };
    const tutup = () => { lb.remove(); document.body.style.overflow = ""; removeEventListener("keydown", key); };
    const key = (e) => { if (e.key === "Escape") tutup(); else if (e.key === "ArrowRight") go(1); else if (e.key === "ArrowLeft") go(-1); };
    addEventListener("keydown", key);
    lb.addEventListener("click", (e) => {
      if (e.target.closest(".lb-x") || e.target === lb || e.target.classList.contains("lb-stage")) return tutup();
      if (e.target.closest(".lb-prev")) return go(-1);
      if (e.target.closest(".lb-next")) return go(1);
      const t = e.target.closest("[data-k]"); if (t) { i = +t.dataset.k; show(); }
    });
    let x0 = null;
    lb.addEventListener("touchstart", (e) => { x0 = e.touches[0].clientX; }, { passive: true });
    lb.addEventListener("touchend", (e) => { if (x0 === null) return; const dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1); x0 = null; });
    show();
    lb.querySelector(".lb-x").focus();
  };

  const act = (e) => {
    if (e.type === "keydown" && e.key !== "Enter") return;
    const n = e.target.closest("[data-news]"), g = e.target.closest("[data-gal]");
    if (n) {
      const b = br.item[+n.dataset.news];
      open(`<div class="m-img">${img(b.gambar, b.judul)}</div><div class="m-body"><time>${icon("calendar")} ${fmtTgl(b.tanggal)}${b.kategori ? " · " + esc(b.kategori) : ""}</time><h2>${esc(b.judul)}</h2>${String(b.isi || b.ringkasan).split(/\n\s*\n/).map((p) => `<p>${esc(p)}</p>`).join("")}</div>`);
    } else if (g) {
      bukaAlbum(gl.item[+g.dataset.gal], 0);
    }
  };
  document.addEventListener("click", act);
  document.addEventListener("keydown", act);

  /* ---------- Kampanye: filter, detail, donasi, bagikan ---------- */
  const toast = (msg) => {
    let t = $("#toast");
    if (!t) { t = document.createElement("div"); t.id = "toast"; t.className = "toast"; document.body.appendChild(t); }
    t.textContent = msg; t.classList.add("show");
    clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove("show"), 2200);
  };
  const salin = async (txt, msg = "Berhasil disalin") => {
    try { await navigator.clipboard.writeText(txt); }
    catch { const a = document.createElement("textarea"); a.value = txt; document.body.appendChild(a); a.select(); document.execCommand("copy"); a.remove(); }
    toast(msg);
  };
  const D = S.donasi || {};
  const waAdmin = () => (D.whatsappKonfirmasi || S.kontak?.whatsapp || "").replace(/\D/g, "");

  const bukaDetail = (k) => {
    const done = selesai(k);
    open(`
      <div class="m-img">${img(k.gambar, k.judul, "hand")}</div>
      <div class="m-body">
        <time>${k.kategori ? esc(k.kategori) + " · " : ""}${icon("clock")} ${sisaTeks(k)}</time>
        <h2>${esc(k.judul)}</h2>
        <div class="camp-prog box">
          <div class="camp-row"><strong class="money big">${rp(k.terkumpul)}</strong><span class="pct">${persenTeks(k)}</span></div>
          ${progressBar(k)}
          <div class="camp-row small"><span>terkumpul dari target ${rp(k.target)}</span><span>${icon("users")} ${(Number(k.donatur) || 0).toLocaleString("id-ID")} donatur</span></div>
        </div>
        <div class="m-actions">
          ${done ? "" : `<button class="btn btn-primary" data-act="donasi" data-id="${esc(k.id)}">${icon("heart")} Donasi Sekarang</button>`}
          <a class="btn btn-wa" href="${shareWA(k)}" target="_blank" rel="noopener">${icon("whatsapp")} Bagikan</a>
          <button class="btn btn-soft" data-act="salin-link" data-id="${esc(k.id)}">${icon("link")} Salin Tautan</button>
        </div>
        <h3 class="m-sub">Cerita Program</h3>
        ${String(k.cerita || k.ringkasan || "").split(/\n\s*\n/).map((p) => `<p>${esc(p)}</p>`).join("")}
        ${window.DB?.aktif ? `<h3 class="m-sub">Donatur Terbaru</h3><div class="donors" id="donors"><p class="small muted">Memuat…</p></div>` : ""}
      </div>`);
    if (window.DB?.aktif) DB.donaturTerbaru(k.id, 10).then((rows) => {
      const el = $("#donors"); if (!el) return;
      el.innerHTML = rows.length ? rows.map((d) => `
        <div class="donor"><span class="initial">${esc((d.nama || "H")[0])}</span>
          <div><strong>${esc(d.nama)}</strong> <span class="money">${rp(d.nominal)}</span>
          <small>${fmtTgl(d.created_at)}</small>${d.doa ? `<p>“${esc(d.doa)}”</p>` : ""}</div></div>`).join("")
        : `<p class="small muted">Jadilah donatur pertama untuk program ini 🤲</p>`;
    });
    history.replaceState(null, "", "?kampanye=" + encodeURIComponent(k.id) + location.hash);
  };

  const bukaDonasi = (k) => {
    const kode = D.kodeUnik ? Math.floor(Math.random() * 899) + 101 : 0;
    const rek = D.rekening || [];
    open(`
      <div class="m-body donate">
        <span class="eyebrow">${esc(D.judulPopup || "Salurkan Donasi")}</span>
        <h2 class="m-title">${esc(k.judul)}</h2>
        ${progressBar(k)}
        <p class="small muted">${rp(k.terkumpul)} terkumpul · ${persenTeks(k)} dari target</p>

        <div class="step"><span class="step-n">1</span><h3>Pilih nominal donasi</h3></div>
        <div class="nominal">
          ${(D.pilihanNominal || []).map((n) => `<button class="chip" data-nom="${n}">${rpRingkas(n).replace("Rp ", "")}</button>`).join("")}
        </div>
        <label class="field"><span>Nominal lain</span>
          <div class="input-rp"><b>Rp</b><input id="d-nom" inputmode="numeric" placeholder="0"></div>
        </label>

        <div class="step"><span class="step-n">2</span><h3>Pilih metode pembayaran</h3></div>
        <div class="tabs">
          ${D.qris !== undefined ? `<button class="tab active" data-tab="qris">${icon("qr")} QRIS</button>` : ""}
          ${rek.length ? `<button class="tab ${D.qris === undefined ? "active" : ""}" data-tab="bank">${icon("bank")} Transfer Bank</button>` : ""}
        </div>
        <div class="tab-pane" data-pane="qris">
          <div class="qris">
            ${D.qris ? `<img src="${esc(D.qris)}" alt="QRIS ${esc(D.qrisNama)}">` : ph("Gambar QRIS belum diatur (donasi.qris di config.js)", "qr")}
            <p><strong>${esc(D.qrisNama || id.nama)}</strong><br><span class="small muted">Scan dengan m-banking atau e-wallet (GoPay, OVO, DANA, ShopeePay, dll.)</span></p>
            ${D.qris ? `<a class="btn btn-soft btn-sm" href="${esc(D.qris)}" download="QRIS-${esc(id.singkatan || "donasi")}.png">${icon("download")} Unduh QRIS</a>` : ""}
          </div>
          <div class="total" data-total-qris hidden></div>
        </div>
        <div class="tab-pane" data-pane="bank" hidden>
          <div class="total" data-total-bank hidden></div>
          ${rek.map((r) => `
            <div class="rek">
              <div class="ic-box sm">${icon("bank")}</div>
              <div class="rek-info"><small>${esc(r.bank)}</small><strong>${esc(r.nomor)}</strong><span>a.n. ${esc(r.atasNama)}</span></div>
              <button class="btn-icon" data-copy="${esc(String(r.nomor).replace(/[^\d]/g, ""))}" title="Salin nomor rekening" aria-label="Salin nomor rekening">${icon("copy")}</button>
            </div>`).join("")}
        </div>

        <div class="step"><span class="step-n">3</span><h3>Konfirmasi donasi</h3></div>
        <label class="field"><span>Nama donatur (opsional)</span><input id="d-nama" maxlength="100" placeholder="Kosongkan untuk Hamba Allah"></label>
        <label class="field"><span>No. WhatsApp (opsional)</span><input id="d-hp" maxlength="30" inputmode="tel" placeholder="08xxxxxxxxxx"></label>
        <label class="field"><span>Doa / pesan (opsional)</span><textarea id="d-doa" rows="2" maxlength="500" placeholder="Tulis doa atau pesan…"></textarea></label>
        ${D.catatan ? `<p class="note">${esc(D.catatan)}</p>` : ""}
        <button class="btn btn-wa block" id="d-konf">${icon("whatsapp")} Konfirmasi via WhatsApp</button>
      </div>`);

    const box = $("#modal-content"), inp = $("#d-nom", box);
    let metode = D.qris !== undefined ? "qris" : "bank";
    const nominal = () => Number(inp.value.replace(/\D/g, "")) || 0;
    const refresh = () => {
      const n = nominal();
      box.querySelectorAll("[data-nom]").forEach((c) => c.classList.toggle("active", +c.dataset.nom === n));
      const tq = $("[data-total-qris]", box), tb = $("[data-total-bank]", box);
      if (tq) { tq.hidden = !n; tq.innerHTML = `Masukkan nominal <strong>${rp(n)}</strong> saat scan QRIS`; }
      if (tb) {
        tb.hidden = !n;
        tb.innerHTML = kode
          ? `<small>Transfer tepat sebesar</small><strong>${rp(n + kode)}</strong><button class="btn-icon" data-copy="${n + kode}" aria-label="Salin nominal">${icon("copy")}</button><span class="small muted">3 digit terakhir (${kode}) adalah kode unik untuk memudahkan verifikasi & ikut didonasikan.</span>`
          : `<small>Jumlah transfer</small><strong>${rp(n)}</strong>`;
      }
    };
    inp.addEventListener("input", () => { const n = nominal(); inp.value = n ? n.toLocaleString("id-ID") : ""; refresh(); });
    box.addEventListener("click", (e) => {
      const c = e.target.closest("[data-nom]"), t = e.target.closest("[data-tab]");
      if (c) { inp.value = (+c.dataset.nom).toLocaleString("id-ID"); refresh(); }
      if (t) {
        metode = t.dataset.tab;
        box.querySelectorAll("[data-tab]").forEach((x) => x.classList.toggle("active", x === t));
        box.querySelectorAll("[data-pane]").forEach((p) => (p.hidden = p.dataset.pane !== metode));
      }
    });
    if (metode === "bank") box.querySelector('[data-pane="bank"]').hidden = false, box.querySelector('[data-pane="qris"]').hidden = true;
    $("#d-konf", box).onclick = () => {
      const n = nominal();
      const total = metode === "bank" && kode && n ? n + kode : n;
      const msg = [
        `Assalamu'alaikum, saya ingin konfirmasi donasi:`,
        ``,
        `📌 Program: *${k.judul}*`,
        `💰 Nominal: *${total ? rp(total) : "-"}*`,
        `💳 Metode: ${metode === "qris" ? "QRIS" : "Transfer Bank"}`,
        `👤 Nama: ${$("#d-nama", box).value.trim() || "Hamba Allah"}`,
        $("#d-doa", box).value.trim() ? `🤲 Doa: ${$("#d-doa", box).value.trim()}` : "",
        ``,
        `Bukti transfer saya lampirkan. Terima kasih.`,
      ].filter((l, i, a) => l !== "" || a[i - 1] !== "").join("\n");
      window.open(`https://wa.me/${waAdmin()}?text=${encodeURIComponent(msg)}`, "_blank");
      // Catat ke database (status pending, diverifikasi admin)
      if (window.DB?.aktif && total > 0) {
        DB.kirimDonasi({
          kampanye_id: k.id, nominal: total, metode,
          nama: $("#d-nama", box).value.trim() || null,
          hp: $("#d-hp", box).value.trim() || null,
          doa: $("#d-doa", box).value.trim() || null,
        }).then((r) => toast(r.ok ? "Konfirmasi tercatat, menunggu verifikasi admin" : "Konfirmasi dikirim via WhatsApp"));
      }
    };
    refresh();
  };

  document.addEventListener("click", (e) => {
    const a = e.target.closest("[data-act]"), cp = e.target.closest("[data-copy]"), fl = e.target.closest("[data-filter]");
    if (cp) return salin(cp.dataset.copy, "Disalin: " + cp.dataset.copy);
    if (fl) {
      document.querySelectorAll("[data-filter]").forEach((x) => x.classList.toggle("active", x === fl));
      document.querySelectorAll(".camp").forEach((c) => (c.hidden = fl.dataset.filter !== "semua" && c.dataset.status !== fl.dataset.filter));
      return;
    }
    if (!a) return;
    const k = kpById(a.dataset.id);
    if (!k) return;
    if (a.dataset.act === "detail") bukaDetail(k);
    if (a.dataset.act === "donasi") bukaDonasi(k);
    if (a.dataset.act === "salin-link") salin(kpUrl(k), "Tautan kampanye disalin");
  });

  // Tautan langsung: website.com/?kampanye=id  → buka detail kampanye
  const qk = new URLSearchParams(location.search).get("kampanye");
  if (qk && kpById(qk)) {
    setTimeout(() => { $("#kampanye")?.scrollIntoView(); bukaDetail(kpById(qk)); }, 300);
  }

  // Formulir → WhatsApp
  const fm = $("#cform");
  if (fm) fm.onsubmit = (e) => {
    e.preventDefault();
    const d = new FormData(fm);
    window.open(waLink(`Halo ${id.nama},\n\nNama: ${d.get("nama")}\nNo. HP: ${d.get("hp") || "-"}\n\n${d.get("pesan")}`), "_blank");
  };
};

/* ---------- Mulai: ambil data (database / config.js), lalu tampilkan ---------- */
(async function boot() {
  let S = window.SITE;
  try {
    if (window.DB) {
      const [site, stat] = await Promise.all([DB.loadSite(), DB.statistik()]);
      S = site;
      // Dana & donatur = angka awal (diisi manual) + donasi terverifikasi di database
      (S.kampanye?.item || []).forEach((k) => {
        const t = stat[k.id];
        if (t) { k.terkumpul = (Number(k.terkumpul) || 0) + t.total; k.donatur = (Number(k.donatur) || 0) + t.jumlah; }
      });
    }
  } catch (e) { console.warn(e); }
  window.renderSite(S);
  document.documentElement.classList.add("ready");
})();
