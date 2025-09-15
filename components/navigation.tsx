"use client"

import { Button } from "@/components/ui/button"

interface NavigationProps {
  activeSection: number
}

export default function Navigation({ activeSection }: NavigationProps) {
  const scrollToSection = (index: number) => {
    const sections = document.querySelectorAll(".portfolio-section")
    sections[index]?.scrollIntoView({ behavior: "smooth" })
  }

  const navItems = ["About", "Skills", "Works", "Social"]

  return (
    <nav className="fixed top-6 left-1/2 transform -translate-x-1/2 z-20">
      <div className="bg-white/90 backdrop-blur-sm rounded-full px-6 py-3 shadow-lg border border-primary/20">
        <div className="flex space-x-4">
          {navItems.map((item, index) => (
            <Button
              key={item}
              variant={activeSection === index ? "default" : "ghost"}
              size="sm"
              onClick={() => scrollToSection(index)}
              className={`rounded-full transition-all duration-300 ${
                activeSection === index
                  ? "bg-primary text-primary-foreground shadow-md"
                  : "hover:bg-primary/10 text-foreground"
              }`}
            >
              {item}
            </Button>
          ))}
        </div>
      </div>
    </nav>
  )
}
