import type { Metadata } from "next";
import { ForgotPasswordView } from "@/modules/auth/ui/views/forgot-password-view";

export const metadata: Metadata = {
  title: "Forgot Password",
  description: "Request a secure password reset link for your Cisco Chemical account.",
  robots: { index: false, follow: false },
};

export default function ForgotPasswordPage() {
  return <ForgotPasswordView />;
}
