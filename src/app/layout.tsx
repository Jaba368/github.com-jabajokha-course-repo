import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Providers } from "@/components/providers";

export const metadata: Metadata = {
  title: "PsyConnect — იპოვე შენი ფსიქოლოგი",
  description:
    "PsyConnect გეხმარება იპოვო შენთვის შესაფერისი ფსიქოლოგი და დაჯავშნო კონფიდენციალური ონლაინ სესია.",
};

export const viewport: Viewport = {
  themeColor: "#2fa18f",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ka" suppressHydrationWarning>
      <head>
        {/* Georgian webfont loaded at runtime to keep the build network-free */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Noto+Sans+Georgian:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen antialiased">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
