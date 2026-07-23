import type { Metadata } from "next";
import { Roboto, Playfair_Display } from "next/font/google";
import "./globals.css";

// Secondary typeface (body) — Roboto, per brand guidelines
const roboto = Roboto({
  variable: "--font-roboto",
  subsets: ["latin"],
  weight: ["300", "400", "500", "700", "900"],
  display: "swap",
});

// Stand-in for the primary typeface (Made Kenflog) until the licensed font
// files are added to public/fonts/ — see globals.css.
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
      className={`${roboto.variable} ${playfair.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-white text-ink font-sans">
        {children}
      </body>
    </html>
  );
}
