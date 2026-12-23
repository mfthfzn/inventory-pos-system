import { useState } from "react";

import { useAuth } from "../../hooks/useAuth.js";
import { getErrorMessage } from "../../services/api.js";

export default function Navbar() {
  const { user, logout } = useAuth();
  const [loading, setLoading] = useState(false);

  async function handleLogout() {
    setLoading(true);
    try {
      await logout();
    } catch (error) {
      alert(getErrorMessage(error, "Gagal keluar. Silakan coba lagi."));
      setLoading(false);
    }
  }

  return (
    <header className="sticky top-0 z-90 flex h-[70px] w-full items-center justify-between bg-white px-[20px] shadow-[0_0_0_0.9px_var(--color-border)]">
      <div className="flex items-center gap-[10px]">
        <div className="flex h-[40px] w-[40px] items-center justify-center rounded-[50%] bg-secondary font-semibold text-white">
          <i className="fa-regular fa-user" aria-hidden="true"></i>
        </div>
        <div className="flex flex-col gap-[4px]">
          <div className="text-[15.2px] font-semibold text-font-primary">{user.name}</div>
          <div className="text-[12.8px] text-font-secondary">{user.role}</div>
        </div>
      </div>

      <button
        type="button"
        aria-label="Keluar"
        disabled={loading}
        onClick={handleLogout}
        className="flex h-[40px] w-[40px] items-center justify-center rounded-[8px] bg-hover text-[16px] text-font-menu transition-all duration-200 ease-[ease] hover:bg-hover-close hover:text-close disabled:cursor-not-allowed"
      >
        <i className="fa-solid fa-arrow-right-from-bracket" aria-hidden="true"></i>
      </button>
    </header>
  );
}
