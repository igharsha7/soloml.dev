"use client"

import { useState, useEffect } from "react"
import { ArrowUp } from "lucide-react"
import { cn } from "@/lib/utils"

export function ScrollExtras() {
  const [scrollProgress, setScrollProgress] = useState(0)
  const [showBackToTop, setShowBackToTop] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY
      const windowHeight = window.innerHeight
      
      // Get all possible height values and use the maximum
      const heights = [
        document.body.scrollHeight,
        document.body.offsetHeight,
        document.documentElement.scrollHeight,
        document.documentElement.offsetHeight,
        document.documentElement.clientHeight
      ]
      const pageHeight = Math.max(...heights)
      
      // Maximum scroll position possible
      const maxScroll = pageHeight - windowHeight
      
      // Calculate progress
      let finalProgress = 0
      if (maxScroll > 0) {
        finalProgress = (scrollTop / maxScroll) * 100
        finalProgress = Math.min(100, Math.max(0, finalProgress))
      }
      
      setScrollProgress(finalProgress)
      
      // Show button when user scrolls down
      setShowBackToTop(scrollTop > 100)
    }

    // Set initial state after DOM is ready
    const timer = setTimeout(handleScroll, 200)

    window.addEventListener("scroll", handleScroll, { passive: true })
    window.addEventListener("resize", handleScroll, { passive: true })
    
    // Also recalculate on load in case images/content change the height
    window.addEventListener("load", handleScroll)
    
    return () => {
      clearTimeout(timer)
      window.removeEventListener("scroll", handleScroll)
      window.removeEventListener("resize", handleScroll)
      window.removeEventListener("load", handleScroll)
    }
  }, [])

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  // Use a circle for reliable stroke animation
  const size = 48
  const strokeWidth = 3
  const radius = (size - strokeWidth) / 2
  const circumference = 2 * Math.PI * radius
  // Calculate offset - when progress is 0, offset equals circumference (fully hidden)
  // When progress is 100, offset is 0 (fully visible)
  const strokeDashoffset = circumference * (1 - scrollProgress / 100)

  return (
    <button
      onClick={scrollToTop}
      className={cn(
        "fixed bottom-8 right-8 z-[9999] flex h-12 w-12 items-center justify-center rounded-full bg-card backdrop-blur-sm transition-all duration-500 hover:bg-card active:scale-95 shadow-2xl",
        showBackToTop 
          ? "opacity-100 translate-y-0 pointer-events-auto" 
          : "opacity-0 translate-y-4 pointer-events-none"
      )}
      aria-label="Back to top"
    >
      {/* Progress border using SVG circle */}
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none"
        style={{ transform: "rotate(-90deg)" }}
        viewBox={`0 0 ${size} ${size}`}
      >
        {/* Background circle (border) */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="var(--border)"
          strokeWidth={strokeWidth}
        />
        {/* Progress circle */}
        {scrollProgress > 0 && (
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke="var(--primary)"
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            style={{
              strokeDasharray: circumference,
              strokeDashoffset: strokeDashoffset,
              transition: "stroke-dashoffset 0.15s ease-out",
            }}
          />
        )}
      </svg>

      {/* Arrow icon - pointer-events-none so cursor can be on top */}
      <ArrowUp 
        className="h-6 w-6 text-primary pointer-events-none" 
        strokeWidth={3}
        fill="none"
      />
    </button>
  )
}
