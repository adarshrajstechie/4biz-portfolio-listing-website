import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { getSessionUser } from "@/lib/auth";

const inter = Inter({ subsets: ["latin"] });

const siteUrl = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "BizFolio | Business Directory & Instant Web Portfolio Platform",
    template: "%s | BizFolio",
  },
  description:
    "Discover verified local businesses or launch your own SEO-optimized business portfolio website in minutes—no coding or IT agency required.",
  keywords: [
    "business directory",
    "business portfolio website",
    "local business listing",
    "SEO business profile",
    "Justdial alternative",
    "Google Business Profile portfolio",
  ],
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteUrl,
    siteName: "BizFolio",
    title: "BizFolio | Business Directory & Instant Web Portfolio Platform",
    description:
      "Publish an SEO-ready business website portfolio and get discovered by local customers.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const sessionUser = await getSessionUser();

  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.className} min-h-screen flex flex-col bg-slate-50 text-slate-900`}>
        <Navbar initialUser={sessionUser} />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
