"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { TrendingUp, Target, CheckCircle2, AlertCircle } from "lucide-react"

interface DashboardProps {
  onNavigate: (page: string) => void
}

export default function Dashboard({ onNavigate }: DashboardProps) {
  const careerScore = 65
  const readinessScore = 72

  const recommendations = [
    { title: "Practice Mock Interview", status: "pending", icon: AlertCircle },
    { title: "Complete Python Course", status: "in-progress", icon: TrendingUp },
    { title: "Improve LinkedIn Profile", status: "completed", icon: CheckCircle2 },
  ]

  const topJobs = [
    {
      id: 1,
      title: "Frontend Developer",
      company: "Google",
      match: 85,
      location: "Mountain View, CA",
    },
    {
      id: 2,
      title: "Junior Software Engineer",
      company: "Microsoft",
      match: 78,
      location: "Seattle, WA",
    },
    {
      id: 3,
      title: "Full Stack Developer Intern",
      company: "Amazon",
      match: 92,
      location: "Remote",
    },
  ]

  return (
    <div className="min-h-screen bg-background p-4 md:p-8 pt-20">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-2">Welcome, John!</h1>
          <p className="text-muted-foreground">Your AI career coach is ready to help you succeed</p>
        </div>

        {/* Scores */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <Card className="bg-card border border-border p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-card-foreground">Career Readiness</h3>
              <Target className="w-5 h-5 text-secondary" />
            </div>
            <div className="mb-4">
              <div className="text-3xl font-bold text-primary mb-2">{readinessScore}%</div>
              <Progress value={readinessScore} className="h-2" />
            </div>
            <p className="text-sm text-muted-foreground">Strong profile. Ready for interviews!</p>
          </Card>

          <Card className="bg-card border border-border p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-card-foreground">Career Score</h3>
              <TrendingUp className="w-5 h-5 text-accent" />
            </div>
            <div className="mb-4">
              <div className="text-3xl font-bold text-primary mb-2">{careerScore}%</div>
              <Progress value={careerScore} className="h-2" />
            </div>
            <p className="text-sm text-muted-foreground">Improve soft skills to boost score</p>
          </Card>

          <Card className="bg-card border border-border p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-card-foreground">Applications</h3>
              <CheckCircle2 className="w-5 h-5 text-secondary" />
            </div>
            <div className="mb-4">
              <div className="text-3xl font-bold text-primary mb-2">12</div>
              <p className="text-sm text-muted-foreground">3 interviews scheduled</p>
            </div>
          </Card>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left Column */}
          <div className="lg:col-span-2">
            {/* Top Job Matches */}
            <Card className="bg-card border border-border p-6 mb-8">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-card-foreground">Top Job Matches</h2>
                <Button variant="outline" size="sm" onClick={() => onNavigate("jobs")}>
                  View All
                </Button>
              </div>
              <div className="space-y-4">
                {topJobs.map((job) => (
                  <div key={job.id} className="border border-border rounded-lg p-4 hover:bg-muted transition-colors">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h3 className="font-semibold text-card-foreground">{job.title}</h3>
                        <p className="text-sm text-muted-foreground">{job.company}</p>
                      </div>
                      <div className="bg-secondary/20 text-secondary px-3 py-1 rounded-full text-sm font-semibold">
                        {job.match}% match
                      </div>
                    </div>
                    <p className="text-sm text-muted-foreground mb-3">{job.location}</p>
                    <Button size="sm" className="bg-primary hover:bg-primary/90 text-primary-foreground">
                      View & Apply
                    </Button>
                  </div>
                ))}
              </div>
            </Card>

            {/* Recommendations */}
            <Card className="bg-card border border-border p-6">
              <h2 className="text-xl font-bold text-card-foreground mb-6">Recommended Actions</h2>
              <div className="space-y-3">
                {recommendations.map((rec, i) => (
                  <div key={i} className="flex items-center gap-4 p-4 border border-border rounded-lg">
                    <rec.icon className="w-5 h-5 text-secondary flex-shrink-0" />
                    <div className="flex-1">
                      <p className="font-medium text-card-foreground">{rec.title}</p>
                      <p className="text-xs text-muted-foreground capitalize">{rec.status}</p>
                    </div>
                    <Button variant="outline" size="sm">
                      Start
                    </Button>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          {/* Right Column */}
          <div>
            {/* Quick Access */}
            <Card className="bg-card border border-border p-6">
              <h2 className="text-lg font-bold text-card-foreground mb-4">Quick Actions</h2>
              <div className="space-y-3">
                <Button
                  onClick={() => onNavigate("resume")}
                  className="w-full bg-primary hover:bg-primary/90 text-primary-foreground justify-start"
                >
                  Analyze Resume
                </Button>
                <Button onClick={() => onNavigate("interview")} variant="outline" className="w-full justify-start">
                  Practice Interview
                </Button>
                <Button onClick={() => onNavigate("skills")} variant="outline" className="w-full justify-start">
                  Soft Skills Practice
                </Button>
                <Button onClick={() => onNavigate("learning")} variant="outline" className="w-full justify-start">
                  View Learning Path
                </Button>
              </div>
            </Card>

            {/* Anonymous Mode */}
            <Card className="bg-accent/10 border border-accent/30 p-6 mt-6">
              <h3 className="font-semibold text-card-foreground mb-2">Privacy Protected</h3>
              <p className="text-sm text-muted-foreground mb-4">
                Practice privately with full anonymity. Only apply when you're ready.
              </p>
              <Button variant="outline" size="sm" className="w-full bg-transparent">
                Learn More
              </Button>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
