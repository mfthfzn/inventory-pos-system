export default function EmailField() {
  return (
    <>
      <label htmlFor="email" className="text-[16px] text-black">
        Email
      </label>
      <input
        id="email"
        name="email"
        type="email"
        required
        placeholder="email@gmail.com"
        className="min-h-[20px] rounded-[10px] border border-[#d1d5db] px-[12px] py-[10px] text-[14px]"
      />
    </>
  );
}
