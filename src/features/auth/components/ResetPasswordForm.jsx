import Button from "../../../components/common/Button.jsx";
import PasswordInput from "../../../components/common/PasswordInput.jsx";
import { useSubmit } from "../hooks/useSubmit.js";
import { resetPassword } from "../services/authService.js";

const inputClassName = "md:min-h-auto md:w-[360px]";
const toggleClassName = "top-[40px] left-[270px] md:top-[48px] md:left-[348px]";

export default function ResetPasswordForm({ token }) {
  const { message, loading, handleSubmit } = useSubmit(async (form) => {
    const data = await resetPassword({
      token,
      newPassword: form.get("new-password"),
      confirmPassword: form.get("confirm-password"),
    });
    return data?.message ?? "Kata sandi berhasil diubah.";
  }, "Terjadi kesalahan saat reset email!");

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-[15px]">
      <PasswordInput
        id="new-password"
        name="new-password"
        label="Kata Sandi Baru"
        required
        placeholder="Kata sandi baru"
        inputClassName={inputClassName}
        toggleClassName={toggleClassName}
      />
      <PasswordInput
        id="confirm-password"
        name="confirm-password"
        label="Konfirmasi Kata Sandi Baru"
        required
        placeholder="Konfirmasi kata sandi"
        inputClassName={inputClassName}
        toggleClassName={toggleClassName}
      />
      <p role="status" className="h-[10px] text-[12px] leading-[15px]">
        {token ? message : "Link reset password tidak valid."}
      </p>
      <Button type="submit" disabled={loading || !token} className="mt-[15px]">
        Reset Password
      </Button>
    </form>
  );
}
