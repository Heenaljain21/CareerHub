"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Code2, CheckCircle2, Zap } from "lucide-react"

interface LearningPathProps {
  onNavigate: (page: string) => void
}

export default function LearningPath({ onNavigate }: LearningPathProps) {
  const roadmap = [
    {
      phase: "Phase 1: Foundation",
      description: "Build core programming skills",
      progress: 100,
      completed: true,
      courses: [
        { name: "JavaScript Basics", platform: "Udemy", duration: "20 hrs", completed: true },
        { name: "React Fundamentals", platform: "Coursera", duration: "15 hrs", completed: true },
      ],
    },
    {
      phase: "Phase 2: Advanced Skills",
      description: "Deep dive into modern technologies",
      progress: 65,
      completed: false,
      courses: [
        { name: "Advanced React Patterns", platform: "Frontend Masters", duration: "12 hrs", completed: true },
        { name: "TypeScript Mastery", platform: "Egghead", duration: "10 hrs", completed: false },
        { name: "Web Performance", platform: "Udemy", duration: "8 hrs", completed: false },
      ],
    },
    {
      phase: "Phase 3: Projects & Portfolio",
      description: "Build real-world projects",
      progress: 0,
      completed: false,
      courses: [
        { name: "Build E-commerce App", platform: "Self", duration: "30 hrs", completed: false },
        { name: "Contribute to Open Source", platform: "GitHub", duration: "10 hrs", completed: false },
      ],
    },
  ]

  const timeline = [
    { milestone: "Complete Advanced Skills", target: "2 weeks", status: "on-track" },
    { milestone: "Build Portfolio Project", target: "4 weeks", status: "on-track" },
    { milestone: "Start Applying", target: "6 weeks", status: "pending" },
  ]

  return (
    <div className="min-h-screen bg-background p-4 md:p-8 pt-20">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-2">Your Learning Path</h1>
          <p className="text-muted-foreground">Personalized roadmap to job readiness</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Phases */}
            <div className="space-y-6">
              {roadmap.map((phase, phaseIdx) => (
                <Card key={phaseIdx} className="bg-card border border-border p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-xl font-bold text-card-foreground">{phase.phase}</h3>
                      <p className="text-sm text-muted-foreground">{phase.description}</p>
                    </div>
                    {phase.completed && <CheckCircle2 className="w-6 h-6 text-secondary flex-shrink-0" />}
                  </div>

                  <div className="mb-6">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-muted-foreground">Progress</span>
                      <span className="text-sm font-bold text-primary">{phase.progress}%</span>
                    </div>
                    <Progress value={phase.progress} className="h-2" />
                  </div>

                  {/* Courses */}
                  <div className="space-y-3">
                    {phase.courses.map((course, i) => (
                      <div key={i} className="border border-border rounded-lg p-4 flex items-start gap-4">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <Code2 className="w-4 h-4 text-muted-foreground" />
                            <h4 className="font-medium text-card-foreground">{course.name}</h4>
                          </div>
                          <p className="text-xs text-muted-foreground">
                            {course.platform} • {course.duration}
                          </p>
                        </div>
                        {course.completed ? (
                          <CheckCircle2 className="w-5 h-5 text-secondary flex-shrink-0 mt-1" />
                        ) : (
                          <div className="w-5 h-5 border-2 border-muted rounded-full flex-shrink-0 mt-1" />
                        )}
                      </div>
                    ))}
                  </div>
                </Card>
              ))}
            </div>
          </div>

          {/* Sidebar */}
          <div>
            {/* Timeline */}
            <Card className="bg-card border border-border p-6 mb-6">
              <h3 className="text-lg font-bold text-card-foreground mb-4">Key Milestones</h3>
              <div className="space-y-4">
                {timeline.map((item, i) => (
                  <div key={i} className="border-l-2 border-secondary pl-4 pb-4">
                    <h4 className="font-medium text-card-foreground text-sm">{item.milestone}</h4>
                    <p className="text-xs text-muted-foreground mb-2">{item.target}</p>
                    <div
                      className={`inline-block text-xs px-2 py-1 rounded-full ${
                        item.status === "on-track" ? "bg-secondary/20 text-secondary" : "bg-muted text-muted-foreground"
                      }`}
                    >
                      {item.status === "on-track" ? "✓ On track" : "Pending"}
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            {/* Recommendations */}
            <Card className="bg-accent/10 border border-accent/30 p-6">
              <div className="flex items-start gap-3 mb-4">
                <Zap className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold text-card-foreground">Quick Win</h4>
                  <p className="text-sm text-muted-foreground mt-1">
                    Complete TypeScript course this week to boost your profile
                  </p>
                </div>
              </div>
              <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">Start Now</Button>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
