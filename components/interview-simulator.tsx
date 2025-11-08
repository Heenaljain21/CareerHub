"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Mic, PhoneOff, Send, Clock } from "lucide-react"

interface InterviewSimulatorProps {
  onNavigate: (page: string) => void
}

export default function InterviewSimulator({ onNavigate }: InterviewSimulatorProps) {
  const [isRecording, setIsRecording] = useState(false)
  const [currentQuestion, setCurrentQuestion] = useState(0)

  const interview = {
    company: "Google",
    position: "Frontend Developer",
    duration: 45,
    questions: [
      {
        id: 1,
        text: "Tell me about yourself and your experience with React.",
        type: "behavioral",
        timeLimit: 120,
      },
      {
        id: 2,
        text: "How would you optimize a React component for performance?",
        type: "technical",
        timeLimit: 180,
      },
      {
        id: 3,
        text: "Describe a project you are proud of.",
        type: "behavioral",
        timeLimit: 150,
      },
    ],
    feedback: {
      communication: 78,
      technical: 82,
      confidence: 75,
      clarity: 80,
    },
  }

  return (
    <div className="min-h-screen bg-background p-4 md:p-8 pt-20">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-2">Interview Simulator</h1>
          <p className="text-muted-foreground">Practice with AI interviewer powered by {interview.company}</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Interview Section */}
          <div className="lg:col-span-2">
            {/* Company/Role Info */}
            <Card className="bg-card border border-border p-6 mb-6">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-2xl font-bold text-card-foreground">{interview.company}</h2>
                  <p className="text-muted-foreground">{interview.position}</p>
                </div>
                <div className="text-right">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Clock className="w-4 h-4" />
                    {interview.duration} min
                  </div>
                </div>
              </div>
            </Card>

            {/* Question */}
            <Card className="bg-card border border-border p-8 mb-6">
              <div className="mb-6">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-sm font-medium text-muted-foreground">
                    Question {currentQuestion + 1} of {interview.questions.length}
                  </span>
                  <span className="bg-secondary/20 text-secondary px-3 py-1 rounded-full text-xs font-semibold capitalize">
                    {interview.questions[currentQuestion].type}
                  </span>
                </div>
                <Progress value={((currentQuestion + 1) / interview.questions.length) * 100} className="h-2" />
              </div>

              <h3 className="text-2xl font-semibold text-card-foreground mb-8">
                {interview.questions[currentQuestion].text}
              </h3>

              {/* Recording Area */}
              <div className="bg-muted/50 rounded-lg p-8 text-center mb-6">
                <div
                  className={`w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4 transition-colors ${
                    isRecording ? "bg-destructive/20 animate-pulse" : "bg-primary/20"
                  }`}
                >
                  <Mic className={`w-10 h-10 ${isRecording ? "text-destructive" : "text-primary"}`} />
                </div>
                <p className="text-muted-foreground mb-6">
                  {isRecording ? "Recording your response..." : "Click to record your response"}
                </p>
                <Button
                  onClick={() => setIsRecording(!isRecording)}
                  className={`${
                    isRecording ? "bg-destructive hover:bg-destructive/90" : "bg-primary hover:bg-primary/90"
                  } text-white`}
                >
                  {isRecording ? (
                    <>
                      <PhoneOff className="w-4 h-4 mr-2" />
                      Stop Recording
                    </>
                  ) : (
                    <>
                      <Mic className="w-4 h-4 mr-2" />
                      Start Recording
                    </>
                  )}
                </Button>
              </div>

              {/* Text Input */}
              <div className="mb-6">
                <textarea
                  placeholder="Or type your response here..."
                  className="w-full p-4 border border-input rounded-lg bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary h-32"
                  defaultValue="I have 3 years of experience with React. I started with simple components and gradually moved to complex state management with Redux. In my last project, I optimized a large dashboard that reduced load time by 40%."
                />
              </div>

              {/* Navigation */}
              <div className="flex gap-4">
                <Button
                  variant="outline"
                  onClick={() => setCurrentQuestion(Math.max(0, currentQuestion - 1))}
                  disabled={currentQuestion === 0}
                >
                  Previous
                </Button>
                <Button
                  onClick={() => setCurrentQuestion(Math.min(interview.questions.length - 1, currentQuestion + 1))}
                  className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground"
                  disabled={currentQuestion === interview.questions.length - 1}
                >
                  Next Question
                </Button>
                {currentQuestion === interview.questions.length - 1 && (
                  <Button className="bg-secondary hover:bg-secondary/90 text-secondary-foreground">
                    <Send className="w-4 h-4 mr-2" />
                    Submit
                  </Button>
                )}
              </div>
            </Card>
          </div>

          {/* Sidebar */}
          <div>
            {/* Performance */}
            <Card className="bg-card border border-border p-6 mb-6">
              <h3 className="text-lg font-bold text-card-foreground mb-4">Live Feedback</h3>
              <div className="space-y-4">
                {Object.entries(interview.feedback).map(([key, value]) => (
                  <div key={key}>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-card-foreground capitalize">{key}</span>
                      <span className="text-sm font-bold text-primary">{value}%</span>
                    </div>
                    <Progress value={value} className="h-2" />
                  </div>
                ))}
              </div>
            </Card>

            {/* Tips */}
            <Card className="bg-accent/10 border border-accent/30 p-6">
              <h3 className="font-bold text-card-foreground mb-3">Interview Tips</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>• Speak clearly and maintain good pace</li>
                <li>• Use specific examples with metrics</li>
                <li>• Pause to think before answering</li>
                <li>• Show enthusiasm for the role</li>
              </ul>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
