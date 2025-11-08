"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight, Sparkles, User, BookOpen, Mic, Target } from "lucide-react"

interface LandingPageProps {
  onNavigate: (page: string) => void
}

export default function LandingPage({ onNavigate }: LandingPageProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="text-xl font-bold text-foreground">CareerHub AI</span>
          </div>
          <div className="flex gap-3">
            <Button variant="outline" onClick={() => onNavigate("dashboard")}>
              Sign In
            </Button>
            <Button
              onClick={() => onNavigate("dashboard")}
              className="bg-primary hover:bg-primary/90 text-primary-foreground"
            >
              Get Started
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-6 text-balance">
            Master Your Career with <span className="text-primary">AI-Powered</span> Guidance
          </h1>
          <p className="text-xl text-muted-foreground mb-8 text-balance max-w-2xl mx-auto">
            Get matched with perfect opportunities, ace interviews with personalized training, and build skills
            confidently in your private practice hub.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              onClick={() => onNavigate("dashboard")}
              className="bg-primary hover:bg-primary/90 text-primary-foreground"
            >
              Start Learning
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
            <Button size="lg" variant="outline">
              Watch Demo
            </Button>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20 px-4 bg-card/50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-foreground mb-12">
            Everything You Need to Land Your Dream Role
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: User,
                title: "Resume Analyzer",
                desc: "AI scans your resume and profiles to find best-fit roles",
              },
              { icon: Mic, title: "Interview Prep", desc: "Practice with company-specific AI interviewer" },
              { icon: BookOpen, title: "Soft Skills", desc: "AI voice chatbot for communication & confidence" },
              { icon: Target, title: "Learning Paths", desc: "Personalized roadmap to fill skill gaps" },
            ].map((feature, i) => (
              <div key={i} className="bg-card border border-border rounded-lg p-6 hover:shadow-lg transition-shadow">
                <feature.icon className="w-10 h-10 text-secondary mb-4" />
                <h3 className="font-semibold text-lg text-card-foreground mb-2">{feature.title}</h3>
                <p className="text-sm text-muted-foreground">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-muted-foreground mb-8">Trusted by students and fresh graduates worldwide</p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {["Google", "Microsoft", "Amazon", "Meta"].map((company, i) => (
              <div key={i} className="text-muted-foreground font-semibold text-sm">
                {company}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-primary/5 rounded-2xl mb-20 mx-4">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-foreground mb-4">Ready to Transform Your Career?</h2>
          <p className="text-muted-foreground mb-8">
            Join thousands of students getting hired at top companies with CareerHub AI
          </p>
          <Button
            size="lg"
            onClick={() => onNavigate("dashboard")}
            className="bg-primary hover:bg-primary/90 text-primary-foreground"
          >
            Start Your Journey
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </div>
      </section>
    </div>
  )
}
