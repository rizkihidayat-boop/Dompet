import FormTransaksi from "../../components/FormTransaksi";

export default function HalamanTransaksi() {
  return (
    <main className="flex flex-col items-center bg-white font-sans dark:bg-black px-4">
      <h1 className="text-2xl font-bold mb-4">Transaksi</h1>
      <FormTransaksi />
    </main>
  );
}