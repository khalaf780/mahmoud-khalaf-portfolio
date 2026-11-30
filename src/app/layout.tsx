import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, IBM_Plex_Sans, IBM_Plex_Sans_Arabic, JetBrains_Mono } from "next/font/google";
import { ModeProvider } from "@/components/ModeProvider";
import { asset } from "@/lib/media";
import "./globals.css";

const display = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-display", display: "swap" });
const body = IBM_Plex_Sans({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-body", display: "swap", preload: false });
const arabic = IBM_Plex_Sans_Arabic({ subsets: ["arabic"], weight: ["400", "500", "600", "700"], variable: "--font-arabic", display: "swap", preload: false });
const mono = JetBrains_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-mono", display: "swap", preload: false });

const site =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : process.env.VERCEL_URL
      ? `https://${process.env.VERCEL_URL}`
      : "http://localhost:3100");

export const metadata: Metadata = {
  metadataBase: new URL(site),
  title: "Mahmoud Khalaf | AI Video Director, Editor & Full-Stack Engineer",
  description:
    "Generative AI video engineer, commercial video editor, workflow automation architect and full-stack developer in Cairo. AI commercial ads, 9:16 UGC, ML research and live web/mobile apps.",
  openGraph: {
    title: "Mahmoud Khalaf | AI Video Director, Editor & Full-Stack Engineer",
    description: "AI commercial ads, 9:16 US UGC reels, workflow automation, ML research and live production apps.",
    type: "website",
    images: [asset("/posters/poster-automotive.jpg")]
  },
  icons: { icon: asset("/favicon.svg") }
};

export const viewport: Viewport = { themeColor: "#060D1E" };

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
