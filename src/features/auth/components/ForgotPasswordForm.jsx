import Button from "../../../components/common/Button.jsx";
import { useSubmit } from "../hooks/useSubmit.js";
import { sendResetLink } from "../services/authService.js";
import EmailField from "./EmailField.jsx";

export default function ForgotPasswordForm() {
  const { message, loading, handleSubmit } = useSubmit(async (form) => {
    await sendResetLink(form.get("email"));
    return "Berhasil mengirim link via email Anda!";
  }, "Terjadi kesalahan saat mengirimkan email!");

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-[15px]">
      <EmailField />
      <p role="status" className="h-[10px] text-[12px] text-[blue]">
        {message}
      </p>
      <Button type="submit" disabled={loading} className="mt-[15px]">
        Kirim Link
      </Button>
    </form>
  );
}
