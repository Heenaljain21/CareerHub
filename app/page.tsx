"use client"

import { useState } from "react"
import Navigation from "@/components/navigation"
import Dashboard from "@/components/dashboard"
import JobBrowser from "@/components/job-browser"
import ResumeAnalyzer from "@/components/resume-analyzer"
import InterviewSimulator from "@/components/interview-simulator"
import LearningPath from "@/components/learning-path"
import SoftSkillsTrainer from "@/components/soft-skills-trainer"
import LandingPage from "@/components/landing-page"

export default function Home() {
  const [currentPage, setCurrentPage] = useState<string>("landing")

  const renderPage = () => {
    switch (currentPage) {
      case "landing":
        return <LandingPage onNavigate={setCurrentPage} />
      case "dashboard":
        return <Dashboard onNavigate={setCurrentPage} />
      case "jobs":
        return <JobBrowser onNavigate={setCurrentPage} />
      case "resume":
        return <ResumeAnalyzer onNavigate={setCurrentPage} />
      case "interview":
        return <InterviewSimulator onNavigate={setCurrentPage} />
      case "learning":
        return <LearningPath onNavigate={setCurrentPage} />
      case "skills":
        return <SoftSkillsTrainer onNavigate={setCurrentPage} />
      default:
        return <LandingPage onNavigate={setCurrentPage} />
    }
  }

  return (
    <>
      {currentPage !== "landing" && <Navigation currentPage={currentPage} onNavigate={setCurrentPage} />}
      <main>{renderPage()}</main>
    </>
  )
}
