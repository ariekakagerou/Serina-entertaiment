import React from "react";
import type { Metadata } from "next";
import { Inter, Playfair_Display, Shippori_Mincho } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/shared/Navbar";
import Footer from "@/components/shared/Footer";
import Providers from "@/components/shared/Providers";
import CastingTray from "@/components/shared/CastingTray";
import FloatingActionBubble from "@/components/shared/FloatingActionBubble";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const shipporiMincho = Shippori_Mincho({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-jp-serif",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Serina Entertainment | Premium Model & Actress Management",
  description:
    "Modern Japanese-inspired luxury entertainment agency specializing in elite female model and actress management in Tokyo, Paris, and Milan.",
  keywords: [
    "Serina Entertainment",
    "Model Agency",
    "Actress Management",
    "Premium Talent",
    "Tokyo Ginza",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        suppressHydrationWarning
        className={`${inter.variable} ${playfair.variable} ${shipporiMincho.variable} antialiased min-h-screen flex flex-col selection:bg-primary selection:text-primary-foreground`}
      >
        <Providers>
          <Navbar />
          <main className="flex-grow">{children}</main>
          <FloatingActionBubble />
          <CastingTray />
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
