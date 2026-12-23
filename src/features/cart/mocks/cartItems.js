import shirtImage from "../../../assets/images/kemeja-cole-biru.jpeg";

// Contoh data dari versi lama. Ganti dengan API jika endpoint keranjang sudah ada.
const shirt = {
  name: "Cole Basic Solid Slim Kemeja Lengan Panjang Pria",
  category: "Kemeja",
  price: 179000,
  quantity: 10,
  image: shirtImage,
};

export const initialCartItems = [
  { id: 1, ...shirt },
  { id: 2, ...shirt },
];
