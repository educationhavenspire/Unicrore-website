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
    "Everything you need to grow your distribution business — advanced tech, product research, learning, marketing and full support — so you can focus on your associates.",
  icons: {
    // SVG first for browsers that support it; PNG fallbacks are what
    // crawlers (Google Search included) and older clients actually rely on.
    icon: [
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-48x48.png", sizes: "48x48", type: "image/png" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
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
