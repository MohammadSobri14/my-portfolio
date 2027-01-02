import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import ThemeProvider from "@/components/ThemeProvider";
import SmoothScrollProvider from "@/components/SmoothScrollProvider";
import MusicDockMount from "@/components/MusicDockMount";
import "../index.css";

const geistSans = Geist({
  subsets: ["latin"],
  variable: "--font-geist-sans",
  display: "swap",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://mohammad-sobri-portfolio.vercel.app"),
  title: {
    default: "Mohammad Sobri | Web Developer Portfolio",
    template: "%s | Mohammad Sobri",
  },
  description:
    "Web Developer building fast, scalable full-stack web applications with Next.js, Laravel, Flask, Flutter, PostgreSQL, and MySQL.",
  authors: [{ name: "Mohammad Sobri" }],
  keywords: [
    "Mohammad Sobri",
    "Web Developer",
    "Full-Stack Developer",
    "Next.js",
    "Laravel",
    "Flutter",
    "Yogyakarta",
    "Portfolio",
  ],
  openGraph: {
    title: "Mohammad Sobri | Web Developer Portfolio",
    description:
      "Web Developer building fast, scalable full-stack web applications with Next.js, Laravel, Flask, and Flutter.",
    type: "website",
    locale: "en_US",
    siteName: "Mohammad Sobri Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Mohammad Sobri | Web Developer Portfolio",
    description:
      "Web Developer building fast, scalable full-stack web applications with Next.js, Laravel, Flask, and Flutter.",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F5F6F8" },
    { media: "(prefers-color-scheme: dark)", color: "#0E1117" },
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
      className={`${geistSans.variable} ${geistMono.variable}`}
      suppressHydrationWarning
    >
      <body className="min-h-screen bg-background text-foreground antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-primary-foreground focus:shadow-lg"
        >
          Skip to main content
        </a>
        <ThemeProvider>
          <SmoothScrollProvider />
          {children}
          <MusicDockMount />
        </ThemeProvider>
      </body>
    </html>
  );
}
