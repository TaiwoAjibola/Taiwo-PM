import type { Metadata, Viewport } from "next";
import { Archivo, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { Shell } from "@/components/Shell";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const archivo = Archivo({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://taiwoajibola.com"),
  title: {
    default: "Taiwo Ajibola — Product Manager",
    template: "%s · Taiwo Ajibola",
  },
  description:
    "Portfolio of Taiwo Ajibola, Product Manager. Shipping negotiation-first invoicing (SabiQuot), a double-entry construction ERP (BuildOS), and reliability-first reminders (wdutt) — from strategy to production.",
  keywords: [
    "Taiwo Ajibola",
    "Product Manager",
    "Product Design",
    "AI prototyping",
    "SabiQuot",
    "BuildOS",
    "wdutt",
  ],
  openGraph: {
    title: "Taiwo Ajibola — Product Manager",
    description:
      "Ships products that own the middle of the deal, the integrity of the numbers, and the promise of follow-through.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Taiwo Ajibola — Product Manager",
    description:
      "Ships products that own the middle of the deal, the integrity of the numbers, and the promise of follow-through.",
  },
};

export const viewport: Viewport = {
  themeColor: "#0A0A0B",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${archivo.variable}`}>
      <body className="noise bg-ink text-paper antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-acid focus:px-5 focus:py-3 focus:text-sm focus:font-semibold focus:text-ink"
        >
          Skip to content
        </a>
        <Shell>{children}</Shell>
      </body>
    </html>
  );
}