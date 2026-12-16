import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { NuqsAdapter } from "nuqs/adapters/next/app";
import { Toaster } from "@/components/ui/sonner";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000",
  ),
  title: {
    default: "Cisco Chemical Inc — Industrial Chemical Manufacturing & Distribution",
    template: "%s | Cisco Chemical",
  },
  description:
    "Enterprise B2B chemical manufacturing, specialty polymers, battery materials, pigments, and bulk distribution platform.",
  applicationName: "Cisco Chemical",
  keywords: [
    "industrial chemicals",
    "specialty chemicals",
    "polymer supplier",
    "battery materials",
    "bulk chemical distribution",
    "chemical manufacturing",
  ],
  openGraph: {
    type: "website",
    siteName: "Cisco Chemical",
    url: "/",
    title: "Cisco Chemical Inc — Industrial Chemical Manufacturing & Distribution",
    description:
      "Certified specialty compounds, solvents and custom formulations, synthesized to batch-level precision and delivered worldwide.",
    images: [
      {
        url: "/images/hero-industrial.webp",
        width: 1024,
        height: 1024,
        alt: "Cisco Chemical industrial manufacturing",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Cisco Chemical Inc — Industrial Chemical Manufacturing & Distribution",
    description:
      "Certified specialty compounds, solvents and custom formulations, synthesized to batch-level precision and delivered worldwide.",
    images: ["/images/hero-industrial.webp"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
};

import { CurrencyProvider } from "@/providers/currency-provider";
import { CartProvider } from "@/providers/cart-provider";
import { AssistantChat } from "@/components/assistant-chat";
import { ChatErrorBoundary } from "@/components/chat-error-boundary";
import { Suspense } from "react";
import { Footer } from "@/modules/home/ui/components/footer";
import { Navbar } from "@/modules/home/ui/components/navbar";
import { BottomNav } from "@/modules/home/ui/components/bottom-nav";
import { getCurrentUser } from "@/modules/auth/actions";
import { User as UserType } from "@/payload-types";

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const user = await getCurrentUser();

  return (
    <html lang="en" suppressHydrationWarning>
      <body
        suppressHydrationWarning
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem={false}
          disableTransitionOnChange
        >
          <NuqsAdapter>
            <CurrencyProvider>
              <CartProvider initialUser={user as UserType}>
                <Suspense fallback={<div className="h-20" />}>
                  <Navbar user={user as UserType} />
                </Suspense>
                <div className="flex flex-col min-h-screen">
                  <main className="flex-1">{children}</main>
                </div>
                <BottomNav user={user as UserType} />
                <Footer />
                <ChatErrorBoundary>
                  <AssistantChat />
                </ChatErrorBoundary>
              </CartProvider>
            </CurrencyProvider>
          </NuqsAdapter>
          <Toaster position="bottom-right" />
        </ThemeProvider>
      </body>
    </html>
  );
}
