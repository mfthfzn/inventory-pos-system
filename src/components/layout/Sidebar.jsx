import { Link } from "@tanstack/react-router";

import { LogoIcon } from "../common/Icons.jsx";

export default function Sidebar({ menu, storeName }) {
  return (
    <aside className="sticky top-0 z-100 flex h-screen w-[280px] shrink-0 flex-col justify-between overflow-y-hidden bg-background-primary p-[20px] shadow-[0_0_0_0.9px_var(--color-border)]">
      <div>
        <LogoIcon size={180} className="mb-[32px]" />

        <nav className="flex flex-col gap-[12px]">
          <p className="text-[16px] font-semibold text-font-menu">MENU</p>
          <ul className="flex flex-col gap-[12px]">
            {menu.map(({ label, icon, to }) => (
              <li key={to}>
                <Link
                  to={to}
                  className="flex items-center gap-[12px] rounded-[8px] px-[16px] py-[12px] transition-all duration-200 ease-[ease]"
                  activeProps={{ className: "bg-secondary text-primary" }}
                  inactiveProps={{ className: "text-font-menu hover:bg-hover" }}
                >
                  <i className={`fa-solid ${icon} w-[20px] text-center text-[20px]`} aria-hidden="true"></i>
                  <span className="text-[16px]">{label}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="w-full rounded-[8px] p-[4px]">
        <h2 className="text-center text-[16px] font-medium text-font-primary">{storeName}</h2>
        <div className="mt-[8px] h-[3px] w-full bg-font-primary"></div>
      </div>
    </aside>
  );
}
