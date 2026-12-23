import { useState } from "react";

import EmptyState from "../../../components/common/EmptyState.jsx";
import InputModal from "../../../components/common/InputModal.jsx";
import OutlineButton from "../../../components/common/OutlineButton.jsx";
import PageTitle from "../../../components/common/PageTitle.jsx";
import ProductTable from "../../../components/common/ProductTable.jsx";
import TextField from "../../../components/common/TextField.jsx";
import { showUnavailable } from "../../../utils/showUnavailable.js";
import { useCart } from "../hooks/useCart.js";

export default function Cart() {
  const { items, updateQuantity, removeItem } = useCart();
  const [editedItem, setEditedItem] = useState(null); // null berarti modal tertutup

  function handleSave(quantity) {
    updateQuantity(editedItem.id, Number(quantity));
    setEditedItem(null);
  }

  function handleDelete(item) {
    if (confirm("Apakah Anda yakin ingin menghapus produk ini?")) removeItem(item.id);
  }

  return (
    <>
      <PageTitle>Keranjang</PageTitle>
      <main className="m-[20px] flex flex-col gap-[20px]">
        <div className="flex w-full gap-[20px]">
          <TextField
            id="customerName"
            label="Nama Customer"
            type="text"
            placeholder="Masukkan nama customer"
          />
          <TextField
            id="customerPhone"
            label="Nomor HP Customer"
            type="tel"
            placeholder="Masukkan no handphone customer (0812-3456-7890)"
          />
        </div>

        {items.length === 0 ? (
          <EmptyState
            message="Belum ada produk yang ditambahkan ke dalam Keranjang"
            iconPath={cartPath}
            iconSize={16}
            heightClassName="min-h-[492px]"
          />
        ) : (
          <ProductTable
            items={items}
            onEdit={setEditedItem}
            onDelete={handleDelete}
            footer={
              <div className="flex justify-end p-[20px]">
                <OutlineButton
                  type="button"
                  onClick={showUnavailable}
                  className="w-[140px] leading-[20px]"
                >
                  <i className="fa-solid fa-bag-shopping" aria-hidden="true"></i> Checkout
                </OutlineButton>
              </div>
            }
          />
        )}
      </main>

      {editedItem && (
        <InputModal
          title="Edit Jumlah"
          label="Jumlah"
          submitLabel="Simpan"
          inputProps={{ type: "number", min: 1, defaultValue: editedItem.quantity }}
          onSave={handleSave}
          onClose={() => setEditedItem(null)}
        />
      )}
    </>
  );
}

const cartPath = (
  <path
    fill="#EB0029"
    d="M.5 1a.5.5 0 0 0 0 1h1.11l.401 1.607l1.498 7.985A.5.5 0 0 0 4 12h1a2 2 0 1 0 0 4a2 2 0 0 0 0-4h7a2 2 0 1 0 0 4a2 2 0 0 0 0-4h1a.5.5 0 0 0 .491-.408l1.5-8A.5.5 0 0 0 14.5 3H2.89l-.405-1.621A.5.5 0 0 0 2 1zM6 14a1 1 0 1 1-2 0a1 1 0 0 1 2 0m7 0a1 1 0 1 1-2 0a1 1 0 0 1 2 0M7.354 5.646L8.5 6.793l1.146-1.147a.5.5 0 0 1 .708.708L9.207 7.5l1.147 1.146a.5.5 0 0 1-.708.708L8.5 8.207L7.354 9.354a.5.5 0 1 1-.708-.708L7.793 7.5L6.646 6.354a.5.5 0 1 1 .708-.708"
  />
);
