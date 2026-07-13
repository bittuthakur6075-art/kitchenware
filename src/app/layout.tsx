import type { Metadata } from "next";
import { Manrope, Instrument_Serif } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CTASection from "@/components/CTASection";
import WhatsAppButton from "@/components/WhatsAppButton";

// Body / UI typeface — variable weight 200..800 (matches reference site)
const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

// Editorial accent typeface — used italic for headline flourishes & footer seal
const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
});

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  title: "Ortex Industries | Premium B2B Commercial Kitchenware Manufacturer",
  description: "Global manufacturer and exporter of heavy-duty commercial stainless steel gastronorm pans, mixing bowls, cookware, stockpots, and custom kitchenware. Premium quality engineered for hotels, restaurants, and catering.",
  keywords: [
    "Ortex Industries",
    "Commercial Kitchenware",
    "Gastronorm Containers Manufacturer",
    "GN Pans India",
    "B2B Kitchenware Export",
    "Commercial Mixing Bowls",
    "Stainless Steel Stockpot",
    "Professional Catering Equipment",
    "OEM Kitchenware Manufacturer",
    "Hotel Cookware Supplier",
  ],
  authors: [{ name: "Ortex Industries Private Limited" }],
  robots: "index, follow",
  openGraph: {
    title: "Ortex Industries | Premium B2B Commercial Kitchenware",
    description: "Premium commercial gastronorm pans, bowls, stockpots, and custom OEM cookware. Engineered for world-class hotels and catering.",
    url: "https://ortexindustries.in",
    siteName: "Ortex Industries",
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${manrope.variable} ${instrumentSerif.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-white text-slate-900">
        <Header />
        <main className="flex-grow">{children}</main>
        <CTASection />
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
