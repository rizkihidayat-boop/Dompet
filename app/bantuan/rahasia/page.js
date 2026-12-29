
import Link from "next/link";
import TombolBantuan from "../../../components/panduan/TombolBantuan";

export default function PanduanRahasia() {
  const bagian = [
    {
      judul: "1. Mengenal Dompet Rahasia",
      isi: [
        "Dompet Rahasia adalah fitur untuk menyembunyikan dompet tertentu dari tampilan biasa aplikasi Dompet.",
        "Fitur ini cocok untuk memisahkan penyimpanan uang pribadi, tabungan khusus, atau dana yang tidak ingin selalu terlihat ketika membuka aplikasi.",
        "Dompet Rahasia hanya akan muncul setelah kamu berhasil membukanya menggunakan PIN."
      ],
    },
    {
      judul: "2. Membuat PIN",
      isi: [
        "Sebelum menggunakan Dompet Rahasia, kamu harus membuat PIN terlebih dahulu.",
        "Caranya:",
      ],
      langkah: [
        "Buka halaman Pengaturan.",
        "Cari bagian PIN aplikasi.",
        "Pilih Buat PIN.",
        "Masukkan PIN yang terdiri dari 4–6 angka.",
        "Masukkan kembali PIN untuk memastikan tidak ada kesalahan.",
      ],
      catatan: "Gunakan PIN yang mudah kamu ingat, tetapi tidak mudah ditebak orang lain.",
    },
    {
      judul: "3. Membuka Dompet Rahasia",
      isi: [
        "Setelah memiliki PIN, kamu bisa membuka Dompet Rahasia melalui halaman utama.",
        "Caranya:",
      ],
      langkah: [
        "Ketuk foto profil sebanyak 5 kali secara berurutan.",
        "Masukkan PIN yang sudah kamu buat.",
        "Jika PIN benar, Dompet Rahasia akan muncul bersama daftar dompet lainnya.",
      ],
    },
    {
      judul: "4. Mengunci Dompet Rahasia",
      isi: [
        "Jika sudah selesai menggunakan Dompet Rahasia, kamu bisa menyembunyikannya kembali.",
        "Ketuk foto profil sebanyak 5 kali secara berurutan. Dompet Rahasia akan kembali tersembunyi.",
      ],
    },
    {
      judul: "5. Penguncian Otomatis",
      isi: [
        "Kamu tidak harus selalu mengunci Dompet Rahasia secara manual. Aplikasi akan menguncinya secara otomatis dalam beberapa kondisi:",
      ],
      langkah: [
        "Ketika aplikasi berpindah ke latar belakang atau layar perangkat mati.",
        "Ketika tidak ada aktivitas selama 4 menit 30 detik.",
      ],
      catatan: "Selama kamu masih menggunakan aplikasi, waktu penguncian akan diperpanjang secara otomatis.",
    },
    {
      judul: "6. Mengubah atau Mengatur Ulang PIN",
      isi: [
        "Jika ingin mengganti PIN, buka Pengaturan dan pilih bagian PIN aplikasi.",
        "Untuk mengubah PIN, kamu perlu memasukkan PIN lama terlebih dahulu, kemudian membuat PIN baru.",
        "Jika lupa PIN, gunakan fitur Lupa PIN. Kamu akan diminta memasukkan kata sandi akun sebelum membuat PIN baru.",
      ],
    },
    {
  judul: "7. Batas Percobaan PIN",
  isi: [
    "Untuk menjaga keamanan Dompet Rahasia, aplikasi membatasi jumlah kesalahan saat memasukkan PIN.",
    "Jika PIN salah sebanyak 5 kali, akses Dompet Rahasia akan diblokir sementara selama 15 menit.",
    "Setelah waktu pemblokiran berakhir, kamu bisa mencoba memasukkan PIN kembali.",
  ],
  catatan: "Pastikan PIN yang dimasukkan benar sebelum menekan tombol konfirmasi.",
},
  ];

  return (
    <main className="px-4 pb-8">
      <div className="flex items-center justify-between py-3">
        <h1 className="font-semibold">Panduan Fitur Rahasia</h1>
        <Link
          href="/pengaturan"
          className="text-sm text-blue-500"
        >
          Kembali
        </Link>
      </div>

      <p className="mb-5 text-sm text-gray-500">
        Pelajari cara membuat PIN, membuka, dan mengunci Dompet Rahasia.
      </p>

      <div className="mb-6">
        <TombolBantuan
          tutorial="rahasia"
          className="w-full rounded-xl bg-blue-600 px-4 py-3 font-semibold text-white transition hover:bg-blue-700"
        >
          Tutorial Interaktif Dompet Rahasia
        </TombolBantuan>
      </div>

      <div className="space-y-6">
        {bagian.map((item, index) => (
          <section key={index}>
            <h2 className="mb-2 font-semibold">
              {item.judul}
            </h2>

            <div className="space-y-2 text-sm leading-relaxed text-gray-600 dark:text-gray-300">
              {item.isi.map((paragraf, i) => (
                <p key={i}>{paragraf}</p>
              ))}

              {item.langkah && (
                <ol className="list-decimal space-y-1 pl-5">
                  {item.langkah.map((langkah, i) => (
                    <li key={i}>{langkah}</li>
                  ))}
                </ol>
              )}

              {item.catatan && (
                <p className="pt-1 text-gray-500 dark:text-gray-400">
                  Catatan: {item.catatan}
                </p>
              )}
            </div>
          </section>
        ))}
      </div>

      <div className="mt-8 rounded-xl border border-gray-200 p-4 dark:border-gray-700">
        <p className="text-sm leading-relaxed text-gray-600 dark:text-gray-300">
          <strong>Perhatian:</strong> Dompet Rahasia membantu
          menyembunyikan dompet dari tampilan normal aplikasi.
          Namun, fitur ini bukan jaminan bahwa data keuangan
          sepenuhnya terlindungi dari semua bentuk akses.
          Tetap jaga keamanan akun dan PIN kamu.
        </p>
      </div>
    </main>
  );
}
