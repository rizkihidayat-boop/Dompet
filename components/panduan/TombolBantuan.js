"use client";

import { useTutorial } from "./TutorialProvider";

const KELAS_BAWAAN =
  "flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-medium text-blue-600 transition hover:bg-blue-50";

// Tombol pemicu tutorial. tutorial = "/" (beranda), "/transaksi", atau "rahasia".
export default function TombolBantuan({ tutorial = "/", className = KELAS_BAWAAN, children = "ⓘ Panduan aplikasi" }) {
  const { mulaiTutorial } = useTutorial();

  return (
    <button type="button" onClick={() => mulaiTutorial(tutorial)} className={className}>
      {children}
    </button>
  );
}
