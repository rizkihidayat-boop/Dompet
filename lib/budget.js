import buatClient from "./supabase";
import { tanggalHariIni, rentangBulan, bulanIni } from "./format";

const supabase = buatClient();

// Kategori yang punya budget + pemakaian bulan ini dan hari ini
export async function ambilBudget() {
  const hari = tanggalHariIni();
  const rpc = (p_dari) => supabase.rpc("dash_kategori", { p_dari, p_sampai: hari, p_dompet: null });
  const [kat, bulan, sehari] = await Promise.all([
    supabase.from("kategori").select("id, nama, budget").is("dihapus_pada", null).not("budget", "is", null),
    rpc(rentangBulan(bulanIni()).dari),
    rpc(hari),
  ]);
  const error = kat.error || bulan.error || sehari.error;
  if (error) throw error;
  const total = (hasil, id) => Number(hasil.data.find((x) => x.kategori_id === id)?.total || 0);
  return kat.data.map((k) => ({
    ...k,
    budget: Number(k.budget),
    terpakai: total(bulan, k.id),
    hariIni: total(sehari, k.id),
  }));
}
