"use client"
import Navbar from '../components/Navbar';
import CustomCursor from '../components/CustomCursor';

import Link from "next/link"
import Image from "next/image"
import {
  Github,
  Linkedin,
  Youtube,
  Mail,
  Twitter,
  Facebook,
  Instagram,
  Download,
  ExternalLink,
} from "lucide-react"
import { useEffect, useState } from "react"

export default function HomePage() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [isLoaded, setIsLoaded] = useState(false)
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    // Scroll to top on page load/refresh
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
    
    setIsLoaded(true)

    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768)
    }

    checkMobile()
    window.addEventListener("resize", checkMobile)

    const handleMouseMove = (e: MouseEvent) => {
      if (!isMobile) {
        setMousePosition({ x: e.clientX, y: e.clientY })
      }
    }

    window.addEventListener("mousemove", handleMouseMove)

    return () => {
      window.removeEventListener("mousemove", handleMouseMove)
      window.removeEventListener("resize", checkMobile)
    }
  }, [isMobile])

  return (
    <div className="relative flex flex-col min-h-screen bg-black overflow-hidden cursor-none">
      {/* Custom Cursor */}
      <CustomCursor />

      {/* Background Effects */}
      <div className="absolute inset-0 background-container">
        <div className="hexagon-pattern" />
        <div className="hexagon-pattern-overlay" />
        <div className="neon-grid" />
        <div className="energy-orbs-container">
          {[...Array(isMobile ? 4 : 8)].map((_, i) => (
            <div key={i} className={`energy-orb orb-${i + 1}`} />
          ))}
        </div>
        <div className="laser-beams-container">
          {[...Array(isMobile ? 2 : 4)].map((_, i) => (
            <div key={i} className={`laser-beam beam-${i + 1}`} />
          ))}
        </div>
        {!isMobile && (
          <div className="holographic-shapes">
            <div className="hologram-shape shape-1"><div className="holo-cube" /></div>
            <div className="hologram-shape shape-2"><div className="holo-pyramid" /></div>
            <div className="hologram-shape shape-3"><div className="holo-ring" /></div>
            <div className="hologram-shape shape-4"><div className="holo-hexagon" /></div>
          </div>
        )}
        <div className="energy-waves">
          {[...Array(4)].map((_, i) => (
            <div key={i} className={`wave wave-${i + 1}`} />
          ))}
        </div>
      </div>

      {/* Navigation */}
   
      <Navbar />
      

      {/* Main Content */}
      <main className={`relative z-30 flex items-center justify-center min-h-screen p-4 sm:p-6 lg:p-8 ${isLoaded ? "animate-slide-in-top" : "opacity-0 -translate-y-full"}`}>
        <div className="container mx-auto max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 xl:gap-20 items-center">
            <div className={`space-y-6 lg:space-y-8 text-center lg:text-left ${isLoaded ? "animate-slide-in-left" : "opacity-0"}`}>
              <div className="intro-section">
                <div className="typing-container">
                  <span className="typing-text text-cyan-400 text-sm sm:text-base lg:text-lg font-mono">
                    {">"} Hello! I'm
                  </span>
                </div>
              </div>

              <div className="title-section relative">
                <h1 className="main-title">
                  <span className="glitch-layer-enhanced" data-text="B N J S NARAYANA">
                    B N J S NARAYANA
                  </span>
                </h1>
                <div className="title-glow-enhanced" />
                {!isMobile && (
                  <div className="name-particles">
                    {[...Array(8)].map((_, i) => (
                      <div key={i} className={`particle particle-${i + 1}`} />
                    ))}
                  </div>
                )}
              </div>

              <div className="neon-bar-container">
                <div className="neon-bar-super" />
              </div>

              <div className="role-tags-container">
                {["Full Stack Developer", "UI/UX Designer", "Problem Solver"].map((role, index) => (
                  <div key={role} className={`role-tag role-tag-${index + 1}`}>
                    <span>{role}</span>
                  </div>
                ))}
              </div>

              <div className="description-section">
                <p className="description-text-enhanced">
                  A passionate individual who always thrives to work on end to end products which develop{" "}
                  <span className="highlight-text highlight-cyan">sustainable</span> and{" "}
                  <span className="highlight-text highlight-purple">scalable</span> social and technical systems to
                  create <span className="highlight-text highlight-pink">impact</span>.
                </p>
              </div>

              <div className="buttons-section">
                <Link href="/projects">
                  <button className="cyber-button-super primary-btn-super group">
                    <span className="btn-text">VIEW PROJECTS</span>
                    <ExternalLink className="btn-icon" size={18} />
                    <div className="btn-particles-super" />
                  </button>
                </Link>
                <a href="https://drive.google.com/file/d/1zPn_LlaukI98ax1kQ3Cta30f6xjawNXu/view?usp=sharing" target="_blank" rel="noopener noreferrer">
                  <button className="cyber-button-super secondary-btn-super group">
                    <span className="btn-text">DOWNLOAD CV</span>
                    <Download className="btn-icon" size={18} />
                    <div className="btn-particles-super" />
                  </button>
                </a>
              </div>

              <div className="social-section">
                {[
                  { icon: Github, color: "text-white", hoverColor: "hover:text-cyan-400", name: "GitHub", url: "https://github.com/Nagasurya07" },
                  { icon: Linkedin, color: "text-blue-400", hoverColor: "hover:text-blue-300", name: "LinkedIn", url: "https://www.linkedin.com/in/bassa-nagasurya/" },
                  { icon: Mail, color: "text-green-400", hoverColor: "hover:text-green-300", name: "Email", url: "mailto:bassanagasurya@gmail.com" }
                ].map((social, index) => (
                  <a
                    key={index}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`social-icon-super ${social.color} ${social.hoverColor}`}
                    title={social.name}
                    aria-label={`Visit ${social.name} profile`}
                  >
                    <social.icon size={isMobile ? 18 : 20} />
                    <div className="social-ripple" />
                  </a>
                ))}
              </div>

              <div className="status-section">
                <div className="status-indicator">
                  <div className="status-dot-super bg-green-400" />
                  <span className="text-green-400">ONLINE</span>
                  <div className="status-pulse" />
                </div>
                <div className="status-indicator">
                  <div className="status-dot-super bg-cyan-400" />
                  <span className="text-cyan-400">AVAILABLE FOR WORK</span>
                  <div className="status-pulse" />
                </div>
              </div>
            </div>

           {/* Developer Image */}
<div className={`developer-column ${isLoaded ? "animate-slide-in-right" : "opacity-0"}`}>
  <div
    className="developer-showcase"
    onMouseMove={(e) => {
      if (!isMobile) {
        const rect = e.currentTarget.getBoundingClientRect();
        const x = (e.clientX - rect.left - rect.width / 2) / rect.width;
        const y = (e.clientY - rect.top - rect.height / 2) / rect.height;
        const image = e.currentTarget.querySelector('.parallax-image') as HTMLElement;
        if (image) {
          image.style.transform = `translateX(${x * 20}px) translateY(${y * 20}px) rotateX(${y * 10}deg) rotateY(${x * 10}deg)`;
        }
      }
    }}
    onMouseLeave={(e) => {
      if (!isMobile) {
        const image = e.currentTarget.querySelector('.parallax-image') as HTMLElement;
        if (image) {
          image.style.transform = 'translateX(0px) translateY(0px) rotateX(0deg) rotateY(0deg)';
        }
      }
    }}
  >
    <div className="developer-image-container-static">
      <Image
        src="/ff.png"
        alt="B N J S Narayana - Full Stack Developer"
        width={600}
        height={600}
        className="developer-image-static parallax-image border-none"
        priority
        sizes="(max-width: 768px) 400px, (max-width: 1200px) 550px, 600px"
      />
                  {!isMobile && (
                    <div className="code-snippets">
                      <div className="code-snippet snippet-1">{"<div>"}</div>
                      <div className="code-snippet snippet-2">{"{ }"}</div>
                      <div className="code-snippet snippet-3">{"</>"}</div>
                      <div className="code-snippet snippet-4">{"( )"}</div>
                    </div>
                  )}
                </div>
                <div className="image-overlay-static" />
                <div className="scanning-effect-static" />
                {!isMobile && (
                  <div className="orbit-container">
                    <div className="orbit-element orbit-1"></div>
                    <div className="orbit-element orbit-2"></div>
                    <div className="orbit-element orbit-3"></div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* What I Do Section */}
   <section
  className="relative z-30 min-h-screen py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-black to-gray-900"
  aria-labelledby="skills-heading"
>
  <div className="container mx-auto max-w-7xl">
    <div className="text-center mb-16">
      <h2
        id="skills-heading"
        className="text-4xl md:text-5xl lg:text-6xl font-bold mb-8"
      >
        <span
          className="glitch-layer-enhanced text-white"
          data-text="What I Can Do?"
        >
        </span>
      </h2>

      <div className="neon-bar-container mx-auto w-32 mb-4">
        <div className="neon-bar-super" />
      </div>

      <p className="text-gray-300 text-lg max-w-2xl mx-auto">
        Exploring my diverse skill set across development, design, and data
        science
      </p>
  
    </div>

          {/* Skills Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {/* Full Stack Development */}
            <div className="bg-gradient-to-br from-cyan-900/20 to-cyan-700/10 border border-cyan-500/30 rounded-lg p-6 hover:border-cyan-400 transition-all duration-300">
              <div className="text-cyan-400 text-4xl mb-4">💻</div>
              <h3 className="text-xl font-bold text-white mb-4">Full Stack Development</h3>
              <div className="space-y-2 mb-4">
                <div className="flex flex-wrap gap-2">
                  <span className="bg-blue-600 text-white px-2 py-1 rounded text-sm">React</span>
                  <span className="bg-green-600 text-white px-2 py-1 rounded text-sm">Node.js</span>
                  <span className="bg-purple-600 text-white px-2 py-1 rounded text-sm">Next.js</span>
                  <span className="bg-yellow-600 text-white px-2 py-1 rounded text-sm">JavaScript</span>
                </div>
              </div>
              <p className="text-gray-300 text-sm">
                Building scalable web applications with modern frameworks and technologies
              </p>
            </div>

            {/* Data Science & AI */}
            <div className="bg-gradient-to-br from-purple-900/20 to-purple-700/10 border border-purple-500/30 rounded-lg p-6 hover:border-purple-400 transition-all duration-300">
              <div className="text-purple-400 text-4xl mb-4">🤖</div>
              <h3 className="text-xl font-bold text-white mb-4">Data Science & AI</h3>
              <div className="space-y-2 mb-4">
                <div className="flex flex-wrap gap-2">
                  <span className="bg-orange-600 text-white px-2 py-1 rounded text-sm">TensorFlow</span>
                  <span className="bg-red-600 text-white px-2 py-1 rounded text-sm">PyTorch</span>
                  <span className="bg-blue-500 text-white px-2 py-1 rounded text-sm">Python</span>
                  <span className="bg-green-600 text-white px-2 py-1 rounded text-sm">Pandas</span>
                </div>
              </div>
              <p className="text-gray-300 text-sm">
                Developing ML models for computer vision, NLP, and statistical analysis
              </p>
            </div>

            {/* UI/UX Design */}
            <div className="bg-gradient-to-br from-pink-900/20 to-pink-700/10 border border-pink-500/30 rounded-lg p-6 hover:border-pink-400 transition-all duration-300">
              <div className="text-pink-400 text-4xl mb-4">🎨</div>
              <h3 className="text-xl font-bold text-white mb-4">UI/UX Design</h3>
              <div className="space-y-2 mb-4">
                <div className="flex flex-wrap gap-2">
                  <span className="bg-purple-600 text-white px-2 py-1 rounded text-sm">Figma</span>
                  <span className="bg-blue-600 text-white px-2 py-1 rounded text-sm">Tailwind</span>
                  <span className="bg-orange-600 text-white px-2 py-1 rounded text-sm">Adobe XD</span>
                  <span className="bg-green-600 text-white px-2 py-1 rounded text-sm">CSS3</span>
                </div>
              </div>
              <p className="text-gray-300 text-sm">
                Creating intuitive and visually appealing user interfaces and experiences
              </p>
            </div>
          </div>

          {/* Main Content Area */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            {/* Left side - Interactive Developer Illustration */}
            <div className="relative flex justify-center">
              <div className="relative">
                {/* Main Developer Figure */}
                <div className="w-80 h-80 relative">
                  <Image
                    src="/data.png"
                    alt="Data Science & AI Illustration"
                    width={320}
                    height={320}
                    className="w-full h-full object-contain"
                  />
                </div>
                
                {/* Floating Code Elements */}
                {!isMobile && (
                  <div className="absolute inset-0">
                    <div className="absolute top-10 -left-10 bg-cyan-600/20 border border-cyan-400 rounded px-3 py-1 text-cyan-400 text-sm font-mono animate-pulse">
                      {"{ }"}
                    </div>
                    <div className="absolute top-20 -right-12 bg-purple-600/20 border border-purple-400 rounded px-3 py-1 text-purple-400 text-sm font-mono animate-pulse delay-150">
                      {"</>"}
                    </div>
                    <div className="absolute bottom-20 -left-8 bg-pink-600/20 border border-pink-400 rounded px-3 py-1 text-pink-400 text-sm font-mono animate-pulse delay-300">
                      {"( )"}
                    </div>
                    <div className="absolute bottom-10 -right-10 bg-green-600/20 border border-green-400 rounded px-3 py-1 text-green-400 text-sm font-mono animate-pulse delay-500">
                      {"[ ]"}
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Right side - Detailed Skills */}
            <div className="space-y-8">
              <div>
                <h3 className="text-3xl md:text-4xl font-bold text-white mb-6">
                  My <span className="text-cyan-400">Expertise</span>
                </h3>
                
                {/* Detailed Skills List */}
                <div className="space-y-6">
                  <div className="flex items-start space-x-4">
                    <div className="bg-cyan-600 p-2 rounded-lg mt-1">
                      <span className="text-white text-sm">⚡</span>
                    </div>
                    <div>
                      <h4 className="text-lg font-semibold text-white mb-2">Frontend Development</h4>
                      <p className="text-gray-300 text-sm leading-relaxed">
                        Creating responsive and interactive user interfaces using React, Next.js, and modern CSS frameworks like Tailwind CSS
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="bg-purple-600 p-2 rounded-lg mt-1">
                      <span className="text-white text-sm">🚀</span>
                    </div>
                    <div>
                      <h4 className="text-lg font-semibold text-white mb-2">Backend Development</h4>
                      <p className="text-gray-300 text-sm leading-relaxed">
                        Building robust APIs and server-side applications using Node.js, Express, and database management systems
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="bg-pink-600 p-2 rounded-lg mt-1">
                      <span className="text-white text-sm">🧠</span>
                    </div>
                    <div>
                      <h4 className="text-lg font-semibold text-white mb-2">Machine Learning</h4>
                      <p className="text-gray-300 text-sm leading-relaxed">
                        Developing intelligent systems using deep learning frameworks for computer vision, NLP, and predictive modeling
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="bg-green-600 p-2 rounded-lg mt-1">
                      <span className="text-white text-sm">🎯</span>
                    </div>
                    <div>
                      <h4 className="text-lg font-semibold text-white mb-2">Problem Solving</h4>
                      <p className="text-gray-300 text-sm leading-relaxed">
                        Analyzing complex problems and implementing efficient solutions with clean, maintainable code
                      </p>
                    </div>
                  </div>
                </div>

                {/* CTA Button */}
                <div className="mt-8">
                  <Link href="/projects">
                    <button className="cyber-button-super primary-btn-super group">
                      <span className="btn-text">VIEW MY WORK</span>
                      <ExternalLink className="btn-icon" size={18} />
                      <div className="btn-particles-super" />
                    </button>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Scanning & Visual Effects */}
      <div className="scanning-effects">
        <div className="scan-line-horizontal-super" />
        <div className="scan-line-vertical-super" />
        {!isMobile && <div className="scan-line-diagonal" />}
      </div>

      <div className="corner-decorations">
        <div className="corner-decoration-super top-left" />
        <div className="corner-decoration-super top-right" />
        <div className="corner-decoration-super bottom-left" />
        <div className="corner-decoration-super bottom-right" />
      </div>

      {!isMobile && (
        <div className="attention-grabbers">
          <div className="attention-grabber attention-1" />
          <div className="attention-grabber attention-2" />
          <div className="attention-grabber attention-3" />
        </div>
      )}

      {/* Footer */}
      <footer className="z-30 w-full py-4 text-center text-sm text-gray-400 bg-black bg-opacity-60 backdrop-blur-md">
        <p>
          Made with <span className="text-red-500">❤️</span> by{" "}
          <span className="text-cyan-400 font-semibold">B N J S Narayana</span>
        </p>
      </footer>
    </div>
  )
}
