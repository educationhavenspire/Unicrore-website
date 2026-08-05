import type { Metadata } from "next";
import { Roboto, Playfair_Display } from "next/font/google";
import localFont from "next/font/local";
import ScrollReveal from "@/components/ScrollReveal";
import Parallax from "@/components/Parallax";
import "./globals.css";

// Primary typeface (headings) — MADE Kenfolg ("Made Kenflog" in the brand deck).
// Self-hosted; PERSONAL-USE file — a commercial license is required before launch.
const kenfolg = localFont({
  src: "./fonts/MadeKenfolg-Regular.otf",
  variable: "--font-kenflog",
  display: "swap",
  weight: "400 700",
});

// Secondary typeface (body) — Roboto, per brand guidelines
const roboto = Roboto({
  variable: "--font-roboto",
  subsets: ["latin"],
  weight: ["300", "400", "500", "700", "900"],
  display: "swap",
});

// Serif fallback while/if Kenfolg is unavailable.
const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Unicrore — Transforming Mutual Fund Distribution with Advanced Tech",
  description:
    "Everything you need to grow your MFD business — advanced tech, product research, learning, marketing and full support — so you can focus on your clients.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${kenfolg.variable} ${roboto.variable} ${playfair.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-white text-ink font-sans">
        <ScrollReveal />
        <Parallax />
        {children}
      </body>
    </html>
  );
}
