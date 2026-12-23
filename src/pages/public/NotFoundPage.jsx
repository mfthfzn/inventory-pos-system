import { Link } from "@tanstack/react-router";

import Header from "../../components/layout/Header.jsx";
import { usePageTitle } from "../../hooks/usePageTitle.js";
import { APP_TITLE } from "../../utils/constants.js";

export default function NotFoundPage() {
  usePageTitle(APP_TITLE);

  return (
    <div className="flex min-h-screen flex-col overflow-x-hidden bg-white font-[Outfit,sans-serif]">
      {/* Header */}
      <Header />

      {/* Main Content */}
      <main className="flex flex-1 flex-col items-center justify-center px-5 py-16 text-center">
        <h1 className="text-[100px] leading-none font-bold text-[#ec0029] md:text-[160px]">
          404
        </h1>

        <h2 className="mt-6 text-2xl font-semibold text-[rgb(29,41,57)] md:text-3xl">
          Halaman Tidak Ditemukan
        </h2>

        <p className="mt-4 max-w-lg text-base leading-7 text-[#575757] md:text-lg">
          Maaf, halaman yang kamu cari tidak tersedia atau mungkin telah
          dipindahkan. Silakan kembali ke halaman utama.
        </p>

        <Link
          to="/"
          className="mt-8 inline-flex min-h-11 items-center justify-center rounded-lg bg-[#ec0029] px-6 py-3 text-base font-semibold text-white transition-colors hover:bg-[#c90023] focus:outline-2 focus:outline-offset-2 focus:outline-[#ec0029]"
        >
          Kembali ke Beranda
        </Link>
      </main>

      {/* Footer */}
      <footer className="bg-black px-5 py-4 text-center text-sm text-white shadow-[rgba(0,0,0,0.35)_0_-5px_15px]">
        <p>
          &copy; Aplikasi Manajemen Inventaris dan Penjualan Pakaian
          Matahari Store 2025
        </p>
      </footer>
    </div>
  );
}
