import { useState } from "react";

import EmptyState from "../../../components/common/EmptyState.jsx";
import PageTitle from "../../../components/common/PageTitle.jsx";
import SearchBar from "../../../components/common/SearchBar.jsx";
import { showUnavailable } from "../../../utils/showUnavailable.js";

// API produk belum ada, jadi halaman ini selalu kosong.
export default function ProductList() {
  const [searchText, setSearchText] = useState("");

  return (
    <>
      <PageTitle>Daftar Produk</PageTitle>
      <main className="m-[20px] flex flex-col gap-[20px]">
        <SearchBar
          placeholder="Cari produk"
          value={searchText}
          onChange={setSearchText}
          onSearch={showUnavailable}
        />
        <EmptyState message="Belum ada produk yang dapat ditampilkan" />
      </main>
    </>
  );
}
