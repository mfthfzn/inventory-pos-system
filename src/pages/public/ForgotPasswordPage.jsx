import resetPasswordImage from "../../assets/images/reset-password.jpg";
import AuthLayout from "../../components/layout/AuthLayout.jsx";
import ForgotPasswordForm from "../../features/auth/components/ForgotPasswordForm.jsx";
import { usePageTitle } from "../../hooks/usePageTitle.js";

export default function ForgotPasswordPage() {
  usePageTitle("Forgot Password");

  return (
    <AuthLayout
      image={resetPasswordImage}
      imageAlt="logo forgot-password"
      imageClassName="h-[300px]"
      title="Ubah Kata Sandi"
      description="Masukkan email Anda, kami akan mengirimkan link untuk reset password."
    >
      <ForgotPasswordForm />
    </AuthLayout>
  );
}
