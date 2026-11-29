import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, IBM_Plex_Sans, IBM_Plex_Sans_Arabic, JetBrains_Mono } from "next/font/google";
import { ModeProvider } from "@/components/ModeProvider";
import "./globals.css";

const display = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-display", display: "swap" });
const body = IBM_Plex_Sans({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-body", display: "swap" });
const arabic = IBM_Plex_Sans_Arabic({ subsets: ["arabic"], weight: ["400", "500", "600", "700"], variable: "--font-arabic", display: "swap" });
const mono = JetBrains_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-mono", display: "swap" });

const site = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3100";

export const metadata: Metadata = {
  metadataBase: new URL(site),
  title: "Mahmoud Khalaf | AI video engineer and full-stack developer",
  description:
    "AI and generative-video engineer, machine-learning engineer and full-stack developer in Cairo. AI commercial ads, films, ML research and apps with live demos.",
  openGraph: {
    title: "Mahmoud Khalaf | AI video engineer and full-stack developer",
    description: "AI commercial ads, films, ML research and apps with live demos.",
    type: "website",
    images: ["/posters/poster-automotive.jpg"]
  },
  icons: { icon: "/favicon.svg" }
};

export const viewport: Viewport = { themeColor: "#14161A" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${arabic.variable} ${mono.variable}`}>
      <body>
        <a className="skip" href="#work">Skip to work</a>
        <ModeProvider>{children}</ModeProvider>
      </body>
    </html>
  );
}
