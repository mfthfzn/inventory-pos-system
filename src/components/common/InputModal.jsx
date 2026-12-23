import { useId, useLayoutEffect, useRef } from "react";

const buttonClassName =
  "rounded-[4px] px-[16px] py-[10px] font-bold transition-colors duration-200 ease-[ease]";

// Modal berisi satu input. Render hanya saat modal terbuka. Elemen <dialog> sudah mengurus
// tombol Escape dan menjaga focus tetap di dalam modal.
export default function InputModal({ title, label, submitLabel, inputProps, onSave, onClose }) {
  const dialogRef = useRef(null);
  const id = useId();

  // useLayoutEffect supaya close() jalan sebelum elemennya dihapus. Dengan begitu browser
  // mengembalikan focus ke tombol yang membuka modal.
  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    dialog.showModal();
    // Tanpa ini browser langsung memberi focus ke tombol tutup.
    dialog.focus();
    return () => dialog.close();
  }, []);

  function handleCancel(event) {
    event.preventDefault();
    onClose();
  }

  // Dialog memenuhi layar, jadi klik yang tepat mengenainya berarti klik di luar kotak.
  function handleClick(event) {
    if (event.target === event.currentTarget) onClose();
  }

  function handleSubmit(event) {
    event.preventDefault();
    onSave(new FormData(event.currentTarget).get("value"));
  }

  return (
    <dialog
      ref={dialogRef}
      tabIndex={-1}
      aria-labelledby={`${id}-title`}
      onCancel={handleCancel}
      onClick={handleClick}
      className="fixed inset-0 flex h-full max-h-none w-full max-w-none items-center justify-center bg-[rgba(0,0,0,0.5)] outline-none backdrop:bg-transparent"
    >
      <div className="w-full max-w-[400px] rounded-[8px] border border-border bg-background-primary p-[24px] shadow-[0_4px_6px_rgba(0,0,0,0.1)]">
        <div className="mb-[20px] flex items-center justify-between">
          <h2 id={`${id}-title`} className="text-[20px] text-font-primary">
            {title}
          </h2>
          <button
            type="button"
            aria-label="Tutup"
            onClick={onClose}
            className="font-sans text-[24px] leading-none text-font-secondary transition-colors duration-200 ease-[ease] hover:text-secondary"
          >
            &times;
          </button>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="mb-[16px] flex flex-col gap-[8px]">
            <label htmlFor={`${id}-input`} className="text-[14.4px] font-bold text-font-menu">
              {label} <span className="text-secondary">*</span>
            </label>
            <input
              id={`${id}-input`}
              name="value"
              required
              className="rounded-[4px] border border-border bg-background-primary p-[10px] text-[16px] text-font-primary outline-none focus:border-secondary"
              {...inputProps}
            />
          </div>
          <div className="mt-[24px] flex justify-end gap-[12px]">
            <button
              type="button"
              onClick={onClose}
              className={`${buttonClassName} border border-border bg-background-secondary text-font-primary hover:bg-hover`}
            >
              Batal
            </button>
            <button
              type="submit"
              className={`${buttonClassName} bg-secondary text-primary hover:bg-close`}
            >
              {submitLabel}
            </button>
          </div>
        </form>
      </div>
    </dialog>
  );
}
