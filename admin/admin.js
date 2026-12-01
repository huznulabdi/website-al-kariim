/* =====================================================================
   PANEL ADMIN — mengelola seluruh isi website & donasi tanpa deploy ulang
   ===================================================================== */
(function () {
  const $ = (q, el = document) => el.querySelector(q);
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const rp = (n) => "Rp " + Math.round(Number(n) || 0).toLocaleString("id-ID");
  const clone = (o) => JSON.parse(JSON.stringify(o ?? {}));
  const slug = (s) => String(s || "").toLowerCase().normalize("NFKD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 60);
  const tgl = (d) => new Date(d).toLocaleString("id-ID", { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" });
  const h = (html) => { const t = document.createElement("template"); t.innerHTML = html.trim(); return t.content.firstElementChild; };

  /* ---------- Ikon ---------- */
  const P = {
    dash: "M3 3h7v9H3zM14 3h7v5h-7zM14 12h7v9h-7zM3 16h7v5H3z",
    money: "M2 6h20v12H2zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM6 12h.01M18 12h.01",
    heart: "M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7z",
    bank: "M3 21h18M3 10h18M5 6l7-3 7 3M4 10v11M20 10v11M8 14v3M12 14v3M16 14v3",
    building: "M3 21h18M5 21V7l8-4v18M19 21V11l-6-4M9 9v.01M9 12v.01M9 15v.01M9 18v.01",
    menu: "M3 6h18M3 12h18M3 18h18",
    star: "M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01z",
    chart: "M3 3v18h18M18 17V9M13 17V5M8 17v-3",
    info: "M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM12 16v-4M12 8h.01",
    grid: "M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z",
    award: "M12 15a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM8.21 13.89 7 23l5-3 5 3-1.21-9.12",
    news: "M4 4h16v16H4zM8 8h8M8 12h8M8 16h5",
    image: "M5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zM8.5 10a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3zM21 15l-5-5L5 21",
    users: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75",
    quote: "M3 21c3 0 7-1 7-8V5H3v8h4c0 4-2 5-4 5zM14 21c3 0 7-1 7-8V5h-7v8h4c0 4-2 5-4 5z",
    help: "M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3M12 17h.01",
    mega: "M3 11v2a1 1 0 0 0 1 1h3l5 4V6L7 10H4a1 1 0 0 0-1 1zM16 8a5 5 0 0 1 0 8",
    phone: "M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z",
    layout: "M3 3h18v18H3zM3 9h18M9 21V9",
    db: "M12 8c4.97 0 9-1.34 9-3s-4.03-3-9-3-9 1.34-9 3 4.03 3 9 3zM21 12c0 1.66-4 3-9 3s-9-1.34-9-3M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5",
    up: "M18 15l-6-6-6 6", down: "M6 9l6 6 6-6", left: "M15 18l-6-6 6-6", right: "M9 18l6-6-6-6",
    copy: "M9 9h11a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-9a2 2 0 0 1-2-2zM5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1",
    trash: "M3 6h18M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6M10 11v6M14 11v6M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2",
    upload: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M17 8l-5-5-5 5M12 3v12",
    book: "M2 4h7a3 3 0 0 1 3 3v13a2 2 0 0 0-2-2H2zM22 4h-7a3 3 0 0 0-3 3v13a2 2 0 0 1 2-2h8z",
    clock: "M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM12 6v6l4 2",
    flag: "M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1zM4 22v-7",
    logout: "M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9",
  };
  const icon = (n) => `<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="${P[n] || P.info}"/></svg>`;

  /* ---------- Toast ---------- */
  const toast = (msg, bad) => {
    const t = $("#toast"); t.textContent = msg; t.className = "toast show" + (bad ? " bad" : "");
    clearTimeout(t._h); t._h = setTimeout(() => (t.className = "toast"), bad ? 4500 : 2400);
  };

  /* ---------- Status ---------- */
  const sb = DB.sb;
  let data = null;          // isi website (JSON)
  let donasi = [];          // semua catatan donasi
  let dirty = false;
  let current = "dashboard";

  const markDirty = () => {
    dirty = true;
    $("#save-btn").disabled = false;
    $("#save-state").textContent = "● Belum disimpan";
    $("#save-state").className = "save-state";
  };
  const markSaved = () => {
    dirty = false;
    $("#save-btn").disabled = true;
    $("#save-state").textContent = "✓ Tersimpan";
    $("#save-state").className = "save-state saved";
  };
  addEventListener("beforeunload", (e) => { if (dirty) { e.preventDefault(); e.returnValue = ""; } });

  /* =====================================================================
     DEFINISI FORMULIR — setiap bagian website dan kolom yang bisa diedit
     ===================================================================== */
  const T = (key, label, o = {}) => ({ key, label, type: "text", ...o });
  const TA = (key, label, o = {}) => ({ key, label, type: "textarea", full: true, ...o });
  const N = (key, label, o = {}) => ({ key, label, type: "number", ...o });
  const IMG = (key, label, o = {}) => ({ key, label, type: "image", ...o });
  const GALLERY = (key, label, o = {}) => ({ key, label, type: "gallery", ...o });
  const COL = (key, label) => ({ key, label, type: "color" });
  const DATE = (key, label, o = {}) => ({ key, label, type: "date", ...o });
  const BOOL = (key, label, o = {}) => ({ key, label, type: "bool", full: true, ...o });
  const SEL = (key, label, options, o = {}) => ({ key, label, type: "select", options, ...o });
  const STRS = (key, label, o = {}) => ({ key, label, type: "strings", full: true, ...o });
  const LIST = (key, label, fields, o = {}) => ({ key, label, type: "list", fields, full: true, ...o });
  const TAMPIL = BOOL("tampil", "Tampilkan bagian ini di website");
  const IKON = SEL("ikon", "Ikon", ["star", "heart", "users", "book", "mushaf", "moon", "shield", "phone", "mail", "map", "clock", "award", "target", "building", "bulb", "globe", "calendar", "smile", "briefcase", "graduation", "medical", "leaf", "chart", "gift", "hand", "check"]);
  const HEAD = [T("label", "Label kecil"), T("judul", "Judul bagian")];
  const LINK = [T("label", "Teks"), T("href", "Tujuan", { hint: "#kampanye, #profil, … atau https://…" })];

  const statKampanye = (id) => {
    const v = donasi.filter((d) => d.kampanye_id === id && d.status === "terverifikasi");
    return { total: v.reduce((a, d) => a + Number(d.nominal), 0), jumlah: v.length };
  };
  const kpTotal = (k) => (Number(k.terkumpul) || 0) + statKampanye(k.id).total;
  const kpPersen = (k) => (k.target > 0 ? Math.round((kpTotal(k) / k.target) * 100) : 0);

  const SECTIONS = [
    { grup: "Utama", id: "dashboard", label: "Dashboard", icon: "dash", render: renderDashboard },
    { grup: "Utama", id: "donasi", label: "Donasi Masuk", icon: "money", render: renderDonasi, badge: () => donasi.filter((d) => d.status === "pending").length },
    {
      grup: "Utama", id: "kampanye", label: "Kampanye", icon: "heart",
      forms: [{
        path: "kampanye", judul: "Program Donasi",
        desc: "Dana terkumpul di website = Dana awal + donasi yang sudah Anda verifikasi di menu Donasi Masuk.",
        fields: [TAMPIL, ...HEAD, TA("deskripsi", "Deskripsi singkat", { rows: 2 }),
          LIST("item", "Daftar kampanye", [
            T("judul", "Judul kampanye", { full: true }),
            T("id", "ID / kode tautan", { hint: "Otomatis dari judul bila kosong. Jangan diubah setelah ada donasi." }),
            T("kategori", "Kategori"),
            IMG("gambar", "Gambar sampul", { full: true }),
            TA("ringkasan", "Ringkasan (tampil di kartu)", { rows: 2 }),
            TA("cerita", "Cerita lengkap", { rows: 7, hint: "Pisahkan paragraf dengan baris kosong." }),
            N("target", "Target dana (Rp)"),
            N("terkumpul", "Dana awal (Rp)", { hint: "Dana yang masuk di luar sistem / sebelum website dipakai." }),
            N("donatur", "Jumlah donatur awal"),
            DATE("batasWaktu", "Batas waktu", { hint: "Kosongkan = tanpa batas waktu." }),
            SEL("status", "Status", [["buka", "Dibuka"], ["selesai", "Selesai / ditutup"]]),
            BOOL("unggulan", "Tandai sebagai \"Mendesak\" (tampil paling depan)"),
          ], {
            label1: (k) => k.judul || "Kampanye baru",
            sub: (k) => `${kpPersen(k)}% · ${rp(kpTotal(k))}${k.status === "selesai" ? " · selesai" : ""}`,
            info: (k) => { const s = statKampanye(k.id); return s.jumlah ? `Dari database: <b>${rp(s.total)}</b> dari ${s.jumlah} donasi terverifikasi. Total tampil di website: <b>${rp(kpTotal(k))}</b> (${kpPersen(k)}%).` : ""; },
            baru: { judul: "", id: "", kategori: "", gambar: "", ringkasan: "", cerita: "", target: 10000000, terkumpul: 0, donatur: 0, batasWaktu: "", status: "buka", unggulan: false },
          }),
        ],
      }],
    },
    {
      grup: "Pembayaran", id: "pembayaran", label: "Rekening & QRIS", icon: "bank",
      forms: [{
        path: "donasi", judul: "Pengaturan Donasi",
        fields: [
          T("judulPopup", "Judul popup donasi"),
          T("whatsappKonfirmasi", "WhatsApp admin konfirmasi", { hint: "Format 62812…; kosong = pakai nomor di Kontak" }),
          IMG("qris", "Gambar QRIS", { full: true }),
          T("qrisNama", "Nama merchant QRIS"),
          BOOL("kodeUnik", "Gunakan kode unik 3 digit untuk transfer bank"),
          { key: "pilihanNominal", label: "Pilihan nominal cepat (Rp)", type: "numbers", full: true },
          TA("catatan", "Catatan untuk donatur", { rows: 2 }),
          LIST("rekening", "Rekening bank", [T("bank", "Nama bank"), T("nomor", "Nomor rekening"), T("atasNama", "Atas nama")], { label1: (r) => r.bank || "Rekening baru", sub: (r) => r.nomor || "", baru: { bank: "", nomor: "", atasNama: "" } }),
        ],
      }],
    },
    {
      grup: "Konten Website", id: "identitas", label: "Identitas & Tema", icon: "building",
      forms: [
        { path: "identitas", judul: "Identitas Lembaga", fields: [T("nama", "Nama lembaga"), T("singkatan", "Singkatan"), T("tagline", "Tagline", { full: true }), IMG("logo", "Logo"), IMG("favicon", "Ikon tab browser (favicon)"), TA("deskripsiSEO", "Deskripsi untuk Google (SEO)", { rows: 2 }), N("tahunBerdiri", "Tahun berdiri"), T("urlWebsite", "Alamat website", { hint: "Contoh: https://yayasananda.org — dipakai di tautan yang dibagikan" })] },
        { path: "tema", judul: "Warna & Huruf", fields: [COL("warnaUtama", "Warna utama"), COL("warnaKedua", "Warna aksen"), COL("warnaGelap", "Warna gelap / footer"), T("font", "Font (Google Fonts)", { hint: "Contoh: Plus Jakarta Sans, Poppins, Inter, Nunito" })] },
        { path: "", judul: "Lainnya", fields: [BOOL("tombolWAMelayang", "Tampilkan tombol WhatsApp melayang")] },
      ],
    },
    {
      grup: "Konten Website", id: "menu", label: "Menu Navigasi", icon: "menu",
      forms: [
        { path: "", judul: "Menu", fields: [LIST("menu", "Item menu", LINK, { label1: (m) => m.label || "Menu baru", sub: (m) => m.href || "", baru: { label: "", href: "#" } })] },
        { path: "tombolMenu", judul: "Tombol di pojok menu", fields: [BOOL("tampil", "Tampilkan tombol"), ...LINK] },
        { path: "", judul: "Urutan bagian halaman", desc: "Susunan bagian dari atas ke bawah. Kode yang tersedia: hero, statistik, layanan (Program), khataman, kampanye (Donasi), santri, keunggulan, transparansi, profil, roadmap, testimoni, berita, galeri, tim, faq, ajakan, kontak. Bagian yang tidak ditulis akan ditaruh di paling bawah; untuk menyembunyikan, matikan \"Tampilkan\" di menu bagian tersebut.", fields: [STRS("urutan", "Urutan (atas → bawah)")] },
      ],
    },
    {
      grup: "Konten Website", id: "hero", label: "Hero (Banner Atas)", icon: "layout",
      forms: [{ path: "hero", judul: "Banner Utama", fields: [TAMPIL, T("badge", "Teks badge", { full: true }), TA("judul", "Judul besar", { rows: 2 }), TA("subjudul", "Sub judul", { rows: 2 }), IMG("gambarLatar", "Gambar latar", { full: true }),
        LIST("tombol", "Tombol", [...LINK, SEL("gaya", "Gaya", [["utama", "Utama (berwarna)"], ["garis", "Garis (transparan)"]])], { label1: (b) => b.label || "Tombol", baru: { label: "", href: "#kampanye", gaya: "utama" } })] }],
    },
    {
      grup: "Konten Website", id: "statistik", label: "Statistik", icon: "chart",
      forms: [{ path: "statistik", judul: "Angka Statistik", desc: "Pilih \"Otomatis\" agar angka dihitung dari data kampanye & donasi.", fields: [TAMPIL,
        LIST("item", "Item statistik", [T("label", "Label"), SEL("sumber", "Sumber angka", [["", "Manual (isi angka)"], ["totalTerkumpul", "Otomatis: total dana terkumpul"], ["totalDonatur", "Otomatis: total donatur"], ["kampanyeAktif", "Otomatis: kampanye berjalan"], ["kampanyeSelesai", "Otomatis: kampanye selesai"]]), N("angka", "Angka (bila manual)"), T("akhiran", "Akhiran", { hint: "Contoh: +, %, rb" })],
          { label1: (s) => s.label || "Statistik", sub: (s) => (s.sumber ? "otomatis" : String(s.angka ?? "")), baru: { label: "", sumber: "", angka: 0, akhiran: "" } })] }],
    },
    {
      grup: "Konten Website", id: "profil", label: "Profil / Tentang", icon: "info",
      forms: [{ path: "profil", judul: "Profil Lembaga", fields: [TAMPIL, ...HEAD, IMG("gambar", "Foto", { full: true }), STRS("paragraf", "Paragraf", { multiline: true }), TA("visi", "Visi", { rows: 2 }), STRS("misi", "Misi")] }],
    },
    {
      grup: "Konten Website", id: "layanan", label: "Program", icon: "grid",
      forms: [{ path: "layanan", judul: "Program Kami", desc: "Kartu program yang tampil di bagian #program.", fields: [TAMPIL, ...HEAD, TA("deskripsi", "Deskripsi", { rows: 2 }),
        LIST("item", "Program", [IKON, T("badge", "Label kecil (opsional)", { hint: "Contoh: Program Inti" }), T("judul", "Judul", { full: true }), TA("teks", "Teks", { rows: 2 }), STRS("poin", "Poin-poin (opsional)")],
          { label1: (x) => x.judul || "Program baru", sub: (x) => x.badge || "", baru: { ikon: "star", badge: "", judul: "", teks: "", poin: [] } })] }],
    },
    {
      grup: "Konten Website", id: "khataman", label: "Khataman Sehari", icon: "book",
      forms: [
        { path: "khataman", judul: "Khataman Sehari", fields: [TAMPIL, ...HEAD, TA("deskripsi", "Deskripsi", { rows: 2 }),
          LIST("item", "Format khataman", [T("judul", "Judul", { full: true }), TA("teks", "Penjelasan", { rows: 2 }), T("waktu", "Durasi / jam", { hint: "Contoh: Pukul 06.00 – 23.00" }), TA("catatan", "Catatan", { rows: 2 })],
            { label1: (x) => x.judul || "Format baru", sub: (x) => x.waktu || "", baru: { judul: "", teks: "", waktu: "", catatan: "" } }),
          TA("penutup", "Kalimat penutup", { rows: 2 })] },
        { path: "khataman.tombol", judul: "Tombol", fields: [T("label", "Teks tombol", { hint: "Kosongkan untuk menyembunyikan" }), T("href", "Tujuan", { hint: "wa (WhatsApp), #kampanye, atau https://…" })] },
      ],
    },
    {
      grup: "Konten Website", id: "santri", label: "Hafalan Santri", icon: "award",
      forms: [{ path: "santri", judul: "Perjalanan Hafalan Santri", fields: [TAMPIL, ...HEAD, TA("deskripsi", "Deskripsi", { rows: 2 }), N("targetJuz", "Target juz (skala progres)"), TA("sorotan", "Sorotan capaian (banner)", { rows: 2 }),
        LIST("item", "Santri", [T("nama", "Nama"), N("juz", "Hafalan (juz)", { hint: "Boleh desimal, contoh 10.5" }), T("status", "Status / keterangan", { full: true })],
          { label1: (x) => x.nama || "Santri baru", sub: (x) => (x.juz ?? "") + " juz", baru: { nama: "", juz: 0, status: "" } }),
        T("catatan", "Catatan sumber data", { full: true })] }],
    },
    {
      grup: "Konten Website", id: "transparansi", label: "Transparansi", icon: "chart",
      forms: [{ path: "transparansi", judul: "Transparansi Keuangan", desc: "Angka dalam rupiah penuh, tanpa titik. Grafik dibuat otomatis.", fields: [TAMPIL, ...HEAD, TA("deskripsi", "Deskripsi", { rows: 2 }),
        LIST("tahun", "Data per tahun", [T("tahun", "Tahun"), T("catatan", "Catatan", { hint: "Contoh: berjalan (YTD)" }), N("pemasukan", "Pemasukan (Rp)"), N("pengeluaran", "Pengeluaran (Rp)")],
          { label1: (x) => x.tahun || "Tahun baru", sub: (x) => rp(x.pemasukan), baru: { tahun: "", pemasukan: 0, pengeluaran: 0, catatan: "" } }),
        T("judulSumber", "Judul komposisi sumber", { full: true }),
        LIST("sumber", "Komposisi sumber pemasukan", [T("label", "Sumber"), N("persen", "Persen (%)")], { label1: (x) => x.label || "Sumber", sub: (x) => (x.persen ?? 0) + "%", baru: { label: "", persen: 0 } }),
        T("catatan", "Catatan sumber data", { full: true })] }],
    },
    {
      grup: "Konten Website", id: "keunggulan", label: "Keunggulan", icon: "award",
      forms: [{ path: "keunggulan", judul: "Keunggulan", fields: [TAMPIL, ...HEAD, IMG("gambar", "Gambar", { full: true }), LIST("item", "Item", [T("judul", "Judul"), TA("teks", "Teks", { rows: 2 })], { label1: (x) => x.judul || "Item baru", baru: { judul: "", teks: "" } })] }],
    },
    {
      grup: "Konten Website", id: "roadmap", label: "Roadmap", icon: "flag",
      forms: [{ path: "roadmap", judul: "Roadmap", fields: [TAMPIL, ...HEAD, TA("deskripsi", "Deskripsi", { rows: 2 }),
        LIST("item", "Tahap", [T("tahap", "Waktu", { hint: "Contoh: Tahun 1" }), T("nama", "Nama tahap"), TA("teks", "Penjelasan", { rows: 2 })], { label1: (x) => (x.tahap ? x.tahap + " — " : "") + (x.nama || "Tahap baru"), baru: { tahap: "", nama: "", teks: "" } }),
        T("catatan", "Catatan", { full: true })] }],
    },
    {
      grup: "Konten Website", id: "berita", label: "Berita & Laporan", icon: "news",
      forms: [{ path: "berita", judul: "Berita / Laporan Penyaluran", fields: [TAMPIL, ...HEAD,
        LIST("item", "Daftar berita", [T("judul", "Judul", { full: true }), DATE("tanggal", "Tanggal"), T("kategori", "Kategori"), IMG("gambar", "Gambar", { full: true }), TA("ringkasan", "Ringkasan", { rows: 2 }), TA("isi", "Isi lengkap", { rows: 7, hint: "Pisahkan paragraf dengan baris kosong." })],
          { label1: (x) => x.judul || "Berita baru", sub: (x) => x.tanggal || "", baru: () => ({ judul: "", tanggal: new Date().toISOString().slice(0, 10), kategori: "Kegiatan", gambar: "", ringkasan: "", isi: "" }), tambahDiAtas: true })] }],
    },
    {
      grup: "Konten Website", id: "galeri", label: "Galeri", icon: "image",
      forms: [{ path: "galeri", judul: "Galeri Kegiatan", desc: "Satu kegiatan = satu album. Foto pertama menjadi sampul. Anda bisa memilih banyak foto sekaligus atau menyeretnya ke kotak foto.", fields: [TAMPIL, ...HEAD, LIST("item", "Kegiatan", [T("judul", "Nama kegiatan", { full: true }), DATE("tanggal", "Tanggal (opsional)"), TA("keterangan", "Keterangan singkat (opsional)", { rows: 2, full: true }), GALLERY("foto", "Foto kegiatan")], { label1: (x) => x.judul || x.keterangan || "Kegiatan baru", sub: (x) => { const n = Array.isArray(x.foto) ? x.foto.length : x.gambar ? 1 : 0; return n + " foto"; }, baru: { judul: "", tanggal: "", keterangan: "", foto: [] },
        prepare: (x) => { if (!Array.isArray(x.foto)) x.foto = x.gambar ? [{ src: x.gambar, teks: "" }] : []; if ("gambar" in x) { if (!x.judul && x.keterangan) { x.judul = x.keterangan; x.keterangan = ""; } delete x.gambar; } } })] }],
    },
    {
      grup: "Konten Website", id: "tim", label: "Pengurus", icon: "users",
      forms: [{ path: "tim", judul: "Pengurus / Tim", fields: [TAMPIL, ...HEAD, LIST("item", "Anggota", [T("nama", "Nama"), T("jabatan", "Jabatan"), IMG("foto", "Foto", { full: true })], { label1: (x) => x.nama || "Anggota baru", sub: (x) => x.jabatan || "", baru: { nama: "", jabatan: "", foto: "" } })] }],
    },
    {
      grup: "Konten Website", id: "testimoni", label: "Testimoni", icon: "quote",
      forms: [{ path: "testimoni", judul: "Testimoni", fields: [TAMPIL, ...HEAD, LIST("item", "Testimoni", [T("nama", "Nama"), T("peran", "Peran / keterangan"), TA("teks", "Isi testimoni", { rows: 3 })], { label1: (x) => x.nama || "Testimoni baru", baru: { nama: "", peran: "", teks: "" } }), TA("catatan", "Catatan di bawah testimoni", { rows: 2 })] }],
    },
    {
      grup: "Konten Website", id: "faq", label: "FAQ", icon: "help",
      forms: [{ path: "faq", judul: "Tanya Jawab", fields: [TAMPIL, ...HEAD, LIST("item", "Pertanyaan", [T("tanya", "Pertanyaan", { full: true }), TA("jawab", "Jawaban", { rows: 3 })], { label1: (x) => x.tanya || "Pertanyaan baru", baru: { tanya: "", jawab: "" } })] }],
    },
    {
      grup: "Konten Website", id: "ajakan", label: "Ajakan (CTA)", icon: "mega",
      forms: [
        { path: "ajakan", judul: "Banner Ajakan", fields: [TAMPIL, T("judul", "Judul", { full: true }), TA("teks", "Teks", { rows: 2 })] },
        { path: "ajakan.tombol", judul: "Tombol", fields: [T("label", "Teks tombol"), T("href", "Tujuan", { hint: "#kampanye, https://…, atau wa (WhatsApp)" })] },
      ],
    },
    {
      grup: "Konten Website", id: "kontak", label: "Kontak & Media Sosial", icon: "phone",
      forms: [
        { path: "kontak", judul: "Kontak", fields: [TAMPIL, ...HEAD, TA("alamat", "Alamat", { rows: 2 }), T("telepon", "Telepon"), T("whatsapp", "WhatsApp", { hint: "Format 62812xxxx (tanpa + dan spasi)" }), T("email", "Email"), T("jamOperasional", "Jam operasional"), TA("petaEmbed", "URL peta Google Maps (embed)", { rows: 2, hint: "Google Maps → Bagikan → Sematkan peta → salin URL di dalam src=\"…\"" }), BOOL("formulir", "Tampilkan formulir pesan (dikirim ke WhatsApp)")] },
        { path: "", judul: "Media Sosial", fields: [LIST("sosial", "Akun", [SEL("jenis", "Jenis", ["facebook", "instagram", "youtube", "tiktok", "globe"]), T("url", "URL")], { label1: (x) => x.jenis || "Akun", sub: (x) => x.url || "", baru: { jenis: "instagram", url: "" } })] },
      ],
    },
    {
      grup: "Konten Website", id: "footer", label: "Footer", icon: "layout",
      forms: [{ path: "footer", judul: "Footer", fields: [TA("tentang", "Teks tentang", { rows: 2 }), T("hakCipta", "Teks hak cipta", { full: true }), LIST("tautanCepat", "Tautan cepat", LINK, { label1: (x) => x.label || "Tautan", baru: { label: "", href: "#" } })] }],
    },
    { grup: "Sistem", id: "sistem", label: "Backup & Akun", icon: "db", render: renderSistem },
  ];

  /* ---------- Akses objek berdasarkan path "a.b.c" ---------- */
  const at = (root, path) => {
    if (!path) return root;
    return path.split(".").reduce((o, k) => (o[k] && typeof o[k] === "object" ? o[k] : (o[k] = {})), root);
  };

  /* =====================================================================
     PEMBANGUN FORMULIR
     ===================================================================== */
  const prevSrc = (v) => (!v ? "" : /^(https?:|data:|\/)/.test(v) ? v : "/" + v);

  async function resizeImage(file, max = 1600) {
    if (!/^image\/(jpeg|png|webp)$/.test(file.type)) return file;
    try {
      const bmp = await createImageBitmap(file);
      const s = Math.min(1, max / Math.max(bmp.width, bmp.height));
      if (s === 1 && file.size < 900 * 1024) return file;
      const c = document.createElement("canvas");
      c.width = Math.round(bmp.width * s); c.height = Math.round(bmp.height * s);
      c.getContext("2d").drawImage(bmp, 0, 0, c.width, c.height);
      const type = file.type === "image/png" ? "image/png" : "image/jpeg";
      return await new Promise((r) => c.toBlob((b) => r(b || file), type, 0.85));
    } catch { return file; }
  }
  async function uploadMedia(file) {
    const blob = await resizeImage(file);
    const ext = ((blob.type || file.type).split("/")[1] || "bin").replace("jpeg", "jpg").replace("svg+xml", "svg");
    const path = `${Date.now()}-${slug(file.name.replace(/\.[^.]+$/, "")) || "gambar"}.${ext}`;
    const { error } = await sb.storage.from("media").upload(path, blob, { cacheControl: "31536000", contentType: blob.type || file.type, upsert: false });
    if (error) throw error;
    return sb.storage.from("media").getPublicUrl(path).data.publicUrl;
  }

  function fieldEl(obj, f, onChange) {
    const changed = () => { markDirty(); onChange && onChange(); };
    const wrap = (inner) => h(`<label class="fld ${f.full ? "full" : ""}"><span>${esc(f.label)}</span></label>`);
    let el;
    const v = obj[f.key];

    if (f.type === "bool") {
      el = h(`<label class="switch ${f.full ? "fld full" : ""}" style="display:flex"><input type="checkbox" ${v !== false && v ? "checked" : ""}><span>${esc(f.label)}</span></label>`);
      if (f.key === "tampil" && v === undefined) el.querySelector("input").checked = true;
      el.querySelector("input").onchange = (e) => { obj[f.key] = e.target.checked; changed(); };
      return el;
    }

    el = wrap();
    let input;
    if (f.type === "textarea") {
      input = h(`<textarea rows="${f.rows || 3}"></textarea>`); input.value = v ?? "";
      input.oninput = () => { obj[f.key] = input.value; changed(); };
      el.append(input);
    } else if (f.type === "select") {
      const opts = f.options.map((o) => (Array.isArray(o) ? o : [o, o]));
      input = h(`<select>${opts.map(([val, lab]) => `<option value="${esc(val)}">${esc(lab)}</option>`).join("")}</select>`);
      input.value = v ?? opts[0][0];
      input.onchange = () => { obj[f.key] = input.value; changed(); };
      el.append(input);
    } else if (f.type === "color") {
      const row = h(`<div class="color-row"><input type="color"><input type="text" maxlength="7"></div>`);
      const [c, t] = row.querySelectorAll("input");
      c.value = /^#[0-9a-f]{6}$/i.test(v) ? v : "#000000"; t.value = v || "";
      c.oninput = () => { t.value = c.value; obj[f.key] = c.value; changed(); };
      t.oninput = () => { if (/^#[0-9a-f]{6}$/i.test(t.value)) { c.value = t.value; obj[f.key] = t.value; changed(); } };
      el.append(row);
    } else if (f.type === "image") {
      const box = h(`<div class="img-fld"><div class="img-prev">${icon("image")}</div><div class="col"><input type="text" placeholder="Upload gambar atau tempel URL"><div class="row"><button type="button" class="btn soft xs up">${icon("upload")} Upload</button><button type="button" class="btn ghost xs clr">Hapus</button></div><input type="file" accept="image/*" hidden></div></div>`);
      const prev = box.querySelector(".img-prev"), txt = box.querySelector("input[type=text]"), file = box.querySelector("input[type=file]");
      const show = () => { const s = prevSrc(txt.value); prev.style.backgroundImage = s ? `url("${s}")` : ""; prev.innerHTML = s ? "" : icon("image"); };
      txt.value = v || ""; show();
      txt.oninput = () => { obj[f.key] = txt.value.trim(); show(); changed(); };
      box.querySelector(".up").onclick = () => file.click();
      box.querySelector(".clr").onclick = () => { txt.value = ""; obj[f.key] = ""; show(); changed(); };
      file.onchange = async () => {
        const fl = file.files[0]; if (!fl) return;
        const b = box.querySelector(".up"); b.disabled = true; b.textContent = "Mengunggah…";
        try { const url = await uploadMedia(fl); txt.value = url; obj[f.key] = url; show(); changed(); toast("Gambar terunggah"); }
        catch (e) { toast("Upload gagal: " + e.message, true); }
        b.disabled = false; b.innerHTML = `${icon("upload")} Upload`; file.value = "";
      };
      el.append(box);
      el.addEventListener("click", (e) => { if (e.target.closest("button")) e.preventDefault(); });
    } else if (f.type === "gallery") {
      // Ubah format lama { gambar } menjadi daftar foto
      if (!Array.isArray(obj[f.key])) obj[f.key] = obj.gambar ? [{ src: obj.gambar, teks: "" }] : [];
      if ("gambar" in obj) { if (!obj.judul && obj.keterangan) { obj.judul = obj.keterangan; obj.keterangan = ""; } delete obj.gambar; }
      const arr = obj[f.key];
      for (let k = 0; k < arr.length; k++) if (typeof arr[k] === "string") arr[k] = { src: arr[k], teks: "" };
      const box = h(`<div class="galf"><div class="galf-grid"></div>
        <div class="galf-drop"><input type="file" accept="image/*" multiple hidden>
          <button type="button" class="btn soft xs up">${icon("upload")} Upload foto</button>
          <span class="hint">Bisa pilih banyak foto sekaligus, atau seret foto ke sini.</span>
          <span class="galf-prog" hidden></span></div></div>`);
      const grid = box.querySelector(".galf-grid"), file = box.querySelector("input[type=file]"), btn = box.querySelector(".up"), prog = box.querySelector(".galf-prog");
      const draw = () => {
        grid.innerHTML = "";
        arr.forEach((ft, k) => {
          const c = h(`<div class="galf-item${k === 0 ? " cover" : ""}">
            <div class="galf-img" style="background-image:url('${esc(prevSrc(ft.src)).replace(/'/g, "%27")}')">${k === 0 ? `<span class="galf-badge">Sampul</span>` : ""}<span class="galf-no">${k + 1}</span></div>
            <input type="text" placeholder="Keterangan foto (opsional)">
            <div class="galf-acts">
              <button type="button" data-a="l" title="Geser ke kiri" ${k === 0 ? "disabled" : ""}>${icon("left")}</button>
              <button type="button" data-a="cover" title="Jadikan sampul" ${k === 0 ? "disabled" : ""}>${icon("star")}</button>
              <button type="button" data-a="r" title="Geser ke kanan" ${k === arr.length - 1 ? "disabled" : ""}>${icon("right")}</button>
              <button type="button" data-a="del" class="del" title="Hapus foto">${icon("trash")}</button>
            </div></div>`);
          const t = c.querySelector("input"); t.value = ft.teks || "";
          t.oninput = () => { ft.teks = t.value; changed(); };
          c.querySelector(".galf-acts").onclick = (e) => {
            const b = e.target.closest("button"); if (!b) return; e.preventDefault();
            const a = b.dataset.a;
            if (a === "l" && k > 0) [arr[k - 1], arr[k]] = [arr[k], arr[k - 1]];
            else if (a === "r" && k < arr.length - 1) [arr[k + 1], arr[k]] = [arr[k], arr[k + 1]];
            else if (a === "cover") arr.unshift(...arr.splice(k, 1));
            else if (a === "del") { if (!confirm("Hapus foto ini dari album?")) return; arr.splice(k, 1); }
            else return;
            draw(); changed();
          };
          grid.append(c);
        });
        if (!arr.length) grid.append(h(`<p class="galf-empty">${icon("image")} Belum ada foto.</p>`));
      };
      const unggah = async (files) => {
        files = [...files].filter((x) => /^image\//.test(x.type));
        if (!files.length) return;
        btn.disabled = true; prog.hidden = false;
        let ok = 0, gagal = 0;
        for (const [k, fl] of files.entries()) {
          prog.textContent = `Mengunggah ${k + 1} dari ${files.length}…`;
          try { arr.push({ src: await uploadMedia(fl), teks: "" }); ok++; draw(); changed(); }
          catch (e) { gagal++; console.error(e); }
        }
        btn.disabled = false; prog.hidden = true; file.value = "";
        toast(gagal ? `${ok} foto terunggah, ${gagal} gagal` : `${ok} foto terunggah — jangan lupa klik Simpan`, !!gagal);
      };
      btn.onclick = (e) => { e.preventDefault(); file.click(); };
      file.onchange = () => unggah(file.files);
      const drop = box.querySelector(".galf-drop");
      ["dragenter", "dragover"].forEach((ev) => box.addEventListener(ev, (e) => { e.preventDefault(); drop.classList.add("over"); }));
      ["dragleave", "drop"].forEach((ev) => box.addEventListener(ev, (e) => { e.preventDefault(); if (ev === "drop" || !box.contains(e.relatedTarget)) drop.classList.remove("over"); }));
      box.addEventListener("drop", (e) => unggah(e.dataTransfer.files));
      draw();
      el = h(`<div class="fld full"><span>${esc(f.label)}</span></div>`); el.append(box);
      return el;
    } else if (f.type === "strings" || f.type === "numbers") {
      const isNum = f.type === "numbers";
      if (!Array.isArray(obj[f.key])) obj[f.key] = [];
      const arr = obj[f.key];
      const box = h(`<div class="strs"></div>`);
      const draw = () => {
        box.innerHTML = "";
        arr.forEach((s, i) => {
          const row = h(`<div class="row">${f.multiline ? "<textarea rows='3'></textarea>" : `<input ${isNum ? 'type="number" min="0"' : ""}>`}<button type="button" class="icon-btn" title="Hapus">${icon("trash")}</button></div>`);
          const inp = row.firstElementChild; inp.value = s ?? "";
          inp.oninput = () => { arr[i] = isNum ? Number(inp.value) || 0 : inp.value; changed(); };
          row.querySelector("button").onclick = (e) => { e.preventDefault(); arr.splice(i, 1); draw(); changed(); };
          box.append(row);
        });
        const add = h(`<button type="button" class="lst-add">+ Tambah</button>`);
        add.onclick = (e) => { e.preventDefault(); arr.push(isNum ? 0 : ""); draw(); changed(); box.querySelectorAll("input,textarea")[arr.length - 1]?.focus(); };
        box.append(add);
      };
      draw();
      el = h(`<div class="fld full"><span>${esc(f.label)}</span></div>`); el.append(box);
      return el;
    } else if (f.type === "list") {
      el = h(`<div class="fld full"><span>${esc(f.label)}</span></div>`);
      el.append(listEl(obj, f, onChange));
      return el;
    } else {
      input = h(`<input type="${f.type === "number" ? "number" : f.type === "date" ? "date" : "text"}" ${f.type === "number" ? 'min="0" step="any"' : ""}>`);
      input.value = v ?? "";
      input.oninput = () => { obj[f.key] = f.type === "number" ? (input.value === "" ? "" : Number(input.value)) : input.value; changed(); };
      el.append(input);
    }
    if (f.hint) el.append(h(`<small class="hint">${esc(f.hint)}</small>`));
    return el;
  }

  function fieldsEl(obj, fields, onChange) {
    const g = h(`<div class="grid2"></div>`);
    fields.forEach((f) => g.append(fieldEl(obj, f, onChange)));
    return g;
  }

  function listEl(obj, f, onParentChange) {
    if (!Array.isArray(obj[f.key])) obj[f.key] = [];
    const arr = obj[f.key];
    const box = h(`<div class="lst"></div>`);
    const draw = (openIdx = -1) => {
      box.innerHTML = "";
      arr.forEach((it, i) => {
        const d = h(`<details class="lst-item" ${i === openIdx ? "open" : ""}>
          <summary><span class="num">${i + 1}</span><span class="lbl"></span>
            <span class="acts">
              <button type="button" data-a="up" title="Naikkan">${icon("up")}</button>
              <button type="button" data-a="down" title="Turunkan">${icon("down")}</button>
              <button type="button" data-a="dup" title="Duplikat">${icon("copy")}</button>
              <button type="button" data-a="del" class="del" title="Hapus">${icon("trash")}</button>
            </span></summary><div class="lst-body"></div></details>`);
        const lbl = d.querySelector(".lbl");
        const upd = () => { lbl.innerHTML = esc(f.label1 ? f.label1(it, i) : `Item ${i + 1}`) + (f.sub && f.sub(it) ? `<span class="sub">${esc(f.sub(it))}</span>` : ""); };
        upd();
        d.querySelector(".acts").onclick = (e) => {
          const b = e.target.closest("button"); if (!b) return;
          e.preventDefault(); e.stopPropagation();
          const a = b.dataset.a;
          if (a === "up" && i > 0) { [arr[i - 1], arr[i]] = [arr[i], arr[i - 1]]; draw(i - 1); }
          else if (a === "down" && i < arr.length - 1) { [arr[i + 1], arr[i]] = [arr[i], arr[i + 1]]; draw(i + 1); }
          else if (a === "dup") { const c = clone(it); if ("id" in c) c.id = ""; arr.splice(i + 1, 0, c); draw(i + 1); }
          else if (a === "del") { if (!confirm(`Hapus "${f.label1 ? f.label1(it, i) : "item ini"}"?`)) return; arr.splice(i, 1); draw(); }
          else return;
          markDirty(); onParentChange && onParentChange();
        };
        let built = false;
        const build = () => {
          if (built) return; built = true;
          const body = d.querySelector(".lst-body");
          if (f.info) { const inf = f.info(it); if (inf) body.append(h(`<div class="info-box">${inf}</div>`)); }
          if (f.prepare) f.prepare(it);
          body.append(fieldsEl(it, f.fields, upd));
        };
        d.addEventListener("toggle", () => d.open && build());
        if (d.open) build();
        box.append(d);
      });
      const add = h(`<button type="button" class="lst-add">+ Tambah ${esc(f.label.toLowerCase())}</button>`);
      add.onclick = () => {
        const baru = typeof f.baru === "function" ? f.baru() : clone(f.baru || {});
        if (f.tambahDiAtas) { arr.unshift(baru); draw(0); } else { arr.push(baru); draw(arr.length - 1); }
        markDirty();
        box.querySelector("details[open]")?.scrollIntoView({ behavior: "smooth", block: "center" });
      };
      box.append(add);
    };
    draw();
    return box;
  }

  function renderForms(sec) {
    const page = $("#page");
    sec.forms.forEach((fm) => {
      const card = h(`<section class="card"><h3>${esc(fm.judul)}</h3>${fm.desc ? `<p class="desc">${esc(fm.desc)}</p>` : `<div style="height:12px"></div>`}</section>`);
      card.append(fieldsEl(at(data, fm.path), fm.fields));
      page.append(card);
    });
  }

  /* =====================================================================
     HALAMAN: DASHBOARD
     ===================================================================== */
  function renderDashboard() {
    const items = data.kampanye?.item || [];
    const pend = donasi.filter((d) => d.status === "pending");
    const ver = donasi.filter((d) => d.status === "terverifikasi");
    const total = items.reduce((a, k) => a + kpTotal(k), 0);
    const aktif = items.filter((k) => k.status !== "selesai").length;
    const page = $("#page");
    page.append(h(`<div class="stats">
      <div class="stat hl"><small>Total Dana Terkumpul</small><strong>${rp(total)}</strong><span>semua kampanye</span></div>
      <div class="stat warn"><small>Menunggu Verifikasi</small><strong>${pend.length}</strong><span>${rp(pend.reduce((a, d) => a + Number(d.nominal), 0))}</span></div>
      <div class="stat"><small>Donasi Terverifikasi</small><strong>${ver.length}</strong><span>${rp(ver.reduce((a, d) => a + Number(d.nominal), 0))} via website</span></div>
      <div class="stat"><small>Kampanye Berjalan</small><strong>${aktif}</strong><span>dari ${items.length} kampanye</span></div>
    </div>`));
    const camp = h(`<section class="card"><h3>Progres Kampanye</h3><p class="desc">Persentase dihitung dari dana awal + donasi terverifikasi.</p></section>`);
    camp.append(...(items.length ? items.map((k) => h(`<div class="camp-row">
      <div><div class="t">${esc(k.judul)}</div><div class="s">${rp(kpTotal(k))} dari ${rp(k.target)} · ${(Number(k.donatur) || 0) + statKampanye(k.id).jumlah} donatur${k.status === "selesai" ? " · selesai" : ""}</div></div>
      <div><div class="s" style="text-align:right;font-weight:700;color:var(--dark)">${kpPersen(k)}%</div><div class="prog"><div style="width:${Math.min(100, kpPersen(k))}%"></div></div></div>
    </div>`)) : [h(`<p class="empty">Belum ada kampanye.</p>`)]));
    page.append(camp);
    if (pend.length) {
      const c = h(`<section class="card"><h3>Konfirmasi Terbaru</h3><p class="desc">Cocokkan dengan mutasi rekening / QRIS sebelum diverifikasi.</p></section>`);
      c.append(donasiTable(pend.slice(0, 5)));
      c.append(h(`<button class="btn soft sm" data-go="donasi" style="margin-top:12px">Lihat semua donasi masuk →</button>`));
      page.append(c);
    }
  }

  /* =====================================================================
     HALAMAN: DONASI MASUK
     ===================================================================== */
  const kpJudul = (id) => (data.kampanye?.item || []).find((k) => k.id === id)?.judul || id;
  let fStatus = "pending", fKamp = "", fCari = "";

  function donasiTable(rows) {
    const wrap = h(`<div class="table-wrap"></div>`);
    if (!rows.length) { wrap.append(h(`<div class="empty">Tidak ada data donasi.</div>`)); return wrap; }
    const tb = h(`<table><thead><tr><th>Tanggal</th><th>Kampanye</th><th>Donatur</th><th>Nominal</th><th>Metode</th><th>Status</th><th>Aksi</th></tr></thead><tbody></tbody></table>`);
    rows.forEach((d) => {
      const wa = d.hp ? `https://wa.me/${String(d.hp).replace(/\D/g, "").replace(/^0/, "62")}` : "";
      const tr = h(`<tr>
        <td class="small">${tgl(d.created_at)}</td>
        <td class="small">${esc(kpJudul(d.kampanye_id))}</td>
        <td><strong>${esc(d.nama || "Hamba Allah")}</strong>${d.hp ? `<br><a class="small" href="${wa}" target="_blank" rel="noopener">${esc(d.hp)}</a>` : ""}${d.doa ? `<div class="doa">“${esc(d.doa)}”</div>` : ""}</td>
        <td class="nom">${rp(d.nominal)}</td>
        <td class="small">${esc({ qris: "QRIS", bank: "Transfer", tunai: "Tunai", lainnya: "Lainnya" }[d.metode] || d.metode)}</td>
        <td><span class="st ${d.status}">${esc(d.status)}</span></td>
        <td><div class="acts">
          ${d.status !== "terverifikasi" ? `<button class="btn ok xs" data-st="terverifikasi" data-id="${d.id}">✓ Verifikasi</button>` : ""}
          ${d.status === "pending" ? `<button class="btn danger xs" data-st="ditolak" data-id="${d.id}">Tolak</button>` : ""}
          ${d.status !== "pending" ? `<button class="btn ghost xs" data-st="pending" data-id="${d.id}">Batalkan</button>` : ""}
          <button class="btn ghost xs" data-del="${d.id}" title="Hapus">${icon("trash")}</button>
        </div></td></tr>`);
      tb.tBodies[0].append(tr);
    });
    wrap.append(tb);
    return wrap;
  }

  function renderDonasi() {
    const page = $("#page");
    const items = data.kampanye?.item || [];
    const count = (s) => donasi.filter((d) => s === "semua" || d.status === s).length;
    const card = h(`<section class="card">
      <div class="toolbar">
        ${["pending", "terverifikasi", "ditolak", "semua"].map((s) => `<button class="chip ${fStatus === s ? "active" : ""}" data-fs="${s}">${{ pending: "Menunggu", terverifikasi: "Terverifikasi", ditolak: "Ditolak", semua: "Semua" }[s]} (${count(s)})</button>`).join("")}
      </div>
      <div class="toolbar">
        <select id="f-kamp"><option value="">Semua kampanye</option>${items.map((k) => `<option value="${esc(k.id)}">${esc(k.judul)}</option>`).join("")}</select>
        <input class="grow" id="f-cari" placeholder="Cari nama / nomor / nominal…">
        <button class="btn soft sm" id="btn-manual">+ Catat donasi manual</button>
        <button class="btn ghost sm" id="btn-csv">Unduh CSV</button>
        <button class="btn ghost sm" id="btn-reload">Muat ulang</button>
      </div>
      <div id="manual-box"></div>
      <div id="tbl"></div>
    </section>`);
    page.append(card);
    $("#f-kamp").value = fKamp; $("#f-cari").value = fCari;

    const list = () => donasi.filter((d) =>
      (fStatus === "semua" || d.status === fStatus) && (!fKamp || d.kampanye_id === fKamp) &&
      (!fCari || [d.nama, d.hp, d.nominal, d.doa].join(" ").toLowerCase().includes(fCari.toLowerCase())));
    const draw = () => { const t = $("#tbl"); t.innerHTML = ""; t.append(donasiTable(list())); };
    draw();
    card.querySelectorAll("[data-fs]").forEach((b) => (b.onclick = () => { fStatus = b.dataset.fs; show("donasi"); }));
    $("#f-kamp").onchange = (e) => { fKamp = e.target.value; draw(); };
    $("#f-cari").oninput = (e) => { fCari = e.target.value; draw(); };
    $("#btn-reload").onclick = async () => { await loadDonasi(); show("donasi"); toast("Data diperbarui"); };
    $("#btn-csv").onclick = () => {
      const rows = [["Tanggal", "Kampanye", "Nama", "No HP", "Nominal", "Metode", "Status", "Doa"], ...list().map((d) => [new Date(d.created_at).toLocaleString("id-ID"), kpJudul(d.kampanye_id), d.nama || "Hamba Allah", d.hp || "", d.nominal, d.metode, d.status, d.doa || ""])];
      const csv = rows.map((r) => r.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(";")).join("\n");
      download(new Blob(["﻿" + csv], { type: "text/csv" }), `donasi-${new Date().toISOString().slice(0, 10)}.csv`);
    };
    $("#btn-manual").onclick = () => {
      const mb = $("#manual-box");
      if (mb.innerHTML) { mb.innerHTML = ""; return; }
      if (!items.length) return toast("Buat kampanye terlebih dahulu", true);
      const f = h(`<form class="manual"><div class="grid2">
        <label class="fld"><span>Kampanye</span><select name="k">${items.map((k) => `<option value="${esc(k.id)}">${esc(k.judul)}</option>`).join("")}</select></label>
        <label class="fld"><span>Nominal (Rp)</span><input name="n" type="number" min="1" required></label>
        <label class="fld"><span>Nama donatur</span><input name="nama" placeholder="Hamba Allah"></label>
        <label class="fld"><span>No. HP</span><input name="hp"></label>
        <label class="fld"><span>Metode</span><select name="m"><option value="bank">Transfer</option><option value="qris">QRIS</option><option value="tunai">Tunai</option><option value="lainnya">Lainnya</option></select></label>
        <label class="fld"><span>Tanggal</span><input name="t" type="datetime-local"></label>
        <label class="fld full"><span>Doa / catatan</span><input name="doa"></label>
      </div><button class="btn primary sm">Simpan sebagai terverifikasi</button></form>`);
      f.t.value = new Date(Date.now() - new Date().getTimezoneOffset() * 6e4).toISOString().slice(0, 16);
      f.onsubmit = async (e) => {
        e.preventDefault();
        const row = { kampanye_id: f.k.value, nominal: Number(f.n.value), nama: f.nama.value.trim() || null, hp: f.hp.value.trim() || null, metode: f.m.value, doa: f.doa.value.trim() || null, status: "terverifikasi", created_at: new Date(f.t.value).toISOString() };
        const { error } = await sb.from("donasi").insert(row);
        if (error) return toast("Gagal: " + error.message, true);
        toast("Donasi dicatat"); await loadDonasi(); fStatus = "terverifikasi"; show("donasi");
      };
      mb.append(f);
    };
  }

  async function tableActions(e) {
    const st = e.target.closest("[data-st]"), del = e.target.closest("[data-del]");
    if (st) {
      const { error } = await sb.from("donasi").update({ status: st.dataset.st }).eq("id", st.dataset.id);
      if (error) return toast("Gagal: " + error.message, true);
      const d = donasi.find((x) => String(x.id) === st.dataset.id); if (d) d.status = st.dataset.st;
      toast(st.dataset.st === "terverifikasi" ? "Donasi diverifikasi — progres website ikut bertambah" : "Status diperbarui");
      show(current); updateBadges();
    }
    if (del) {
      if (!confirm("Hapus catatan donasi ini secara permanen?")) return;
      const { error } = await sb.from("donasi").delete().eq("id", del.dataset.del);
      if (error) return toast("Gagal: " + error.message, true);
      donasi = donasi.filter((x) => String(x.id) !== del.dataset.del);
      toast("Dihapus"); show(current); updateBadges();
    }
  }

  /* =====================================================================
     HALAMAN: BACKUP & AKUN
     ===================================================================== */
  function download(blob, name) {
    const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = name; a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  }
  function renderSistem() {
    const page = $("#page");
    const c1 = h(`<section class="card"><h3>Backup Isi Website</h3><p class="desc">Simpan salinan seluruh isi website ke komputer, atau pulihkan dari file backup.</p>
      <div class="toolbar"><button class="btn soft sm" id="b-exp">Unduh backup (.json)</button>
      <button class="btn ghost sm" id="b-imp">Pulihkan dari file…</button><input type="file" id="b-file" accept=".json,application/json" hidden>
      <button class="btn danger sm" id="b-reset">Kembalikan ke isi contoh (config.js)</button></div></section>`);
    const c2 = h(`<section class="card"><h3>Ganti Kata Sandi</h3><p class="desc">Masuk sebagai: <b id="me"></b></p>
      <form id="pw" class="grid2"><label class="fld"><span>Kata sandi baru</span><input type="password" name="p1" minlength="8" required autocomplete="new-password"></label>
      <label class="fld"><span>Ulangi kata sandi</span><input type="password" name="p2" minlength="8" required autocomplete="new-password"></label>
      <div><button class="btn primary sm">Ganti kata sandi</button></div></form></section>`);
    page.append(c1, c2);
    sb.auth.getUser().then(({ data: u }) => ($("#me").textContent = u?.user?.email || "-"));
    $("#b-exp").onclick = () => download(new Blob([JSON.stringify(data, null, 2)], { type: "application/json" }), `backup-website-${new Date().toISOString().slice(0, 10)}.json`);
    $("#b-imp").onclick = () => $("#b-file").click();
    $("#b-file").onchange = async (e) => {
      try {
        const j = JSON.parse(await e.target.files[0].text());
        if (!j.identitas) throw new Error("Format file tidak dikenali");
        if (!confirm("Ganti seluruh isi website dengan isi file ini?")) return;
        data = j; markDirty(); toast("Backup dimuat — klik Simpan untuk menerbitkan");
      } catch (err) { toast("Gagal: " + err.message, true); }
    };
    $("#b-reset").onclick = () => {
      if (!confirm("Ganti seluruh isi website dengan isi contoh dari config.js?")) return;
      data = clone(window.SITE); markDirty(); toast("Isi contoh dimuat — klik Simpan untuk menerbitkan");
    };
    $("#pw").onsubmit = async (e) => {
      e.preventDefault(); const f = e.target;
      if (f.p1.value !== f.p2.value) return toast("Kata sandi tidak sama", true);
      const { error } = await sb.auth.updateUser({ password: f.p1.value });
      if (error) return toast("Gagal: " + error.message, true);
      f.reset(); toast("Kata sandi diganti");
    };
  }

  /* =====================================================================
     NAVIGASI & SIMPAN
     ===================================================================== */
  function buildNav() {
    const nav = $("#nav"); nav.innerHTML = "";
    let g = "";
    SECTIONS.forEach((s) => {
      if (s.grup !== g) { g = s.grup; nav.append(h(`<div class="nav-group">${esc(g)}</div>`)); }
      nav.append(h(`<button class="nav-item" data-go="${s.id}">${icon(s.icon)}<span>${esc(s.label)}</span>${s.badge ? `<span class="badge" data-badge="${s.id}" hidden></span>` : ""}</button>`));
    });
    updateBadges();
  }
  function updateBadges() {
    SECTIONS.filter((s) => s.badge).forEach((s) => {
      const b = $(`[data-badge="${s.id}"]`); if (!b) return;
      const n = s.badge(); b.textContent = n; b.hidden = !n;
    });
  }
  function show(id) {
    const sec = SECTIONS.find((s) => s.id === id) || SECTIONS[0];
    current = sec.id;
    document.querySelectorAll(".nav-item").forEach((b) => b.classList.toggle("active", b.dataset.go === sec.id));
    $("#page-title").textContent = sec.label;
    const page = $("#page"); page.innerHTML = "";
    if (sec.render) sec.render(); else renderForms(sec);
    $("#side").classList.remove("open");
    if (location.hash.slice(1) !== sec.id) history.replaceState(null, "", "#" + sec.id);
  }
  document.addEventListener("click", (e) => {
    if (e.target.closest("#page [data-st], #page [data-del]")) return tableActions(e);
    const g = e.target.closest("[data-go]");
    if (g) { e.preventDefault(); show(g.dataset.go); scrollTo(0, 0); }
  });

  function normalisasi() {
    const items = data.kampanye?.item || [];
    const used = new Set();
    items.forEach((k) => {
      let id = slug(k.id || k.judul) || "kampanye";
      let base = id, n = 2;
      while (used.has(id)) id = `${base}-${n++}`;
      used.add(id); k.id = id;
      ["target", "terkumpul", "donatur"].forEach((x) => (k[x] = Number(k[x]) || 0));
    });
  }

  async function simpan() {
    if (!dirty) return;
    normalisasi();
    const btn = $("#save-btn"); btn.disabled = true; btn.textContent = "Menyimpan…";
    const { error } = await sb.from("site_config").upsert({ id: 1, data, updated_at: new Date().toISOString() });
    btn.textContent = "Simpan";
    if (error) { btn.disabled = false; return toast("Gagal menyimpan: " + error.message, true); }
    markSaved(); $("#banner").innerHTML = ""; toast("Tersimpan & langsung tampil di website ✓");
    if (!SECTIONS.find((s) => s.id === current)?.render) show(current);
  }
  $("#save-btn").onclick = simpan;
  addEventListener("keydown", (e) => { if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "s") { e.preventDefault(); simpan(); } });

  /* =====================================================================
     LOGIN & MULAI
     ===================================================================== */
  async function loadDonasi() {
    const { data: rows, error } = await sb.from("donasi").select("*").order("created_at", { ascending: false }).limit(2000);
    if (error) toast("Gagal memuat donasi: " + error.message, true);
    donasi = rows || [];
    updateBadges();
  }

  async function masuk() {
    $("#login").hidden = true; $("#app").hidden = false;
    const { data: row, error } = await sb.from("site_config").select("data").eq("id", 1).maybeSingle();
    if (error) toast("Gagal memuat data: " + error.message, true);
    if (row?.data) { data = row.data; markSaved(); }
    else {
      data = clone(window.SITE); markDirty();
      $("#banner").innerHTML = `<div class="bn"><b>Selamat datang!</b> Database masih kosong, jadi isi contoh dari <code>config.js</code> sudah dimuat. Sesuaikan isinya lalu klik <b>Simpan</b> untuk menerbitkan.</div>`;
    }
    const id = data.identitas || {};
    $("#side-brand").innerHTML = `${id.logo ? `<img src="${esc(prevSrc(id.logo))}" alt="">` : ""}<div><strong>${esc(id.nama || "Admin")}</strong><small>Panel Admin</small></div>`;
    $("#save-btn").textContent = "Simpan";
    buildNav();
    await loadDonasi();
    show(location.hash.slice(1) || "dashboard");
  }

  async function mulai() {
    $("#menu-btn").innerHTML = icon("menu");
    $("#logout-btn").innerHTML = icon("logout");
    $("#menu-btn").onclick = () => $("#side").classList.toggle("open");
    $("#side-backdrop").onclick = () => $("#side").classList.remove("open");
    const S = window.SITE?.identitas || {};
    if (S.logo) $("#login-logo").innerHTML = `<img src="${esc(prevSrc(S.logo))}" alt="">`;

    if (!DB.aktif) { $("#setup").hidden = false; return; }
    $("#logout-btn").onclick = async () => {
      if (dirty && !confirm("Ada perubahan yang belum disimpan. Tetap keluar?")) return;
      dirty = false; await sb.auth.signOut(); location.reload();
    };

    const cekAdmin = async () => { const { data: ok } = await sb.rpc("is_admin"); return ok === true; };
    const { data: s } = await sb.auth.getSession();
    if (s?.session && (await cekAdmin())) return masuk();
    $("#login").hidden = false;

    $("#login-form").onsubmit = async (e) => {
      e.preventDefault();
      const f = e.target, err = $("#login-err"), btn = f.querySelector("button");
      err.hidden = true; btn.disabled = true; btn.textContent = "Memeriksa…";
      const { error } = await sb.auth.signInWithPassword({ email: f.email.value.trim(), password: f.password.value });
      btn.disabled = false; btn.textContent = "Masuk";
      if (error) { err.textContent = /invalid/i.test(error.message) ? "Email atau kata sandi salah." : error.message; err.hidden = false; return; }
      if (!(await cekAdmin())) {
        await sb.auth.signOut();
        err.textContent = "Akun ini tidak terdaftar sebagai admin. Tambahkan emailnya ke tabel admin_users."; err.hidden = false; return;
      }
      masuk();
    };
  }
  mulai();
})();
