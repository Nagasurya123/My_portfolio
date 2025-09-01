"use client"

import { useEffect } from "react"
import Navbar from "../../components/Navbar"
import CustomCursor from "../../components/CustomCursor"
import { Mail, Phone, MapPin, Github, Linkedin, Twitter, Instagram, ExternalLink } from "lucide-react"

export default function ContactMe() {
  // Scroll to top on page load/refresh
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
  }, [])

  const socialLinks = [
    { icon: Github, href: "https://github.com/Nagasurya07", label: "GitHub", color: "hover:text-cyan-400" },
    { icon: Linkedin, href: "https://www.linkedin.com/in/bassa-nagasurya/", label: "LinkedIn", color: "hover:text-blue-400" },
  ]

  const contactInfo = [
    { icon: Mail, label: "Email", value: "bassanagasurya@gmail.com", href: "bassanagasurya@gmail.com" },
    { icon: Phone, label: "Phone", value: "mobile:+91 9133661525", href: "mobile:+91 9133661525" },
    { icon: MapPin, label: "Location", value: "Gollaprolu, Andhra Pradesh, India", href: "#" },
  ]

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
      <div className="relative z-30 flex-1 px-6 py-20">
        <div className="max-w-6xl mx-auto">
          {/* Header Section */}
          <div className="text-center mb-20">
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white mb-10 cyber-title">
              <span className="glitch-layer bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent animate-pulse" data-text="CONTACT ME">
                CONTACT ME
              </span>
            </h1>
            <div className="relative mb-10">
              <div className="h-3 w-48 bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 mx-auto rounded-full neon-bar-enhanced"></div>
              <div className="absolute inset-0 h-3 w-48 bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 mx-auto rounded-full blur-md opacity-60 animate-pulse"></div>
            </div>
            <p className="text-xl sm:text-2xl text-gray-300 leading-relaxed description-text max-w-4xl mx-auto font-light">
              I am available on almost every social media. You can message me, and I will reply within 
              <span className="text-cyan-400 font-semibold"> 24 hours</span>. I can help
              you with <span className="text-purple-400 font-semibold">ML</span>, 
              <span className="text-pink-400 font-semibold"> AI</span>, 
              <span className="text-cyan-400 font-semibold"> React</span>, 
              <span className="text-purple-400 font-semibold"> Android</span>, 
              <span className="text-pink-400 font-semibold"> Cloud</span> and 
              <span className="text-cyan-400 font-semibold"> Opensource Development</span>.
            </p>
          </div>

          {/* Contact Grid */}
          <div className="grid lg:grid-cols-2 gap-12 mb-16">
            {/* Profile & Social Links */}
            <div className="cyber-card p-8 text-center transform hover:scale-105 transition-all duration-500 group">
              <div className="relative w-40 h-40 mx-auto mb-8">
                <div className="absolute inset-0 rounded-full bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 p-1 animate-pulse">
                  <div className="w-full h-full rounded-full overflow-hidden bg-black p-1">
                    <img
                      src="/main.png"
                      alt="B N J S Narayana"
                      className="w-full h-full object-cover rounded-full hover:scale-110 transition-transform duration-300 cursor-pointer"
                    />
                  </div>
                </div>
                <div className="absolute -inset-2 rounded-full bg-gradient-to-r from-cyan-400/20 to-purple-500/20 blur-md animate-pulse"></div>
              </div>
              
              <h2 className="text-3xl font-bold text-white mb-2 cyber-text bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
                B N J S Narayana
              </h2>
              <p className="text-gray-300 mb-8 text-lg font-medium">Full Stack Developer & AI Enthusiast</p>

              {/* Social Links */}
              <div className="flex justify-center space-x-6 mb-8">
                {socialLinks.map((social, index) => (
                  <a
                    key={index}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`group relative p-4 bg-gray-800/80 backdrop-blur-sm rounded-xl border border-gray-700 transition-all duration-300 hover:border-cyan-400 hover:shadow-xl hover:shadow-cyan-400/30 hover:-translate-y-2 cursor-pointer ${social.color}`}
                    aria-label={social.label}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.boxShadow = '0 0 30px rgba(6, 182, 212, 0.5)'
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.boxShadow = ''
                    }}
                  >
                    <social.icon className="w-7 h-7 group-hover:scale-125 group-hover:rotate-12 transition-transform duration-300" />
                    <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-cyan-400/10 to-purple-400/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    <div className="absolute -inset-1 rounded-xl bg-gradient-to-r from-cyan-400/20 to-purple-400/20 blur opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  </a>
                ))}
              </div>

              <a 
                href="https://drive.google.com/file/d/1zPn_LlaukI98ax1kQ3Cta30f6xjawNXu/view?usp=drive_link" 
                target="_blank" 
                rel="noopener noreferrer"
                className="group relative inline-flex items-center px-8 py-4 bg-gradient-to-r from-cyan-500 via-purple-500 to-pink-500 text-white font-bold rounded-xl hover:from-cyan-400 hover:via-purple-400 hover:to-pink-400 transition-all duration-300 transform hover:scale-105 hover:shadow-2xl hover:shadow-purple-500/30 no-underline cursor-pointer overflow-hidden"
                onMouseEnter={(e) => {
                  e.currentTarget.style.boxShadow = '0 0 50px rgba(168, 85, 247, 0.6)'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.boxShadow = ''
                }}
              >
                <span className="relative z-10">See My Resume</span>
                <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-cyan-600 via-purple-600 to-pink-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="absolute inset-0 rounded-xl bg-white/10 opacity-0 group-hover:opacity-20 animate-pulse"></div>
                <ExternalLink className="ml-2 w-5 h-5 group-hover:rotate-12 group-hover:scale-110 transition-transform duration-300" />
              </a>
            </div>

            {/* Contact Information */}
            <div className="cyber-card p-8 transform hover:scale-105 transition-all duration-500">
              <h3 className="text-3xl font-bold text-white mb-8 cyber-text bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
                Get In Touch
              </h3>
              <div className="space-y-6">
                {contactInfo.map((info, index) => (
                  <a
                    key={index}
                    href={info.href === "#" ? undefined : `mailto:${info.href}`}
                    className="group flex items-center space-x-6 p-6 bg-gray-800/60 backdrop-blur-sm rounded-xl border border-gray-700 hover:border-cyan-400 transition-all duration-300 hover:shadow-xl hover:shadow-cyan-400/20 hover:-translate-y-1 cursor-pointer relative overflow-hidden"
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = 'translateY(-4px) scale(1.02)'
                      e.currentTarget.style.boxShadow = '0 0 25px rgba(6, 182, 212, 0.3)'
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = ''
                      e.currentTarget.style.boxShadow = ''
                    }}
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-cyan-400/5 to-purple-400/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    <div className="relative p-3 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-xl group-hover:from-cyan-400 group-hover:to-purple-400 transition-all duration-300">
                      <info.icon className="w-6 h-6 text-white group-hover:scale-110 transition-transform duration-300" />
                      <div className="absolute inset-0 rounded-xl bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    </div>
                    <div className="flex-1">
                      <p className="text-cyan-400 text-sm font-semibold uppercase tracking-wider">{info.label}</p>
                      <p className="text-white font-medium text-lg group-hover:text-cyan-300 transition-colors duration-300">
                        {info.value}
                      </p>
                    </div>
                    <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <ExternalLink className="w-5 h-5 text-cyan-400" />
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Additional Sections */}
          <div className="grid md:grid-cols-2 gap-8">
            {/* Blogs Section */}
            <a 
              href="https://www.geeksforgeeks.org/user/badcaptaiz412/contributions/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="group cyber-card p-8 text-center block hover:scale-105 transition-all duration-500 no-underline relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 via-purple-500/10 to-pink-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="relative z-10">
                <div className="w-20 h-20 mx-auto mb-6 bg-gradient-to-r from-cyan-500 via-purple-500 to-pink-500 rounded-2xl flex items-center justify-center group-hover:rotate-12 transition-transform duration-300 shadow-xl shadow-purple-500/30">
                  <ExternalLink className="w-10 h-10 text-white group-hover:scale-110 transition-transform duration-300" />
                </div>
                <h3 className="text-3xl font-bold text-white mb-6 cyber-text bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
                  Blogs
                </h3>
                <p className="text-gray-300 mb-6 leading-relaxed group-hover:text-gray-200 transition-colors duration-300">
                  I like to document some of my experiences in professional career journey as well as some technical
                  knowledge sharing.
                </p>
                <div className="inline-flex items-center text-cyan-400 font-semibold group-hover:text-cyan-300 transition-colors duration-300">
                  Read My Articles
                  <ExternalLink className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
                </div>
              </div>
            </a>

            {/* Address Section */}
            <div className="group cyber-card p-8 text-center hover:scale-105 transition-all duration-500 relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-green-500/10 via-blue-500/10 to-teal-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="relative z-10">
                <div className="w-20 h-20 mx-auto mb-6 bg-gradient-to-r from-green-500 via-blue-500 to-teal-500 rounded-2xl flex items-center justify-center group-hover:rotate-12 transition-transform duration-300 shadow-xl shadow-blue-500/30">
                  <MapPin className="w-10 h-10 text-white group-hover:scale-110 transition-transform duration-300" />
                </div>
                <h3 className="text-3xl font-bold text-white mb-6 cyber-text bg-gradient-to-r from-green-400 to-blue-400 bg-clip-text text-transparent">
                  Address
                </h3>
                <p className="text-gray-300 mb-6 text-lg leading-relaxed group-hover:text-gray-200 transition-colors duration-300">
                  Gollaprolu, Andhra Pradesh, India
                </p>
                <div className="inline-flex items-center text-green-400 font-semibold">
                  <MapPin className="mr-2 w-4 h-4" />
                  Available for Remote Work
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
