import type { Metadata } from "next";
import { Roboto, Playfair_Display } from "next/font/google";
import localFont from "next/font/local";
import ScrollReveal from "@/components/ScrollReveal";
import Parallax from "@/components/Parallax";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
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

const TITLE = "Unicrore — Smart Tech for Financial Distributors";
const DESCRIPTION =
  "Everything you need to grow your distribution business — advanced tech, product research, learning, marketing and full support — so you can focus on your associates.";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.unicrore.com"),
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "https://www.unicrore.com",
    siteName: "Unicrore",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
  },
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

// Organization schema — every field here is already published elsewhere on
// the site (Footer, About Us, Company Profile); nothing new is asserted.
const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Unicrore",
  url: "https://www.unicrore.com",
  logo: "https://www.unicrore.com/icon-512.png",
  address: {
    "@type": "PostalAddress",
    streetAddress: "9/483, Opposite Infopark, Smart City Short Road, Edachira",
    addressLocality: "Kakkanad, Kochi",
    addressRegion: "Kerala",
    postalCode: "682030",
    addressCountry: "IN",
  },
  sameAs: [
    "https://www.linkedin.com/company/unicrore/",
    "https://www.instagram.com/unicrore/",
    "https://www.youtube.com/@unicrore",
  ],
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
        <FloatingWhatsApp />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
      </body>
    </html>
  );
}
