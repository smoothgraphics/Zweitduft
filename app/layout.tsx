import type { Metadata, Viewport } from "next";
import { IBM_Plex_Mono, Inter, Newsreader } from "next/font/google";
import { PageView } from "@/components/PageView";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import "./globals.css";

const sans = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const serif = Newsreader({ subsets: ["latin"], variable: "--font-newsreader", display: "swap", style: ["normal", "italic"], axes: ["opsz"] });
const mono = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400", "600"], variable: "--font-plex-mono", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: `${SITE_NAME}: Gebrauchtes Parfum geprüft kaufen und verkaufen`, template: `%s | ${SITE_NAME}` },
  description: "Angebrochene Original-Flakons von Luxusdüften kaufen und verkaufen. Jeder Flakon wird vor dem Versand geprüft.",
  openGraph: { type: "website", locale: "de_DE", siteName: SITE_NAME },
};

export const viewport: Viewport = { themeColor: "#2A1440" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="de" className={`${sans.variable} ${serif.variable} ${mono.variable}`}>
      <body>
        <PageView />
        {children}
      </body>
    </html>
  );
}
