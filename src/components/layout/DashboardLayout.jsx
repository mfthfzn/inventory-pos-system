import { Outlet } from "@tanstack/react-router";

import { MENUS } from "../../config/navigation.js";
import { useAuth } from "../../hooks/useAuth.js";
import Navbar from "./Navbar.jsx";
import Sidebar from "./Sidebar.jsx";

export default function DashboardLayout() {
  const { user } = useAuth();

  // Sesaat setelah logout, user sudah kosong sebelum router pindah ke /login.
  if (!user) return null;

  return (
    <div data-dashboard className="flex min-h-screen leading-none">
      <Sidebar menu={MENUS[user.role]} storeName={user.storeName} />
      <div className="flex w-full flex-1 flex-col">
        <Navbar />
        <Outlet />
      </div>
    </div>
  );
}
