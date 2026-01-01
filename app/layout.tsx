import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono, Space_Grotesk } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { ThemeProvider } from "@/components/theme-provider"
import { ScrollExtras } from "@/components/scroll-extras"
import { CustomCursor } from "@/components/custom-cursor"
import { PageTransition } from "@/components/page-transition"
import { ParallaxBackground } from "@/components/parallax-background"
import "./globals.css"

// Configure fonts with proper options
const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
  display: "swap",
})
const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap",
})
const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
})

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://soloml.dev"),
  title: {
    default: "soloML — Harshavardhan's Digital Workspace",
    template: "%s | soloML",
  },
  description:
    "A digital workspace where AI meets infrastructure. Experiments in AI/ML, Cloud, Web3, and Full Stack development by Harshavardhan.",
  keywords: ["AI/ML", "Cloud Architecture", "Web3", "Full Stack", "Harshavardhan", "soloML", "Software Engineering"],
  authors: [{ name: "Harshavardhan", url: "https://github.com/soloml" }],
  creator: "Harshavardhan",
  publisher: "Harshavardhan",
  generator: "v0.app",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    title: "soloML — Harshavardhan's Digital Workspace",
    description:
      "A digital workspace where AI meets infrastructure. Experiments in AI/ML, Cloud, Web3, and Full Stack development by Harshavardhan.",
    siteName: "soloML",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "soloML — Harshavardhan's Digital Workspace",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "soloML — Harshavardhan's Digital Workspace",
    description:
      "A digital workspace where AI meets infrastructure. Experiments in AI/ML, Cloud, Web3, and Full Stack.",
    creator: "@soloml",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: [
      {
        url: "/icon-light-32x32.png",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/icon-dark-32x32.png",
        media: "(prefers-color-scheme: dark)",
      },
      {
        url: "/icon.svg",
        type: "image/svg+xml",
      },
    ],
    apple: "/apple-icon.png",
  },
  manifest: "/site.webmanifest",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geist.variable} ${geistMono.variable} ${spaceGrotesk.variable}`}
    >
      <body className="font-sans antialiased">
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={true} storageKey="theme-mode">
          <ParallaxBackground />

          <CustomCursor />
          <ScrollExtras />
          <PageTransition>
            {children}
          </PageTransition>
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  )
}
