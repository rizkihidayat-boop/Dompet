
"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
} from "react";
import { usePathname, useRouter } from "next/navigation";
import "driver.js/dist/driver.css"; // CSS kecil (~2 KB), JS-nya dimuat belakangan lewat import() di bawah

import {
  langkahBeranda,
  langkahRahasia,
  langkahTransaksi,
} from "../../lib/tutorial";

const KUNCI_MULAI_MANUAL = "dompet-tutorial-manual";

// Kunci "/" dan "/transaksi" juga dipakai sebagai alamat halamannya: tutorial itu muncul otomatis
// di halaman tersebut sampai pernah dilihat. "halaman" = alamat tempat tutorial berjalan.
const DAFTAR_TUTORIAL = {
  "/": {
    halaman: "/",
    langkah: langkahBeranda,
    kunciSelesai: "dompet-tutorial-beranda",
  },
  "/transaksi": {
    halaman: "/transaksi",
    langkah: langkahTransaksi,
    kunciSelesai: "dompet-tutorial-transaksi",
  },
  // Tidak pernah otomatis (tanpa kunciSelesai): dijalankan sesudah PIN dibuat/diganti dan dari menu Bantuan
  rahasia: {
    halaman: "/",
    langkah: langkahRahasia,
    kunciSelesai: null,
  },
};

const PINDAH_MODE = {
  5: {
    mode: "mode-pemasukan",
    target: '[data-tour="dompet-tujuan"]',
  },
  7: {
    mode: "mode-transfer",
    target: '[data-tour="dompet-asal"]',
  },
};

const TutorialContext = createContext(null);

export function useTutorial() {
  return useContext(TutorialContext);
}

export default function TutorialProvider({ children }) {
  const pathname = usePathname();
  const router = useRouter();

  const driverRef = useRef(null);
  const observerRef = useRef(null);
  const tokenRef = useRef(0); // naik tiap tutorial dimulai/dibatalkan, untuk membuang permintaan yang sudah basi

  const jalankanTutorial = useCallback(
    async (nama) => {
      const konfigurasi = DAFTAR_TUTORIAL[nama];

      if (!konfigurasi || pathname !== konfigurasi.halaman) return;

      const { langkah, kunciSelesai } = konfigurasi;

      const targetAwal = langkah[0].element;

      // Library tutorial (~15 KB) baru diunduh saat tutorial benar-benar dijalankan,
      // jadi kunjungan biasa (tutorial sudah pernah selesai) tidak membayarnya.
      const token = tokenRef.current + 1;
      tokenRef.current = token;
      let driver;
      try {
        ({ driver } = await import("driver.js"));
      } catch {
        return; // gagal mengunduh (offline): lewati saja, tutorial bisa dibuka lagi dari menu Bantuan
      }
      if (token !== tokenRef.current) return; // pengguna sudah pindah halaman selagi menunggu

      const mulai = () => {
        if (!document.querySelector(targetAwal)) return false;

        observerRef.current?.disconnect();
        observerRef.current = null;

        driverRef.current?.destroy();

        const driverObj = driver({
          showProgress: true,
          progressText: "{{current}} dari {{total}}",
          nextBtnText: "Lanjut",
          prevBtnText: "Kembali",
          doneBtnText: "Selesai",
          overlayOpacity: 0.65,
          disableActiveInteraction: true,
          steps: langkah,

          onNextClick: (element, step, options) => {
            const indeks = options.state.activeIndex;

            // Selesaikan tutorial hanya pada langkah terakhir
            if (indeks === langkah.length - 1) {
              if (kunciSelesai) localStorage.setItem(kunciSelesai, "1");
              options.driver.destroy();
              return;
            }

            // Periksa apakah langkah berikutnya perlu mengganti mode
            const perpindahan = PINDAH_MODE[indeks];

            if (nama === "/transaksi" && perpindahan) {
              const tombol = document.querySelector(
                `[data-tour="${perpindahan.mode}"]`
              );

              if (!tombol) return;

              tombol.click();

              // Tunggu sampai formulir selesai diperbarui oleh React
              const observer = new MutationObserver(() => {
                const target = document.querySelector(
                  perpindahan.target
                );

                if (target) {
                  observer.disconnect();
                  observerRef.current = null;
                  options.driver.moveNext();
                }
              });

              observerRef.current = observer;

              observer.observe(document.body, {
                childList: true,
                subtree: true,
              });

              return;
            }

            options.driver.moveNext();
          },

          // Ditutup lewat tombol X, klik di luar, atau Esc: anggap sudah dilihat supaya tidak muncul lagi tiap kunjungan.
          // (Dari menu Bantuan > Panduan Dasar tutorial tetap bisa diulang.)
          onDestroyStarted: (element, step, options) => {
            if (kunciSelesai) localStorage.setItem(kunciSelesai, "1");
            options.driver.destroy();
          },

          onDestroyed: () => {
            observerRef.current?.disconnect();
            observerRef.current = null;
            driverRef.current = null;
          },
        });

        driverRef.current = driverObj;
        driverObj.drive();

        return true;
      };

      if (mulai()) return;

      observerRef.current?.disconnect();

      const observer = new MutationObserver(() => {
        mulai();
      });

      observerRef.current = observer;

      observer.observe(document.body, {
        childList: true,
        subtree: true,
      });
    },
    [pathname]
  );

  // nama: "/" (beranda), "/transaksi", atau "rahasia". Kalau belum di halamannya, pindah dulu lalu jalan otomatis.
  const mulaiTutorial = useCallback(
    (nama) => {
      const target = nama || "/";
      const konfigurasi = DAFTAR_TUTORIAL[target];

      if (!konfigurasi) return;

      if (pathname !== konfigurasi.halaman) {
        sessionStorage.setItem(KUNCI_MULAI_MANUAL, target);
        router.push(konfigurasi.halaman);
        return;
      }

      jalankanTutorial(target);
    },
    [pathname, router, jalankanTutorial]
  );

  useEffect(() => {
    const tujuanManual = sessionStorage.getItem(KUNCI_MULAI_MANUAL);
    const manual = tujuanManual ? DAFTAR_TUTORIAL[tujuanManual] : null;
    const otomatis = DAFTAR_TUTORIAL[pathname];

    if (manual && manual.halaman === pathname) {
      // Permintaan dari tombol/PIN: jalankan tutorial yang diminta. Penanda dihapus agak belakangan
      // supaya tetap terbaca kalau efek ini dijalankan dua kali (mode dev React StrictMode).
      setTimeout(() => sessionStorage.removeItem(KUNCI_MULAI_MANUAL), 0);
      jalankanTutorial(tujuanManual);
    } else if (otomatis && !localStorage.getItem(otomatis.kunciSelesai)) {
      jalankanTutorial(pathname);
    }

    return () => {
      tokenRef.current = tokenRef.current + 1; // batalkan tutorial yang masih menunggu unduhan
      observerRef.current?.disconnect();
      observerRef.current = null;

      driverRef.current?.destroy();
      driverRef.current = null;
    };
  }, [pathname, jalankanTutorial]);

  useEffect(() => {
    return () => {
      tokenRef.current = tokenRef.current + 1;
      observerRef.current?.disconnect();
      driverRef.current?.destroy();

      observerRef.current = null;
      driverRef.current = null;
    };
  }, []);

  const nilai = useMemo(() => ({ mulaiTutorial }), [mulaiTutorial]);

  return (
    <TutorialContext.Provider value={nilai}>
      {children}
    </TutorialContext.Provider>
  );
}
