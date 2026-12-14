import type { Metadata } from "next";
import { ResetPasswordView } from "@/modules/auth/ui/views/reset-password-view";

export const metadata: Metadata = {
  title: "Reset Password",
  description: "Choose a new password for your Cisco Chemical account.",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

interface ResetPasswordPageProps {
  searchParams: Promise<{ token?: string }>;
}

export default async function ResetPasswordPage({
  searchParams,
}: ResetPasswordPageProps) {
  const { token } = await searchParams;

  return <ResetPasswordView token={token?.trim() ?? ""} />;
}
