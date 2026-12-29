"use client";
import KartuDompet from "../components/KartuDompet";
import HapusDompet from "../components/HapusDompet";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import buatClient from "../lib/supabase";
import { ambilDompet, hapusDompet, ambilPetaNamaDompet } from "../lib/dompet";
import { ambilHistory } from "../lib/transaksi";
import { ambilPetaKategori } from "../lib/kategori";
import BarisTransaksi from "../components/BarisTransaksi";
import Ikon from "../components/Ikon";
import { useRahasia } from "../components/RahasiaProvider";
import { ambilNama } from "../lib/profil";
import { rupiah } from "../lib/format";
import { terjemahPesan } from "../lib/pesan";
import { useRouter } from "next/navigation";
import FormDompet from "../components/FormDompet";
import { useAnimasiSekali } from "../lib/animasi";
import { JatahHariIni } from "../components/Budget";
import SkeletonBaris from "../components/SkeletonBaris";

const supabase = buatClient();

export default function Home() {
  const [dompet, setDompet] = useState([]);
  const [totalTerbuka, setTotalTerbuka] = useState(false);
  const router = useRouter();
  const { alihkan, kunciSemua } = useRahasia();
  const animasi = useAnimasiSekali("home");
  const ketukan = useRef({ jumlah: 0, waktu: 0 });
  const [tampilForm, setTampilForm] = useState(false);
  const [nama, setNama] = useState("");
  const [memuat, setMemuat] = useState(true); // true selama data pertama belum datang
  const [akanHapus, setAkanHapus] = useState(null); // dompet yang sedang dikonfirmasi hapus
  const [sedangHapus, setSedangHapus] = useState(false);
  const [pesanHapus, setPesanHapus] = useState("");
  const [terakhir, setTerakhir] = useState([]); // 5 transaksi terbaru
  const [petaDompet, setPetaDompet] = useState({});
  const [petaKategori, setPetaKategori] = useState({});
  const [memuatTerakhir, setMemuatTerakhir] = useState(true); // true selama transaksi terakhir belum datang

  // Saat halaman dibuka: cek login dulu. Kalau sudah login, baru ambil dompet.
  useEffect(() => {
    supabase.auth.getUser().then(({ data: { user } }) => {
      if (!user) {
        router.push("/login");
        return;
      }
      // Melengkapi checkpoint saldo bulan yang baru berganti (tanpa menunggu hasilnya)
      supabase.rpc("segarkan_checkpoint").then(() => {});
      ambilNama().then(setNama);
      Promise.all([
        ambilHistory({ halaman: 0 }),
        ambilPetaNamaDompet(),
        ambilPetaKategori(),
      ]).then(([h, pd, pk]) => {
        setTerakhir(h.data.slice(0, 5));
        setPetaDompet(pd);
        setPetaKategori(pk);
        setMemuatTerakhir(false);
      });
      ambilDompet({ termasukRahasia: true }).then((hasil) => {
        setDompet(hasil);
        setMemuat(false);
      });
    });
  }, [router]);

  // Dipanggil FormDompet setelah dompet berhasil disimpan
  async function setelahTambah() {
    setTampilForm(false);
    setDompet(await ambilDompet({ termasukRahasia: true }));
  }

  async function konfirmasiHapus() {
    setSedangHapus(true);
    setPesanHapus("");
    const { error } = await hapusDompet(akanHapus.id);
    setSedangHapus(false);
    if (error) {
      setPesanHapus(terjemahPesan(error));
      return;
    }
    setAkanHapus(null);
    setDompet(await ambilDompet({ termasukRahasia: true }));
  }

  // Ketuk avatar 5x berturut-turut (jeda antar ketukan maks 1,5 detik) => buka/kunci mode terbuka
  function ketukAvatar() {
    const sekarang = Date.now();
    const k = ketukan.current;
    k.jumlah = sekarang - k.waktu < 1500 ? k.jumlah + 1 : 1;
    k.waktu = sekarang;
    if (k.jumlah >= 5) {
      k.jumlah = 0;
      alihkan();
    }
  }

  // Total saldo: hanya dompet pribadi yang tidak rahasia
  const total = dompet
    .filter((item) => item.kepemilikan === "pribadi" && !item.rahasia)
    .reduce((jumlah, item) => jumlah + Number(item.saldo), 0);

  async function logOut() {
    await kunciSemua(); // kunci dulu, sebelum signOut
    await supabase.auth.signOut();
    router.push("/login");
  }

  const inisial = nama
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((k) => k[0].toUpperCase())
    .join("");

  const MENU = [
    {
      href: "/dashboard",
      label: "Dashboard",
      ikon: "chart",
      warna: "bg-cyan-400",
    },
    {
      href: "/kategori",
      label: "Kategori",
      ikon: "tag",
      warna: "bg-purple-500",
    },
    {
      href: "/backup",
      label: "Backup",
      ikon: "download",
      warna: "bg-pink-500",
    },
    {
      href: "/terhapus",
      label: "Terhapus",
      ikon: "trash",
      warna: "bg-gray-500",
    },
  ];

  return (
    <main className="px-4 pb-4 font-sans">
      <div className="flex items-center justify-between py-4">
        <div
          data-tour="profil"
          className="flex touch-manipulation select-none items-center gap-3"
          onClick={ketukAvatar}
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-500 text-sm font-semibold text-white">
            {inisial || "D"}
          </span>
          <h1 className="text-lg">{nama ? `Halo, ${nama}` : "Dompet Saya"}</h1>
        </div>
        <Link
          href="/pengaturan"
          data-tour="pengaturan"
          aria-label="Pengaturan"
          className="text-gray-600"
        >
          <Ikon nama="gear" className="h-6 w-6" />
        </Link>
      </div>

      {memuat ? (
        <div className="mb-4 animate-pulse">
          <div className="mb-2 h-4 w-20 rounded bg-white/70" />
          <div className="h-10 w-56 rounded-xl bg-white/70" />
        </div>
      ) : (
        <div className="mb-4" data-tour="total-saldo">
          <span className="block text-sm">Total saldo</span>

          <div className="flex items-center gap-2">
            <Link href="/dashboard" className="text-4xl font-bold">
              {totalTerbuka ? rupiah(total) : "••••••"}
            </Link>

            <button
              type="button"
              onClick={() => setTotalTerbuka((sebelumnya) => !sebelumnya)}
              aria-label={
                totalTerbuka
                  ? "Sembunyikan total saldo"
                  : "Tampilkan total saldo"
              }
              className="shrink-0 text-gray-600 hover:text-gray-900"
            >
              <Ikon
                nama={totalTerbuka ? "mataBuka" : "mataTutup"}
                className="h-5 w-5"
              />
            </button>
          </div>
        </div>
      )}

      {!memuat && <JatahHariIni />}

      <div className="mb-2 flex items-center justify-between">
        <h2 className="text-xs font-semibold tracking-wide text-gray-500">
          DOMPET
        </h2>
        {!memuat && (
          <button
            type="button"
            data-tour="tambah-dompet"
            onClick={() => setTampilForm(true)}
            className="text-sm font-semibold text-blue-500"
          >
            Tambah +
          </button>
        )}
      </div>
      <div
        data-tour="daftar-dompet"
        className="sembunyi-scroll -mx-4 mb-4 flex gap-3 overflow-x-auto px-4 pb-1"
      >
        {memuat ? (
          [0, 1, 2].map((i) => (
            <div
              key={i}
              className="h-30 w-60 shrink-0 animate-pulse rounded-2xl bg-white/70"
            />
          ))
        ) : (
          <>
            {dompet.length === 0 && (
              <button
                type="button"
                onClick={() => setTampilForm(true)}
                className="flex h-30 w-60 shrink-0 flex-col items-center justify-center rounded-2xl border-2 border-dashed border-blue-500 text-blue-500"
              >
                <span className="text-3xl">+</span>
                <span className="text-sm">Tambah dompet</span>
              </button>
            )}
            {dompet.map((item, i) => (
              <KartuDompet
                key={item.id}
                urutan={i}
                animasi={animasi}
                nama={item.nama}
                saldo={Number(item.saldo)}
                punyaOrang={item.kepemilikan === "orang"}
                href={`/dashboard?dompet=${item.id}`}
                onHapus={() => {
                  setPesanHapus("");
                  setAkanHapus(item);
                }}
              />
            ))}
          </>
        )}
      </div>

      {tampilForm && (
        <FormDompet
          onSelesai={setelahTambah}
          onBatal={() => setTampilForm(false)}
        />
      )}

      <h2 className="mb-2 text-xs font-semibold tracking-wide text-gray-500">
        MENU
      </h2>
      <div
        data-tour="menu-fitur"
        className="sembunyi-scroll -mx-4 mb-4 flex gap-3 overflow-x-auto px-4 pb-1"
      >
        {MENU.map((m, i) => (
          <Link
            key={m.href}
            href={m.href}
            style={{ "--i": i }}
            className={`${animasi ? "muncul-pop" : ""} flex h-24 w-24 shrink-0 flex-col justify-between rounded-2xl bg-white/80 p-3 shadow-sm`}
          >
            <span
              className={`flex h-9 w-9 items-center justify-center rounded-xl text-white ${m.warna}`}
            >
              <Ikon nama={m.ikon} className="h-5 w-5" />
            </span>
            <span className="text-xs leading-tight">{m.label}</span>
          </Link>
        ))}
      </div>

      <div
        data-tour="transaksi-terakhir"
        className="mb-1 flex items-center justify-between"
      >
        <h2 className="text-xs font-semibold tracking-wide text-gray-500">
          TRANSAKSI TERAKHIR
        </h2>
        <Link href="/history" className="text-sm text-blue-500">
          Lihat semua &gt;
        </Link>
      </div>
      {memuatTerakhir ? (
        <SkeletonBaris jumlah={3} />
      ) : terakhir.length === 0 ? (
        <p className="rounded-2xl bg-white/70 p-3 text-sm text-gray-500">
          Belum ada transaksi.
        </p>
      ) : (
        <ul className="divide-y divide-white/70 rounded-2xl bg-white/70 px-3">
          {terakhir.map((t, i) => (
            <BarisTransaksi
              key={t.id}
              t={t}
              urutan={i}
              animasi={animasi}
              petaDompet={petaDompet}
              petaKategori={petaKategori}
            />
          ))}
        </ul>
      )}

      <button
        type="button"
        onClick={logOut}
        className="mt-4 w-full text-sm text-blue-500"
      >
        keluar
      </button>
      {akanHapus && (
        <HapusDompet
          dompet={akanHapus}
          loading={sedangHapus}
          pesanError={pesanHapus}
          onBatal={() => setAkanHapus(null)}
          onKonfirmasi={konfirmasiHapus}
        />
      )}
    </main>
  );
}
