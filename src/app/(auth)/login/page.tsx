import { LoginForm } from "@/components/auth/login-form";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Login | EV Sign",
  description: "Login to your EV Sign account",
};

export default function LoginPage() {
  return (
    <LoginForm />
  );
}
