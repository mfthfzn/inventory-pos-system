const buttonClassName = "rounded-[6px] p-[8px] text-[17.6px] transition-all duration-200 ease-[ease]";

export default function BrandCard({ brand, onEdit, onDelete }) {
  return (
    <article className="flex items-center justify-between rounded-[8px] border border-border bg-background-primary px-[20px] py-[16px] shadow-[0_2px_4px_rgba(0,0,0,0.02)] transition-[box-shadow,translate] duration-200 ease-[ease] hover:-translate-y-[2px] hover:shadow-[0_4px_12px_rgba(0,0,0,0.08)]">
      <div className="flex flex-col gap-[4px]">
        <span className="text-[12.8px] font-semibold text-font-secondary">{`ID: #${brand.id}`}</span>
        <span className="text-[18.4px] font-bold text-font-primary">{brand.name}</span>
      </div>
      <div className="flex gap-[8px]">
        <button
          type="button"
          title="Edit Brand"
          aria-label="Edit Brand"
          onClick={onEdit}
          className={`${buttonClassName} text-edit hover:bg-hover-edit`}
        >
          <i className="fa-solid fa-pen-to-square" aria-hidden="true"></i>
        </button>
        <button
          type="button"
          title="Hapus Brand"
          aria-label="Hapus Brand"
          onClick={onDelete}
          className={`${buttonClassName} text-secondary hover:bg-hover-close hover:text-close`}
        >
          <i className="fa-solid fa-trash" aria-hidden="true"></i>
        </button>
      </div>
    </article>
  );
}
