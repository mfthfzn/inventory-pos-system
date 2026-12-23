export default function TextField({ id, label, ...props }) {
  return (
    <div className="flex flex-[0.5] flex-col gap-[8px]">
      <label htmlFor={id} className="font-medium">
        {label}
      </label>
      <input
        id={id}
        className="box-border min-h-[16px] w-full rounded-[8px] border border-[#d1d5db] px-[12px] py-[10px] text-[14px] text-font-primary transition-all duration-200 ease-[ease] focus:border-secondary focus:shadow-[0_0_0_1px_var(--color-secondary)] focus:outline-none disabled:cursor-not-allowed disabled:bg-white"
        {...props}
      />
    </div>
  );
}
