"use client";
import { useState } from "react";
import { rupiah } from "../lib/format";

const WARNA = ["#7F77DD", "#378ADD", "#D4537E", "#D85A30", "#878787"];

function titik(x, y, r, derajat) {
  const a = (derajat * Math.PI) / 180;
  return `${x + r * Math.cos(a)} ${y + r * Math.sin(a)}`;
}

export default function Donat({ data, lalu }) {
  const [buka, setBuka] = useState(false);
  const total = data.reduce((t, k) => t + k.total, 0);
  const sebelum = (k) => lalu.find((x) => x.kategori_id === k.kategori_id)?.total || 0;
  const isiLain = data.slice(4);
  const irisan = data.slice(0, 4).map((k) => ({ ...k, sebelum: sebelum(k) }));
  if (isiLain.length) {
    irisan.push({
      kategori_id: "lain",
      nama: "Lain-lain",
      total: isiLain.reduce((t, k) => t + k.total, 0),
      sebelum: isiLain.reduce((t, k) => t + sebelum(k), 0),
    });
  }

  const busur = irisan.map((k, i) => {
    const awal = irisan.slice(0, i).reduce((t, x) => t + x.total, 0);
    const a = -90 + (awal / total) * 360;
    const b = a + Math.min((k.total / total) * 360, 359.9);
    const geser = i === 0 && irisan.length > 1 ? 10 : 0;
    const tengah = (((a + b) / 2) * Math.PI) / 180;
    const x = 100 + geser * Math.cos(tengah);
    const y = 100 + geser * Math.sin(tengah);
    const besar = b - a > 180 ? 1 : 0;
    return `M${titik(x, y, 85, a)} A85 85 0 ${besar} 1 ${titik(x, y, 85, b)} L${titik(x, y, 50, b)} A50 50 0 ${besar} 0 ${titik(x, y, 50, a)}Z`;
  });

  function Baris({ k, warna }) {
    const beda = k.total - (k.sebelum ?? sebelum(k));
    return (
      <div className="flex justify-between gap-2 py-1 text-sm">
        <span>
          <span style={{ color: warna }}>■</span> {k.nama} {Math.round((k.total / total) * 100)}%
        </span>
        <span className="whitespace-nowrap">
          {rupiah(k.total)}{" "}
          {beda !== 0 && (
            <span className={`text-xs ${beda > 0 ? "text-red-500" : "text-green-600"}`}>
              {beda > 0 ? "▲" : "▼"} {rupiah(Math.abs(beda))}
            </span>
          )}
        </span>
      </div>
    );
  }

  return (
    <div>
      <svg viewBox="0 0 200 200" className="mx-auto w-52" role="img" aria-label="Donat pengeluaran per kategori">
        {busur.map((d, i) => (
          <path key={irisan[i].kategori_id} d={d} fill={WARNA[i]} />
        ))}
      </svg>
      {irisan.map((k, i) =>
        k.kategori_id === "lain" ? (
          <button key="lain" type="button" onClick={() => setBuka(!buka)} className="block w-full text-left">
            <Baris k={k} warna={WARNA[i]} />
          </button>
        ) : (
          <Baris key={k.kategori_id} k={k} warna={WARNA[i]} />
        ),
      )}
      {buka && (
        <div className="pl-4">
          {isiLain.map((k) => (
            <Baris key={k.kategori_id} k={k} warna={WARNA[4]} />
          ))}
        </div>
      )}
    </div>
  );
}
