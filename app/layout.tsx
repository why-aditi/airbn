import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import "./globals.css";

const montserrat = Montserrat({ subsets: ["latin"], variable: "--font-montserrat", display: "swap" });

export const metadata: Metadata = {
  title: "Romantic Jacuzzi 1BHK Candolim | Mirashya UG10 · Airbnb",
  description:
    "Entire serviced apartment in Candolim, India — a cozy 1BHK with a private jacuzzi, pool and stylish interiors, minutes from Candolim Beach.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`h-full ${montserrat.variable}`}>
      <body className="min-h-full">{children}</body>
    </html>
  );
}
