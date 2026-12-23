# Inventory POS System

Frontend aplikasi inventaris dan penjualan pakaian Matahari Store, untuk tiga role: cashier, inventory staff, dan manager.

Dibuat dengan React 19, Vite 8, Tailwind CSS 4, dan TanStack Router (code-based).

## Menjalankan

Butuh Node.js 20.19+ atau 22.12+, dan backend `inventory-pos-system-api` yang berjalan di `http://127.0.0.1:8080`.

```bash
npm install
npm run dev
```

Buka alamat yang tampil di terminal, biasanya `http://localhost:5173`.

Backend tidak menerima request langsung dari alamat Vite (CORS). Karena itu request ke `/api` diteruskan lewat proxy di `vite.config.js`, dan tidak perlu file `.env` saat development. Untuk memakai alamat backend lain, salin `.env.example` menjadi `.env` lalu isi `VITE_API_BASE_URL`.

## Perintah

| Perintah | Kegunaan |
|---|---|
| `npm run dev` | Menjalankan aplikasi untuk development |
| `npm run build` | Membuat versi produksi di `dist/` |
| `npm run preview` | Membuka hasil build; proxy `/api` juga berlaku di sini |
| `npm run lint` | Memeriksa kode dengan ESLint |

## Halaman

| Alamat | Akses |
|---|---|
| `/`, `/forgot-password`, `/reset-password?token=...` | Publik |
| `/login` | Belum login |
| `/cashier/` `dashboard`, `products`, `cart`, `transactions`, `profile` | `CASHIER` |
| `/inventory/` `dashboard`, `products`, `brands`, `profile` | `INVENTORY_STAFF` |
| `/manager/` `dashboard`, `profile` | `MANAGER` |

User yang membuka halaman role lain diarahkan ke dashboard miliknya. User yang belum login diarahkan ke `/login`.

## Struktur folder

```text
src/
├── assets/       gambar
├── components/   komponen yang dipakai lintas fitur (common/, layout/, dan Icons.jsx)
├── features/     logika dan komponen satu fitur: auth, brands, cart, products, profile, transactions
├── pages/        satu komponen tipis per route
├── routes/       definisi route dan pengecekan akses (guards.js)
├── context/      status login
├── hooks/        hook bersama
├── services/     api.js, pembungkus fetch
├── config/       alamat API, menu, dan halaman awal per role
├── utils/        fungsi kecil dan konstanta
└── index.css     satu-satunya file CSS
```

Komponen diimpor langsung dari file-nya, misalnya `components/common/Button.jsx`. Fitur tidak saling mengimpor; kode yang dipakai dua fitur dipindah ke `components/`, `hooks/`, atau `utils/`.

### Menambah halaman

1. Buat komponennya di `features/<fitur>/components/`.
2. Buat komponen halaman di `pages/<role>/`.
3. Daftarkan route-nya di `routes/<role>Routes.jsx`.
4. Tambahkan menunya di `config/navigation.js`.

## Autentikasi

Token disimpan backend di cookie HttpOnly, jadi tidak bisa dibaca JavaScript. Saat aplikasi dibuka, `AuthProvider` memanggil `/api/auth/session`. Jika access token kedaluwarsa, `services/api.js` memanggil refresh satu kali lalu mengulang request-nya.

## Yang belum tersambung ke backend

Endpoint untuk fitur berikut belum ada:

- **Brand, keranjang, dan riwayat transaksi:** memakai contoh data di folder `mocks/` tiap fitur. Perubahannya hilang saat halaman ditutup atau dimuat ulang.
- **Produk:** selalu kosong.
- **Pencarian produk, checkout, edit/hapus transaksi, dan ganti password di profil:** tombolnya menampilkan "Fitur belum tersedia".
