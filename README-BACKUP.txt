BACKUP APLIKASI DOMPET
======================
Dibuat: 9 Desember 2026 | Diperbarui: 27 Desember 2026

ISI ZIP
- app/, components/, lib/, public/   : kode aplikasi
- package.json + package-lock.json    : daftar library (versi persis)
- next.config.ts, tsconfig.json, eslint.config.mjs, .gitignore : setelan project
- .env.example                        : nama variabel yang dibutuhkan (TANPA nilai)
- database/                           : semua SQL yang sudah dijalankan di Supabase (bukan data):
                                        02-pin-dan-dompet-rahasia, 03-checkpoint-saldo-bulanan, 04-dashboard,
                                        05-perbaikan-cek-checkpoint, 06-security-hardening,
                                        catatan-database.sql, CARA-MENJALANKAN.txt
- catatan/progres-dompet.txt          : progres + konteks untuk chat baru
- catatan/panduan-belajar-aplikasi-dompet.txt : penjelasan isi aplikasi

TIDAK IKUT (sengaja)
- node_modules/ dan .next/   : dibuat ulang otomatis (npm install)
- .env.local                 : berisi kunci Supabase lu, simpan sendiri di tempat aman
- DATA di database           : lihat bagian BACKUP DATABASE di bawah

CATATAN KONDISI KODE
- app/page.js dan lib/dompet.js adalah versi perbaikan terbaru: kartu dan total membaca kolom "saldo" dari view saldo_dompet (bukan saldo_awal). Dua file itu harus berubah bersamaan. Kalau saldo di kartu tidak mengikuti transaksi atau halaman crash "toLocaleString", cek dua file ini dulu.
- next.config.ts SUDAH tidak memakai cacheComponents dan partialPrefetching (itu bikin build gagal). Jangan dinyalakan lagi.
- allowedDevOrigins di next.config.ts berisi alamat IP laptop lu (untuk tes dari HP). Ganti kalau IP berubah.

- Animasi: aturan CSS ada di app/globals.css (bagian "Animasi"), logikanya di lib/animasi.js (animasi hanya
  sekali per sesi), kerangka loading di components/SkeletonBaris.js. Nama file SkeletonBaris.js HARUS pakai huruf
  S besar: Vercel (Linux) membedakan huruf besar-kecil, di Windows/Mac salah nama tidak ketahuan sampai deploy.
- Penguncian dompet rahasia (components/RahasiaProvider.js + lib/rahasia.js):
  * Halaman anak baru tampil setelah pemeriksaan penanda kunci selesai (mengunci mulai dari true).
  * bukaRahasia() tidak menghapus penanda kalau RPC gagal karena jaringan (server mungkin sudah membuka sesi).
  * Logout memanggil kunciSemua(): kunci di database DULU (selagi masih login), baru signOut.
  Celah yang masih ada: kalau saat aplikasi dibuka kunciRahasia() gagal karena offline, halaman tetap tampil.
- app/layout.js memakai next/font/google, jadi "npm run build" butuh internet (di Vercel otomatis ada).
- Database: 06-security-hardening.sql harus jadi yang TERAKHIR dijalankan. Kalau 02/03 pernah dijalankan ulang,
  jalankan 06 lagi (view saldo_dompet kembali ke security_invoker = true).
- Panduan interaktif (library driver.js): components/panduan/TutorialProvider.js, langkah-langkahnya di lib/tutorial.js,
  halaman teks di app/bantuan/. Atribut data-tour="..." di Home, NavBawah, dan FormTransaksi dipakai tutorial:
  jangan dihapus atau diganti nama tanpa mengubah lib/tutorial.js. Penanda "sudah dilihat" ada di localStorage
  (dompet-tutorial-beranda, dompet-tutorial-transaksi), juga terisi kalau tutorial ditutup di tengah jalan.
  driver.js dimuat belakangan lewat import(), jadi tidak membebani kunjungan biasa.
- Saldo disembunyikan (••••••) sampai ikon mata diketuk: per kartu dompet dan pada total saldo Home.
- Tutorial dompet rahasia (lib/tutorial.js: langkahRahasia): tidak pernah otomatis. Jalan LANGSUNG setelah PIN dibuat,
  diganti, atau di-reset (components/PengaturanPin.js memanggil mulaiTutorial("rahasia") lalu pindah ke Beranda), dan bisa
  diulang dari Pengaturan > Bantuan > Panduan Fitur Rahasia > tombol "Tutorial Interaktif". Link panduan itu hanya
  tampil kalau PIN sudah dibuat (statusPin di app/pengaturan/page.js). Nama tutorial yang dikenal mulaiTutorial:
  "/" (beranda), "/transaksi", "rahasia".
- Kolom angka (jumlah transaksi, saldo awal dompet) memakai formatRibuan/angkaMurni dari lib/format.js; isi state-nya
  angka murni tanpa titik. Halaman Panduan Fitur Rahasia (app/bantuan/rahasia) tetap bisa dibuka lewat
  alamat langsung; yang disembunyikan hanya link-nya bagi akun tanpa PIN.

CARA MEMULIHKAN DI KOMPUTER (atau folder baru)
1. Ekstrak zip ke folder baru.
2. Buka terminal di folder itu, jalankan: npm install
3. Salin .env.example jadi .env.local, isi dua nilainya dari Supabase (Project Settings > API: Project URL dan publishable key).
4. Jalankan: npm run dev, buka localhost:3000.
5. Database BARU (project Supabase kosong): jalankan SQL di folder database/ berurutan 02, 03, 04, 05, 06
   (lihat database/CARA-MENJALANKAN.txt). Database yang sudah berjalan tidak perlu diulang.

CARA PAKAI DI CHAT BARU
Upload zip ini (atau cukup catatan/progres-dompet.txt + file yang bermasalah) beserta konsep-aplikasi-dompet.md, lalu jelaskan masalahnya. Kalau mengirim zip project lagi, jangan sertakan node_modules, .next, dan .env.local.

BACKUP DATABASE (ini TERPISAH dari kode)
Zip ini cuma kode. Data dan struktur database ada di Supabase. Supaya aman:
- Supabase Dashboard > Database > Backups: lihat apakah paket lu menyediakan backup otomatis, dan sebelum perubahan besar lakukan backup manual kalau tersedia.
- Struktur satu tabel: Table Editor > pilih tabel > tab Definition (copy teksnya).
- Isi tabel: Table Editor > pilih tabel > menu ekspor CSV.
- database/catatan-database.sql di zip ini mencatat perubahan struktur yang sudah kita buat (tabel kategori, view saldo_dompet, aturan di transaksi).
Sebelum menjalankan SQL yang mengubah struktur tabel, ekspor dulu isi tabel yang terdampak jadi CSV.
