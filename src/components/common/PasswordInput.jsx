import { useState } from "react";

import { HideIcon, ShowIcon } from "./Icons.jsx";

// Posisi ikon berbeda di tiap halaman, jadi diatur lewat toggleClassName.
export default function PasswordInput({ id, label, inputClassName = "", toggleClassName = "", ...props }) {
  const [visible, setVisible] = useState(false);

  return (
    <div className="relative flex flex-col gap-[15px]">
      <label htmlFor={id} className="text-[16px] text-black">
        {label}
      </label>
      <input
        id={id}
        type={visible ? "text" : "password"}
        className={`min-h-[20px] rounded-[10px] border border-[#d1d5db] px-[12px] py-[10px] text-[14px] ${inputClassName}`}
        {...props}
      />
      <button
        type="button"
        aria-label={visible ? "Sembunyikan kata sandi" : "Tampilkan kata sandi"}
        onClick={() => setVisible(!visible)}
        className={`absolute z-[5] h-[24px] w-[24px] ${toggleClassName}`}
      >
        {visible ? <ShowIcon /> : <HideIcon />}
      </button>
    </div>
  );
}
