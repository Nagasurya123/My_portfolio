"use client"

import { useEffect, useState } from "react"

export default function CustomCursor() {
  const [cursorPosition, setCursorPosition] = useState({ x: 0, y: 0 })
  const [isHovering, setIsHovering] = useState(false)
  const [isMobile, setIsMobile] = useState(false)
  const [isClient, setIsClient] = useState(false)

  useEffect(() => {
    // Set client-side flag
    setIsClient(true)
    
    // Check if device is mobile
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768)
    }

    checkMobile()
    window.addEventListener("resize", checkMobile)

    // Custom cursor tracking
    const updateCursor = (e: MouseEvent) => {
      if (!isMobile) {
        setCursorPosition({ x: e.clientX, y: e.clientY })
      }
    }

    const handleMouseEnter = () => setIsHovering(true)
    const handleMouseLeave = () => setIsHovering(false)

    if (!isMobile) {
      window.addEventListener('mousemove', updateCursor)
      
      // Add hover effects to interactive elements
      const interactiveElements = document.querySelectorAll('a, button, .cyber-card, .cyber-button, .cyber-button-super, [role="button"]')
      interactiveElements.forEach(el => {
        el.addEventListener('mouseenter', handleMouseEnter)
        el.addEventListener('mouseleave', handleMouseLeave)
      })

      return () => {
        window.removeEventListener('mousemove', updateCursor)
        window.removeEventListener("resize", checkMobile)
        interactiveElements.forEach(el => {
          el.removeEventListener('mouseenter', handleMouseEnter)
          el.removeEventListener('mouseleave', handleMouseLeave)
        })
      }
    }

    return () => {
      window.removeEventListener("resize", checkMobile)
    }
  }, [isMobile])

  // Don't render cursor on mobile devices or during SSR
  if (isMobile || !isClient) return null

  return (
    <>
      {/* Custom Cursor */}
      <div 
        className="fixed pointer-events-none z-50 mix-blend-difference"
        style={{
          left: cursorPosition.x,
          top: cursorPosition.y,
          transform: 'translate(-50%, -50%)'
        }}
      >
        <div className={`w-6 h-6 border-2 border-cyan-400 rounded-full transition-all duration-200 ${
          isHovering ? 'scale-150 border-purple-400' : 'scale-100'
        }`}>
          <div className={`w-2 h-2 bg-cyan-400 rounded-full absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 transition-all duration-200 ${
            isHovering ? 'bg-purple-400 scale-150' : 'scale-100'
          }`}></div>
        </div>
        {isHovering && (
          <div className="absolute -inset-2 rounded-full bg-gradient-to-r from-cyan-400/20 to-purple-400/20 blur-md animate-pulse"></div>
        )}
      </div>

      {/* Floating cursor trail effect */}
      <div 
        className="fixed pointer-events-none z-40"
        style={{
          left: cursorPosition.x,
          top: cursorPosition.y,
          transform: 'translate(-50%, -50%)'
        }}
      >
        <div className="w-8 h-8 border border-cyan-400/30 rounded-full animate-ping"></div>
      </div>

      {/* Floating particles on cursor movement */}
      <div 
        className="fixed pointer-events-none z-30"
        style={{
          left: cursorPosition.x,
          top: cursorPosition.y,
          transform: 'translate(-50%, -50%)'
        }}
      >
        {[...Array(3)].map((_, i) => (
          <div
            key={i}
            className={`absolute w-1 h-1 bg-gradient-to-r from-cyan-400 to-purple-400 rounded-full animate-pulse`}
            style={{
              left: `${Math.sin((i * 2) + (cursorPosition.x * 0.01)) * 20}px`,
              top: `${Math.cos((i * 2) + (cursorPosition.y * 0.01)) * 20}px`,
              animationDelay: `${i * 100}ms`
            }}
          ></div>
        ))}
      </div>

      {/* Cursor glow effect */}
      <div 
        className="fixed pointer-events-none z-10 opacity-30"
        style={{
          left: cursorPosition.x,
          top: cursorPosition.y,
          transform: 'translate(-50%, -50%)'
        }}
      >
        <div className={`w-96 h-96 bg-gradient-radial from-cyan-400/20 via-purple-400/10 to-transparent rounded-full transition-all duration-500 ${
          isHovering ? 'scale-150' : 'scale-100'
        }`}></div>
      </div>
    </>
  )
}
