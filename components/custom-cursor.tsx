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

  const cursorWidth = isHovering ? 20 : 16
  const cursorHeight = cursorWidth * 1.4
  const scale = isClicking ? 0.9 : 1

  return (
    <>
      {/* Pixel Arrow Cursor */}
      <div
        className="hidden lg:block pointer-events-none fixed z-[10000]"
        style={{
          left: position.x,
          top: position.y,
          opacity: isVisible ? 1 : 0,
          transition: "opacity 0.15s ease, transform 0.1s ease",
          transform: `scale(${scale})`,
        }}
      >
        <svg
          width={cursorWidth}
          height={cursorHeight}
          viewBox="0 0 15 21"
          xmlns="http://www.w3.org/2000/svg"
          style={{
            shapeRendering: "crispEdges",
            filter: isHovering
              ? "drop-shadow(0 0 4px rgba(220, 38, 38, 0.6))"
              : "drop-shadow(0 1px 2px rgba(0,0,0,0.3))",
            transition: "filter 0.2s ease, width 0.2s ease, height 0.2s ease",
          }}
        >
          {/* Black outline */}
          <path fill="#000000" d="
            M0,0 h1 v21 h-1 z 
            M1,1 h1 v1 h-1 z 
            M2,2 h1 v1 h-1 z 
            M3,3 h1 v1 h-1 z 
            M4,4 h1 v1 h-1 z 
            M5,5 h1 v1 h-1 z 
            M6,6 h1 v1 h-1 z 
            M7,7 h1 v1 h-1 z 
            M8,8 h1 v1 h-1 z 
            M9,9 h1 v1 h-1 z 
            M10,10 h1 v1 h-1 z 
            M11,11 h1 v1 h-1 z 
            M12,12 h1 v1 h-1 z 
            M13,13 h1 v1 h-1 z 
            M14,14 h1 v1 h-1 z 
            M1,19 h1 v1 h-1 z 
            M2,18 h1 v1 h-1 z 
            M3,17 h1 v1 h-1 z 
            M4,16 h1 v1 h-1 z 
            M5,15 h1 v1 h-1 z 
            M6,14 h9 v1 h-9 z"
          />

          {/* Red inner outline */}
          <path fill="#dc2626" d="
            M1,2 h1 v17 h-1 z 
            M2,3 h1 v1 h-1 z 
            M3,4 h1 v1 h-1 z 
            M4,5 h1 v1 h-1 z 
            M5,6 h1 v1 h-1 z 
            M6,7 h1 v1 h-1 z 
            M7,8 h1 v1 h-1 z 
            M8,9 h1 v1 h-1 z 
            M9,10 h1 v1 h-1 z 
            M10,11 h1 v1 h-1 z 
            M11,12 h1 v1 h-1 z 
            M12,13 h1 v1 h-1 z 
            M2,17 h1 v1 h-1 z 
            M3,16 h1 v1 h-1 z 
            M4,15 h1 v1 h-1 z 
            M5,14 h1 v1 h-1 z 
            M6,13 h7 v1 h-7 z"
          />

          {/* White fill */}
          <path fill="#FFFFFF" d="
            M2,4 h1 v13 h-1 z 
            M3,5 h1 v11 h-1 z 
            M4,6 h1 v9 h-1 z 
            M5,7 h1 v7 h-1 z 
            M6,8 h1 v5 h-1 z 
            M7,9 h1 v4 h-1 z 
            M8,10 h1 v3 h-1 z 
            M9,11 h1 v2 h-1 z 
            M10,12 h1 v1 h-1 z"
          />
        </svg>
      </div>
    </>
  )
}
