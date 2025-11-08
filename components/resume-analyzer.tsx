"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Upload, AlertCircle, Zap } from "lucide-react"

interface ResumeAnalyzerProps {
  onNavigate: (page: string) => void
}

export default function ResumeAnalyzer({ onNavigate }: ResumeAnalyzerProps) {
  const analysis = {
    overall: 78,
    sections: [
      { name: "Format & Layout", score: 85, feedback: "Well-organized and clean" },
      { name: "Content Quality", score: 72, feedback: "Add more quantifiable achievements" },
      { name: "Keywords", score: 78, feedback: "15 industry keywords found" },
      { name: "Experience", score: 80, feedback: "Good use of action verbs" },
    ],
    improvements: [
      { title: "Add Metrics", desc: "Include more quantifiable results in achievements", priority: "high" },
      { title: "Update Skills", desc: "Add trending tech skills like React, AWS", priority: "high" },
      { title: "Enhance Summary", desc: "Make your summary more compelling and specific", priority: "medium" },
    ],
    matchedJobs: [
      { title: "Frontend Developer", company: "Google", match: 85 },
      { title: "Full Stack Engineer", company: "Amazon", match: 78 },
      { title: "Junior Web Developer", company: "Stripe", match: 92 },
    ],
  }

  return (
    <div className="min-h-screen bg-background p-4 md:p-8 pt-20">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-2">Resume Analyzer</h1>
          <p className="text-muted-foreground">Get AI-powered insights to improve your resume</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Upload Section */}
            <Card className="bg-card border border-border p-8 mb-8 text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Upload className="w-8 h-8 text-primary" />
              </div>
              <h2 className="text-xl font-bold text-card-foreground mb-2">Upload Your Resume</h2>
              <p className="text-muted-foreground mb-6">Drag and drop or click to select a file</p>
              <Button className="bg-primary hover:bg-primary/90 text-primary-foreground mb-4">Choose File</Button>
              <p className="text-xs text-muted-foreground">Supported: PDF, DOC, DOCX • Max 5MB</p>
            </Card>

            {/* Analysis Results */}
            <div className="space-y-6">
              {/* Overall Score */}
              <Card className="bg-card border border-border p-6">
                <div className="mb-4">
                  <h3 className="text-lg font-bold text-card-foreground mb-2">Overall Score</h3>
                  <div className="flex items-center gap-4">
                    <div className="text-5xl font-bold text-primary">{analysis.overall}%</div>
                    <div className="flex-1">
                      <Progress value={analysis.overall} className="h-3" />
                      <p className="text-sm text-muted-foreground mt-2">Strong resume! Ready to apply.</p>
                    </div>
                  </div>
                </div>
              </Card>

              {/* Section Scores */}
              <Card className="bg-card border border-border p-6">
                <h3 className="text-lg font-bold text-card-foreground mb-4">Section Analysis</h3>
                <div className="space-y-4">
                  {analysis.sections.map((section, i) => (
                    <div key={i} className="border border-border rounded-lg p-4">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-medium text-card-foreground">{section.name}</h4>
                        <span className="text-sm font-semibold text-primary">{section.score}%</span>
                      </div>
                      <Progress value={section.score} className="h-2 mb-2" />
                      <p className="text-sm text-muted-foreground">{section.feedback}</p>
                    </div>
                  ))}
                </div>
              </Card>

              {/* Improvements */}
              <Card className="bg-card border border-border p-6">
                <h3 className="text-lg font-bold text-card-foreground mb-4">Recommended Improvements</h3>
                <div className="space-y-3">
                  {analysis.improvements.map((imp, i) => (
                    <div
                      key={i}
                      className={`border rounded-lg p-4 ${
                        imp.priority === "high"
                          ? "border-destructive/30 bg-destructive/5"
                          : "border-accent/30 bg-accent/5"
                      }`}
                    >
                      <div className="flex gap-3">
                        {imp.priority === "high" ? (
                          <AlertCircle className="w-5 h-5 text-destructive flex-shrink-0 mt-0.5" />
                        ) : (
                          <Zap className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                        )}
                        <div className="flex-1">
                          <h4 className="font-medium text-card-foreground">{imp.title}</h4>
                          <p className="text-sm text-muted-foreground">{imp.desc}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            </div>
          </div>

          {/* Sidebar */}
          <div>
            {/* Matched Jobs */}
            <Card className="bg-card border border-border p-6">
              <h3 className="text-lg font-bold text-card-foreground mb-4">Jobs You Match</h3>
              <div className="space-y-4">
                {analysis.matchedJobs.map((job, i) => (
                  <div key={i} className="border border-border rounded-lg p-4 hover:bg-muted transition-colors">
                    <h4 className="font-semibold text-card-foreground text-sm">{job.title}</h4>
                    <p className="text-xs text-muted-foreground mb-2">{job.company}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold text-secondary">{job.match}% match</span>
                      <Button variant="outline" size="sm">
                        Apply
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            {/* Next Steps */}
            <Card className="bg-primary/10 border border-primary/30 p-6 mt-6">
              <h3 className="font-bold text-card-foreground mb-3">Next Steps</h3>
              <ol className="space-y-3 text-sm text-muted-foreground">
                <li className="flex gap-2">
                  <span className="font-bold text-primary">1.</span>
                  <span>Implement improvements</span>
                </li>
                <li className="flex gap-2">
                  <span className="font-bold text-primary">2.</span>
                  <span>Practice interview skills</span>
                </li>
                <li className="flex gap-2">
                  <span className="font-bold text-primary">3.</span>
                  <span>Start applying to jobs</span>
                </li>
              </ol>
              <Button
                onClick={() => onNavigate("interview")}
                className="w-full mt-4 bg-primary hover:bg-primary/90 text-primary-foreground"
              >
                Prepare for Interviews
              </Button>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
