"use client";
import { useEffect, useState } from "react";

// Daftar halaman yang animasinya sudah diputar. Disimpan di memori JS:
// hilang kalau aplikasi dibuka ulang, tetap ada selama pindah-pindah halaman.
const sudah = new Set();

// Dipanggil saat PIN berhasil dibuka supaya Home memutar animasinya lagi
export function ulangiAnimasi(kunci) {
  sudah.delete(kunci);
}

// true = halaman ini boleh animasi (baru pertama kali dibuka di sesi ini).
// Nilainya dikunci saat halaman pertama muncul, jadi tidak berubah di tengah animasi.
export function useAnimasiSekali(kunci) {
  const [main] = useState(() => !sudah.has(kunci));
  useEffect(() => {
    sudah.add(kunci);
  }, [kunci]);
  return main;
}