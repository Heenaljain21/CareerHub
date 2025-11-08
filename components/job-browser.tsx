"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Search, MapPin, Briefcase, TrendingUp } from "lucide-react"

interface JobBrowserProps {
  onNavigate: (page: string) => void
}

export default function JobBrowser({ onNavigate }: JobBrowserProps) {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedFilter, setSelectedFilter] = useState("all")

  const jobs = [
    {
      id: 1,
      title: "Frontend Developer",
      company: "Google",
      location: "Mountain View, CA",
      type: "Full-time",
      level: "Junior",
      match: 85,
      salary: "$120-150k",
      description: "Build amazing user interfaces for billions of users.",
      tags: ["React", "TypeScript", "CSS"],
    },
    {
      id: 2,
      title: "Backend Engineer",
      company: "Microsoft",
      location: "Seattle, WA",
      type: "Full-time",
      level: "Entry-level",
      match: 78,
      salary: "$110-140k",
      description: "Design scalable systems for Azure cloud platform.",
      tags: ["Python", "C#", "AWS"],
    },
    {
      id: 3,
      title: "Full Stack Intern",
      company: "Amazon",
      location: "Remote",
      type: "Internship",
      level: "Internship",
      match: 92,
      salary: "$25/hr",
      description: "Work on full-stack projects with mentorship.",
      tags: ["Node.js", "React", "MongoDB"],
    },
    {
      id: 4,
      title: "Data Scientist",
      company: "Meta",
      location: "Menlo Park, CA",
      type: "Full-time",
      level: "Junior",
      match: 68,
      salary: "$130-160k",
      description: "Analyze data and drive insights for products.",
      tags: ["Python", "SQL", "ML"],
    },
  ]

  const filters = [
    { id: "all", label: "All Jobs" },
    { id: "internship", label: "Internships" },
    { id: "entry", label: "Entry-level" },
    { id: "remote", label: "Remote" },
  ]

  return (
    <div className="min-h-screen bg-background p-4 md:p-8 pt-20">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-2">Find Your Next Opportunity</h1>
          <p className="text-muted-foreground">Discover roles matched to your skills</p>
        </div>

        {/* Search and Filters */}
        <div className="mb-8">
          <div className="relative mb-4">
            <Search className="absolute left-4 top-3 w-5 h-5 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search jobs, companies..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 border border-input rounded-lg bg-card text-card-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>

          {/* Filter Tags */}
          <div className="flex flex-wrap gap-3">
            {filters.map((filter) => (
              <button
                key={filter.id}
                onClick={() => setSelectedFilter(filter.id)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  selectedFilter === filter.id
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted text-muted-foreground hover:bg-muted/80"
                }`}
              >
                {filter.label}
              </button>
            ))}
          </div>
        </div>

        {/* Jobs Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {jobs.map((job) => (
            <Card key={job.id} className="bg-card border border-border p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-lg font-bold text-card-foreground">{job.title}</h3>
                  <p className="text-sm text-muted-foreground">{job.company}</p>
                </div>
                <div className="bg-secondary/20 text-secondary px-3 py-1 rounded-full text-sm font-semibold flex items-center gap-1">
                  <TrendingUp className="w-4 h-4" />
                  {job.match}%
                </div>
              </div>

              <p className="text-sm text-muted-foreground mb-4">{job.description}</p>

              <div className="flex flex-wrap gap-2 mb-4">
                {job.tags.map((tag, i) => (
                  <span key={i} className="bg-muted text-muted-foreground text-xs px-2 py-1 rounded">
                    {tag}
                  </span>
                ))}
              </div>

              <div className="flex flex-col gap-3 mb-4 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4" />
                  {job.location}
                </div>
                <div className="flex items-center gap-2">
                  <Briefcase className="w-4 h-4" />
                  {job.type} • {job.level}
                </div>
                <div className="font-semibold text-primary">{job.salary}</div>
              </div>

              <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">
                View Details & Apply
              </Button>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}
