// Halaman awal setiap role setelah login.
export const HOME_PATHS = {
  CASHIER: "/cashier/dashboard",
  INVENTORY_STAFF: "/inventory/dashboard",
  MANAGER: "/manager/dashboard",
};

// Menu sidebar setiap role. `icon` adalah nama ikon Font Awesome.
export const MENUS = {
  CASHIER: [
    { label: "Dashboard", icon: "fa-home", to: "/cashier/dashboard" },
    { label: "Daftar Produk", icon: "fa-list", to: "/cashier/products" },
    { label: "Keranjang", icon: "fa-cart-shopping", to: "/cashier/cart" },
    { label: "Riwayat Transaksi", icon: "fa-clock-rotate-left", to: "/cashier/transactions" },
    { label: "Profile", icon: "fa-user", to: "/cashier/profile" },
  ],
  INVENTORY_STAFF: [
    { label: "Dashboard", icon: "fa-home", to: "/inventory/dashboard" },
    { label: "Daftar Produk", icon: "fa-box", to: "/inventory/products" },
    { label: "Daftar Brand", icon: "fa-tags", to: "/inventory/brands" },
    { label: "Profile", icon: "fa-user", to: "/inventory/profile" },
  ],
  MANAGER: [
    { label: "Dashboard", icon: "fa-home", to: "/manager/dashboard" },
    { label: "Profile", icon: "fa-user", to: "/manager/profile" },
  ],
};
