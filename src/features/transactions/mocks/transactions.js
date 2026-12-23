import shirtImage from "../../../assets/images/kemeja-cole-biru.jpeg";

// Contoh data dari versi lama. Ganti dengan API jika endpoint transaksi sudah ada.
const shirt = {
  name: "Cole Basic Solid Slim Kemeja Lengan Panjang Pria",
  category: "Kemeja",
  price: 179000,
  quantity: 10,
  image: shirtImage,
};

export const transactions = [
  {
    id: "#TRX-20231229-001",
    cashierName: "Eko Kurniawan Khannedy",
    date: "29 Des 2025, 14:30",
    customerName: "Budi Santoso",
    customerPhone: "0812-3456-7890",
    items: [
      { id: 1, ...shirt },
      { id: 2, ...shirt },
    ],
  },
];
