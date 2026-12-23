import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// https://vite.dev/config/
export default defineConfig({
  // index.html ada di src/, jadi folder lain ditunjuk relatif dari sana.
  root: "src",
  publicDir: "../public",
  envDir: "..",
  build: {
    outDir: "../dist",
    emptyOutDir: true,
  },
  plugins: [react(), tailwindcss()],
  server: {
    // CORS backend tidak mengizinkan origin Vite, jadi /api diteruskan lewat proxy.
    proxy: {
      "/api": "http://127.0.0.1:8080",
    },
  }
});
