"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
import buatClient from "../lib/supabase";

const supabase = buatClient();
const BATAS = 10 * 60 * 1000;

// PT401 = kode dari cek_sesi di database; pesan hanya cadangan
function sesiHabis(error) {
  return error?.code === "PT401" || error?.message === "SESI_HABIS";
}

// Penentu sebenarnya adalah server (cek_sesi). Di sini hanya memberi tanda aktif dan pindah ke login.
export default function SesiGuard() {
  const path = usePathname();
  useEffect(() => {
    if (path === "/login") return;
    let sentuh = Date.now();
    let kirim = 0;
    async function keluar() {
      await supabase.auth.signOut({ scope: "local" });
      window.location.replace("/login");
    }
    async function ping() {
  kirim = Date.now();
  const { data } = await supabase.auth.getSession();
  if (!data.session) return;
  const { error } = await supabase.rpc("sesi_ping");
  if (sesiHabis(error)) keluar();
}
    function aktif() {
      if (Date.now() - sentuh >= BATAS) return keluar();
      sentuh = Date.now();
      if (sentuh - kirim >= 30000) ping();
    }
    function tampil() {
      if (document.visibilityState === "visible") ping();
    }
    ping();
    const cek = setInterval(() => Date.now() - sentuh >= BATAS && keluar(), 15000);
    window.addEventListener("pointerdown", aktif);
    window.addEventListener("keydown", aktif);
    document.addEventListener("visibilitychange", tampil);
    return () => {
      clearInterval(cek);
      window.removeEventListener("pointerdown", aktif);
      window.removeEventListener("keydown", aktif);
      document.removeEventListener("visibilitychange", tampil);
    };
  }, [path]);
  return null;
}
