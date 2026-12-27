
"use client";

import Link from "next/link";
import { useTutorial } from "../../../components/panduan/TutorialProvider";

export default function PanduanDasar() {
  const { mulaiTutorial } = useTutorial();

  const materi = [
    {
      judul: "Halaman utama",
      deskripsi:
        "Halaman utama menampilkan total saldo, daftar dompet, menu fitur, dan transaksi terbaru.",
    },
    {
      judul: "Dompet",
      deskripsi:
        "Dompet digunakan untuk memisahkan penyimpanan uang berdasarkan kebutuhan, seperti tabungan, uang harian, atau dana darurat.",
    },
    {
      judul: "Transaksi",
      deskripsi:
        "Catat pemasukan, pengeluaran, dan transfer antar-dompet agar perubahan saldo tercatat.",
    },
    {
      judul: "History",
      deskripsi:
        "Gunakan halaman History untuk melihat dan menelusuri transaksi yang sudah dicatat.",
    },
    {
      judul: "Dashboard",
      deskripsi:
        "Dashboard membantu melihat ringkasan kondisi keuangan berdasarkan data transaksi dan dompet.",
    },
    {
      judul: "Backup data",
      deskripsi:
        "Gunakan fitur backup untuk mengekspor data aplikasi dalam format CSV.",
    },
  ];

  return (
    <main className="px-4 pb-8">
      <div className="flex items-center justify-between py-3">
        <h1 className="font-semibold">Panduan Dasar</h1>
        <Link
          href="/pengaturan"
          className="text-sm text-blue-500"
        >
          Kembali
        </Link>
      </div>

      <p className="mb-5 text-sm text-gray-500">
        Pelajari fitur utama Dompet sebelum mulai menggunakannya.
      </p>

      
<div className="mb-6 space-y-3">
  <button
    type="button"
    onClick={() => mulaiTutorial("/")}
    className="w-full rounded-xl bg-blue-600 px-4 py-3 font-semibold text-white transition hover:bg-blue-700"
  >
    Tutorial Interaktif Beranda
  </button>

  <button
    type="button"
    onClick={() => mulaiTutorial("/transaksi")}
    className="w-full rounded-xl border border-blue-600 px-4 py-3 font-semibold text-blue-600 transition hover:bg-blue-50 dark:hover:bg-gray-900"
  >
    Tutorial Interaktif Transaksi
  </button>
</div>


      <div className="space-y-3">
        {materi.map((item, index) => (
          <section
            key={item.judul}
            className="rounded-xl border border-gray-200 p-4 dark:border-gray-700"
          >
            <h2 className="mb-1 font-semibold">
              {index + 1}. {item.judul}
            </h2>

            <p className="text-sm leading-relaxed text-gray-600 dark:text-gray-400">
              {item.deskripsi}
            </p>
          </section>
        ))}
      </div>
    </main>
  );
}
