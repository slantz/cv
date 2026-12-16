import type React from "react"
import type {Metadata, Viewport} from "next";
import { Space_Grotesk, Roboto_Mono, Outfit, Iceland, Orbitron } from "next/font/google"
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import GoogleAnalytics from "@/components/google-analytics"
import AnalyticsConsent from "@/components/analytics-consent"
import { Suspense } from "react"
import { AuthProvider } from "@/components/auth-context"
import { parseTemplateDescriptionWithDates } from "@/lib/utils"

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

const profileDescription = parseTemplateDescriptionWithDates(
  [
    "I’m a CTO and software architect with {{devExperienceYears}}+ years in full-stack development (Go, Java, JS/TS) and {{manageExperienceYears}}+ leading and mentoring teams.",
    "I designed an iGaming platform, built its verifiable RNG engine, and developed its game math.",
    "At Emurgo, I led delivery of Cardano Spot in 5 months and the USDA stablecoin MVP in 4.",
    "I built AY Outlet with one other developer, helped scale aboutyou.de to 150k requests/min, and worked on Oracle Opower’s rate engine.",
    "I work across microservices, SSR, UI/UX, and blockchain infrastructure.",
    "I run an Apex Fusion stake pool and contribute to Cardano tools.",
  ].join(" ")
)

export const metadata: Metadata = {
  title: {
    default: "Alex | Senior Software Engineer & Engineering Leader",
    template: "%s | Alex | Senior Software Engineer & Engineering Leader"
  },
  description: profileDescription,
  keywords: [
    "Senior Software Engineer",
    "Engineering Leader",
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
  openGraph: {
    title: "Alex | Senior Software Engineer & Engineering Leader",
    description: profileDescription,
    type: "website",
    url: "https://kblnsk.me/",
    images: [
      {
        url: "https://kblnsk.me/seo_1200x630.webp",
        width: 1200,
        height: 630,
        alt: "Alex Portfolio Logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Alex | Senior Software Engineer & Engineering Leader",
    description: profileDescription,
    images: ["https://kblnsk.me/seo_1200x630.webp"],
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
            <Suspense>
              {children}
              <AnalyticsConsent />
              <GoogleAnalytics GA_MEASUREMENT_ID={GA_MEASUREMENT_ID} />
            </Suspense>
          </ThemeProvider>
        </AuthProvider>
      </body>
    </html>
  )
}
