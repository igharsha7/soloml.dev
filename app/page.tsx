import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { TechCarouselSection } from "@/components/tech-carousel"
import { ProjectsGrid } from "@/components/projects-grid"
import { Footer } from "@/components/footer"
import { CursorGlow } from "@/components/cursor-glow"
import { generateWebsiteStructuredData, generatePersonStructuredData } from "@/lib/structured-data"

export default function Home() {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://soloml.dev"
  const websiteStructuredData = generateWebsiteStructuredData(baseUrl)
  const personStructuredData = generatePersonStructuredData()

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteStructuredData) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personStructuredData) }} />
      <main className="relative min-h-screen overflow-hidden scanlines bg-transparent">
        <CursorGlow />
        <div className="relative z-10 bg-transparent">
          <Header />
          <HeroSection />
          <TechCarouselSection />
          <ProjectsGrid />
          <Footer />
        </div>
      </main>
    </>
  )
}
