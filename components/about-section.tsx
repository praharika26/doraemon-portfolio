"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export default function AboutSection() {
  return (
    <section className="min-h-screen flex items-center justify-center px-6 py-20">
      <div className="max-w-4xl mx-auto">
        <Card className="bg-white/95 backdrop-blur-sm shadow-2xl border-2 border-primary/20 rounded-3xl animate-float">
          <CardHeader className="text-center pb-6">
            <div className="w-20 h-20 mx-auto mb-4 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center shadow-lg">
              <span className="text-3xl">🤖</span>
            </div>
            <CardTitle className="text-4xl font-bold text-primary mb-2">
              {"Hello! I'm a Creative Storyteller"}
            </CardTitle>
            <p className="text-xl text-muted-foreground">{"Bringing ideas to life through meaningful visuals!"}</p>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <h3 className="text-2xl font-semibold text-primary flex items-center gap-2">
                  <span className="text-secondary">🎯</span>
                  About Me
                </h3>
                <p className="text-foreground leading-relaxed">
                  {
                    "I'm a creatively driven individual with a passion for storytelling. With experience managing social media clubs, I specialize in content creation, poster design, reel editing, and visual branding using Canva."
                  }
                </p>
                <p className="text-foreground leading-relaxed">
                  {
                    "I enjoy crafting both static and animated designs and have recently begun exploring UI/UX design. I'm always eager to learn, create and bring ideas to life through meaningful visuals."
                  }
                </p>
              </div>
              <div className="space-y-4">
                <h3 className="text-2xl font-semibold text-primary flex items-center gap-2">
                  <span className="text-secondary">⚡</span>
                  Quick Facts
                </h3>
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <Badge variant="secondary" className="bg-secondary text-secondary-foreground">
                      Focus
                    </Badge>
                    <span className="text-foreground">Content Creation</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Badge variant="secondary" className="bg-secondary text-secondary-foreground">
                      Tools
                    </Badge>
                    <span className="text-foreground">Canva, Video Editing</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Badge variant="secondary" className="bg-secondary text-secondary-foreground">
                      Specialty
                    </Badge>
                    <span className="text-foreground">Visual Branding</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Badge variant="secondary" className="bg-secondary text-secondary-foreground">
                      Exploring
                    </Badge>
                    <span className="text-foreground">UI/UX Design</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="pt-6 border-t border-primary/20">
              <p className="text-center text-lg text-primary font-medium">
                {"Ready to create compelling visuals together? Let's tell your story! ✨"}
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
