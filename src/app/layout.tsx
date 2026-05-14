import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "alif-ui/styles.css";
import "./globals.css";
import { ThemeProvider } from "@/components/ui/theme-provider";

const inter = Inter({
  variable: "--font-geist-sans",
  subsets: ["latin", "cyrillic"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  icons: {
    icon: [
      { url: "/favicon.png", type: "image/png" },
      { url: "/favicon.svg", type: "image/svg+xml" },
    ],
    shortcut: "/favicon.png",
    apple: "/apple-touch-icon.png",
  },
  title: "Alif Tech — Инновационные IT решения",
  description: "Там, где пересекаются ценности и технологии. Alif Tech — ваш надёжный IT-партнёр в Таджикистане и Узбекистане.",
  metadataBase: new URL("https://aliftech.tj"),
  alternates: { canonical: "/" },
  openGraph: {
    title: "Alif Tech — Инновационные IT решения",
    description: "Там, где пересекаются ценности и технологии. Alif Tech — ваш надёжный IT-партнёр в Таджикистане и Узбекистане.",
    url: "https://aliftech.tj",
    siteName: "Alif Tech",
    locale: "ru_RU",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Alif Tech — Инновационные IT решения",
    description: "Там, где пересекаются ценности и технологии. Alif Tech — ваш надёжный IT-партнёр в Таджикистане и Узбекистане.",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ru" className={`${inter.variable} ${jetbrainsMono.variable} h-full antialiased`} suppressHydrationWarning>
      <head />
      <body className="min-h-full flex flex-col">
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false}>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
