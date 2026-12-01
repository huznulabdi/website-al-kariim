/* =====================================================================
   KONFIGURASI WEBSITE — YAYASAN TENANG BERSAMA AL-QUR'AN AL-KARIIM
   ---------------------------------------------------------------------
   Isi contoh / cadangan. Setelah database Supabase terhubung, semua isi
   diatur dari halaman admin (/admin).

   - urutan  : susunan bagian di halaman (atas → bawah). Bisa diubah di
               Admin → Menu Navigasi → "Urutan bagian halaman".
   - Setiap bagian punya  tampil: true/false.
   - Ikon tersedia: check, star, heart, users, book, mushaf, moon, shield,
     phone, mail, map, clock, award, target, building, bulb, globe,
     calendar, smile, briefcase, graduation, medical, leaf, chart, gift, hand
   ===================================================================== */

window.SITE = {
  /* ---------- URUTAN BAGIAN HALAMAN ---------- */
  urutan: [
    "hero", "statistik",
    "layanan", "khataman",          // 1) PROGRAM
    "kampanye",                     // 2) DONASI
    "santri", "keunggulan", "transparansi", "profil", "roadmap",
    "testimoni", "berita", "galeri", "tim", "faq", "ajakan", "kontak",
  ],

  /* ---------- IDENTITAS LEMBAGA ---------- */
  identitas: {
    nama: "Tenang Bersama Al-Qur'an Al-Kariim",
    singkatan: "AK",
    tagline: "Ekosistem Pendidikan Qur'ani yang Mandiri",
    logo: "assets/img/logo.svg",
    favicon: "assets/img/logo.svg",
    deskripsiSEO: "Yayasan Tenang Bersama Al-Qur'an Al-Kariim — Tahfiz Mutqin bersanad, adab, Klinik Tazkiyah, dan Khataman Sehari. Dukung program melalui QRIS atau transfer bank.",
    tahunBerdiri: "",
    urlWebsite: "",
  },

  /* ---------- WARNA & TAMPILAN ---------- */
  tema: {
    warnaUtama: "#0e7c86",
    warnaKedua: "#f28c28",
    warnaGelap: "#0b2e33",
    font: "Plus Jakarta Sans",
  },

  /* ---------- MENU NAVIGASI ---------- */
  menu: [
    { label: "Beranda", href: "#beranda" },
    { label: "Program", href: "#program" },
    { label: "Donasi", href: "#kampanye" },
    { label: "Capaian", href: "#santri" },
    { label: "Tentang", href: "#profil" },
    { label: "Kabar", href: "#berita" },
    { label: "Kontak", href: "#kontak" },
  ],
  tombolMenu: { tampil: true, label: "Donasi Sekarang", href: "#kampanye" },

  /* ---------- HERO ---------- */
  hero: {
    tampil: true,
    badge: "Tahfiz Mutqin • Adab • Tazkiyah",
    judul: "Tenang Bersama Al-Qur'an, Tumbuh Menjadi Hafiz yang Beradab",
    subjudul: "Dari madrasah yang bertumbuh menuju ekosistem pendidikan Qur'ani yang mandiri — membentuk Hafiz Mutqin yang teruji adabnya, matang jiwanya, dan siap menjadi penggerak peradaban.",
    gambarLatar: "",
    tombol: [
      { label: "Lihat Program", href: "#program", gaya: "utama" },
      { label: "Dukung Program", href: "#kampanye", gaya: "garis" },
    ],
  },

  /* ---------- STATISTIK ---------- */
  statistik: {
    tampil: true,
    item: [
      { angka: 21, label: "Santri Aktif" },
      { angka: 12, label: "Alumni Tahfiz" },
      { angka: 2, label: "Alumni Tasmi' 30 Juz Bersanad" },
      { angka: 7, akhiran: "+", label: "Wilayah Asal Santri" },
    ],
  },

  /* ---------- PROGRAM (bagian "layanan") ---------- */
  layanan: {
    tampil: true,
    label: "Program Kami",
    judul: "Dari Hafalan ke Peradaban",
    deskripsi: "Hafalan, adab, kesehatan jiwa-spiritual, dan kecakapan hidup kami rancang sebagai satu perjalanan pembentukan — bukan program yang berjalan sendiri-sendiri.",
    item: [
      {
        ikon: "mushaf", badge: "Program Inti",
        judul: "Tahfiz Mutqin Bersanad",
        teks: "Hafalan Al-Qur'an yang presisi dan kuat, dari tahsin hingga 30 Juz, dengan sanad yang bersambung.",
        poin: ["Tahsin hingga hafalan 30 Juz", "Ujian bertahap & Tasmi' sekali duduk", "Tadabbur, linguistik & Ulumul Qur'an"],
      },
      {
        ikon: "award", badge: "Syarat Kelulusan",
        judul: "Adab & Karakter",
        teks: "Akhlak menjadi gerbang kelulusan. Setiap santri dibina adabnya, bukan hanya hafalannya.",
        poin: ["Rapor adab santri", "Tazkiyatun nafs", "Leadership & kemandirian"],
      },
      {
        ikon: "heart", badge: "Ratusan penerima manfaat",
        judul: "Klinik Tazkiyah",
        teks: "Layanan kesejahteraan spiritual: konseling Islami, pembinaan ibadah, dan ruqyah syar'iyyah dengan triage.",
        poin: ["Konseling Islami", "Ruqyah syar'iyyah & pembinaan ibadah", "Rujukan medis bila diperlukan"],
      },
      {
        ikon: "book", badge: "",
        judul: "Kajian Kitab",
        teks: "Kajian rutin untuk santri dan jamaah sebagai penguat pemahaman Al-Qur'an, ilmu, dan adab.",
        poin: [],
      },
      {
        ikon: "moon", badge: "",
        judul: "Thoriqoh & Pembinaan Ruhani",
        teks: "Pembinaan ruhani melalui amalan dzikir yang terbimbing guru, menumbuhkan ketenangan dan kedekatan kepada Allah.",
        poin: [],
      },
      {
        ikon: "graduation", badge: "",
        judul: "Madrasah Sore",
        teks: "Kelas Al-Qur'an sore hari untuk anak-anak — mengenalkan bacaan, hafalan, dan adab sejak dini.",
        poin: [],
      },
      {
        ikon: "building", badge: "Kemitraan",
        judul: "Program Qur'ani Lembaga",
        teks: "Program Al-Qur'an bersama lembaga pendidikan formal, salah satunya MIN 1 Kota Bandung.",
        poin: [],
      },
      {
        ikon: "bulb", badge: "",
        judul: "Riset & Living Qur'an",
        teks: "Kajian Living Qur'an, publikasi akademik, teaching factory, dan digitalisasi pembelajaran.",
        poin: [],
      },
    ],
  },

  /* ---------- KHATAMAN SEHARI ---------- */
  khataman: {
    tampil: true,
    label: "Ritme Qur'ani",
    judul: "Khataman Sehari",
    deskripsi: "Budaya lembaga bukan program sesekali, tetapi ritme harian yang menghidupkan Al-Qur'an di tengah santri dan jamaah.",
    item: [
      {
        judul: "Khataman dengan Mushaf",
        teks: "Khataman Al-Qur'an secara paralel dengan melihat mushaf.",
        waktu: "± 1–2 jam",
        catatan: "Format cepat, kolektif, dan mudah melibatkan banyak jamaah.",
      },
      {
        judul: "Khataman Bil-Hifzhi",
        teks: "Khataman dengan hafalan santri dan alumni secara bergiliran.",
        waktu: "Pukul 06.00 – 23.00",
        catatan: "Bukti kultur mutqin, stamina ruhani, dan kecintaan pada Al-Qur'an.",
      },
    ],
    penutup: "Al-Qur'an hidup sebagai kultur sehari-hari — bukan hanya kurikulum di atas kertas.",
    tombol: { label: "Ikut Khataman / Info Jadwal", href: "wa" },
  },

  /* ---------- REKENING & QRIS DONASI ---------- */
  donasi: {
    judulPopup: "Salurkan Donasi",
    qris: "",
    qrisNama: "Yayasan Tenang Bersama Al-Qur'an Al-Kariim",
    rekening: [
      { bank: "Bank Syariah Indonesia (BSI) — CONTOH", nomor: "0000000000", atasNama: "Yayasan Tenang Bersama Al-Qur'an Al-Kariim" },
    ],
    pilihanNominal: [25000, 50000, 100000, 250000, 500000, 1000000],
    kodeUnik: true,
    whatsappKonfirmasi: "",
    catatan: "Setelah transfer, mohon konfirmasi melalui WhatsApp dengan melampirkan bukti transfer. Dana sosial dicatat terpisah dari unit usaha yayasan.",
  },

  /* ---------- KAMPANYE / PROGRAM DONASI ---------- */
  kampanye: {
    tampil: true,
    label: "Donasi",
    judul: "Program yang Bisa Anda Dukung",
    deskripsi: "Pilih program yang ingin Anda dukung. Setiap rupiah dicatat dan dilaporkan agar mudah ditelusuri dan dipertanggungjawabkan.",
    item: [
      {
        id: "orang-tua-asuh-santri",
        judul: "Orang Tua Asuh Santri Tahfiz",
        kategori: "Beasiswa",
        gambar: "",
        ringkasan: "Bantu 21 santri aktif terus menghafal hingga 30 Juz dengan sanad bersambung.",
        cerita: "Saat ini 21 santri aktif sedang menempuh perjalanan hafalan — dari tahap tahsin hingga 20 Juz. Di antara mereka ada yang sedang bersiap ujian 20 Juz.\n\nDana program ini digunakan untuk beasiswa santri: biaya pembinaan tahfiz, kebutuhan harian, dan ujian/tasmi'.\n\nDua alumni kami telah menuntaskan Tasmi' 30 Juz sekali duduk dan memperoleh sanad. Mari bantu lahirnya hafiz-hafiz mutqin berikutnya.",
        target: 60000000,
        terkumpul: 0,
        donatur: 0,
        batasWaktu: "",
        status: "buka",
        unggulan: true,
      },
      {
        id: "wakaf-eco-pesantren",
        judul: "Wakaf Lahan & Pembangunan Eco-Pesantren Fase 1",
        kategori: "Wakaf",
        gambar: "",
        ringkasan: "Asrama, madrasah, masjid, dan Klinik Tazkiyah — aset wakaf yang menopang pendidikan.",
        cerita: "Eco-Pesantren dirancang sebagai titik temu pendidikan, layanan tazkiyah, riset, dan wakaf produktif: madrasah, asrama, masjid, dan Klinik Tazkiyah.\n\nPembangunan dilakukan bertahap — mengikuti kebutuhan nyata, kesiapan legal dan izin, serta masterplan. Dana wakaf dicatat dan dikelola terpisah dari dana operasional maupun unit usaha.\n\nWakaf Anda menjadi amal jariyah yang terus mengalir selama aset dimanfaatkan untuk pendidikan Al-Qur'an.",
        target: 500000000,
        terkumpul: 0,
        donatur: 0,
        batasWaktu: "",
        status: "buka",
        unggulan: false,
      },
      {
        id: "klinik-tazkiyah-dhuafa",
        judul: "Layanan Tazkiyah & Konseling untuk Dhuafa",
        kategori: "Kesejahteraan Spiritual",
        gambar: "",
        ringkasan: "Hadirkan konseling Islami dan pembinaan ibadah bagi yang membutuhkan, tanpa biaya.",
        cerita: "Layanan tazkiyah dan ruqyah telah menjangkau ratusan penerima manfaat. Banyak yang melaporkan hati lebih tenang, lapang, dan terdorong memperbaiki diri.\n\nProgram ini membiayai layanan konseling Islami, pembinaan ibadah, dan ruqyah syar'iyyah bagi kaum dhuafa — dengan triage, persetujuan penerima layanan, dan rujukan medis bila diperlukan.\n\nCatatan: layanan ini adalah pendampingan spiritual, bukan pengganti pengobatan medis.",
        target: 30000000,
        terkumpul: 0,
        donatur: 0,
        batasWaktu: "",
        status: "buka",
        unggulan: false,
      },
      {
        id: "sedekah-khataman",
        judul: "Sedekah Khataman Sehari",
        kategori: "Majelis Qur'an",
        gambar: "",
        ringkasan: "Dukung majelis khataman harian santri, alumni, dan jamaah dari pagi hingga malam.",
        cerita: "Setiap hari, Al-Qur'an dikhatamkan dua cara: bersama-sama dengan mushaf (±1–2 jam) dan Bil-Hifzhi oleh santri serta alumni secara bergiliran dari pukul 06.00 hingga 23.00.\n\nSedekah Anda membantu kebutuhan majelis: konsumsi jamaah dan santri, mushaf, serta operasional tempat.\n\nSertakan nama dan doa Anda — insya Allah didoakan dalam majelis khataman.",
        target: 15000000,
        terkumpul: 0,
        donatur: 0,
        batasWaktu: "",
        status: "buka",
        unggulan: false,
      },
      {
        id: "digitalisasi-tahfiz",
        judul: "Riset & Digitalisasi Pembinaan Tahfiz",
        kategori: "Riset & Digital",
        gambar: "",
        ringkasan: "Sistem pencatatan hafalan, dashboard santri, dan laporan dampak yang terbuka.",
        cerita: "Agar setiap kemajuan santri dan setiap rupiah dana bisa ditelusuri, kami membangun sistem data: pencatatan hafalan dan adab, dashboard perkembangan santri, serta laporan dampak bagi donatur.\n\nDana juga dipakai untuk kajian Living Qur'an dan materi pembelajaran digital.",
        target: 25000000,
        terkumpul: 0,
        donatur: 0,
        batasWaktu: "",
        status: "buka",
        unggulan: false,
      },
    ],
  },

  /* ---------- PERJALANAN HAFALAN SANTRI ---------- */
  santri: {
    tampil: true,
    label: "Capaian",
    judul: "Perjalanan Hafalan Santri",
    deskripsi: "Kecil, tetapi sudah terbukti: santri dari Bandung, Karawang, Jakarta, Aceh, Madura, Sulawesi Selatan, hingga Sumatera Selatan.",
    targetJuz: 30,
    sorotan: "2 alumni telah menuntaskan Tasmi' 30 Juz sekali duduk dan memperoleh sanad.",
    item: [
      { nama: "Anggi Fahmi", juz: 20, status: "Persiapan ujian 20 Juz" },
      { nama: "Deha Marsan Yunus", juz: 20, status: "Persiapan ujian 20 Juz" },
      { nama: "Afif Nur Fauzan", juz: 16, status: "Lulus ujian 15 Juz" },
      { nama: "Restu Abdul Jalil", juz: 15, status: "Persiapan Tasmi' 15 Juz" },
      { nama: "Fauzan Al-Farobi", juz: 10.5, status: "Lulus ujian 10 Juz" },
    ],
    catatan: "Data santri & alumni per 3 September 2026.",
  },

  /* ---------- KEUNGGULAN ---------- */
  keunggulan: {
    tampil: true,
    label: "Mengapa Al-Kariim",
    judul: "Yang Sudah Ada Bukan Sekadar Ide",
    gambar: "",
    item: [
      { judul: "Bukti Nyata", teks: "Ada santri, alumni, penerima manfaat, arus pendapatan, karya intelektual, dan roadmap yang jelas." },
      { judul: "Kultur Qur'ani yang Hidup", teks: "Khataman Sehari dari pagi hingga malam menjadi ritme harian santri, alumni, dan jamaah." },
      { judul: "Amanah & Terpisah", teks: "Dana sosial, wakaf, dan unit usaha dicatat dengan rekening, kontrak, dan laporan yang terpisah." },
      { judul: "Jujur dalam Klaim", teks: "Manfaat tazkiyah kami sampaikan sebagai pengalaman yang dilaporkan, dengan triage dan rujukan medis bila perlu." },
    ],
  },

  /* ---------- TRANSPARANSI KEUANGAN ---------- */
  transparansi: {
    tampil: true,
    label: "Transparansi",
    judul: "Pertumbuhan Keuangan Lembaga",
    deskripsi: "Pemasukan tumbuh hampir 5× dalam tiga tahun (2023 → 2025). Kami terus memperkuat sumber pendapatan non-donasi agar pendidikan bisa disubsidi dari usaha produktif.",
    tahun: [
      { tahun: "2023", pemasukan: 50453000, pengeluaran: 46957000, catatan: "" },
      { tahun: "2024", pemasukan: 172878000, pengeluaran: 170949000, catatan: "" },
      { tahun: "2025", pemasukan: 249354000, pengeluaran: 244142000, catatan: "+44% vs 2024" },
      { tahun: "2026", pemasukan: 67633000, pengeluaran: 75223000, catatan: "berjalan (YTD)" },
    ],
    judulSumber: "Sumber pemasukan 2025",
    sumber: [
      { label: "CSR & Donatur Tahfiz", persen: 57.9 },
      { label: "Program MIN 1 Kota Bandung", persen: 38.7 },
      { label: "Madrasah Sore", persen: 3.5 },
    ],
    catatan: "Sumber: data keuangan pengelola. Tahun 2026 masih berjalan dan tidak dibandingkan sebagai tahun penuh.",
  },

  /* ---------- PROFIL / TENTANG ---------- */
  profil: {
    tampil: true,
    label: "Tentang Kami",
    judul: "Yayasan Tenang Bersama Al-Qur'an Al-Kariim",
    gambar: "",
    paragraf: [
      "Al-Kariim tumbuh dari sebuah madrasah tahfiz yang kini memiliki santri dan alumni dari berbagai daerah, layanan kesejahteraan spiritual dengan ratusan penerima manfaat, serta arus pendapatan yang terus bertambah.",
      "Kami tidak hanya ingin \"mencetak hafiz\", tetapi membangun manusia Qur'ani yang utuh — dan lembaga yang tidak rapuh secara finansial. Karena itu misi sosial-pendidikan dijalankan oleh yayasan, sementara unit usaha produktif menjadi sumber subsidi bagi pendidikan.",
    ],
    visi: "Menjadi ekosistem pendidikan Qur'ani yang mandiri, melahirkan Hafiz Mutqin yang teruji adabnya, matang jiwanya, profesional, dan menjadi penggerak peradaban.",
    misi: [
      "Al-Qur'an — Tahfiz Mutqin bersanad, tadabbur, linguistik, dan Ulumul Qur'an.",
      "Adab — akhlak sebagai gerbang kelulusan, tazkiyatun nafs, leadership, dan kemandirian.",
      "Spiritual — konseling Islami, pembinaan ibadah, serta ruqyah syar'iyyah dengan triage.",
      "Riset — Living Qur'an, publikasi akademik, teaching factory, dan digitalisasi.",
      "Mandiri — wakaf produktif dan unit usaha yang menopang biaya pendidikan.",
    ],
  },

  /* ---------- ROADMAP ---------- */
  roadmap: {
    tampil: true,
    label: "Roadmap 10 Tahun",
    judul: "Bertahap, Bukan Sekaligus",
    deskripsi: "Setiap tahap fisik mengikuti bukti kebutuhan, kesiapan legal, dan kemampuan arus kas.",
    item: [
      { tahap: "Tahun 1", nama: "Foundation", teks: "Legal holding, silabus, SOP triage, buku & karya intelektual, pilot 10–15 santri, lahan & masterplan." },
      { tahap: "Tahun 2", nama: "Operationalize", teks: "Asrama, madrasah & klinik fase 1, coffee shop, sistem akademik, layanan klinik." },
      { tahap: "Tahun 3", nama: "Leverage", teks: "Eco-retreat, corporate retreat, teaching factory; target 40–60% subsidi operasional dari usaha." },
      { tahap: "Tahun 5", nama: "Autonomous", teks: "100% biaya pendidikan dari dividen usaha dan wakaf produktif; wisuda paripurna." },
      { tahap: "Tahun 10", nama: "Legacy", teks: "Benchmark nasional, e-learning global, replikasi model, dan suksesi kepemimpinan." },
    ],
    catatan: "Target adalah aspirasi strategis, bukan proyeksi yang telah diaudit.",
  },

  /* ---------- TESTIMONI ---------- */
  testimoni: {
    tampil: true,
    label: "Suara Penerima Manfaat",
    judul: "Ketenangan yang Mereka Rasakan",
    item: [
      { nama: "Penerima manfaat", peran: "Dokter — tetap menjalani penanganan medis", teks: "Batin terasa tenang… ada keinginan yang kuat untuk selalu memperbaiki diri." },
      { nama: "H.A.", peran: "Penerima layanan ruqyah", teks: "Sekarang lebih lapang, kayak lebih bertawakal ke Allah." },
      { nama: "Penerima manfaat", peran: "Penerima layanan ruqyah", teks: "Setelah diruqyah, saya tidak pernah lagi marah. Tidak pernah lagi emosi." },
    ],
    catatan: "Pengalaman spiritual/psikologis adalah laporan penerima layanan, bukan klaim penyembuhan medis. Kutipan dipendekkan tanpa mengubah makna.",
  },

  /* ---------- BERITA / KABAR ---------- */
  berita: {
    tampil: true,
    label: "Kabar Al-Kariim",
    judul: "Kabar & Laporan Terbaru",
    item: [
      {
        judul: "Musyawarah Pengembangan Lembaga 2026",
        tanggal: "2026-09-03",
        kategori: "Kelembagaan",
        gambar: "",
        ringkasan: "Al-Kariim memaparkan capaian dan arah 180 hari ke depan bersama guru pembimbing, konsultan, dan calon mitra.",
        isi: "Al-Kariim menggelar musyawarah bersama guru pembimbing, konsultan pengembangan yayasan, dan calon mitra strategis untuk menata bukti awal yang telah ada menjadi lembaga yang mandiri dan berkelanjutan.\n\nAgenda 180 hari ke depan: Diagnose (audit tata kelola & keuangan), Design (struktur organisasi, SOP, kerangka dampak), Pilot (program korporasi, publishing, CRM donatur, dashboard santri), hingga Ready (studi kelayakan Eco-Pesantren dan proposal pendanaan).\n\nPrioritas pendanaan disusun dengan prinsip \"de-risk sebelum build\": tata kelola & legal, data dampak, mesin pendapatan, brand & fundraising, baru kemudian pembangunan fisik.",
      },
      {
        judul: "Dua Alumni Tuntaskan Tasmi' 30 Juz Bersanad",
        tanggal: "2026-09-03",
        kategori: "Capaian",
        gambar: "",
        ringkasan: "Dua alumni Al-Kariim telah menyelesaikan Tasmi' 30 Juz sekali duduk dan memperoleh sanad.",
        isi: "Alhamdulillah, dua alumni Al-Kariim telah menuntaskan Tasmi' 30 Juz dalam sekali duduk dan memperoleh sanad.\n\nSaat ini 21 santri aktif melanjutkan perjalanan hafalan — dua di antaranya sedang bersiap ujian 20 Juz. Data per 3 September 2026.",
      },
      {
        judul: "Khataman Sehari Menjadi Ritme Harian",
        tanggal: "2026-09-03",
        kategori: "Kegiatan",
        gambar: "",
        ringkasan: "Khataman dengan mushaf dan khataman Bil-Hifzhi pukul 06.00–23.00 menghidupkan Al-Qur'an setiap hari.",
        isi: "Al-Kariim menjalankan dua format khataman: khataman bersama dengan mushaf secara paralel (±1–2 jam) yang mudah diikuti jamaah, dan khataman Bil-Hifzhi oleh santri dan alumni secara bergiliran dari pukul 06.00 hingga 23.00.\n\nJamaah yang ingin ikut atau mengetahui jadwal dapat menghubungi kami melalui WhatsApp.",
      },
    ],
  },

  /* ---------- GALERI ---------- */
  galeri: {
    tampil: true,
    label: "Galeri",
    judul: "Dokumentasi Kegiatan",
    // Satu kegiatan = satu album. foto: [{ src: "url-gambar", teks: "keterangan foto" }]
    item: [
      { judul: "Khataman Bil-Hifzhi", tanggal: "", keterangan: "", foto: [] },
      { judul: "Setoran hafalan santri", tanggal: "", keterangan: "", foto: [] },
      { judul: "Tasmi' 30 Juz", tanggal: "", keterangan: "", foto: [] },
      { judul: "Kajian kitab", tanggal: "", keterangan: "", foto: [] },
      { judul: "Madrasah Sore", tanggal: "", keterangan: "", foto: [] },
      { judul: "Konsep kawasan Eco-Pesantren (ilustrasi)", tanggal: "", keterangan: "", foto: [] },
    ],
  },

  /* ---------- TIM ---------- */
  tim: {
    tampil: true,
    label: "Pengurus",
    judul: "Guru & Pengurus",
    item: [
      { nama: "Nama Pimpinan", jabatan: "Pimpinan / Pembina", foto: "" },
      { nama: "Nama Guru", jabatan: "Guru Pembimbing Tahfiz", foto: "" },
      { nama: "Nama Pengurus", jabatan: "Klinik Tazkiyah", foto: "" },
      { nama: "Nama Pengurus", jabatan: "Bendahara", foto: "" },
    ],
  },

  /* ---------- FAQ ---------- */
  faq: {
    tampil: true,
    label: "FAQ",
    judul: "Pertanyaan yang Sering Diajukan",
    item: [
      { tanya: "Bagaimana cara berdonasi?", jawab: "Pilih program di bagian Donasi, klik \"Donasi Sekarang\", lalu scan QRIS atau transfer ke rekening yang tertera. Setelah itu konfirmasi via WhatsApp." },
      { tanya: "Apa fungsi kode unik?", jawab: "Kode unik (3 digit terakhir) memudahkan kami mencocokkan transfer Anda. Kode unik ikut disalurkan sebagai donasi." },
      { tanya: "Apakah dana donasi dipisahkan dari unit usaha yayasan?", jawab: "Ya. Dana sosial, wakaf, dan unit usaha dicatat dengan rekening, kontrak, dan laporan yang terpisah. Unit usaha justru diarahkan untuk mensubsidi pendidikan." },
      { tanya: "Apakah layanan ruqyah/tazkiyah menggantikan pengobatan medis?", jawab: "Tidak. Layanan tazkiyah adalah pendampingan spiritual. Kami melakukan triage dan menyarankan rujukan medis bila diperlukan." },
      { tanya: "Bagaimana mendaftar menjadi santri atau ikut khataman?", jawab: "Silakan hubungi kami melalui WhatsApp di bagian Kontak untuk informasi pendaftaran dan jadwal khataman." },
      { tanya: "Bisakah berdonasi tanpa nama?", jawab: "Bisa. Kosongkan nama, donasi akan dicatat sebagai Hamba Allah." },
    ],
  },

  /* ---------- AJAKAN ---------- */
  ajakan: {
    tampil: true,
    judul: "Jadilah Bagian dari Lahirnya Hafiz Mutqin Berikutnya",
    teks: "Dukung program santri, wakaf Eco-Pesantren, atau sedekah khataman — dan bagikan kepada keluarga serta sahabat.",
    tombol: { label: "Donasi Sekarang", href: "#kampanye" },
  },

  /* ---------- KONTAK ---------- */
  kontak: {
    tampil: true,
    label: "Kontak",
    judul: "Hubungi Kami",
    alamat: "Alamat yayasan (isi di Admin → Kontak)",
    telepon: "",
    email: "",
    whatsapp: "628123456789",
    jamOperasional: "Setiap hari, 06.00 – 23.00",
    petaEmbed: "",
    formulir: true,
  },

  sosial: [
    { jenis: "instagram", url: "https://instagram.com/" },
    { jenis: "youtube", url: "https://youtube.com/" },
  ],

  footer: {
    tentang: "Yayasan Tenang Bersama Al-Qur'an Al-Kariim — Tahfiz Mutqin bersanad, adab, tazkiyah, dan kemandirian lembaga.",
    tautanCepat: [
      { label: "Program", href: "#program" },
      { label: "Donasi", href: "#kampanye" },
      { label: "Transparansi", href: "#transparansi" },
      { label: "Kontak", href: "#kontak" },
    ],
    hakCipta: "Yayasan Tenang Bersama Al-Qur'an Al-Kariim.",
  },

  tombolWAMelayang: true,
};
