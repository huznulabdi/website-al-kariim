# Website Yayasan Tenang Bersama Al-Qur'an Al-Kariim — Program, Donasi + Panel Admin

> **Isi sudah dikonfigurasi dari Growth Deck Al-Kariim 2026.** Urutan halaman: Hero → Statistik → **Program** → Khataman Sehari → **Donasi** → Hafalan Santri → Keunggulan → Transparansi → Profil → Roadmap → Testimoni → Kabar → Galeri → Pengurus → FAQ → Kontak.
> Urutan bisa diubah di **Admin → Menu Navigasi → Urutan bagian halaman**.
>
> **Bila database Supabase sudah pernah diisi isi lama**, buka **Admin → Backup & Akun → Kembalikan ke isi contoh (config.js)**, lalu klik **Simpan**, agar isi Al-Kariim yang baru tampil.
>
> Yang masih perlu diisi: rekening & QRIS asli, alamat/telepon/email, target dana tiap kampanye (angka sekarang hanya contoh), foto-foto, nama pengurus, dan tautan media sosial.


Website statis (HTML/CSS/JS) di **Vercel** dengan database **Supabase** (gratis).
Semua isi website, kampanye, rekening, QRIS, dan donasi diatur dari **halaman admin** (`/admin`), **tanpa deploy ulang**.

## Struktur

```
website-lembaga/
├── index.html            ← halaman publik
├── admin/                ← panel admin  (buka: domainanda.com/admin)
├── supabase.sql          ← ★ skema database (jalankan sekali di Supabase)
├── supabase-config.js    ← ★ isi URL & anon key Supabase (sekali saja)
├── config.js             ← isi contoh / cadangan bila database belum terhubung
├── vercel.json
└── assets/ (css, js, img, vendor)
```

## Cara kerja donasi

1. Pengunjung memilih kampanye, lalu **Donasi Sekarang**, memilih nominal, membayar lewat QRIS atau transfer (dengan kode unik), lalu menekan **Konfirmasi via WhatsApp**.
2. Konfirmasi otomatis **tercatat di database** dengan status *Menunggu*, sekaligus terkirim ke WhatsApp admin.
3. Admin mencocokkan dengan mutasi rekening/QRIS, lalu membuka **Admin → Donasi Masuk → ✓ Verifikasi**.
4. Progres kampanye, persentase, jumlah donatur, statistik, dan daftar "Donatur Terbaru" di website **langsung bertambah**.

Donasi yang masuk di luar website (tunai, transfer tanpa konfirmasi) bisa dicatat lewat **+ Catat donasi manual**.
Dana yang tampil = *Dana awal* (diisi di kampanye) + donasi terverifikasi.

---

## Pemasangan (sekali saja, ±15 menit)

### 1. Buat project Supabase
1. Daftar di **supabase.com**, lalu **New project**. Isi nama, buat password database, dan pilih region **Southeast Asia (Singapore)**.
2. Tunggu sampai project siap.

### 2. Buat tabel database
1. Buka **SQL Editor**, lalu **New query**.
2. Buka file `supabase.sql`, salin seluruh isinya, lalu tempel.
3. **Di baris paling bawah, ganti `admin@contoh.com` dengan email admin Anda.**
4. Klik **Run**. Pastikan muncul "Success".

### 3. Buat akun admin
1. Buka **Authentication**, lalu **Users**, lalu **Add user**, lalu **Create new user**.
2. Isi email (sama dengan langkah 2) dan kata sandi, lalu centang **Auto Confirm User**.
3. **Penting:** buka **Authentication → Sign In / Providers**, lalu **matikan "Allow new users to sign up"**.
   (Hanya email yang terdaftar di tabel `admin_users` yang bisa mengedit, tetapi sebaiknya pendaftaran tetap ditutup.)

### 4. Hubungkan website
1. Buka **Project Settings → API Keys** dan **Data API**.
2. Salin **Project URL** dan **anon public key** (atau *publishable key*).
3. Tempel ke `supabase-config.js`:
   ```js
   window.SUPABASE_CONFIG = {
     url: "https://abcdxyz.supabase.co",
     anonKey: "eyJhbGciOi...",
   };
   ```
   ⚠️ Jangan pernah memakai **service_role / secret key**.

### 5. Deploy ke Vercel
```bash
npm i -g vercel
cd website-lembaga
vercel --prod
```
Atau upload folder ke GitHub, lalu di Vercel pilih **Add New → Project**, Framework **Other**, lalu **Deploy**.

### 6. Isi website
1. Buka `https://domainanda.com/admin`, lalu masuk.
2. Saat pertama kali, isi contoh dari `config.js` sudah otomatis dimuat. Sesuaikan isinya, lalu klik **Simpan** (atau tekan Ctrl+S).
3. Selesai. Mulai sekarang semua perubahan cukup lewat admin.

---

## Menu admin

| Menu | Fungsi |
|---|---|
| Dashboard | Total dana, donasi menunggu, progres tiap kampanye |
| Donasi Masuk | Verifikasi / tolak / hapus, catat manual, cari, unduh CSV (Excel) |
| Kampanye | Tambah, ubah, urutkan, duplikat, dan tutup kampanye; upload gambar |
| Rekening & QRIS | Upload QRIS, daftar rekening, kode unik, nominal cepat, WA konfirmasi |
| Identitas & Tema | Nama, logo, warna, font, alamat website |
| Menu … Footer | Semua bagian website: hero, statistik, program, khataman, hafalan santri, transparansi, roadmap, profil, berita, galeri, pengurus, testimoni, FAQ, kontak, sosmed, urutan bagian |
| Backup & Akun | Unduh/pulihkan backup isi website, ganti kata sandi |

Menambah admin lain: buat user baru (langkah 3), lalu jalankan di SQL Editor:
```sql
insert into public.admin_users (email) values ('admin2@email.com');
```

## Pratinjau saat dibagikan di WhatsApp
WhatsApp tidak menjalankan JavaScript, jadi judul dan gambar pratinjau diambil dari tag `og:` di `index.html`.
Ubah tag itu secara manual (cukup sekali). Siapkan gambar 1200×630 dan tulis **URL lengkapnya**.

## Catatan
- **Keamanan:** pengunjung hanya bisa *mengirim* konfirmasi donasi. Data donatur (nomor HP, dll.) hanya bisa dilihat admin. Daftar donatur publik hanya menampilkan nama, nominal, dan doa dari donasi yang sudah diverifikasi.
- **Supabase gratis:** project bisa dijeda bila tidak ada aktivitas selama beberapa hari. Bila website tidak tampil, buka dashboard Supabase lalu klik **Restore project**.
- **Tanpa database:** bila `supabase-config.js` dikosongkan, website tetap jalan memakai `config.js` (mode statis).
- Gambar yang di-upload otomatis diperkecil (maks. 1600 px) agar website tetap ringan.

## Saat update kode
Hosting menyimpan file JS/CSS di browser pengunjung sampai 30 hari. Setiap kali mengubah file di `assets/` atau `admin/`, naikkan nomor `?v=` di `index.html` dan `admin/index.html` (misalnya `?v=20261201a` → `?v=20261215a`) agar pengunjung langsung mendapat versi baru.
