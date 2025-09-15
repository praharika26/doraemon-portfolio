"use client"

import type React from "react"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"

export default function SkillsSection() {
  const skills = [
    { name: "Content Creation", level: 95, icon: "🎬" },
    { name: "Poster Design", level: 90, icon: "🎨" },
    { name: "Video Editing", level: 88, icon: "✂️" },
    { name: "UI/UX Design", level: 75, icon: "📱" },
    { name: "Python", level: 80, icon: "🐍" },
    { name: "HTML/CSS", level: 85, icon: "🌐" },
  ]

  const tools = [
    "VS Code",
    "Git",
    "Figma",
    "Canva",
    "Photography",
    "Videography",
    "HTML",
    "CSS",
    "C",
    "Python",
    "SQL",
    "PowerPoint",
  ]

  return (
    <section className="min-h-screen flex items-center justify-center px-6 py-20">
      <div className="max-w-6xl mx-auto">
        <Card className="bg-white/95 backdrop-blur-sm shadow-2xl border-2 border-primary/20 rounded-3xl animate-bounce-gentle">
          <CardHeader className="text-center pb-6">
            <div className="w-20 h-20 mx-auto mb-4 bg-gradient-to-br from-secondary to-primary rounded-full flex items-center justify-center shadow-lg">
              <span className="text-3xl">🛠️</span>
            </div>
            <CardTitle className="text-4xl font-bold text-primary mb-2">My Gadget Collection</CardTitle>
            <p className="text-xl text-muted-foreground">
              {"Just like Doraemon's pocket, I have all the tools needed!"}
            </p>
          </CardHeader>
          <CardContent className="space-y-8">
            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-6">
                <h3 className="text-2xl font-semibold text-primary flex items-center gap-2">
                  <span className="text-secondary">⭐</span>
                  Core Skills
                </h3>
                <div className="space-y-4">
                  {skills.map((skill, index) => (
                    <div key={skill.name} className="space-y-2">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <span className="text-lg">{skill.icon}</span>
                          <span className="font-medium text-foreground">{skill.name}</span>
                        </div>
                        <Badge variant="outline" className="border-primary text-primary">
                          {skill.level}%
                        </Badge>
                      </div>
                      <Progress
                        value={skill.level}
                        className="h-2 bg-muted"
                        style={
                          {
                            "--progress-background": "linear-gradient(90deg, #00A1E4, #FFCC00)",
                          } as React.CSSProperties
                        }
                      />
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-6">
                <h3 className="text-2xl font-semibold text-primary flex items-center gap-2">
                  <span className="text-secondary">🔧</span>
                  Tools & Technologies
                </h3>
                <div className="grid grid-cols-2 gap-3">
                  {tools.map((tool, index) => (
                    <div
                      key={tool}
                      className="bg-gradient-to-r from-primary/10 to-secondary/10 rounded-xl p-3 text-center border border-primary/20 hover:shadow-md transition-all duration-300 hover:scale-105"
                    >
                      <span className="font-medium text-foreground">{tool}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-8 p-6 bg-gradient-to-r from-primary/5 to-secondary/5 rounded-xl border border-primary/20">
                  <h4 className="text-lg font-semibold text-primary mb-3 flex items-center gap-2">
                    <span className="text-secondary">💡</span>
                    Always Learning
                  </h4>
                  <p className="text-foreground leading-relaxed">
                    {
                      "Like Doraemon constantly getting new gadgets, I'm always exploring new creative tools and technologies to bring stories to life through compelling visuals and innovative designs!"
                    }
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
