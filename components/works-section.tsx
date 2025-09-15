"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Camera } from "lucide-react"

export default function WorksSection() {
  const projects = [
    {
      title: "Portrait Photography",
      description:
        "Capturing authentic emotions and personalities through natural lighting and creative compositions. Specializing in environmental portraits that tell a story.",
      image: "/service-portrait.png",
      tech: ["Canon EOS", "Natural Lighting", "Adobe Lightroom", "Portrait Composition"],
      viewUrl: "#",
      featured: true,
    },
    {
      title: "Street Photography",
      description:
        "Documenting life's candid moments and urban landscapes. Finding beauty in everyday scenes and human interactions.",
      image: "/urban-street-photography-scene.jpg",
      tech: ["Street Photography", "Candid Shots", "Urban Landscapes", "Documentary Style"],
      viewUrl: "#",
      featured: true,
    },
    {
      title: "Nature & Landscape",
      description:
        "Exploring the natural world through the lens. Capturing breathtaking landscapes, wildlife, and the beauty of outdoor environments.",
      image: "/serene-mountain-lake.png",
      tech: ["Landscape Photography", "Golden Hour", "Wide Angle", "Nature Composition"],
      viewUrl: "#",
      featured: false,
    },
    {
      title: "Event Photography",
      description:
        "Preserving special moments and celebrations. From social gatherings to professional events, capturing the essence of every occasion.",
      image: "/event-photography-celebration-moments.jpg",
      tech: ["Event Coverage", "Low Light Photography", "Candid Moments", "Social Events"],
      viewUrl: "#",
      featured: false,
    },
  ]

  return (
    <section className="min-h-screen flex items-center justify-center px-6 py-20">
      <div className="max-w-7xl mx-auto">
        <Card className="bg-white/95 backdrop-blur-sm shadow-2xl border-2 border-primary/20 rounded-3xl animate-float">
          <CardHeader className="text-center pb-6">
            <div className="w-20 h-20 mx-auto mb-4 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center shadow-lg">
              <span className="text-3xl">📸</span>
            </div>
            <CardTitle className="text-4xl font-bold text-primary mb-2">My Visual Stories</CardTitle>
            <p className="text-xl text-muted-foreground">
              {"Capturing moments and emotions through the art of photography!"}
            </p>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-8">
              {projects.map((project, index) => (
                <div
                  key={project.title}
                  className={`group relative overflow-hidden rounded-2xl border-2 transition-all duration-300 hover:shadow-xl hover:scale-105 ${
                    project.featured
                      ? "border-secondary bg-gradient-to-br from-secondary/5 to-primary/5"
                      : "border-primary/20 bg-white"
                  }`}
                >
                  {project.featured && (
                    <div className="absolute top-4 right-4 z-10">
                      <Badge className="bg-secondary text-secondary-foreground">⭐ Featured</Badge>
                    </div>
                  )}

                  <div className="aspect-video overflow-hidden">
                    <img
                      src={project.image || "/placeholder.svg"}
                      alt={project.title}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                    />
                  </div>

                  <div className="p-6 space-y-4">
                    <h3 className="text-xl font-bold text-primary group-hover:text-secondary transition-colors">
                      {project.title}
                    </h3>

                    <p className="text-foreground leading-relaxed text-sm">{project.description}</p>

                    <div className="flex flex-wrap gap-2">
                      {project.tech.map((tech) => (
                        <Badge
                          key={tech}
                          variant="outline"
                          className="border-primary/30 text-primary hover:bg-primary/10"
                        >
                          {tech}
                        </Badge>
                      ))}
                    </div>

                    <div className="flex gap-3 pt-2">
                      <Button size="sm" className="bg-primary hover:bg-primary/90 text-primary-foreground" asChild>
                        <a href={project.viewUrl} target="_blank" rel="noopener noreferrer">
                          <Camera className="w-4 h-4 mr-2" />
                          View Gallery
                        </a>
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-12 text-center">
              <div className="p-6 bg-gradient-to-r from-primary/5 to-secondary/5 rounded-xl border border-primary/20">
                <h4 className="text-lg font-semibold text-primary mb-3 flex items-center justify-center gap-2">
                  <span className="text-secondary">📷</span>
                  Want to see more?
                </h4>
                <p className="text-foreground leading-relaxed mb-4">
                  {
                    "These are just a few highlights from my photography portfolio. I have many more stunning captures and creative projects to share!"
                  }
                </p>
                <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">View Full Portfolio</Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
