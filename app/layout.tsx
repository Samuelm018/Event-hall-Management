import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PageTransition } from "@/components/PageTransition";
import { ScrollToTop } from "@/components/ScrollToTop";

export const metadata: Metadata = {
  title: "AuraVenues — Find the Perfect Hall for Your Event",
  description:
    "Discover premium event halls across India. Weddings, birthdays, corporate events — AuraVenues connects you with extraordinary spaces.",
  keywords: "event halls, wedding venues, birthday party halls, corporate events India",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className="font-body bg-aura-black text-aura-cream antialiased">
        <Navbar />
        {children}
        <Footer />
        <ScrollToTop />
      </body>
    </html>
  );
}
