
export const langkahBeranda = [
  {
    element: '[data-tour="profil"]',
    popover: {
      title: "Profil pengguna",
      description:
        "Ini adalah area profil akun Anda. Nama pengguna ditampilkan di bagian ini.",
      side: "bottom",
      align: "start",
    },
  },
  {
    element: '[data-tour="total-saldo"]',
    popover: {
      title: "Total saldo",
      description:
        "Menampilkan jumlah saldo dari dompet pribadi Anda. Tekan angka atau ikon mata untuk mengatur tampilannya.",
      side: "bottom",
      align: "start",
    },
  },
  {
    element: '[data-tour="daftar-dompet"]',
    popover: {
      title: "Daftar dompet",
      description:
        "Di sini Anda bisa melihat dompet yang sudah dibuat. Pilih salah satu kartu untuk melihat informasi dompet pada Dashboard.",
      side: "bottom",
      align: "center",
    },
  },
  {
    element: '[data-tour="tambah-dompet"]',
    popover: {
      title: "Tambah dompet",
      description:
        "Gunakan tombol ini untuk membuat dompet baru dan memasukkan saldo awalnya.",
      side: "bottom",
      align: "end",
    },
  },
  {
    element: '[data-tour="menu-fitur"]',
    popover: {
      title: "Menu fitur",
      description:
        "Akses Dashboard, Kategori, Backup, dan Dompet Terhapus melalui menu ini.",
      side: "top",
      align: "start",
    },
  },
  {
    element: '[data-tour="transaksi-terakhir"]',
    popover: {
      title: "Transaksi terakhir",
      description:
        "Menampilkan beberapa transaksi terbaru. Tekan Lihat semua untuk membuka riwayat transaksi.",
      side: "top",
      align: "start",
    },
  },
  {
    element: '[data-tour="navigasi"]',
    popover: {
      title: "Navigasi utama",
      description:
        "Gunakan navigasi bawah untuk berpindah antara Dompet, Transaksi, dan History.",
      side: "top",
      align: "center",
    },
  },
  {
    element: '[data-tour="pengaturan"]',
    popover: {
      title: "Pengaturan",
      description:
        "Di sini Anda dapat mengelola PIN, kategori, backup data, pemeriksaan saldo, dan akun.",
      side: "bottom",
      align: "end",
    },
  },
];

export const langkahTransaksi = [
  {
    element: '[data-tour="mode-pengeluaran"]',
    popover: {
      title: "Pengeluaran",
      description:
        "Gunakan mode ini untuk mencatat uang yang keluar dari dompet. Setiap pengeluaran membutuhkan dompet asal dan kategori.",
      side: "bottom",
      align: "center",
    },
  },
  {
    element: '[data-tour="jumlah-transaksi"]',
    popover: {
      title: "Jumlah transaksi",
      description:
        "Masukkan nominal uang yang dikeluarkan. Angka akan diformat otomatis agar lebih mudah dibaca.",
      side: "bottom",
      align: "start",
    },
  },
  {
    element: '[data-tour="tanggal-transaksi"]',
    popover: {
      title: "Tanggal transaksi",
      description:
        "Tentukan tanggal terjadinya transaksi. Tanggal ini digunakan dalam pencatatan dan laporan.",
      side: "bottom",
      align: "start",
    },
  },
  {
    element: '[data-tour="dompet-asal"]',
    popover: {
      title: "Dompet sumber",
      description:
        "Pilih dompet yang digunakan untuk membayar pengeluaran ini.",
      side: "bottom",
      align: "start",
    },
  },
  {
    element: '[data-tour="kategori-transaksi"]',
    popover: {
      title: "Kategori transaksi",
      description:
        "Pilih kategori yang sesuai agar pengeluaran lebih mudah dikelompokkan dan dianalisis.",
      side: "bottom",
      align: "start",
    },
  },
  {
    element: '[data-tour="mode-pemasukan"]',
    popover: {
      title: "Pemasukan",
      description:
        "Gunakan mode ini untuk mencatat uang yang masuk ke dompet, misalnya gaji atau hasil penjualan.",
      side: "bottom",
      align: "center",
    },
  },
  {
    element: '[data-tour="dompet-tujuan"]',
    popover: {
      title: "Dompet tujuan",
      description:
        "Pilih dompet yang menerima uang pemasukan tersebut.",
      side: "bottom",
      align: "start",
    },
  },
  {
    element: '[data-tour="mode-transfer"]',
    popover: {
      title: "Transfer",
      description:
        "Gunakan mode ini untuk memindahkan uang dari satu dompet ke dompet lainnya.",
      side: "bottom",
      align: "center",
    },
  },
  {
    element: '[data-tour="dompet-asal"]',
    popover: {
      title: "Dompet asal",
      description:
        "Pilih dompet yang menjadi sumber uang transfer.",
      side: "bottom",
      align: "start",
    },
  },
  {
    element: '[data-tour="dompet-tujuan"]',
    popover: {
      title: "Dompet tujuan",
      description:
        "Pilih dompet yang menerima uang transfer. Dompet yang sama dengan sumber tidak akan ditampilkan.",
      side: "bottom",
      align: "start",
    },
  },
  {
    element: '[data-tour="biaya-admin"]',
    popover: {
      title: "Biaya admin",
      description:
        "Masukkan biaya administrasi transfer jika ada. Jika tidak ada biaya, bagian ini boleh dikosongkan.",
      side: "bottom",
      align: "start",
    },
  },
  {
    element: '[data-tour="keterangan-transaksi"]',
    popover: {
      title: "Keterangan",
      description:
        "Tambahkan catatan jika diperlukan, misalnya tujuan atau detail transaksi.",
      side: "top",
      align: "start",
    },
  },
  {
    element: '[data-tour="simpan-transaksi"]',
    popover: {
      title: "Simpan transaksi",
      description:
        "Tekan tombol ini untuk menyimpan transaksi ke dalam Dompet.",
      side: "top",
      align: "center",
    },
  },
];

// Tutorial dompet rahasia: tidak muncul otomatis. Dijalankan setelah PIN dibuat/diganti
// (components/PengaturanPin.js) dan dari menu Bantuan > Panduan Fitur Rahasia.
export const langkahRahasia = [
  {
    element: '[data-tour="profil"]',
    popover: {
      title: "Membuka dompet rahasia",
      description:
        "Untuk membuka dompet rahasia, ketuk foto profil ini 5 kali berurutan (jeda antar ketukan maksimal 1,5 detik), lalu masukkan PIN Anda.",
      side: "bottom",
      align: "start",
    },
  },
  {
    element: '[data-tour="profil"]',
    popover: {
      title: "Mengunci kembali",
      description:
        "Ketuk foto profil 5 kali lagi untuk mengunci. Dompet rahasia akan langsung tersembunyi.",
      side: "bottom",
      align: "start",
    },
  },
  {
    element: '[data-tour="tambah-dompet"]',
    popover: {
      title: "Membuat dompet rahasia",
      description:
        "Saat mode rahasia terbuka, formulir Tambah dompet menampilkan pilihan Rahasia. Dompet yang ditandai rahasia hanya terlihat selama mode terbuka.",
      side: "bottom",
      align: "end",
    },
  },
  {
    popover: {
      title: "Terkunci otomatis",
      description:
        "Dompet rahasia terkunci sendiri saat aplikasi berpindah ke latar belakang atau layar mati, dan setelah 4 menit 30 detik tanpa aktivitas.",
    },
  },
];
