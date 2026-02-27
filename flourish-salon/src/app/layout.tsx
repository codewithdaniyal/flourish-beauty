import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import { Providers } from "./providers";
import { Navbar } from "@/components/shared/Navbar";
import { Footer } from "@/components/shared/Footer";
import { WhatsAppFAB } from "@/components/shared/WhatsAppFAB";
import { StickyMobileBar } from "@/components/shared/StickyMobileBar";
import BookingModal from "@/components/booking/BookingModal";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#C9A84C",
};

export const metadata: Metadata = {
  title: "Flourish Salon by Aqsa Danish | Karachi's Premier Women's Salon",
  description:
    "Karachi's premier women's salon offering bridal makeup, mehndi, waxing, threading, facials, and luxury spa services across 3 branches - Johar, Gulshan & North Nazimabad.",
  keywords: [
    "salon", "karachi", "bridal", "mehndi", "waxing", "women salon",
    "beauty salon karachi", "bridal makeup karachi", "flourish salon", "aqsa danish",
  ],
  openGraph: {
    title: "Flourish Salon by Aqsa Danish",
    description: "Karachi's premier women's salon - Bridal, Mehndi, Waxing, Threading & Spa",
    type: "website",
    locale: "en_PK",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang= "en" suppressHydrationWarning >
      <body className={ `${cormorant.variable} ${inter.variable} font-sans antialiased bg-cream text-charcoal` }>
        <Providers>
        <Navbar />
        < main > { children } </main>
        < Footer />
        <WhatsAppFAB />
        < StickyMobileBar />
        <BookingModal />
        </Providers>
        </body>
        </html>
  );
}
