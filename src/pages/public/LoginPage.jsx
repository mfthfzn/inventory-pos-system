import loginImage from "../../assets/images/login.jpg";
import AuthLayout from "../../components/layout/AuthLayout.jsx";
import LoginForm from "../../features/auth/components/LoginForm.jsx";
import { usePageTitle } from "../../hooks/usePageTitle.js";

export default function LoginPage() {
  usePageTitle("Login");

  return (
    <AuthLayout
      image={loginImage}
      imageAlt="logo login"
      imageClassName="ml-[-50px] h-[350px]"
      title="Login"
      description="Masukkan email dan kata sandi untuk masuk ke akun Anda."
    >
      <LoginForm />
    </AuthLayout>
  );
}
