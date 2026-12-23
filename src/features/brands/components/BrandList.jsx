import { useState } from "react";

import EmptyState from "../../../components/common/EmptyState.jsx";
import OutlineButton from "../../../components/common/OutlineButton.jsx";
import PageTitle from "../../../components/common/PageTitle.jsx";
import SearchBar from "../../../components/common/SearchBar.jsx";
import { useBrands } from "../hooks/useBrands.js";
import BrandCard from "./BrandCard.jsx";
import BrandFormModal from "./BrandFormModal.jsx";

export default function BrandList() {
  const { brands, addBrand, updateBrand, deleteBrand } = useBrands();
  const [searchText, setSearchText] = useState("");
  const [query, setQuery] = useState(""); // teks saat tombol Search ditekan
  const [modalOpen, setModalOpen] = useState(false);
  const [editedBrand, setEditedBrand] = useState(null); // null berarti tambah brand

  const visibleBrands = brands.filter((brand) =>
    brand.name.toLowerCase().includes(query.trim().toLowerCase())
  );

  function openModal(brand) {
    setEditedBrand(brand);
    setModalOpen(true);
  }

  function handleSave(name) {
    setModalOpen(false);

    if (editedBrand) {
      updateBrand(editedBrand.id, name);
      return;
    }

    addBrand(name);
    // Pencarian dikosongkan supaya brand baru pasti terlihat.
    setSearchText("");
    setQuery("");
    // Ditunda sebentar supaya brand baru tampil dulu sebelum alert menahan halaman.
    setTimeout(() => alert(`Brand ${name} berhasil ditambahkan!`));
  }

  function handleDelete(id) {
    if (confirm("Apakah Anda yakin ingin menghapus brand ini?")) deleteBrand(id);
  }

  return (
    <>
      <PageTitle>Daftar Brand</PageTitle>
      <main className="m-[20px] flex flex-col gap-[20px]">
        <SearchBar
          placeholder="Cari nama brand..."
          value={searchText}
          onChange={setSearchText}
          onSearch={() => setQuery(searchText)}
        >
          <OutlineButton
            type="button"
            primary
            onClick={() => openModal(null)}
            className="h-full w-full leading-[1.5]"
          >
            <i className="fa-solid fa-plus" aria-hidden="true"></i> Tambah Brand
          </OutlineButton>
        </SearchBar>

        {visibleBrands.length === 0 ? (
          <EmptyState message="Belum ada data brand yang dapat ditampilkan" />
        ) : (
          <div className="grid w-full grid-cols-[repeat(auto-fill,minmax(300px,1fr))] gap-[20px]">
            {visibleBrands.map((brand) => (
              <BrandCard
                key={brand.id}
                brand={brand}
                onEdit={() => openModal(brand)}
                onDelete={() => handleDelete(brand.id)}
              />
            ))}
          </div>
        )}
      </main>

      {modalOpen && (
        <BrandFormModal
          brand={editedBrand}
          onSave={handleSave}
          onClose={() => setModalOpen(false)}
        />
      )}
    </>
  );
}
