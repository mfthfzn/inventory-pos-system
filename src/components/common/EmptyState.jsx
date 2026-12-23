// `iconPath` adalah isi <svg>, digambar pada bidang `iconSize` x `iconSize`.
export default function EmptyState({
  message,
  iconPath = folderPath,
  iconSize = 24,
  heightClassName = "min-h-[520px]",
}) {
  return (
    <div
      className={`flex items-center justify-center overflow-hidden rounded-[16px] bg-white shadow-[0_0_0_0.9px_var(--color-border)] ${heightClassName}`}
    >
      <div className="p-[20px] text-center">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="96"
          height="96"
          viewBox={`0 0 ${iconSize} ${iconSize}`}
          aria-hidden="true"
          className="inline align-baseline"
        >
          {iconPath}
        </svg>
        <p className="mt-[8px] text-font-primary">{message}</p>
      </div>
    </div>
  );
}

const folderPath = (
  <path
    fill="none"
    stroke="#EB0029"
    strokeLinecap="round"
    strokeLinejoin="round"
    strokeWidth="2"
    d="M13.5 19H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h4l3 3h7a2 2 0 0 1 2 2v4m1 9l-5-5m0 5l5-5"
  />
);
