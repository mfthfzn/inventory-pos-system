import { useState } from "react";

import EmptyState from "../../../components/common/EmptyState.jsx";
import PageTitle from "../../../components/common/PageTitle.jsx";
import ProductTable from "../../../components/common/ProductTable.jsx";
import SearchBar from "../../../components/common/SearchBar.jsx";
import { showUnavailable } from "../../../utils/showUnavailable.js";
import { transactions } from "../mocks/transactions.js";
import TransactionHeader from "./TransactionHeader.jsx";

// Nomor HP dibandingkan tanpa spasi dan tanda hubung, jadi "08123456" juga cocok.
const removeSeparators = (text) => text.replace(/[\s-]/g, "");

function matches(transaction, query) {
  return (
    transaction.customerName.toLowerCase().includes(query.trim().toLowerCase()) ||
    removeSeparators(transaction.customerPhone).includes(removeSeparators(query))
  );
}

export default function TransactionList() {
  const [searchText, setSearchText] = useState("");
  const [query, setQuery] = useState(""); // teks saat tombol Search ditekan

  const visibleTransactions = transactions.filter((transaction) => matches(transaction, query));

  return (
    <>
      <PageTitle>Riwayat Transaksi</PageTitle>
      <main className="m-[20px] flex flex-col gap-[20px]">
        <SearchBar
          placeholder="Cari riwayat transaksi (nama / nomor HP)"
          value={searchText}
          onChange={setSearchText}
          onSearch={() => setQuery(searchText)}
        />

        {visibleTransactions.length === 0 ? (
          <EmptyState message="Belum ada riwayat transaksi yang dapat ditampilkan" />
        ) : (
          visibleTransactions.map((transaction) => (
            <ProductTable
              key={transaction.id}
              items={transaction.items}
              onEdit={showUnavailable}
              onDelete={showUnavailable}
              header={<TransactionHeader transaction={transaction} />}
            />
          ))
        )}
      </main>
    </>
  );
}
