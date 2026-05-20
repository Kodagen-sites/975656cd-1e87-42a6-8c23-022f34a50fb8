import "./globals.css";
import type { Metadata } from "next";
import { Fraunces, Inter, JetBrains_Mono } from "next/font/google";
import Header from "@/components/headers/Header";
import Footer from "@/components/Footer";
import { ScrollProgress } from "@/components/motion";
import { buildMeta } from "@/lib/seo";

const fraunces = Fraunces({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-body",
  display: "swap",
});

const jbm = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = buildMeta();

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${fraunces.variable} ${inter.variable} ${jbm.variable}`}>
      <body className="min-h-screen bg-bg text-fg antialiased">
        <ScrollProgress />
        <Header />
        <main>{children}</main>
        <Footer />
        <div className="vignette" aria-hidden />
      </body>
    </html>
  );
}
