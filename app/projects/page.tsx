"use client"

import { useState, useEffect } from "react"
import Navbar from "../../components/Navbar"
import CustomCursor from "../../components/CustomCursor"
import { ExternalLink, Github, Calendar } from "lucide-react"
import "./animations.css"

const projects = [
  {
    id: 1,
    title: "Finxpert",
    description: "AI-Powered Finance Tracker with intelligent insights, transaction management, and comprehensive financial analytics for better money management 🔥",
    image: "/fin.png",
    tags: ["React", "Clerk", "Prisma", "Supabase", "Shadcn UI", "Tailwind", "Next.js"],
    github: "https://github.com/Nagasurya07/Finxpert",
    demo: "https://finxpert.vercel.app",
    date: "2024",
    status: "Active",
  },
   {
    id: 2,
    title: "Productivity Tracker",
    description: "A comprehensive productivity tracker that helps you manage your time effectively and boost your daily workflow.",
    image: "/pt.png",
    tags: ["Tailwind", "React", "JavaScript"],
    github: "https://github.com/Nagasurya07/productivity-tracker",
    demo: "https://productivity-tracker-olive.vercel.app/",
    date: "2024",
    status: "Experimental",
  },
  {
    id: 3,
    title: "Smart Tools Station",
    description: "A comprehensive multi-tool web application designed to provide various utilities and tools at your fingertips for enhanced productivity.",
    image: "/smart.png",
    tags: ["JavaScript", "CSS", "HTML", "GitHub"],
    github: "https://github.com/Nagasurya07/Smart-tools",
    demo: "https://nagasurya07.github.io/Smart-tools/",
    date: "2024",
    status: "Active",
  },
  {
    id: 4,
    title: "Tic-Tac-Toe Game",
    description: "An interactive Tic-Tac-Toe game featuring smooth animations and intelligent gameplay mechanics built with modern web technologies.",
    image: "/TTT.png",
    tags: ["JavaScript", "CSS", "HTML", "Game Development"],
    github: "https://github.com/Nagasurya07/Tic-Tac-Toe-Game",
    demo: "https://nagasurya07.github.io/Tic-Tac-Toe-Game/",
    date: "2023",
    status: "Active",
  },
  {
    id: 5,
    title: "Notes App",
    description: "A feature-rich notes application with advanced editing capabilities, search functionality, and intuitive user interface for seamless note-taking.",
    image: "/note.png",
    tags: ["JavaScript", "CSS", "HTML", "Web Development"],
    github: "https://github.com/Nagasurya07/Notes-app",
    demo: "https://nagasurya07.github.io/Notes-app/",
    date: "2023",
    status: "Active",
  },
   {
    id: 6,
    title: "Weather App 4U",
    description: "A comprehensive weather application providing accurate real-time weather information with detailed forecasts and beautiful UI design.",
    image: "/weather.png",
    tags: ["JavaScript", "CSS", "HTML", "API Integration"],
    github: "https://github.com/Nagasurya07/Weather-App",
    demo: "https://nagasurya07.github.io/Weather-App/",
    date: "2023",
    status: "Complete",
  },
  {
    id: 7,
    title: "Rock Paper Scissors Game",
    description: "A classic Rock Paper Scissors game featuring engaging gameplay, score tracking, and responsive design built with vanilla web technologies.",
    image: "/rps.png",
    tags: ["JavaScript", "CSS", "HTML", "Game Development"],
    github: "https://github.com/Nagasurya07/Rock-paper-Scissor-Game",
    demo: "https://nagasurya07.github.io/Rock-paper-Scissor-Game/",
    date: "2022",
    status: "Complete",
  },
]

export default function Projects() {
  const [filter, setFilter] = useState("All")
  const [hoveredProject, setHoveredProject] = useState<number | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  // Scroll to top on page load/refresh and handle loading
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
    const timer = setTimeout(() => setIsLoading(false), 500)
    return () => clearTimeout(timer)
  }, [])

  const allTags = ["All", ...Array.from(new Set(projects.flatMap((p) => p.tags)))]

  const filteredProjects = filter === "All" ? projects : projects.filter((p) => p.tags.includes(filter))

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Active":
        return "from-green-400 to-emerald-400"
      case "Beta":
        return "from-yellow-400 to-orange-400"
      case "Production":
        return "from-blue-400 to-cyan-400"
      case "Experimental":
        return "from-purple-400 to-pink-400"
      case "Complete":
        return "from-gray-400 to-slate-400"
      default:
        return "from-cyan-400 to-blue-400"
    }
  }

  return (
    <div className="relative flex flex-col min-h-screen bg-black overflow-hidden cursor-none">
      {/* Custom Cursor */}
      <CustomCursor />
      
      {/* Navigation */}
      <Navbar />

      {/* Background effects */}
      <div className="absolute inset-0">
        <div className="hexagon-pattern"></div>
        <div className="hexagon-pattern-overlay"></div>
      </div>
      <div className="absolute inset-0 neon-grid"></div>

      {/* Main Content */}
      <div className="relative z-30 pt-24 pb-16 px-6">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <h1 className="text-6xl md:text-8xl font-bold text-white mb-8 cyber-title">
              <span className="glitch-layer" data-text="PROJECTS">
                PROJECTS
              </span>
            </h1>
            <div className="h-2 w-40 bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 mx-auto mb-8 neon-bar-enhanced"></div>
            <p className="text-xl text-gray-300 leading-relaxed description-text max-w-3xl mx-auto">
              Explore my collection of innovative projects spanning modern web development, AI integration, 
              and interactive applications. Each project demonstrates my passion for creating impactful digital solutions.
            </p>
          </div>

          {/* Filter Tags */}
          <div className="mb-8">
            <div className="flex flex-wrap justify-center gap-3 mb-4">
              {allTags.map((tag) => (
                <button
                  key={tag}
                  onClick={() => setFilter(tag)}
                  className={`px-4 py-2 rounded-full border transition-all duration-300 transform hover:scale-105 ${
                    filter === tag
                      ? "border-cyan-400 bg-cyan-400/20 text-cyan-400 shadow-lg shadow-cyan-400/25 animate-pulse-glow"
                      : "border-gray-600 text-gray-400 hover:border-cyan-400 hover:text-cyan-400"
                  }`}
                >
                  {tag}
                  {tag !== "All" && (
                    <span className="ml-2 text-xs opacity-70">
                      ({projects.filter(p => p.tags.includes(tag)).length})
                    </span>
                  )}
                </button>
              ))}
            </div>
            <div className="text-center text-gray-400 text-sm">
              Showing {filteredProjects.length} of {projects.length} projects
            </div>
          </div>

          {/* Projects Grid */}
          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[...Array(6)].map((_, index) => (
                <div key={index} className="animate-pulse">
                  <div className="bg-gray-800/50 border border-gray-700 rounded-lg overflow-hidden">
                    <div className="h-48 bg-gray-700"></div>
                    <div className="p-6">
                      <div className="h-6 bg-gray-700 rounded mb-3"></div>
                      <div className="h-4 bg-gray-700 rounded mb-2"></div>
                      <div className="h-4 bg-gray-700 rounded w-3/4 mb-4"></div>
                      <div className="flex gap-2">
                        <div className="h-6 w-16 bg-gray-700 rounded"></div>
                        <div className="h-6 w-20 bg-gray-700 rounded"></div>
                        <div className="h-6 w-14 bg-gray-700 rounded"></div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredProjects.map((project, index) => (
                <div
                  key={project.id}
                  className="group relative bg-gray-900/50 backdrop-blur-sm border border-gray-800 rounded-lg overflow-hidden hover:border-cyan-400/50 transition-all duration-500 hover:shadow-2xl hover:shadow-cyan-400/10 animate-fade-in"
                  style={{ animationDelay: `${index * 100}ms` }}
                  onMouseEnter={() => setHoveredProject(project.id)}
                  onMouseLeave={() => setHoveredProject(null)}
                >
                {/* Project Image */}
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    loading="lazy"
                    onError={(e) => {
                      e.currentTarget.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='300' viewBox='0 0 400 300'%3E%3Crect width='400' height='300' fill='%23374151'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' fill='%2306B6D4' font-family='monospace' font-size='14'%3EProject Image%3C/text%3E%3C/svg%3E";
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-transparent to-transparent"></div>

                  {/* Status Badge */}
                  <div
                    className={`absolute top-4 right-4 px-3 py-1 rounded-full text-xs font-semibold bg-gradient-to-r ${getStatusColor(project.status)} text-black`}
                  >
                    {project.status}
                  </div>

                  {/* Hover Overlay */}
                  <div
                    className={`absolute inset-0 bg-cyan-400/20 flex items-center justify-center gap-4 transition-opacity duration-300 ${
                      hoveredProject === project.id ? "opacity-100" : "opacity-0"
                    }`}
                  >
                    <a
                      href={project.github}
                      className="p-3 bg-black/80 rounded-full text-white hover:text-cyan-400 transition-colors"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Github size={20} />
                    </a>
                    <a
                      href={project.demo}
                      className="p-3 bg-black/80 rounded-full text-white hover:text-cyan-400 transition-colors"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <ExternalLink size={20} />
                    </a>
                  </div>
                </div>

                {/* Project Info */}
                <div className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-xl font-bold text-white group-hover:text-cyan-400 transition-colors duration-300">
                      {project.title}
                    </h3>
                    <div className="flex items-center text-gray-400 text-sm">
                      <Calendar size={14} className="mr-1" />
                      {project.date}
                    </div>
                  </div>

                  <p className="text-gray-300 text-sm mb-4 leading-relaxed line-clamp-3">{project.description}</p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mb-2">
                    {project.tags.slice(0, 4).map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-1 bg-gray-800 text-gray-300 text-xs rounded border border-gray-700 hover:border-cyan-400/50 transition-colors cursor-pointer"
                        onClick={() => setFilter(tag)}
                      >
                        {tag}
                      </span>
                    ))}
                    {project.tags.length > 4 && (
                      <span className="px-2 py-1 bg-gray-700 text-gray-400 text-xs rounded">
                        +{project.tags.length - 4} more
                      </span>
                    )}
                  </div>
                </div>

                {/* Neon Border Effect */}
                <div className="absolute inset-0 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
                  <div className="absolute inset-0 rounded-lg border border-cyan-400/50 shadow-lg shadow-cyan-400/25"></div>
                </div>
              </div>
            ))}
          </div>
          )}

          {/* Call to Action */}
          <div className="text-center mt-16">
            <div className="inline-block p-8 bg-gradient-to-r from-gray-900/50 to-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-lg hover:border-cyan-400/50 transition-all duration-300">
              <h3 className="text-2xl font-bold text-white mb-4">Interested in Collaboration?</h3>
              <p className="text-gray-300 mb-6 max-w-md mx-auto">
                Let's build something amazing together. I'm always open to discussing new opportunities and innovative projects.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href="/contact-me"
                  className="px-6 py-3 bg-gradient-to-r from-cyan-400 to-blue-500 text-black font-semibold rounded-lg hover:from-cyan-300 hover:to-blue-400 transition-all duration-300 transform hover:scale-105"
                >
                  Get In Touch
                </a>
                <a
                  href="https://github.com/Nagasurya07"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3 border border-cyan-400 text-cyan-400 font-semibold rounded-lg hover:bg-cyan-400/10 transition-all duration-300"
                >
                  View GitHub
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
