import { Navigation } from "@/components/navigation"
import { HeroSection } from "@/components/hero-section"
import { AboutSection } from "@/components/about-section"
import { ProjectsGallery } from "@/components/projects-gallery"
import { ContactSection } from "@/components/contact-section"

export const metadata = {
  title: "Urban Designer Portfolio",
  description: "Professional portfolio showcasing urban design and planning projects",
}

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <HeroSection />
      <AboutSection />
      <ProjectsGallery />
      <ContactSection />
    </main>
  )
}
