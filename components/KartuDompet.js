"use client";
import Link from "next/link";
import { useState } from "react";
import Ikon from "./Ikon";
import { rupiah } from "../lib/format";

// Warna kartu bergantian: ungu, hitam, pink, biru
const WARNA = [
  "bg-gradient-to-br from-[#a77cf0] to-[#6f7bf7]",
  "bg-gradient-to-br from-[#1b1b2f] via-[#2a2250] to-[#5b3fb0]",
  "bg-gradient-to-br from-[#f472b6] to-[#ec4899]",
  "bg-gradient-to-br from-[#38bdf8] to-[#6366f1]",
];

// Lebar area saldo di dalam kartu: w-60 (240px) dikurangi padding p-3 kiri-kanan
const LEBAR_SALDO = 216;

// Kartu satu dompet (bisa digeser ke samping).
//  - Saldo tersembunyi (••••••) sampai ikon mata diketuk
//  - Ketuk saldo -> dashboard dompet itu (kalau href diberikan)
//  - Tombol ×     -> minta hapus (kalau onHapus diberikan)
export default function KartuDompet({ nama, saldo, href, onHapus, punyaOrang = false, urutan = 0, animasi = false }) {
  const [tampil, setTampil] = useState(false);
  const teks = rupiah(saldo);
  // Huruf mengecil untuk saldo yang panjang (12-24px). Saat disembunyikan ukurannya dibuat tetap,
  // supaya lebar titik-titiknya tidak membocorkan seberapa besar saldonya.
  const ukuranFont = tampil ? Math.max(12, Math.min(24, LEBAR_SALDO / (teks.length * 0.6))) : 24;
  const isiSaldo = (
    <p style={{ fontSize: `${ukuranFont}px` }} className="whitespace-nowrap font-bold">
      {tampil ? teks : "••••••"}
    </p>
  );

  return (
    <div
      style={{ "--i": urutan }}
      className={`${animasi ? "muncul-kanan" : ""} relative flex h-30 w-60 shrink-0 flex-col justify-between rounded-2xl p-3 text-white shadow-md ${WARNA[urutan % WARNA.length]}`}
    >
      <div className="flex items-start justify-between">
        <h3 className="truncate pr-2 text-sm font-semibold opacity-90">{nama}</h3>
        {onHapus && (
          <button type="button" onClick={onHapus} aria-label={`Hapus dompet ${nama}`} className="-mt-1 text-lg leading-none opacity-70 hover:opacity-100">
            ×
          </button>
        )}
      </div>
      <div>
        <div className="flex items-center gap-2">
          {href ? <Link href={href}>{isiSaldo}</Link> : isiSaldo}
          <button
            type="button"
            onClick={() => setTampil((sebelumnya) => !sebelumnya)}
            aria-label={tampil ? "Sembunyikan saldo" : "Tampilkan saldo"}
            aria-pressed={tampil}
            className="shrink-0 opacity-80 hover:opacity-100"
          >
            <Ikon nama={tampil ? "mataBuka" : "mataTutup"} className="h-5 w-5" />
          </button>
        </div>
        <p className="mt-1 text-xs opacity-80">{punyaOrang ? "punya orang" : "pribadi"}</p>
      </div>
    </div>
  );
}
