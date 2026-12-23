// 179000 -> "Rp 179.000.-"
export function formatRupiah(price) {
  return `Rp ${price.toLocaleString("id-ID")}.-`;
}
