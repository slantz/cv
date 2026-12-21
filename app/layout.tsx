import type React from "react"
import type {Metadata, Viewport} from "next";
import { Space_Grotesk, Roboto_Mono, Outfit, Iceland, Orbitron } from "next/font/google"
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import GoogleAnalytics from "@/components/google-analytics"
import AnalyticsConsent from "@/components/analytics-consent"
import { Suspense } from "react"
import { AuthProvider } from "@/components/auth-context"

export const revalidate = 300; // 5 minutes

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space-grotesk',
})

const outfit = Outfit({
  weight: ["300", "400", "600"],
  subsets: ['latin'],
  variable: '--font-outfit',
})

const iceland = Iceland({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-iceland',
})

const orbitron = Orbitron({
  subsets: ['latin'],
  variable: '--font-orbitron',
})

const robotoMono = Roboto_Mono({
  subsets: ['latin'],
  variable: '--font-roboto-mono',
})

export const metadata: Metadata = {
  title: "Alex Kobylinski | Engineering Lead & Software Architect",
  keywords: [
    "Senior Software Engineer",
    "Engineering Lead",
    "CTO",
    "Software Architect",
    "iGaming Platform Architecture",
    "Game Mathematics",
    "Random Number Generation",
    "Monte Carlo Simulation",
    "Full-Stack Developer",
    "Frontend Developer",
    "Web3 Developer",
    "Blockchain Architect",
    "Cardano Developer",
    "Technical Manager",
    "JavaScript",
    "TypeScript",
    "Java",
    "Go",
    "Microservices",
    "Server-Side Rendering",
    "UI/UX",
    "Blockchain Infrastructure",
    "AWS",
    "Docker",
    "React",
    "Vue.js",
    "Next.js",
    "Cardano Spot",
    "Oracle Opower",
    "aboutyou.de",
    "aboutyou-outlet.de",
    "APEX Fusion SPO",
    "USDA Stablecoin",
    "AboutYou Outlet",
  ],
  authors: [{ name: "Alex", url: "https://kblnsk.me/" }],
  alternates: {
    canonical: "https://kblnsk.me/",
  },
};

export const viewport: Viewport = {
  // width: 'device-width',
  // initialScale: 1,
  // maximumScale: 1,
  // userScalable: false,
  viewportFit: 'cover'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID ?? ""

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="alternate" type="text/markdown" href="/llms.txt" title="Professional experience summary" />
        {/* ✅ Preconnect to Google's APIs */}
        <link rel="preconnect" href="https://www.googleapis.com" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://apis.google.com" crossOrigin="anonymous" />

        {/* (Optional) dns-prefetch fallback */}
        <link rel="dns-prefetch" href="https://www.googleapis.com" />
        <link rel="dns-prefetch" href="https://apis.google.com" />
      </head>
      <body className={`${spaceGrotesk.variable} ${robotoMono.variable} ${outfit.variable} ${iceland.variable} ${orbitron.variable} font-outfit antialiased bg-pool-richBlack`}>
        <AuthProvider>
          <ThemeProvider
            attribute="class"
            defaultTheme="dark"
            enableSystem={false}
            forcedTheme="dark"
            disableTransitionOnChange
          >
            <Suspense>{children}</Suspense>
            <AnalyticsConsent />
            {/* Analytics reads search params. Keep its client rendering boundary off the CV. */}
            <Suspense fallback={null}>
              <GoogleAnalytics GA_MEASUREMENT_ID={GA_MEASUREMENT_ID} />
            </Suspense>
          </ThemeProvider>
        </AuthProvider>
      </body>
    </html>
  )
}
