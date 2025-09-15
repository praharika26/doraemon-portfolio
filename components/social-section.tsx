"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Github, Linkedin, Twitter, Mail, Globe, Heart } from "lucide-react"

export default function SocialSection() {
  const socialLinks = [
    {
      name: "GitHub",
      icon: Github,
      url: "https://github.com",
      description: "Check out my code repositories and open source contributions",
      color: "hover:bg-gray-100 hover:text-gray-900",
    },
    {
      name: "LinkedIn",
      icon: Linkedin,
      url: "https://linkedin.com",
      description: "Connect with me professionally and see my career journey",
      color: "hover:bg-blue-100 hover:text-blue-700",
    },
    {
      name: "Twitter",
      icon: Twitter,
      url: "https://twitter.com",
      description: "Follow my thoughts on tech, development, and life",
      color: "hover:bg-sky-100 hover:text-sky-600",
    },
    {
      name: "Portfolio",
      icon: Globe,
      url: "https://yourportfolio.com",
      description: "Visit my complete portfolio website",
      color: "hover:bg-primary/10 hover:text-primary",
    },
    {
      name: "Email",
      icon: Mail,
      url: "mailto:your.email@example.com",
      description: "Send me a message - I'd love to hear from you!",
      color: "hover:bg-secondary/10 hover:text-secondary-foreground",
    },
  ]

  return (
    <section className="min-h-screen flex items-center justify-center px-6 py-20">
      <div className="max-w-5xl mx-auto">
        <Card className="bg-white/95 backdrop-blur-sm shadow-2xl border-2 border-primary/20 rounded-3xl animate-bounce-gentle">
          <CardHeader className="text-center pb-6">
            <div className="w-20 h-20 mx-auto mb-4 bg-gradient-to-br from-secondary to-primary rounded-full flex items-center justify-center shadow-lg">
              <span className="text-3xl">🌟</span>
            </div>
            <CardTitle className="text-4xl font-bold text-primary mb-2">{"Let's Connect!"}</CardTitle>
            <p className="text-xl text-muted-foreground">
              {"Just like Doraemon and Nobita's friendship, great things happen when we connect!"}
            </p>
          </CardHeader>
          <CardContent className="space-y-8">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {socialLinks.map((social, index) => {
                const IconComponent = social.icon
                return (
                  <div
                    key={social.name}
                    className="group relative overflow-hidden rounded-2xl border-2 border-primary/20 bg-white hover:shadow-xl transition-all duration-300 hover:scale-105"
                  >
                    <div className="p-6 text-center space-y-4">
                      <div
                        className={`w-16 h-16 mx-auto rounded-full bg-gradient-to-br from-primary/10 to-secondary/10 flex items-center justify-center transition-all duration-300 ${social.color}`}
                      >
                        <IconComponent className="w-8 h-8 text-primary group-hover:scale-110 transition-transform" />
                      </div>

                      <h3 className="text-xl font-bold text-primary">{social.name}</h3>

                      <p className="text-sm text-foreground leading-relaxed">{social.description}</p>

                      <Button
                        className="w-full bg-primary hover:bg-primary/90 text-primary-foreground transition-all duration-300"
                        asChild
                      >
                        <a href={social.url} target="_blank" rel="noopener noreferrer">
                          Visit {social.name}
                        </a>
                      </Button>
                    </div>
                  </div>
                )
              })}
            </div>

            <div className="mt-12 space-y-6">
              <div className="p-8 bg-gradient-to-r from-primary/5 to-secondary/5 rounded-2xl border border-primary/20 text-center">
                <h4 className="text-2xl font-bold text-primary mb-4 flex items-center justify-center gap-2">
                  <Heart className="w-6 h-6 text-secondary" />
                  {"Let's Create Something Amazing Together!"}
                </h4>
                <p className="text-foreground leading-relaxed mb-6 max-w-2xl mx-auto">
                  {
                    "Whether you have a project in mind, want to collaborate, or just want to chat about technology and innovation, I'm always excited to connect with fellow dreamers and builders. Like Doraemon's endless pocket of possibilities, together we can create something truly magical!"
                  }
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground" asChild>
                    <a href="mailto:your.email@example.com">
                      <Mail className="w-5 h-5 mr-2" />
                      Send Me an Email
                    </a>
                  </Button>
                  <Button
                    size="lg"
                    variant="outline"
                    className="border-secondary text-secondary hover:bg-secondary/10 bg-transparent"
                    asChild
                  >
                    <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer">
                      <Linkedin className="w-5 h-5 mr-2" />
                      Connect on LinkedIn
                    </a>
                  </Button>
                </div>
              </div>

              <div className="text-center py-6">
                <p className="text-muted-foreground">{"Made with ❤️ and a touch of Doraemon magic • © 2024"}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
