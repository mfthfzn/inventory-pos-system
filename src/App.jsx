import { RouterProvider } from "@tanstack/react-router";
import { useEffect } from "react";

import Button from "./components/common/Button.jsx";
import AuthProvider from "./context/AuthProvider.jsx";
import { useAuth } from "./hooks/useAuth.js";
import { router } from "./routes/router.js";

function AuthRouter() {
  const auth = useAuth();

  // Guard dijalankan ulang setiap status berubah. Karena itu login dan logout
  // cukup mengubah status; guard yang mengarahkan user ke halaman yang benar.
  useEffect(() => {
    router.invalidate();
  }, [auth.status]);

  return <RouterProvider router={router} context={{ auth }} />;
}

function ConnectionError({ onRetry }) {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-[15px] p-5 text-center">
      <p>Server tidak dapat dihubungi. Periksa koneksi Anda, lalu coba lagi.</p>
      <Button type="button" onClick={onRetry}>
        Coba lagi
      </Button>
    </main>
  );
}

function AppContent() {
  const { status, checkFailed, retryCheck } = useAuth();

  if (checkFailed) return <ConnectionError onRetry={retryCheck} />;
  // Router baru dirender setelah status pasti, supaya guard tidak salah redirect.
  if (status === "checking") return <p className="p-5">Memuat...</p>;
  return <AuthRouter />;
}

export default function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}
