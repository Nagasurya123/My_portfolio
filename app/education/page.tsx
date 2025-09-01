"use client"
import Navbar from '../../components/Navbar';
import CustomCursor from '../../components/CustomCursor';
import {
  GraduationCap,
  Calendar,
  Award,
  BookOpen,
  Code,
  Trophy,
  ExternalLink,
  Download,
  Star,
  Zap,
  Target,
  Brain,
  Rocket,
  Globe,
} from "lucide-react"
import { useState, useEffect } from "react"

export default function Education() {
  const [isClient, setIsClient] = useState(false)
  const [scrollY, setScrollY] = useState(0)

  useEffect(() => {
    // Scroll to top on page load/refresh
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
    
    // Set client-side flag
    setIsClient(true)

    // Simple scroll handler for parallax
    const handleScroll = () => {
      setScrollY(window.scrollY)
    }

    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const educationData = [
    {
      degree: " Bachelor of Technology",
      institution: "Pragati Engineering College",
      period: "2022 - 2026",
      gpa: "7.9/10.0",
      description:
        "Specialized in Machine Learning and Artificial Intelligence with focus on deep learning architectures.",
      achievements: ["co-leader in the Cybersecurity Club", "lead member in the Cloud Computing Club"],
      courses: ["Advanced Algorithms","Data Structures", "Software Architecture", "Database Systems", "Web Development"],
      color: "from-blue-500 to-cyan-500",
      icon: Brain,
    },
    {
      degree: "Secondary High School ",
      institution: "",
      period: "2020 - 2022",
      gpa: "7.7/10.0",
      description: " STEM-focused curriculum with emphasis on computer science and mathematics.",
      achievements: ["Summa Cum Laude", "Science Fair Winnerr", ],
      courses: ["AP Computer Science", "AP Calculus", "AP Physics", "Advanced Mathematics"],
      color: "from-purple-500 to-pink-500",
      icon: Code,
    },
    
  ]

  const certifications = [
    {
      name: "AWS Certified Cloud Practitioner",

      issuer: "Amazon Web Services",
      date: "2025",
      credentialId: "12-d432-4f5b-8c9d-1234567890ab",
      icon: "🏆",
      level: "Advance",
      color: "from-orange-500 to-red-500",
    },
    {
      name: "Salesforce Certified AI Associate",
      issuer: "Salesforce",
      date: "2024",
      credentialId: "5014929",
      icon: "☁️",
      level: "Professional",
      color: "from-blue-500 to-indigo-500",
    },
    {
      name: "Certified System Administrator",
      issuer: "Cloud Native Computing Foundation",
      date: "2025",
      credentialId: "CKA-2022-003",
      icon: "⚙️",
      level: "entry-level",
      color: "from-purple-500 to-violet-500",
    },
    {
      name: "GitHub Foundations Certificationl",
      issuer: "GitHub",
      date: "20225 ",
    
      icon: "💻",
      level: "basic",
      color: "from-cyan-500 to-blue-500",
    },
     {
      name: "content writing internship",
      issuer: "GeeksforGeeks",
      date: "2024",
      credentialId: "f4dba153e2f89bd0d7aebbf73eb00607",
      icon: "🖋️",
      level: "entry-level",
      color: "from-purple-500 to-violet-500",
    },
       {
      name: "MongoDB Certification",
      issuer: "MongoDB",
      date: "2025",
      credentialId: "te234f5b-8c9d-1234567890ab",
      icon: "🍃",
      level: "entry-level",
      color: "from-purple-500 to-violet-500",
    },

     {
      name: " Machine Learning and AI with Python",
      issuer: " HarvardX CS109xa Certificate | edX",
      date: "2024",
      credentialId: "39292b8ce2964b7bbe16d37cc4e7a53f",
      icon: "🚀",
      level: "Adavnce",
      color: "from-purple-500 to-violet-500",
    },
     {
      name: "Zscaler Zero Trust Associate",
      issuer: "Zscaler",
      date: "2025",
      credentialId: "8csp8osjbzax",
      icon: "☁️",
      level: "entry-level",
      color: "from-purple-500 to-violet-500",
    },
     {
      name: "Salesforce Developer Virtual Internship",
      issuer: "Salesforce",
      date: "2025",
      credentialId: "SISFVIPAD2023-69782 ",
      icon: "💻",
      level: "entry-level",
      color: "from-purple-500 to-violet-500",
    },
  ]

  const skills = [
    {
      category: "Programming Languages",
      items: ["JavaScript", "TypeScript", "Python", "Java", "C"],
      level: 95,
      icon: Code,
      color: "from-blue-500 to-purple-500",
    },
    {
      category: "Frontend Development",
      items: ["React", "Next.js", "Tailwind CSS"],
      level: 90,
      icon: Globe,
      color: "from-green-500 to-blue-500",
    },
    {
      category: "Backend Development",
      items: ["Node.js", "Express", "Django", ],
      level: 88,
      icon: Zap,
      color: "from-cyan-500 to-blue-500",
    },
    
     
    {
      category: "Databases",
      items: ["PostgreSQL", "MongoDB", "Elasticsearch", "MySQL"],
      level: 82,
      icon: BookOpen,
      color: "from-cyan-500 to-teal-500",
    },
    {
      category: "Machine Learning",
      items: ["TensorFlow", "PyTorch", "Scikit-learn", "Pandas", "NumPy"],
      level: 78,
      icon: Brain,
      color: "from-pink-500 to-rose-500",
    },
  ]

  const projects = [
    {
      title: "AI-Powered Learning Platform",
      description:
        "Developed a personalized learning platform using machine learning to adapt content based on student performance.",
      technologies: ["React", "Python", "TensorFlow", "PostgreSQL", "AWS"],
      achievements: ["10,000+ active users", "40% improvement in learning outcomes", "Featured in TechCrunch"],
      link: "#",
      image: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='200' viewBox='0 0 300 200'%3E%3Crect width='300' height='200' fill='%23374151'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' fill='%2306B6D4' font-family='monospace' font-size='12'%3EAI Learning Platform%3C/text%3E%3C/svg%3E",
      status: "Live",
      impact: "High",
    },
    {
      title: "Blockchain Education Credentials",
      description:
        "Created a decentralized system for verifying and storing educational credentials using blockchain technology.",
      technologies: ["Solidity", "Web3.js", "React", "IPFS", "Ethereum"],
      achievements: ["Adopted by 5 universities", "Patent pending", "Winner of Blockchain Hackathon"],
      link: "#",
      image: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='200' viewBox='0 0 300 200'%3E%3Crect width='300' height='200' fill='%23374151'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' fill='%23A855F7' font-family='monospace' font-size='12'%3EBlockchain Credentials%3C/text%3E%3C/svg%3E",
      status: "Beta",
      impact: "Medium",
    },
    {
      title: "Virtual Reality Classroom",
      description: "Built an immersive VR environment for remote learning with real-time collaboration features.",
      technologies: ["Unity", "C#", "WebRTC", "Node.js", "Socket.io"],
      achievements: ["Used in 50+ schools", "95% user satisfaction", "Featured in Education Weekly"],
      link: "#",
      image: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='200' viewBox='0 0 300 200'%3E%3Crect width='300' height='200' fill='%23374151'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' fill='%2310B981' font-family='monospace' font-size='12'%3EVR Classroom%3C/text%3E%3C/svg%3E",
      status: "Live",
      impact: "High",
    },
  ]

  return (
    <div className="relative flex flex-col min-h-screen bg-black overflow-hidden cursor-none">
      {/* Custom Cursor */}
      <CustomCursor />
      
      {/* Navigation */}
      <Navbar />

      {/* Simple Background with Parallax */}
      <div className="absolute inset-0">
        <div 
          className="hexagon-pattern"
          style={{
            transform: `translateY(${scrollY * 0.1}px)`
          }}
        ></div>
        <div className="hexagon-pattern-overlay"></div>
        
        {/* Simple gradient background with parallax */}
        <div className="absolute inset-0 opacity-20">
          <div 
            className="absolute top-0 left-0 w-96 h-96 bg-gradient-to-br from-blue-500/30 to-transparent rounded-full blur-3xl"
            style={{
              transform: `translateY(${scrollY * 0.15}px) translateX(${scrollY * 0.05}px)`
            }}
          />
          <div 
            className="absolute bottom-0 right-0 w-96 h-96 bg-gradient-to-br from-purple-500/30 to-transparent rounded-full blur-3xl"
            style={{
              transform: `translateY(${scrollY * -0.1}px) translateX(${scrollY * -0.03}px)`
            }}
          />
        </div>

        {/* Floating elements */}
        <div className="absolute inset-0 pointer-events-none">
          {[...Array(5)].map((_, i) => (
            <div
              key={i}
              className="absolute w-16 h-16 rounded-full border border-blue-500/10"
              style={{
                left: `${(i * 20) % 100}%`,
                top: `${(i * 30) % 100}%`,
                transform: `translateY(${scrollY * (0.05 + i * 0.02)}px) rotate(${scrollY * 0.01 * (i + 1)}deg)`,
                animation: `float ${6 + i}s ease-in-out infinite`,
                animationDelay: `${i * 0.5}s`
              }}
            />
          ))}
        </div>
      </div>

      {/* Main Content */}
      <main className="relative z-10 flex-1 pt-20">
        {/* Hero Section */}
        <section className="px-6 py-20 text-center relative overflow-hidden">
          <div className="max-w-6xl mx-auto relative z-10">
            {/* Simple background elements with parallax */}
            <div className="absolute inset-0 pointer-events-none">
              <div 
                className="absolute top-10 left-10 w-60 h-60 bg-gradient-to-br from-blue-500/10 to-purple-500/10 rounded-full blur-3xl"
                style={{
                  transform: `translateY(${scrollY * 0.2}px)`
                }}
              />
              <div 
                className="absolute bottom-10 right-10 w-72 h-72 bg-gradient-to-br from-purple-500/10 to-pink-500/10 rounded-full blur-3xl"
                style={{
                  transform: `translateY(${scrollY * -0.15}px)`
                }}
              />
            </div>

            {/* Animated badge */}
            <div className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-500/10 to-purple-500/10 border border-blue-500/20 rounded-full text-blue-400 text-sm mb-8">
              <GraduationCap className="w-5 h-5" />
              <span className="font-medium">Educational Excellence Journey</span>
              <Star className="w-4 h-4" />
            </div>

            {/* Main title with subtle parallax */}
            <h1 
              className="text-6xl md:text-8xl font-black text-white mb-8 leading-tight"
              style={{
                transform: `translateY(${scrollY * 0.05}px)`
              }}
            >
              <span className="block">Education & <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                Innovation
              </span></span>
            </h1>

            <p 
              className="text-2xl text-gray-300 mb-12 max-w-3xl mx-auto leading-relaxed"
              style={{
                transform: `translateY(${scrollY * 0.08}px)`
              }}
            >
              Transforming knowledge into <span className="text-blue-400 font-semibold">cutting-edge solutions</span>{" "}
              through continuous learning and technological mastery.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 max-w-4xl mx-auto">
              {[
                { value: "4+", label: "Years Learning", icon: Calendar, color: "text-blue-400" },
                { value: "15+", label: "Certifications", icon: Award, color: "text-green-400" },
                { value: "20+", label: "Projects", icon: Rocket, color: "text-purple-400" },
                { value: "7.7", label: "Average CGPA in B.Tech", icon: Star, color: "text-yellow-400" },
              ].map((stat, index) => (
                <div key={index} className="group text-center">
                  <div className="mb-4">
                    <stat.icon className={`w-8 h-8 ${stat.color} mx-auto mb-2 group-hover:animate-pulse`} />
                    <div
                      className={`text-4xl font-black ${stat.color} mb-2 group-hover:scale-110 transition-transform`}
                    >
                      {stat.value}
                    </div>
                    <div className="text-gray-300 font-medium">{stat.label}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Education Timeline */}
        <section className="px-6 py-20 relative overflow-hidden">
          <div className="max-w-7xl mx-auto relative z-10">
            {/* Simple background elements with parallax */}
            <div className="absolute inset-0 pointer-events-none">
              <div 
                className="absolute top-0 left-1/4 w-72 h-72 bg-gradient-to-br from-cyan-500/5 to-blue-500/5 rounded-full blur-3xl"
                style={{
                  transform: `translateY(${scrollY * 0.12}px)`
                }}
              />
              <div 
                className="absolute bottom-0 right-1/4 w-60 h-60 bg-gradient-to-br from-violet-500/5 to-purple-500/5 rounded-full blur-3xl"
                style={{
                  transform: `translateY(${scrollY * -0.08}px)`
                }}
              />
            </div>

            <h2 
              className="text-5xl font-black text-white mb-16 text-center"
              style={{
                transform: `translateY(${scrollY * 0.06}px)`
              }}
            >
              Academic{" "}
              <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                Journey
              </span>
            </h2>

            <div className="space-y-12">
              {educationData.map((edu, index) => {
                const IconComponent = edu.icon
                return (
                  <div 
                    key={index} 
                    className="group relative"
                    style={{
                      transform: `translateY(${scrollY * (0.02 + index * 0.01)}px)`
                    }}
                  >
                    {/* Timeline line */}
                    {index < educationData.length - 1 && (
                      <div className="absolute left-8 top-20 w-0.5 h-32 bg-gradient-to-b from-blue-500 to-transparent opacity-30"></div>
                    )}

                    <div className="bg-gradient-to-br from-gray-900/80 to-gray-800/40 backdrop-blur-xl border border-gray-700/50 rounded-2xl p-8 hover:border-blue-500/50 transition-all duration-500 transform hover:scale-[1.02] hover:shadow-2xl hover:shadow-blue-500/10">
                      <div className="flex flex-col lg:flex-row gap-8">
                        <div className="lg:w-1/3">
                          <div className="flex items-center gap-4 mb-6">
                            <div
                              className={`w-16 h-16 bg-gradient-to-r ${edu.color} rounded-2xl flex items-center justify-center transform group-hover:rotate-12 transition-transform duration-300`}
                            >
                              <IconComponent className="w-8 h-8 text-white" />
                            </div>
                            <div>
                              <h3 className="text-2xl font-bold text-white group-hover:text-blue-400 transition-colors">
                                {edu.degree}
                              </h3>
                              <p className="text-blue-400 font-semibold">{edu.institution}</p>
                            </div>
                          </div>

                          <div className="space-y-3">
                            <div className="flex items-center gap-3 text-gray-400">
                              <Calendar className="w-5 h-5" />
                              <span className="font-medium">{edu.period}</span>
                            </div>
                            <div className="flex items-center gap-3">
                              <Star className="w-5 h-5 text-yellow-400" />
                              <span className="text-green-400 font-bold text-lg">GPA: {edu.gpa}</span>
                            </div>
                          </div>
                        </div>

                        <div className="lg:w-2/3">
                          <p className="text-gray-300 text-lg mb-8 leading-relaxed">{edu.description}</p>

                          <div className="grid md:grid-cols-2 gap-8">
                            <div>
                              <h4 className="text-white font-bold mb-4 flex items-center gap-3 text-lg">
                                <Trophy className="w-5 h-5 text-yellow-400" />
                                Achievements
                              </h4>
                              <ul className="space-y-3">
                                {edu.achievements.map((achievement, i) => (
                                  <li
                                    key={i}
                                    className="text-gray-300 flex items-center gap-3 group/item hover:text-white transition-colors"
                                  >
                                    <div className="w-2 h-2 bg-gradient-to-r from-yellow-400 to-orange-400 rounded-full group-hover/item:scale-150 transition-transform"></div>
                                    <span>{achievement}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>

                            <div>
                              <h4 className="text-white font-bold mb-4 flex items-center gap-3 text-lg">
                                <BookOpen className="w-5 h-5 text-green-400" />
                                Key Courses
                              </h4>
                              <ul className="space-y-3">
                                {edu.courses.map((course, i) => (
                                  <li
                                    key={i}
                                    className="text-gray-300 flex items-center gap-3 group/item hover:text-white transition-colors"
                                  >
                                    <div className="w-2 h-2 bg-gradient-to-r from-green-400 to-blue-400 rounded-full group-hover/item:scale-150 transition-transform"></div>
                                    <span>{course}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        {/* Skills Section */}
        <section className="px-6 py-20 relative overflow-hidden">
          <div className="max-w-7xl mx-auto relative z-10">
            {/* Simple background elements with parallax */}
            <div className="absolute inset-0 pointer-events-none">
              <div 
                className="absolute top-20 right-10 w-48 h-48 bg-gradient-to-br from-emerald-500/5 to-cyan-500/5 rounded-full blur-3xl"
                style={{
                  transform: `translateY(${scrollY * 0.1}px)`
                }}
              />
              <div 
                className="absolute bottom-20 left-10 w-56 h-56 bg-gradient-to-br from-rose-500/5 to-pink-500/5 rounded-full blur-3xl"
                style={{
                  transform: `translateY(${scrollY * -0.07}px)`
                }}
              />
            </div>

            <h2 
              className="text-5xl font-black text-white mb-16 text-center"
              style={{
                transform: `translateY(${scrollY * 0.04}px)`
              }}
            >
              Technical{" "}
              <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                Mastery
              </span>
            </h2>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {skills.map((skill, index) => {
                const IconComponent = skill.icon
                return (
                  <div
                    key={index}
                    className="group bg-gradient-to-br from-gray-900/80 to-gray-800/40 backdrop-blur-xl border border-gray-700/50 rounded-2xl p-8 hover:border-purple-500/50 transition-all duration-500 transform hover:scale-105 hover:shadow-2xl hover:shadow-purple-500/10"
                    style={{
                      transform: `translateY(${scrollY * (0.02 + index * 0.005)}px)`
                    }}
                  >
                    <div className="flex items-center gap-4 mb-6">
                      <div
                        className={`w-12 h-12 bg-gradient-to-r ${skill.color} rounded-xl flex items-center justify-center group-hover:rotate-12 transition-transform duration-300`}
                      >
                        <IconComponent className="w-6 h-6 text-white" />
                      </div>
                      <h3 className="text-white font-bold text-lg group-hover:text-purple-400 transition-colors">
                        {skill.category}
                      </h3>
                    </div>

                    <div className="mb-6">
                      <div className="flex justify-between text-sm mb-3">
                        <span className="text-gray-400 font-medium">Proficiency Level</span>
                        <span className="text-purple-400 font-bold">{skill.level}%</span>
                      </div>
                      <div className="w-full bg-gray-700/50 rounded-full h-3 overflow-hidden">
                        <div
                          className={`bg-gradient-to-r ${skill.color} h-3 rounded-full transition-all duration-1000 ease-out`}
                          style={{ width: `${skill.level}%` }}
                        />
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {skill.items.map((item, i) => (
                        <span
                          key={i}
                          className="px-3 py-2 bg-gray-800/50 hover:bg-gray-700/50 text-gray-300 hover:text-white text-sm rounded-lg transition-all duration-200 cursor-default border border-gray-700/30 hover:border-gray-600/50"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        {/* Certifications */}
        <section className="px-6 py-20 relative overflow-hidden">
          <div className="max-w-7xl mx-auto relative z-10">
            {/* Simple background elements with parallax */}
            <div className="absolute inset-0 pointer-events-none">
              <div 
                className="absolute top-10 left-1/3 w-64 h-64 bg-gradient-to-br from-yellow-500/3 to-orange-500/3 rounded-full blur-3xl"
                style={{
                  transform: `translateY(${scrollY * 0.08}px)`
                }}
              />
              <div 
                className="absolute bottom-10 right-1/3 w-48 h-48 bg-gradient-to-br from-indigo-500/3 to-purple-500/3 rounded-full blur-3xl"
                style={{
                  transform: `translateY(${scrollY * -0.06}px)`
                }}
              />
            </div>

            <h2 
              className="text-5xl font-black text-white mb-16 text-center"
              style={{
                transform: `translateY(${scrollY * 0.03}px)`
              }}
            >
              Professional{" "}
              <span className="bg-gradient-to-r from-green-400 to-blue-400 bg-clip-text text-transparent">
                Certifications
              </span>
            </h2>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {certifications.map((cert, index) => (
                <div
                  key={index}
                  className="group bg-gradient-to-br from-gray-900/80 to-gray-800/40 backdrop-blur-xl border border-gray-700/50 rounded-2xl p-8 hover:border-green-500/50 transition-all duration-500 transform hover:scale-105 hover:shadow-2xl hover:shadow-green-500/10 text-center relative overflow-hidden"
                  style={{
                    transform: `translateY(${scrollY * (0.01 + index * 0.002)}px)`
                  }}
                >
                  {/* Background gradient */}
                  <div
                    className={`absolute inset-0 bg-gradient-to-br ${cert.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500`}
                  ></div>

                  <div className="relative z-10">
                    <div className="text-5xl mb-4">{cert.icon}</div>
                    <div
                      className={`inline-block px-3 py-1 bg-gradient-to-r ${cert.color} text-white text-xs font-bold rounded-full mb-4`}
                    >
                      {cert.level}
                    </div>
                    <h3 className="text-white font-bold mb-3 text-lg group-hover:text-green-400 transition-colors">
                      {cert.name}
                    </h3>
                    <p className="text-blue-400 mb-2 font-semibold">{cert.issuer}</p>
                    <p className="text-gray-400 text-sm mb-2">{cert.date}</p>
                    <p className="text-gray-500 text-xs font-mono">ID: {cert.credentialId}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Enhanced Projects Section */}
      
      </main>

      {/* Simple Custom Styles */}
      <style jsx>{`
        .hexagon-pattern {
          background-image: 
            radial-gradient(circle at 25px 25px, rgba(59, 130, 246, 0.1) 2px, transparent 2px),
            radial-gradient(circle at 75px 75px, rgba(147, 51, 234, 0.1) 2px, transparent 2px);
          background-size: 100px 100px;
          background-position: 0 0, 50px 50px;
        }
        
        .hexagon-pattern-overlay {
          background: radial-gradient(ellipse at center, transparent 0%, rgba(0, 0, 0, 0.6) 100%);
        }

        @keyframes float {
          0%, 100% { 
            transform: translateY(0px) rotate(0deg); 
          }
          50% { 
            transform: translateY(-20px) rotate(180deg); 
          }
        }

        /* Simple hover effects */
        .card-3d {
          transition: transform 0.3s ease;
        }

        .card-3d:hover {
          transform: translateY(-5px) scale(1.02);
        }
      `}</style>
    </div>
  )
}
