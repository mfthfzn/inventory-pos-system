import { LogoIcon } from "../common/Icons.jsx";

export default function Header() {
  return (
    <header className="z-100 flex h-[70px] max-w-full items-center justify-between bg-white p-[20px] shadow-[1.95px_1.95px_2.6px_rgba(0,0,0,0.15)]">
      <LogoIcon className="max-w-[125px] md:max-w-[175px]" />
    </header>
  );
}
