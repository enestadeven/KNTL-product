import type { Metadata, Viewport } from "next";
import { Anton, Inter } from "next/font/google";
import "./globals.css";
import { siteConfig } from "./lib/config";
import { CartProvider } from "./context/CartContext";
import { Nav } from "./components/Nav";
import { Footer } from "./components/Footer";
import { CartDrawer } from "./components/CartDrawer";
import { StickyBar } from "./components/StickyBar";

const anton = Anton({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-anton",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
const title = `${siteConfig.fullName} — Kopi Susu Kental Sawojajar, Malang`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: title,
    template: `%s · ${siteConfig.name}`,
  },
  description: siteConfig.description,
  applicationName: siteConfig.fullName,
  keywords: [
    "es kopi Sawojajar",
    "kopi susu Malang",
    "Es Kopi KNTL",
    "kedai kopi Sawojajar",
    "kopi murah Malang",
    "coffee shop Kedungkandang",
    "kopi aren Malang",
    "Eggy Gym Ruko Wow",
  ],
  authors: [{ name: siteConfig.fullName }],
  creator: siteConfig.fullName,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: "/",
    siteName: siteConfig.fullName,
    title,
    description: siteConfig.description,
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: siteConfig.description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  category: "food & drink",
};

export const viewport: Viewport = {
  themeColor: "#f5efe3",
  colorScheme: "light",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="id" className={`${anton.variable} ${inter.variable}`}>
      <body className="min-h-screen">
        <a
          href="#menu"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:border-2 focus:border-ink focus:bg-cream focus:px-4 focus:py-2 focus:text-sm focus:font-bold"
        >
          Lewati ke menu
        </a>
        <CartProvider>
          <Nav />
          {children}
          <Footer />
          <CartDrawer />
          <StickyBar />
        </CartProvider>
      </body>
    </html>
  );
}
