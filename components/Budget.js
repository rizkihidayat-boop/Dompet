"use client";
import { useEffect, useState } from "react";
import { ambilBudget } from "../lib/budget";
import { rupiah, tanggalHariIni, jumlahHari, rentangBulan, bulanIni } from "../lib/format";

function useBudget() {
  const [daftar, setDaftar] = useState([]);
  useEffect(() => {
    ambilBudget().then(setDaftar).catch(console.error);
  }, []);
  return daftar;
}

export function BarBudget() {
  const daftar = useBudget();
  if (!daftar.length) return null;
  return (
    <div>
      <h2 className="mb-1 mt-4 text-sm font-semibold">Budget bulan ini</h2>
      {daftar.map((k) => {
        const persen = Math.round((k.terpakai / k.budget) * 100);
        const warna = persen >= 100 ? "bg-red-500" : persen >= 75 ? "bg-yellow-500" : "bg-green-600";
        return (
          <div key={k.id} className="mb-2 text-sm">
            <div className="flex justify-between">
              <span>{k.nama}</span>
              <span>{rupiah(k.terpakai)} / {rupiah(k.budget)}</span>
            </div>
            <div className="h-2 rounded bg-zinc-200 dark:bg-gray-700">
              <div className={`h-2 rounded ${warna}`} style={{ width: `${Math.min(persen, 100)}%` }} />
            </div>
          </div>
        );
      })}
    </div>
  );
}

export function JatahHariIni() {
  const daftar = useBudget();
  if (!daftar.length) return null;
  const sisaHari = jumlahHari(tanggalHariIni(), rentangBulan(bulanIni()).sampai);
  const budget = daftar.reduce((t, k) => t + k.budget, 0);
  const terpakai = daftar.reduce((t, k) => t + k.terpakai, 0);
  const hariIni = daftar.reduce((t, k) => t + k.hariIni, 0);
  const jatah = Math.floor((budget - (terpakai - hariIni)) / sisaHari) - hariIni;
  return (
    <p className="mb-3 text-sm">
      Jatah budget hari ini: <b className={jatah < 0 ? "text-red-500" : ""}>{rupiah(jatah)}</b>
    </p>
  );
}
