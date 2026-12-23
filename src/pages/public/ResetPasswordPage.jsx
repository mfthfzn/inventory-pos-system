import { useSearch } from "@tanstack/react-router";

import resetPasswordImage from "../../assets/images/reset-password.jpg";
import AuthLayout from "../../components/layout/AuthLayout.jsx";
import ResetPasswordForm from "../../features/auth/components/ResetPasswordForm.jsx";
import { usePageTitle } from "../../hooks/usePageTitle.js";

export default function ResetPasswordPage() {
  usePageTitle("Reset Password");
  const { token } = useSearch({ from: "/reset-password" });

  return (
    <AuthLayout
      image={resetPasswordImage}
      imageAlt="ilustrasi reset password"
      imageClassName="ml-[-50px] h-[350px] bg-accent"
      title="Reset Password"
      description="Masukkan kata sandi Anda yang baru."
    >
      {/* key: form dimulai dari awal jika link dengan token lain dibuka. */}
      <ResetPasswordForm key={token} token={token} />
    </AuthLayout>
  );
}
