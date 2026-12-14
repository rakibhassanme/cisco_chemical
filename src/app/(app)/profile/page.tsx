import { getCurrentUser } from "@/modules/auth/actions";
import { ProfileView } from "@/modules/auth/ui/views/profile-view";
import { redirect } from "next/navigation";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Profile",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

export default async function ProfilePage() {
  const user = await getCurrentUser();

  if (!user) {
    redirect("/sign-in");
  }

  return <ProfileView user={user} />;
}
