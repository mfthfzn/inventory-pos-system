import { Link } from "@tanstack/react-router";

import { LogoIcon } from "../../components/common/Icons.jsx";
import Header from "../../components/layout/Header.jsx";
import { usePageTitle } from "../../hooks/usePageTitle.js";
import { APP_TITLE } from "../../utils/constants.js";

export default function HomePage() {
  usePageTitle(APP_TITLE);

  return (
    // Seperti versi lama, halaman ini tidak bisa di-scroll di layar >= 768px.
    <div className="md:h-screen md:overflow-y-hidden">
      <div className="flex min-h-screen flex-col justify-between">
        <Header />

        <main className="flex-1 p-[20px] md:pt-[40px]">
          <h1 className="text-[32px] leading-[50px] font-bold">
            Aplikasi Inventaris dan Penjualan Pakaian Matahari Store
          </h1>
          <h2 className="mt-[25px] text-[24px] font-medium">Selamat Datang . . .</h2>
          <p className="mt-[15px] text-[18px] leading-[30px] font-medium text-[#575757] md:text-[22px]">
            Aplikasi ini dibuat oleh pihak Manajemen untuk memudahkan karyawan
            Matahari store dalam mengelola inventaris dan mencatat penjualan.
          </p>
          <p className="mt-[15px] text-[18px] leading-[30px] font-medium text-[#575757] md:mt-[40px] md:text-[22px]">
            Sebelum masuk ke dashboard silahkan login terlebih dahulu.
          </p>
          <Link
            to="/login"
            className="mt-[15px] inline-flex h-[40px] w-[200px] items-center justify-center rounded-[8px] border border-[#d5d9d9] bg-white px-[10px] font-control text-[20px] leading-[29px] font-[550] text-accent shadow-[0_2px_5px_0_rgba(213,217,217,0.5)] hover:bg-[#f7fafa] focus:border-2 focus:border-accent focus:outline-0 md:h-[50px] md:w-[300px]"
          >
            Login
          </Link>
        </main>

        <footer className="mt-[25px] flex max-w-full flex-col bg-black px-[20px] py-[12px] text-white shadow-[0_-5px_15px_rgba(0,0,0,0.35)]">
          <LogoIcon className="max-w-[125px]" />
          <section>
            <h2 className="mt-[10px]">Kontak Manajemen Matahari</h2>
            <div className="mt-[10px]">
              Email : <a href="#" className="cursor-default">mataharimanajemen@gmail.com</a>
            </div>
            <div className="mt-[10px]">Telepon : +62 812 3456 7890</div>
          </section>
          <section className="mt-[15px] min-w-full border-t border-[#f7fafa] pt-[10px] text-center leading-[1.4]">
            <p>
              &#169; Aplikasis Manajemen Inventaris dan Penjualan Pakaian
              Matahari Store 2025
            </p>
          </section>
        </footer>
      </div>
    </div>
  );
}
