import { formatRupiah } from "../../utils/formatRupiah.js";

const headClassName =
  "px-[20px] py-[12px] text-left align-baseline text-[14px] font-semibold tracking-[0.5px] text-font-primary uppercase";
const cellClassName =
  "border-b border-[#f1f5f9] px-[20px] py-[12px] align-middle text-font-secondary";
const totalClassName =
  "border-b border-[#f1f5f9] px-[20px] py-[12px] align-middle font-semibold text-font-primary";
const buttonClassName =
  "rounded-[6px] px-[12px] py-[6px] text-[13px] font-medium transition-all duration-200 ease-[ease]";

// `header` dan `footer` adalah isi tambahan di atas dan di bawah tabel.
export default function ProductTable({ items, onEdit, onDelete, header, footer }) {
  const grandTotal = items.reduce((total, item) => total + item.price * item.quantity, 0);

  return (
    <div className="flex min-w-full flex-col overflow-hidden rounded-[16px] bg-white shadow-[0_0_0_0.9px_var(--color-border)]">
      {header}
      <table className="w-full table-fixed border-collapse">
        <thead className="border-b border-[#e2e8f0] bg-background-secondary">
          <tr>
            <th className={`${headClassName} w-[450px] leading-[1.25]`}>Nama Produk</th>
            <th className={`${headClassName} w-[120px]`}>Kategori</th>
            <th className={`${headClassName} w-[160px]`}>Harga Satuan</th>
            <th className={`${headClassName} w-[120px]`}>Kuntitas</th>
            <th className={`${headClassName} w-[160px]`}>Total Harga</th>
            <th className={headClassName}></th>
          </tr>
        </thead>
        <tbody>
          {items.map((item) => (
            <tr key={item.id}>
              <td className={cellClassName}>
                <div className="flex items-center gap-[15px]">
                  <div className="h-[45px] w-[45px] shrink-0 overflow-hidden rounded-[10px] bg-[#f1f5f9]">
                    <img
                      src={item.image}
                      alt=""
                      className="h-full w-full rounded-[10px] object-cover"
                    />
                  </div>
                  <h3 className="font-medium text-font-menu">{item.name}</h3>
                </div>
              </td>
              <td className={cellClassName}>
                <span className="text-[14px] font-medium">{item.category}</span>
              </td>
              <td className={cellClassName}>
                <span className="text-[14px] font-medium">{formatRupiah(item.price)}</span>
              </td>
              <td className={cellClassName}>
                <span className="font-medium">{item.quantity}</span>
              </td>
              <td className={cellClassName}>
                <span className="font-medium">{formatRupiah(item.price * item.quantity)}</span>
              </td>
              <td className={cellClassName}>
                <div className="flex justify-between">
                  <button
                    type="button"
                    onClick={() => onEdit(item)}
                    className={`${buttonClassName} bg-hover-edit text-edit hover:bg-[#bfdbfe]`}
                  >
                    <i className="fa-regular fa-pen-to-square" aria-hidden="true"></i> Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => onDelete(item)}
                    className={`${buttonClassName} bg-hover-close text-close hover:bg-[#fecaca]`}
                  >
                    <i className="fa-solid fa-trash" aria-hidden="true"></i> Hapus
                  </button>
                </div>
              </td>
            </tr>
          ))}
          <tr>
            <td className={totalClassName}>Grand Total</td>
            <td colSpan={4} className={totalClassName}></td>
            <td className={totalClassName}>{`: ${formatRupiah(grandTotal)}`}</td>
          </tr>
        </tbody>
      </table>
      {footer}
    </div>
  );
}
