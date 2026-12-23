export default function Button({ className = "", ...props }) {
  return (
    <button
      className={`relative min-h-[40px] rounded-[8px] border border-[#d5d9d9] bg-white px-[10px] text-center text-[16px] leading-[29px] font-[550] text-accent shadow-[0_2px_5px_0_rgba(213,217,217,0.5)] hover:bg-[#f7fafa] focus:border-2 focus:border-accent focus:outline-0 disabled:cursor-not-allowed md:min-h-[35px] ${className}`}
      {...props}
    />
  );
}
