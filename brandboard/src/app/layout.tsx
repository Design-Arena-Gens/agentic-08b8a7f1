import type { Metadata } from "next";
import { Playfair_Display, Manrope } from "next/font/google";
import "./globals.css";

const hauteSerif = Playfair_Display({
  variable: "--font-haute-serif",
  subsets: ["latin"],
});

const techSans = Manrope({
  variable: "--font-tech-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "ITAFCOUTURE Brandboard",
  description:
    "Luxury fashion brandboard for ITAFCOUTURE — couture-grade digital maison.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${hauteSerif.variable} ${techSans.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
