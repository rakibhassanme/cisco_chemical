import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Cisco Chemical has supplied certified industrial and specialty chemicals to manufacturers worldwide — with batch-level documentation and in-house R&D.",
  alternates: { canonical: "/about" },
};

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
