import type { Metadata } from "next"
import { AnimatedBackground } from "@/components/animated-background"
import { KeyboardShortcuts } from "@/components/keyboard-shortcuts"
import { AchievementsSection } from "@/components/achievements-section"
import {Header} from "@/components/header";
import {Footer} from "@/components/footer";
import {HeroSection} from "@/components/ui/hero-section";
import {EssaySection} from "@/components/essay-section";
import {AdminLoginModalTrigger} from "@/components/admin-login-modal-trigger";
import {SkillsLangContactSection} from "@/components/skills-lang-contact-section";
import {fetchCVDocuments} from "@/lib/fetch-cv-documents";

function profileMetadata(about: { title: string; description: string }) {
  return {
    title: `Alex Kobylinski | ${about.title}`,
    description: about.description.split(/\n\s*\n/, 1)[0].replace(/\s+/g, " ").trim(),
  }
}

export async function generateMetadata(): Promise<Metadata> {
  const cv = await fetchCVDocuments()
  if (!cv) return {}
  const profile = profileMetadata(cv.about)
  const image = "https://kblnsk.me/seo_1200x630.webp"
  return {
    ...profile,
    openGraph: {
      ...profile,
      type: "website",
      url: "https://kblnsk.me/",
      images: [{ url: image, width: 1200, height: 630, alt: "Alex Portfolio Logo" }],
    },
    twitter: { ...profile, card: "summary_large_image", images: [image] },
  }
}

export default async function Page() {
  const cv = await fetchCVDocuments()
  if (!cv) {
    return <main className="p-12 text-center text-gray-300">The portfolio is temporarily unavailable.</main>
  }

  const { about, sections } = cv
  const { title, description } = profileMetadata(about)
  const schema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    url: "https://kblnsk.me/",
    name: title,
    description,
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
        }}
      />
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 text-gray-900 dark:text-white relative overflow-hidden">
        <KeyboardShortcuts />
        <AnimatedBackground />
        <div id="background-grid" className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:14px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]"></div>
        <Header
          social={about.social}
        />
        <main className="container mx-auto py-12 md:pt-8 px-4 relative z-10">
          <HeroSection
            title={about.title}
            description={about.description}
          />
          <SkillsLangContactSection
            subtitle={about.subtitle}
            skills={about.skills}
            languages={about.languages}
            contact={about.contact}
          />
          <AchievementsSection
            achievements={about.achievements}
          />
          <EssaySection sections={sections} />
        </main>
        <Footer
          social={about.social}
        />
        <AdminLoginModalTrigger />
      </div>
    </>
  )
}
