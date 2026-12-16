# HK Racing - Landing Page Paket Upgrade CVT

Landing page katalog untuk memperkenalkan Paketan Full Upgrade CVT All Matic Honda dari HK Racing. Pengunjung dapat melihat komponen dan harga, memilih panduan bobot roller, membaca FAQ, lalu menghubungi penjual melalui WhatsApp.

> Situs ini adalah katalog/landing page. Pemesanan dan konfirmasi stok dilakukan oleh admin melalui WhatsApp; tidak ada checkout atau pembayaran di dalam situs.

## Fitur

- Informasi paket Per CVT, Per sentri, dan Roller CVT beserta fungsi, gambar, dan harga.
- Pemilih roller 5–13 gram dengan panduan bobot ringan, menengah, dan berat.
- Tombol WhatsApp dengan pesan awal sesuai produk atau bobot roller yang dipilih.
- Navigasi ke bagian halaman, langkah pemesanan, dan FAQ yang dapat dibuka-tutup.
- Tata letak responsif dan animasi antarmuka.

## Teknologi

- **Framework:** Next.js 16 (App Router)
- **UI:** React 19, TypeScript, Tailwind CSS 4
- **Komponen dan ikon:** komponen bergaya shadcn/ui, Radix UI, Lucide React
- **Animasi:** Motion
- **Deploy:** dapat di-deploy ke Vercel; URL production belum dicantumkan

## Persyaratan

- Node.js 20.9 atau lebih baru
- npm

## Menjalankan secara lokal

```bash
git clone https://github.com/SofwanRnz-Dev/web-landing-sparepart.git
cd web-landing-sparepart
npm ci
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000). Untuk memeriksa versi production secara lokal:

```bash
npm run build
npm run start
```

Tidak diperlukan file `.env`, MySQL, atau migrasi database untuk menjalankan fitur yang tersedia saat ini.

## Panduan singkat pengguna

1. Buka halaman utama dan lihat ringkasan paket.
2. Gulir ke **Isi paket** untuk melihat tiga komponen dan harga yang tercantum.
3. Pada **Pilih ukuran roller**, pilih bobot 5–13 gram untuk melihat panduan umum. Tekan tombol pemesanan untuk menyiapkan pesan WhatsApp.
4. Baca **Cara pesan** dan buka pertanyaan di bagian **Tanya jawab** bila diperlukan.
5. Di WhatsApp, isi tipe dan tahun motor, lalu konfirmasikan kecocokan, stok, harga, dan pengiriman kepada admin sebelum membayar.

## Struktur proyek

```text
app/
  layout.tsx          Metadata dan layout global
  page.tsx            Konten landing page
  globals.css         Gaya global dan tema
components/
  RollerPicker.tsx    Pemilih bobot roller
  LinkButton.tsx      Tautan bergaya tombol
  aceternity/         Komponen animasi/dekoratif
  ui/                 Komponen antarmuka
data/
  produk.ts           Konten produk, FAQ, ukuran roller, dan nomor WhatsApp
public/images/        Gambar paket dan produk
README.md
TESTING.md            Skenario dan hasil pengujian black-box
```

## Konfigurasi konten

Data paket, FAQ, nomor WhatsApp, serta opsi roller berada di `data/produk.ts`. Harga produk ditentukan di `app/page.tsx`. Perbarui data tersebut sebelum publikasi. Nomor WhatsApp pada data saat ini adalah nilai contoh (`6281234567890`); ganti dengan nomor admin aktif dalam format internasional tanpa tanda `+`.

## Batasan yang diketahui

- Tidak ada autentikasi, database, keranjang, checkout, pembayaran, atau pencatatan pesanan.
- Harga, deskripsi produk, gambar, dan nomor WhatsApp dikelola langsung di source code.
- Ketersediaan stok, kecocokan untuk tipe/tahun motor, syarat bonus, dan biaya pengiriman harus dikonfirmasi kepada admin.
- Panduan bobot roller bersifat umum, bukan rekomendasi teknis yang menjamin hasil.
- Navigasi bagian utama disembunyikan pada layar kecil; gunakan gulir halaman untuk berpindah bagian.
- URL deployment Vercel belum tersedia. Tambahkan tautan production setelah deployment selesai.

## Deployment

Belum ada URL live yang dikonfigurasi untuk proyek ini. Untuk memublikasikan, impor repositori ini ke Vercel dan gunakan pengaturan build Next.js standar, lalu tambahkan URL production di bagian ini.

## Pengujian

Lihat [TESTING.md](./TESTING.md) untuk skenario black-box, hasil pemeriksaan lokal, dan skenario yang perlu dijalankan secara manual.
