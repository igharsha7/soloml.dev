"use client"

import { useEffect, useState, useCallback, useRef } from "react"

export function CursorGlow() {
  const [position, setPosition] = useState({ x: 0, y: 0 })
  const [isMoving, setIsMoving] = useState(false)
  const [isHovering, setIsHovering] = useState(false)
  const moveTimeoutRef = useRef<NodeJS.Timeout | null>(null)

  const handleMouseMove = useCallback((e: MouseEvent) => {
    requestAnimationFrame(() => {
      setPosition({ x: e.clientX, y: e.clientY })
    })
    
    // Show glow when moving
    setIsMoving(true)
    
    // Clear existing timeout
    if (moveTimeoutRef.current) {
      clearTimeout(moveTimeoutRef.current)
    }
    
    // Fade out glow after mouse stops moving
    moveTimeoutRef.current = setTimeout(() => {
      setIsMoving(false)
    }, 150) // Fade out after 150ms of no movement
  }, [])

  useEffect(() => {
    const handleMouseLeave = () => {
      setIsMoving(false)
    }

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement
      const isInteractive = target.closest('a, button, [role="button"], input, textarea, select')
      setIsHovering(!!isInteractive)
    }

    window.addEventListener("mousemove", handleMouseMove, { passive: true })
    document.body.addEventListener("mouseleave", handleMouseLeave)
    document.addEventListener("mouseover", handleMouseOver, { passive: true })

    return () => {
      window.removeEventListener("mousemove", handleMouseMove)
      document.body.removeEventListener("mouseleave", handleMouseLeave)
      document.removeEventListener("mouseover", handleMouseOver)
      if (moveTimeoutRef.current) {
        clearTimeout(moveTimeoutRef.current)
      }
    }
  }, [handleMouseMove])

  return (
    <>
      <div
        className="cursor-glow hidden lg:block pointer-events-none"
        style={{
          left: position.x,
          top: position.y,
          opacity: isMoving ? 1 : 0,
          width: isHovering ? "500px" : "400px",
          height: isHovering ? "500px" : "400px",
          transition: "opacity 0.3s ease-out, width 0.3s ease, height 0.3s ease",
        }}
      />
      <div
        className="hidden lg:block pointer-events-none fixed w-8 h-8 rounded-full mix-blend-screen"
        style={{
          left: position.x,
          top: position.y,
          transform: "translate(-50%, -50%)",
          background: "radial-gradient(circle, var(--primary) 0%, transparent 70%)",
          opacity: isMoving ? 0.15 : 0,
          transition: "opacity 0.2s ease-out",
          filter: "blur(4px)",
        }}
      />
    </>
  )
}
