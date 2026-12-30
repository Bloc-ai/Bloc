import localFont from "next/font/local";
import { origin, mission, pageMetadata } from "@/lib/site";
import type { Metadata } from "next";
import { Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Banner from "@/components/Banner";
import { RootProvider } from "fumadocs-ui/provider/next";
import ThemeShortcut from "@/components/ThemeShortcut";
import { AuthProvider } from "@/context/AuthContext";
import { Toaster } from "sonner";
import { Analytics } from "@vercel/analytics/next";
import ClarityAnalytics from "@/components/ClarityAnalytics";
import { SpeedInsights } from "@vercel/speed-insights/next";

const switzer = localFont({
  src: "../public/fonts/Switzer-Variable.woff2",
  weight: "100 900",
  variable: "--bloc-switzer",
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(origin),
  title: "Bloc",
  description: mission,
  icons: { icon: "/images/favicon.ico" },
  openGraph: pageMetadata("/", "Bloc", mission).openGraph,
  twitter: pageMetadata("/", "Bloc", mission).twitter,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistMono.variable} ${switzer.variable} h-full antialiased font-sans`}
      suppressHydrationWarning
    >
      <head>
        <link rel="alternate" type="text/plain" href="/llms.txt" title="Bloc reading guide" />
        <script dangerouslySetInnerHTML={{ __html: `try{if(localStorage.getItem("bloc-v2-rebuild-banner-dismissed")==="true")document.documentElement.dataset.bannerClosed="true"}catch{}` }} />
      </head>
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <RootProvider theme={{ defaultTheme: "system", enableSystem: true }}>
          <AuthProvider>
            <ThemeShortcut />
            <Banner />
            <Navbar />
            <main 
              className="flex-grow flex flex-col"
              style={{ paddingTop: "calc(var(--banner-height, 0px) + 3rem)" }}
            >
              {children}
            </main>
            <Toaster position="bottom-right" theme="system" />
            <Analytics />
            <ClarityAnalytics />
            <SpeedInsights />
          </AuthProvider>
        </RootProvider>
      </body>
    </html>
  );
}
