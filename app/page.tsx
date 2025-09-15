"use client"

import { useEffect, useState } from "react"
import AboutSection from "@/components/about-section"
import SkillsSection from "@/components/skills-section"
import WorksSection from "@/components/works-section"
import SocialSection from "@/components/social-section"
import CloudBackground from "@/components/cloud-background"
import Navigation from "@/components/navigation"

export default function DoraemonPortfolio() {
  const [activeSection, setActiveSection] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      const sections = document.querySelectorAll(".portfolio-section")
      const scrollPosition = window.scrollY + window.innerHeight / 2

      sections.forEach((section, index) => {
        const element = section as HTMLElement
        const offsetTop = element.offsetTop
        const offsetHeight = element.offsetHeight

        if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
          setActiveSection(index)
        }
      })
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <div className="relative min-h-screen overflow-x-hidden">
      {/* Sky Background with Clouds */}
      <div className="fixed inset-0 bg-gradient-to-b from-sky-200 via-sky-100 to-blue-50 -z-20" />
      <CloudBackground />

      {/* Navigation */}
      <Navigation activeSection={activeSection} />

      {/* Portfolio Sections */}
      <main className="relative z-0">
        <div className="portfolio-section">
          <AboutSection />
        </div>
        <div className="portfolio-section">
          <SkillsSection />
        </div>
        <div className="portfolio-section">
          <WorksSection />
        </div>
        <div className="portfolio-section">
          <SocialSection />
        </div>
      </main>
    </div>
  )
}
