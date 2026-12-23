import OutlineButton from "./OutlineButton.jsx";

// `children` untuk tombol tambahan di sebelah tombol Search.
export default function SearchBar({ placeholder, value, onChange, onSearch, children }) {
  function handleSubmit(event) {
    event.preventDefault();
    onSearch();
  }

  return (
    <form onSubmit={handleSubmit} className="flex w-full items-center justify-between gap-[20px]">
      <div className="flex flex-1 items-center gap-[8px] rounded-[8px] bg-white px-[12px] py-[8px] shadow-[0_0_0_0.9px_var(--color-border)]">
        <i className="fa-solid fa-magnifying-glass" aria-hidden="true"></i>
        <input
          type="text"
          aria-label={placeholder}
          placeholder={placeholder}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          className="flex-[0.9] bg-transparent px-[2px] py-px text-[14px] text-font-secondary outline-none"
        />
      </div>
      <div className="flex flex-[0.1] gap-[10px]">
        <OutlineButton type="submit" className="h-full w-full leading-[1.5]">
          Search
        </OutlineButton>
        {children}
      </div>
    </form>
  );
}
