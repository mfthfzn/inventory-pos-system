import { Link } from "@tanstack/react-router";

import Button from "../../../components/common/Button.jsx";
import PasswordInput from "../../../components/common/PasswordInput.jsx";
import { useAuth } from "../../../hooks/useAuth.js";
import { useSubmit } from "../hooks/useSubmit.js";
import EmailField from "./EmailField.jsx";

export default function LoginForm() {
  const { login } = useAuth();
  const { message, loading, handleSubmit } = useSubmit(async (form) => {
    await login({ email: form.get("email"), password: form.get("password") });
  }, "Terjadi kesalahan saat login!");

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-[15px]">
      <EmailField />
      <PasswordInput
        id="password"
        name="password"
        label="Kata Sandi"
        required
        placeholder="Masukkan kata sandi"
        toggleClassName="top-[40px] left-[270px] cursor-default md:top-[47px] md:left-[385px]"
      />

      <div className="flex items-center justify-between text-[13px]">
        <Link to="/forgot-password" className="text-[rgb(0,106,255)]">
          Lupa kata sandi?
        </Link>
      </div>

      <p role="alert" className="h-[10px] text-[12px] leading-[15px] text-accent">
        {message}
      </p>
      <Button type="submit" disabled={loading} className="mt-[15px]">
        Login
      </Button>
    </form>
  );
}
