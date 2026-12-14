import { SignUpView } from "@/modules/auth/ui/views/sign-up-view";
import { getCurrentUser } from "@/modules/auth/actions";
import { redirect } from "next/navigation";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Create Account",
  description: "Create a Cisco Chemical partner account to order and request quotes.",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";
export const revalidate = 0;

const SignUpPage = async () => {
  const user = await getCurrentUser();

  if (user) {
    redirect("/dashboard");
  }

  return <SignUpView />;
};

export default SignUpPage;
