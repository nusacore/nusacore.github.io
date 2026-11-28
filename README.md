# NusaCore Technology Solutions — Website

Website statis untuk GitHub Pages. Dibuat dengan HTML, CSS, dan JavaScript tanpa framework/build step.

## Isi folder
- `index.html` — halaman utama
- `assets/style.css` — desain dan responsive layout
- `assets/main.js` — navigasi mobile dan link kontak
- `assets/config.js` — konfigurasi WhatsApp dan email
- `assets/nusacore-mark.svg` — logo mark
- `assets/favicon.svg` — favicon

## 1. Personalisasi kontak
Buka `assets/config.js`, lalu ganti:

```js
window.NUSACORE_CONFIG = {
  whatsapp: "628XXXXXXXXXX",
  email: "hello@nusacore.id",
  location: "Bali, Indonesia"
};
```

Gunakan nomor WhatsApp format internasional tanpa `+`, spasi, atau strip. Contoh: `6281234567890`.

Pastikan email dan nomor yang ditampilkan memang sudah aktif dan dikelola bisnis.

## 2. Publikasikan ke GitHub Pages
1. Buat repository baru di GitHub, misalnya `nusacore-website`.
2. Upload seluruh isi folder ini ke root repository (bukan folder ZIP).
3. Buka **Settings → Pages**.
4. Pada **Build and deployment**, pilih **Deploy from a branch**.
5. Pilih branch `main` dan folder `/ (root)`, lalu klik **Save**.
6. Tunggu proses deployment selesai. GitHub akan memberikan URL website.

Jika ingin memakai alamat `username.github.io`, buat repository dengan nama persis `username.github.io`.

## 3. Domain sendiri (opsional)
Jika sudah membeli domain, atur custom domain dari Settings → Pages dan ikuti petunjuk DNS yang diberikan GitHub. Jangan mengatur DNS sebelum domain benar-benar dimiliki.

## Catatan sebelum publikasi
- Periksa nomor WhatsApp dan email.
- Pastikan semua layanan yang ditampilkan memang dapat Anda kerjakan sendiri atau melalui mitra yang sudah disepakati.
- Jangan menambahkan logo distributor, sertifikasi, testimoni, atau daftar klien tanpa izin/bukti.
- Nama NusaCore dan domain belum diverifikasi ketersediaan mereknya. Lakukan pemeriksaan PDKI dan domain sebelum penggunaan komersial.
- Website menggunakan Google Fonts; jika pengunjung memblokir layanan eksternal, font fallback tetap tersedia.

## Mengubah konten
Teks halaman dapat diedit langsung di `index.html`. Warna utama berada di bagian `:root` pada `assets/style.css`.
