"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Mic, MessageCircle, Volume2, Zap } from "lucide-react"

interface SoftSkillsTrainerProps {
  onNavigate: (page: string) => void
}

export default function SoftSkillsTrainer({ onNavigate }: SoftSkillsTrainerProps) {
  const skills = [
    {
      id: 1,
      title: "Public Speaking",
      desc: "Improve confidence and clarity",
      icon: MessageCircle,
      progress: 65,
      sessions: 12,
    },
    {
      id: 2,
      title: "Communication",
      desc: "Perfect your tone and delivery",
      icon: Mic,
      progress: 78,
      sessions: 18,
    },
    {
      id: 3,
      title: "Group Discussions",
      desc: "Practice teamwork and listening",
      icon: Volume2,
      progress: 55,
      sessions: 8,
    },
    {
      id: 4,
      title: "Confidence Building",
      desc: "Boost your self-assurance",
      icon: Zap,
      progress: 82,
      sessions: 20,
    },
  ]

  return (
    <div className="min-h-screen bg-background p-4 md:p-8 pt-20">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-2">Soft Skills Trainer</h1>
          <p className="text-muted-foreground">Improve communication and confidence with AI voice coaching</p>
        </div>

        {/* Skills Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {skills.map((skill) => (
            <Card key={skill.id} className="bg-card border border-border p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-lg font-bold text-card-foreground">{skill.title}</h3>
                  <p className="text-sm text-muted-foreground">{skill.desc}</p>
                </div>
                <skill.icon className="w-8 h-8 text-secondary flex-shrink-0" />
              </div>

              <div className="mb-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-card-foreground">Progress</span>
                  <span className="text-sm font-bold text-primary">{skill.progress}%</span>
                </div>
                <div className="w-full bg-muted rounded-full h-3">
                  <div className="bg-primary h-3 rounded-full transition-all" style={{ width: `${skill.progress}%` }} />
                </div>
              </div>

              <p className="text-xs text-muted-foreground mb-4">{skill.sessions} practice sessions</p>

              <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">Start Training</Button>
            </Card>
          ))}
        </div>

        {/* Group Discussion */}
        <Card className="bg-card border border-border p-8 mt-8">
          <h2 className="text-2xl font-bold text-card-foreground mb-4">Group Discussion Practice</h2>
          <p className="text-muted-foreground mb-6">
            Practice group discussions with AI participants. Get real-time feedback on your communication, listening
            skills, and ability to contribute effectively.
          </p>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                topic: "AI in Hiring",
                difficulty: "Intermediate",
                participants: 4,
              },
              {
                topic: "Remote Work Culture",
                difficulty: "Beginner",
                participants: 3,
              },
              {
                topic: "Climate Tech",
                difficulty: "Advanced",
                participants: 5,
              },
            ].map((gd, i) => (
              <div key={i} className="border border-border rounded-lg p-4">
                <h4 className="font-semibold text-card-foreground mb-2">{gd.topic}</h4>
                <p className="text-sm text-muted-foreground mb-4">
                  <span className="text-secondary">{gd.participants}</span> participants •{" "}
                  <span className="text-secondary">{gd.difficulty}</span>
                </p>
                <Button variant="outline" className="w-full bg-transparent">
                  Join Discussion
                </Button>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  )
}
