# 👑 King John — Website Roti John & Roti Baghdad

Website mobile-first untuk bisnis **King John** ("Rajanya Roti John"), lengkap dengan menu yang bisa diedit, promo/voucher, checkout via WhatsApp, invoice otomatis, lokasi Google Maps, dan sertifikat halal.

Website ini **statis** (HTML/CSS/JS biasa) — artinya bisa di-hosting **gratis selamanya** di GitHub Pages, tanpa perlu server atau biaya bulanan.

---

## 📁 Isi Folder

```
king-john/
├── index.html      → struktur halaman (jarang perlu diedit)
├── style.css        → warna & tampilan (kuning-merah-hitam)
├── script.js         → "mesin" website (jarang perlu diedit)
├── config.js         → ⭐ FILE YANG PALING SERING KAMU EDIT (menu, harga, promo, no. WA, alamat, halal)
├── manifest.json     → supaya website bisa "diinstall" ke HP seperti aplikasi
├── sw.js             → supaya website tetap bisa dibuka meski sinyal lemah
└── assets/           → logo, foto menu, promo, QRIS, logo halal (SVG contoh — ganti dengan fotomu)
```

---

## ✨ Fitur yang Sudah Tersedia

1. Nama brand & logo (mudah diganti)
2. Tagline "Rajanya Roti John"
3. Menu dengan foto, harga, ukuran (M 15cm / L 20cm / XL 30cm), deskripsi, isian yang bisa dihilangkan, add-on, dan catatan khusus (pedas/tidak, tanpa sayur, dll)
4. Kategori menu: Roti John / Roti Baghdad / Add On
5. Keranjang belanja (bisa pesan banyak menu sekaligus)
6. Info gratis ongkir & syaratnya
7. Checkout otomatis ke WhatsApp toko (isi pesanan lengkap terkirim rapi)
8. Promo & voucher dengan kode diskon otomatis
9. Info pembayaran: Cash & QRIS (gambar QRIS bisa diganti)
10. **Invoice otomatis** setelah checkout (bisa dicetak/simpan PDF dari browser)
11. Alamat outlet + peta Google Maps tertanam + tombol "Buka di Google Maps"
12. Logo halal + nomor sertifikat
13. Status buka/tutup otomatis sesuai jam operasional
14. Tombol WhatsApp mengambang untuk tanya-tanya
15. Link Instagram/TikTok (bantu promosi & bisnis berkembang)
16. Bisa **"diinstall" ke HP** seperti aplikasi (Add to Home Screen) — cocok dengan permintaanmu supaya "bisa diinstall"
17. Tampilan mobile-first, otomatis rapi di semua ukuran HP

Semua fitur nomor 1–13 di atas **bisa kamu edit sendiri** cukup lewat file `config.js`, tanpa coding.

---

## ✏️ Cara Edit Isi Website (tanpa coding)

Buka file **`config.js`** dengan text editor apa saja (Notepad, atau langsung di GitHub — lihat langkah di bawah). Contoh:

**Ganti nomor WhatsApp checkout:**
```js
contact: {
  whatsappNumber: "6281234567890",   // ganti dengan nomor tokomu, format 62xxxxxxxxxx
  displayPhone: "0812-3456-7890",
```

**Tambah menu baru:** copy salah satu blok di dalam `menu: [ ... ]` lalu ubah `name`, `photo`, `basePrice`, `description`.

**Ganti harga ukuran Large/XL:** edit `priceAdd` di bagian `sizes: [ ... ]`.

**Ganti promo:** edit bagian `promos: [ ... ]`, ganti `title`, `image`, `voucherCode`, `discountPercent`.

**Ganti alamat & maps:**
1. Buka Google Maps, cari lokasi outletmu.
2. Klik "Bagikan" → salin link → tempel ke `mapsShareUrl`.
3. Klik kanan titik lokasi → klik koordinat yang muncul (misal `-6.2607, 107.1420`) untuk menyalinnya → tempel ke `mapsEmbedUrl` menggantikan angka yang ada, formatnya:
   `https://www.google.com/maps?q=LATITUDE,LONGITUDE&output=embed`

**Ganti foto menu/logo/QRIS/halal:** upload fotomu ke folder `assets/` (lewat GitHub, lihat langkah upload di bawah), lalu ganti nama filenya di `config.js`, misalnya:
```js
photo: "assets/roti-john-baru.jpg",
```

Setelah edit, simpan filenya lalu upload ulang ke GitHub (langkah "Cara Update Konten" di bagian bawah).

---

## 🚀 Cara Publish GRATIS lewat GitHub Pages (Langkah Lengkap)

### Langkah 1 — Buat Akun GitHub
1. Buka **https://github.com**
2. Klik **Sign up**, isi email, password, username → ikuti instruksi sampai akun jadi.

### Langkah 2 — Buat Repository Baru
1. Setelah login, klik tombol **"+"** di kanan atas → **New repository**.
2. Isi:
   - **Repository name**: `king-john-web` (boleh nama lain, tanpa spasi)
   - Pilih **Public**
   - Centang **"Add a README file"** (boleh dicentang atau tidak, tidak masalah)
3. Klik **Create repository**.

### Langkah 3 — Upload Semua File Website
1. Di halaman repository yang baru dibuat, klik **Add file** → **Upload files**.
2. Buka folder `king-john` di komputer/HP kamu, **seret (drag & drop) semua file dan folder** (`index.html`, `style.css`, `script.js`, `config.js`, `manifest.json`, `sw.js`, dan folder `assets`) ke halaman upload GitHub.
   - Pastikan folder `assets` ikut ter-upload beserta isinya (foto/logo).
3. Scroll ke bawah, klik **Commit changes** (tombol hijau).

### Langkah 4 — Aktifkan GitHub Pages
1. Di halaman repository, klik tab **Settings** (ada ikon gerigi ⚙️).
2. Di menu kiri, klik **Pages**.
3. Di bagian **Build and deployment** → **Source**, pilih **Deploy from a branch**.
4. Di bagian **Branch**, pilih **main** (atau `master`) dan folder **/(root)** → klik **Save**.
5. Tunggu 1–2 menit, refresh halaman. Akan muncul tulisan hijau:
   > "Your site is live at `https://USERNAME.github.io/king-john-web/`"
6. Klik link tersebut — website King John kamu sudah **online dan bisa dibuka siapa saja, gratis!** 🎉

### Langkah 5 — Bagikan ke Customer
- Bagikan link `https://USERNAME.github.io/king-john-web/` lewat status WhatsApp, Instagram bio, TikTok bio, dll.
- Kamu juga bisa buat link lebih pendek pakai layanan gratis seperti bit.ly.

---

## 📲 Cara Customer "Install" Website Jadi Aplikasi di HP

Karena website ini sudah dilengkapi `manifest.json` + `sw.js` (PWA), customer bisa menambahkannya ke layar utama HP seperti aplikasi:

**Android (Chrome):** buka website → ketuk titik tiga (⋮) di pojok kanan atas → **"Tambahkan ke Layar Utama" / "Install app"**.

**iPhone (Safari):** buka website → ketuk ikon **Share/Bagikan** (kotak dengan panah ke atas) → **"Tambah ke Layar Utama"**.

Setelah itu, muncul ikon King John di HP customer seperti aplikasi asli — tanpa perlu download dari Play Store/App Store.

---

## 🔄 Cara Update Konten Setelah Website Online (misal ganti harga/menu/promo)

1. Buka repository kamu di GitHub.
2. Klik file yang mau diedit, misalnya `config.js`.
3. Klik ikon **pensil (Edit)** di pojok kanan atas file.
4. Ubah teks/angka yang perlu diubah.
5. Scroll ke bawah, klik **Commit changes**.
6. Tunggu 1–2 menit, website otomatis ter-update — customer langsung lihat versi terbaru tanpa perlu install ulang apa pun.

Untuk mengganti/menambah **foto** (menu, logo, promo, QRIS): buka folder `assets` di GitHub → **Add file → Upload files** → upload foto baru → lalu edit nama file tersebut di `config.js`.

---

## 🎨 Kustomisasi Warna

Warna utama diatur di baris atas file `style.css`:
```css
--yellow: #F5B301;   /* kuning dominan */
--red: #C1121F;      /* merah aksen */
--black: #1A1A1A;    /* hitam aksen */
```
Ganti kode warna (hex) di atas kalau ingin nuansa kuning/merah yang berbeda.

---

## 💡 Saran Fitur Lanjutan (opsional, untuk kembangkan bisnis)

- **Google Analytics / Meta Pixel**: pasang untuk tahu berapa banyak orang yang buka website & pesan (bisa ditambahkan di `index.html`).
- **Custom domain**: jika ingin alamat seperti `www.kingjohn.id` (bukan `github.io`), beli domain (mulai ±Rp150rb/tahun) lalu hubungkan ke GitHub Pages lewat menu Settings → Pages → Custom domain.
- **Testimoni pelanggan**: tambahkan section baru berisi review/rating customer untuk menambah kepercayaan.
- **Program member/poin**: catat nomor HP pelanggan setia dan beri reward tiap kelipatan pembelian.
- **Jam buka otomatis banyak hari**: saat ini sistem hanya cek 1 jam buka/tutup per hari; bisa dikembangkan untuk jadwal per hari jika bisnis sudah lebih besar.

Kalau butuh bantuan menambah fitur di atas, tinggal kembali ke percakapan ini dan minta bantuan lebih lanjut. Semoga King John makin laris! 🥖👑
