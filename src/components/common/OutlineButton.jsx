// Tombol di halaman dashboard. `primary` untuk versi merah.
export default function OutlineButton({ primary = false, className = "", ...props }) {
  const color = primary
    ? "bg-secondary text-primary"
    : "bg-white text-font-primary hover:bg-[#f2f4f7] hover:duration-100";

  return (
    <button
      className={`rounded-[6px] border border-[rgba(27,31,35,0.15)] px-[16px] py-[6px] text-[16px] font-medium whitespace-nowrap shadow-[0_1px_0_rgba(27,31,35,0.04),inset_0_1px_0_rgba(255,255,255,0.25)] transition-colors duration-200 ease-[cubic-bezier(0.3,0,0.5,1)] select-none ${color} ${className}`}
      {...props}
    />
  );
}
