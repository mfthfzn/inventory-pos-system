const labelClassName = "text-[12px] font-semibold text-font-secondary uppercase";
const valueClassName = "text-[14px] font-bold text-font-primary";

export default function TransactionHeader({ transaction }) {
  return (
    <div className="flex flex-wrap justify-between gap-[15px] border-b border-[#e0e0e0] bg-background-secondary px-[20px] py-[15px]">
      <div className="flex flex-col gap-[4px]">
        <span className={labelClassName}>ID Transaksi</span>
        <span className={valueClassName}>{transaction.id}</span>
        <span className={labelClassName}>{transaction.cashierName}</span>
        <span className="text-[12px] text-font-secondary">{transaction.date}</span>
      </div>
      <div className="flex flex-col gap-[4px]">
        <div>
          <span className={labelClassName}>Pelanggan:</span>{" "}
          <span className={valueClassName}>{transaction.customerName}</span>
        </div>
        <div>
          <span className={labelClassName}>No. HP:</span>{" "}
          <span className={valueClassName}>{transaction.customerPhone}</span>
        </div>
      </div>
    </div>
  );
}
