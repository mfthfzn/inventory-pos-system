import OutlineButton from "../../../components/common/OutlineButton.jsx";
import { showUnavailable } from "../../../utils/showUnavailable.js";
import TextField from "../../../components/common/TextField.jsx";

export default function ChangePasswordForm() {
  function handleSubmit(event) {
    event.preventDefault();
    showUnavailable();
  }

  return (
    <form onSubmit={handleSubmit}>
      <h1 className="mt-[20px] font-[550]">Atur Ulang Kata Sandi</h1>
      <div className="mt-[20px] flex gap-[20px]">
        <TextField
          id="changePassword"
          label="Kata Sandi Baru"
          type="password"
          autoComplete="new-password"
          placeholder="Masukkan kata sandi baru"
        />
        <TextField
          id="confirmChangePassword"
          label="Konfirmasi Kata Sandi Baru"
          type="password"
          autoComplete="new-password"
          placeholder="Konfirmasi kata sandi baru"
        />
      </div>
      <div className="mt-[20px] flex justify-end">
        <OutlineButton type="submit" className="w-[140px] leading-[20px]">
          <i className="fa-solid fa-floppy-disk" aria-hidden="true"></i> Simpan
        </OutlineButton>
      </div>
    </form>
  );
}
