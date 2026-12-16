# Laporan Pengujian Black-Box

**Aplikasi:** HK Racing - Landing Page Paket Upgrade CVT  
**Lingkup:** landing page publik; tidak mencakup database, autentikasi, atau transaksi karena fitur tersebut tidak tersedia.  
**Lingkungan pemeriksaan:** server development lokal (`http://localhost:3000`).  
**Arti status:** `PASS` = hasil aktual sesuai harapan; `FAIL` = hasil tidak sesuai; `BELUM DIUJI` = skenario belum dijalankan secara interaktif.

| ID | Fitur diuji | Skenario & data uji | Hasil diharapkan | Hasil aktual | Status |
|---|---|---|---|---|---|
| TC-01 | Beranda dan aset | Buka `http://localhost:3000`; periksa respons halaman, konten utama, serta akses gambar paket dan tiga gambar produk. | Halaman tampil dengan konten utama; semua gambar dapat dimuat tanpa respons error. | GET halaman menghasilkan HTTP 200; konten hero, Isi Paket, Pilih Ukuran Roller, dan Tanya Jawab ditemukan pada HTML; keempat gambar mengembalikan HTTP 200. | PASS |
| TC-02 | Navigasi bagian | Klik tautan navigasi **Isi paket**, **Pilih roller**, **Cara pesan**, dan **Tanya jawab** pada layar desktop. | Browser berpindah/bergulir ke bagian dengan ID yang sesuai dan judul bagian terlihat. | Belum dijalankan melalui browser secara interaktif. | BELUM DIUJI |
| TC-03 | Informasi dan tombol produk | Pada setiap kartu produk, periksa nama, harga, lalu tekan **Pesan sekarang**. | Kartu menampilkan produk yang tepat; tautan membuka WhatsApp di tab baru dengan pesan berisi nama produk dan harga yang sesuai. | Belum dijalankan melalui browser; tautan eksternal belum diklik. | BELUM DIUJI |
| TC-04 | Pilihan roller valid | Pilih 5 g, 9 g, dan 13 g secara bergantian. | Pilihan aktif berpindah; panduan kategori berubah sesuai bobot (5 g ringan, 9 g menengah, 13 g berat); tombol pesan menyebut bobot terpilih. | Belum dijalankan melalui browser secara interaktif. | BELUM DIUJI |
| TC-05 | Batas input roller | Setelah memilih 9 g, cari/coba pilih 14 g yang berada di luar opsi 5–13 g. | Tidak ada opsi 14 g; bobot terpilih dan pesan pemesanan tetap memakai nilai valid terakhir. | Belum dijalankan melalui browser secara interaktif. | BELUM DIUJI |
| TC-06 | FAQ | Buka satu pertanyaan, kemudian tutup kembali. | Jawaban tampil saat pertanyaan dibuka dan tersembunyi kembali saat ditutup. | Belum dijalankan melalui browser secara interaktif. | BELUM DIUJI |
| TC-07 | Tampilan mobile | Buka halaman pada viewport sekitar 375 × 812 px; periksa hero, kartu produk, pilihan roller, tombol WhatsApp, dan FAQ. | Konten dapat dibaca dan digunakan; tidak ada elemen penting terpotong atau gulir horizontal yang tidak diinginkan. | Belum dijalankan pada viewport mobile. | BELUM DIUJI |
| TC-08 | Kegagalan layanan eksternal | Dengan WhatsApp tidak tersedia/tautan tidak dapat dibuka, tekan tombol pemesanan. | Halaman landing tetap terbuka; pengguna tidak diberi kesan bahwa pesanan berhasil dan perlu menghubungi admin kembali ketika layanan tersedia. | Belum dijalankan; perilaku layanan WhatsApp bergantung pada browser/jaringan pengguna. | BELUM DIUJI |

## Ringkasan

- Total skenario: 8
- PASS: 1
- FAIL: 0
- Belum diuji: 7
- Persentase lulus dari skenario yang sudah dijalankan: 100% (1 dari 1). Angka ini **bukan** tingkat kelulusan seluruh skenario; pengujian interaktif dan mobile masih harus dilakukan.

## Catatan tindak lanjut

- Jalankan skenario TC-02–TC-08 pada browser desktop/mobile, lalu ganti hasil aktual dan status berdasarkan hasil nyata.
- Nomor WhatsApp yang ada di source code masih nilai contoh. Ganti sebelum uji pemesanan dengan admin/production.
- Periksa kembali harga dan ketersediaan dengan penjual; situs tidak menyimpan atau memproses pesanan.
