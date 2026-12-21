import type { Metadata, Viewport } from "next";
import { DM_Serif_Display, Inter } from "next/font/google";
import { PageView } from "@/components/PageView";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import "./globals.css";

const sans = Inter({ subsets: ["latin"], variable: "--font-sans", display: "swap" });
const serif = DM_Serif_Display({ subsets: ["latin"], weight: "400", variable: "--font-serif", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: `${SITE_NAME}: Gebrauchtes Parfum geprüft kaufen und verkaufen`, template: `%s | ${SITE_NAME}` },
  description: "Angebrochene Original-Flakons von Luxusdüften kaufen und verkaufen. Jeder Flakon wird vor dem Versand geprüft.",
  openGraph: { type: "website", locale: "de_DE", siteName: SITE_NAME },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = { themeColor: "#5B2A86" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="de" className={`${sans.variable} ${serif.variable}`}>
      <body>
        <PageView />
        {children}
      </body>
    </html>
  );
}
