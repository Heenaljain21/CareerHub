"use client"

import { Button } from "@/components/ui/button"
import { Sparkles, Home, Briefcase, FileText, Mic2, BookOpen, Users, LogOut } from "lucide-react"

interface NavigationProps {
  currentPage: string
  onNavigate: (page: string) => void
}

export default function Navigation({ currentPage, onNavigate }: NavigationProps) {
  const navItems = [
    { id: "dashboard", label: "Dashboard", icon: Home },
    { id: "jobs", label: "Find Jobs", icon: Briefcase },
    { id: "resume", label: "Resume", icon: FileText },
    { id: "interview", label: "Interview Prep", icon: Mic2 },
    { id: "skills", label: "Soft Skills", icon: Users },
    { id: "learning", label: "Learning Path", icon: BookOpen },
  ]

  return (
    <nav className="sticky top-0 z-50 bg-sidebar border-b border-sidebar-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => onNavigate("dashboard")}>
            <div className="w-7 h-7 bg-sidebar-primary rounded-lg flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-sidebar-primary-foreground" />
            </div>
            <span className="text-lg font-bold text-sidebar-foreground">CareerHub</span>
          </div>

          {/* Nav Items */}
          <div className="hidden md:flex gap-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  currentPage === item.id
                    ? "bg-sidebar-accent text-sidebar-accent-foreground"
                    : "text-sidebar-foreground hover:bg-sidebar-accent/20"
                }`}
              >
                <item.icon className="w-4 h-4" />
                {item.label}
              </button>
            ))}
          </div>

          {/* Profile */}
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-sidebar-primary rounded-full flex items-center justify-center text-sidebar-primary-foreground text-sm font-bold">
              J
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onNavigate("landing")}
              className="text-sidebar-foreground hover:bg-sidebar-accent/20"
            >
              <LogOut className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>
    </nav>
  )
}
