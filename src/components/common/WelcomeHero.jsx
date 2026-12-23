import heroImage from "../../assets/images/hero-image.jpg";
import { useAuth } from "../../hooks/useAuth.js";

// Teks "Dashboard Kasir" dipakai di semua role, sama seperti versi lama.
export default function WelcomeHero() {
  const { user } = useAuth();

  return (
    <main className="m-[20px] flex h-[calc(100vh-110px)] flex-col rounded-[16px] shadow-[0_0_0_0.9px_var(--color-border)]">
      <div className="flex h-full w-full items-center justify-between rounded-[16px] bg-white p-[20px]">
        <div className="ml-[32px] text-font-primary">
          <h1 className="mb-[20px] text-[40px] leading-[1.25] font-semibold">{`Halo, ${user.name}`}</h1>
          <h2 className="text-[20px] leading-[1.5]">
            Selamat datang di Dashboard Kasir. Silakan kelola transaksi
            penjualan dengan teliti dan profesional.
          </h2>
        </div>
        <div>
          <img src={heroImage} alt="gambar karyawan" className="inline h-[600px] w-[700px] align-baseline" />
        </div>
      </div>
    </main>
  );
}
