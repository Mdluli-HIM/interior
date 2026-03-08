import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";
import { TransitionProvider } from "@/components/site/transition-provider";
import { BackgroundBrand } from "@/components/site/background-brand";

const serif = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-serif",
  weight: ["400", "500", "600"],
});

const sans = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
});

export const metadata: Metadata = {
  title: "Studio Forme | Interior Design Portfolio",
  description:
    "A premium editorial interior design portfolio with magazine-like storytelling and refined motion.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${serif.variable} ${sans.variable}`}>
        <BackgroundBrand />
        <TransitionProvider>{children}</TransitionProvider>
      </body>
    </html>
  );
}
