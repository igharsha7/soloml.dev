"use client"

import { useEffect, useState, useCallback } from "react"

export function CustomCursor() {
  const [position, setPosition] = useState({ x: 0, y: 0 })
  const [isVisible, setIsVisible] = useState(false)
  const [isHovering, setIsHovering] = useState(false)
  const [isClicking, setIsClicking] = useState(false)

  const handleMouseMove = useCallback((e: MouseEvent) => {
    requestAnimationFrame(() => {
      setPosition({ x: e.clientX, y: e.clientY })
    })
    setIsVisible(true)
  }, [])

  const handleMouseDown = useCallback(() => {
    setIsClicking(true)
  }, [])

  const handleMouseUp = useCallback(() => {
    setIsClicking(false)
  }, [])

  useEffect(() => {
    const handleMouseLeave = () => {
      setIsVisible(false)
    }

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement
      const isInteractive = target.closest(
        'a, button, [role="button"], input, textarea, select, [data-cursor-hover]'
      )
      setIsHovering(!!isInteractive)
    }

    // Hide default cursor
    document.body.style.cursor = "none"

    window.addEventListener("mousemove", handleMouseMove, { passive: true })
    window.addEventListener("mousedown", handleMouseDown)
    window.addEventListener("mouseup", handleMouseUp)
    document.body.addEventListener("mouseleave", handleMouseLeave)
    document.addEventListener("mouseover", handleMouseOver, { passive: true })

    return () => {
      document.body.style.cursor = ""
      window.removeEventListener("mousemove", handleMouseMove)
      window.removeEventListener("mousedown", handleMouseDown)
      window.removeEventListener("mouseup", handleMouseUp)
      document.body.removeEventListener("mouseleave", handleMouseLeave)
      document.removeEventListener("mouseover", handleMouseOver)
    }
  }, [handleMouseMove, handleMouseDown, handleMouseUp])

  return (
    <>
      {/* Main cursor */}
      <div
        className="custom-cursor hidden lg:block pointer-events-none fixed z-[10000]"
        style={{
          left: position.x,
          top: position.y,
          transform: "translate(-50%, -50%)",
          opacity: isVisible ? 1 : 0,
          transition: "opacity 0.15s ease, transform 0.1s ease",
        }}
      >
        {/* Outer ring - expands on hover */}
        <div
          className="absolute inset-0 rounded-full border-2"
          style={{
            width: isHovering ? "48px" : "32px",
            height: isHovering ? "48px" : "32px",
            transform: "translate(-50%, -50%)",
            left: "50%",
            top: "50%",
            transition: "width 0.3s cubic-bezier(0.4, 0, 0.2, 1), height 0.3s cubic-bezier(0.4, 0, 0.2, 1), border-color 0.3s ease",
            borderColor: isHovering ? "var(--primary)" : "var(--primary) / 0.3",
            backgroundColor: "var(--background) / 0.1",
            backdropFilter: "blur(4px)",
            WebkitBackdropFilter: "blur(4px)",
          }}
        />
        
        {/* Main ">" cursor - always visible in center */}
        <div
          className="absolute font-mono text-primary font-bold pointer-events-none"
          style={{
            left: "50%",
            top: "50%",
            transform: "translate(-50%, -50%)",
            fontSize: isClicking ? "14px" : isHovering ? "16px" : "14px",
            transition: "font-size 0.2s ease, transform 0.2s ease",
            textShadow: "0 0 8px var(--primary), 0 0 16px var(--primary) / 0.5, 0 0 24px var(--background) / 0.8",
            filter: "drop-shadow(0 0 2px var(--background))",
          }}
        >
          {">"}
        </div>

        {/* Terminal-style accent at top edge of circle on hover */}
        {isHovering && (
          <div
            className="absolute font-mono text-primary text-xs pointer-events-none"
            style={{
              left: "50%",
              top: "0%",
              transform: "translate(-50%, -50%)",
              opacity: 1,
              animation: "blink 1s step-end infinite",
              whiteSpace: "nowrap",
              textShadow: "0 0 4px var(--primary), 0 0 8px var(--background) / 0.8",
            }}
          >
            {">"}
          </div>
        )}
      </div>

      {/* Cursor trail effect - optional smooth trail */}
      <div
        className="custom-cursor-trail hidden lg:block pointer-events-none fixed z-[9999] rounded-full"
        style={{
          left: position.x,
          top: position.y,
          transform: "translate(-50%, -50%)",
          width: "12px",
          height: "12px",
          background: "radial-gradient(circle, var(--primary) 0%, transparent 70%)",
          opacity: isVisible ? (isHovering ? 0.3 : 0.15) : 0,
          transition: "opacity 0.3s ease, transform 0.1s ease",
          filter: "blur(2px)",
        }}
      />
    </>
  )
}
