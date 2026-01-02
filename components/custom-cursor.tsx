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

  // Pixel arrow cursor - each "pixel" is 2x2 actual pixels
  const cursorSize = isHovering ? 28 : 24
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
          width={cursorSize}
          height={cursorSize * 1.4}
          viewBox="0 0 30 42"
          style={{
            filter: isHovering 
              ? "drop-shadow(0 0 4px rgba(220, 38, 38, 0.6))" 
              : "drop-shadow(0 1px 2px rgba(0,0,0,0.3))",
            transition: "filter 0.2s ease, width 0.2s ease, height 0.2s ease",
            imageRendering: "pixelated",
          }}
        >
          {/* Black outer outline */}
          <rect x="0" y="0" width="2" height="2" fill="black" />
          <rect x="0" y="2" width="2" height="2" fill="black" />
          <rect x="0" y="4" width="2" height="2" fill="black" />
          <rect x="0" y="6" width="2" height="2" fill="black" />
          <rect x="0" y="8" width="2" height="2" fill="black" />
          <rect x="0" y="10" width="2" height="2" fill="black" />
          <rect x="0" y="12" width="2" height="2" fill="black" />
          <rect x="0" y="14" width="2" height="2" fill="black" />
          <rect x="0" y="16" width="2" height="2" fill="black" />
          <rect x="0" y="18" width="2" height="2" fill="black" />
          <rect x="0" y="20" width="2" height="2" fill="black" />
          <rect x="0" y="22" width="2" height="2" fill="black" />
          <rect x="0" y="24" width="2" height="2" fill="black" />
          <rect x="0" y="26" width="2" height="2" fill="black" />
          <rect x="0" y="28" width="2" height="2" fill="black" />
          <rect x="0" y="30" width="2" height="2" fill="black" />
          <rect x="0" y="32" width="2" height="2" fill="black" />
          <rect x="0" y="34" width="2" height="2" fill="black" />
          <rect x="0" y="36" width="2" height="2" fill="black" />
          <rect x="0" y="38" width="2" height="2" fill="black" />
          <rect x="0" y="40" width="2" height="2" fill="black" />
          <rect x="2" y="2" width="2" height="2" fill="black" />
          <rect x="2" y="38" width="2" height="2" fill="black" />
          <rect x="4" y="4" width="2" height="2" fill="black" />
          <rect x="4" y="36" width="2" height="2" fill="black" />
          <rect x="6" y="6" width="2" height="2" fill="black" />
          <rect x="6" y="34" width="2" height="2" fill="black" />
          <rect x="8" y="8" width="2" height="2" fill="black" />
          <rect x="8" y="32" width="2" height="2" fill="black" />
          <rect x="10" y="10" width="2" height="2" fill="black" />
          <rect x="10" y="30" width="2" height="2" fill="black" />
          <rect x="12" y="12" width="2" height="2" fill="black" />
          <rect x="12" y="28" width="2" height="2" fill="black" />
          <rect x="14" y="14" width="2" height="2" fill="black" />
          <rect x="14" y="28" width="2" height="2" fill="black" />
          <rect x="16" y="16" width="2" height="2" fill="black" />
          <rect x="16" y="28" width="2" height="2" fill="black" />
          <rect x="18" y="18" width="2" height="2" fill="black" />
          <rect x="18" y="28" width="2" height="2" fill="black" />
          <rect x="20" y="20" width="2" height="2" fill="black" />
          <rect x="20" y="28" width="2" height="2" fill="black" />
          <rect x="22" y="22" width="2" height="2" fill="black" />
          <rect x="22" y="28" width="2" height="2" fill="black" />
          <rect x="24" y="24" width="2" height="2" fill="black" />
          <rect x="24" y="28" width="2" height="2" fill="black" />
          <rect x="26" y="26" width="2" height="2" fill="black" />
          <rect x="26" y="28" width="2" height="2" fill="black" />
          <rect x="28" y="28" width="2" height="2" fill="black" />
          
          {/* Red inner outline */}
          <rect x="2" y="4" width="2" height="2" fill="#dc2626" />
          <rect x="2" y="6" width="2" height="2" fill="#dc2626" />
          <rect x="2" y="8" width="2" height="2" fill="#dc2626" />
          <rect x="2" y="10" width="2" height="2" fill="#dc2626" />
          <rect x="2" y="12" width="2" height="2" fill="#dc2626" />
          <rect x="2" y="14" width="2" height="2" fill="#dc2626" />
          <rect x="2" y="16" width="2" height="2" fill="#dc2626" />
          <rect x="2" y="18" width="2" height="2" fill="#dc2626" />
          <rect x="2" y="20" width="2" height="2" fill="#dc2626" />
          <rect x="2" y="22" width="2" height="2" fill="#dc2626" />
          <rect x="2" y="24" width="2" height="2" fill="#dc2626" />
          <rect x="2" y="26" width="2" height="2" fill="#dc2626" />
          <rect x="2" y="28" width="2" height="2" fill="#dc2626" />
          <rect x="2" y="30" width="2" height="2" fill="#dc2626" />
          <rect x="2" y="32" width="2" height="2" fill="#dc2626" />
          <rect x="2" y="34" width="2" height="2" fill="#dc2626" />
          <rect x="2" y="36" width="2" height="2" fill="#dc2626" />
          <rect x="4" y="6" width="2" height="2" fill="#dc2626" />
          <rect x="4" y="34" width="2" height="2" fill="#dc2626" />
          <rect x="6" y="8" width="2" height="2" fill="#dc2626" />
          <rect x="6" y="32" width="2" height="2" fill="#dc2626" />
          <rect x="8" y="10" width="2" height="2" fill="#dc2626" />
          <rect x="8" y="30" width="2" height="2" fill="#dc2626" />
          <rect x="10" y="12" width="2" height="2" fill="#dc2626" />
          <rect x="10" y="28" width="2" height="2" fill="#dc2626" />
          <rect x="12" y="14" width="2" height="2" fill="#dc2626" />
          <rect x="12" y="26" width="2" height="2" fill="#dc2626" />
          <rect x="14" y="16" width="2" height="2" fill="#dc2626" />
          <rect x="14" y="26" width="2" height="2" fill="#dc2626" />
          <rect x="16" y="18" width="2" height="2" fill="#dc2626" />
          <rect x="16" y="26" width="2" height="2" fill="#dc2626" />
          <rect x="18" y="20" width="2" height="2" fill="#dc2626" />
          <rect x="18" y="26" width="2" height="2" fill="#dc2626" />
          <rect x="20" y="22" width="2" height="2" fill="#dc2626" />
          <rect x="20" y="26" width="2" height="2" fill="#dc2626" />
          <rect x="22" y="24" width="2" height="2" fill="#dc2626" />
          <rect x="22" y="26" width="2" height="2" fill="#dc2626" />
          <rect x="24" y="26" width="2" height="2" fill="#dc2626" />
          
          {/* White fill */}
          <rect x="4" y="8" width="2" height="2" fill="white" />
          <rect x="4" y="10" width="2" height="2" fill="white" />
          <rect x="4" y="12" width="2" height="2" fill="white" />
          <rect x="4" y="14" width="2" height="2" fill="white" />
          <rect x="4" y="16" width="2" height="2" fill="white" />
          <rect x="4" y="18" width="2" height="2" fill="white" />
          <rect x="4" y="20" width="2" height="2" fill="white" />
          <rect x="4" y="22" width="2" height="2" fill="white" />
          <rect x="4" y="24" width="2" height="2" fill="white" />
          <rect x="4" y="26" width="2" height="2" fill="white" />
          <rect x="4" y="28" width="2" height="2" fill="white" />
          <rect x="4" y="30" width="2" height="2" fill="white" />
          <rect x="4" y="32" width="2" height="2" fill="white" />
          <rect x="6" y="10" width="2" height="2" fill="white" />
          <rect x="6" y="12" width="2" height="2" fill="white" />
          <rect x="6" y="14" width="2" height="2" fill="white" />
          <rect x="6" y="16" width="2" height="2" fill="white" />
          <rect x="6" y="18" width="2" height="2" fill="white" />
          <rect x="6" y="20" width="2" height="2" fill="white" />
          <rect x="6" y="22" width="2" height="2" fill="white" />
          <rect x="6" y="24" width="2" height="2" fill="white" />
          <rect x="6" y="26" width="2" height="2" fill="white" />
          <rect x="6" y="28" width="2" height="2" fill="white" />
          <rect x="6" y="30" width="2" height="2" fill="white" />
          <rect x="8" y="12" width="2" height="2" fill="white" />
          <rect x="8" y="14" width="2" height="2" fill="white" />
          <rect x="8" y="16" width="2" height="2" fill="white" />
          <rect x="8" y="18" width="2" height="2" fill="white" />
          <rect x="8" y="20" width="2" height="2" fill="white" />
          <rect x="8" y="22" width="2" height="2" fill="white" />
          <rect x="8" y="24" width="2" height="2" fill="white" />
          <rect x="8" y="26" width="2" height="2" fill="white" />
          <rect x="8" y="28" width="2" height="2" fill="white" />
          <rect x="10" y="14" width="2" height="2" fill="white" />
          <rect x="10" y="16" width="2" height="2" fill="white" />
          <rect x="10" y="18" width="2" height="2" fill="white" />
          <rect x="10" y="20" width="2" height="2" fill="white" />
          <rect x="10" y="22" width="2" height="2" fill="white" />
          <rect x="10" y="24" width="2" height="2" fill="white" />
          <rect x="10" y="26" width="2" height="2" fill="white" />
          <rect x="12" y="16" width="2" height="2" fill="white" />
          <rect x="12" y="18" width="2" height="2" fill="white" />
          <rect x="12" y="20" width="2" height="2" fill="white" />
          <rect x="12" y="22" width="2" height="2" fill="white" />
          <rect x="12" y="24" width="2" height="2" fill="white" />
          <rect x="14" y="18" width="2" height="2" fill="white" />
          <rect x="14" y="20" width="2" height="2" fill="white" />
          <rect x="14" y="22" width="2" height="2" fill="white" />
          <rect x="14" y="24" width="2" height="2" fill="white" />
          <rect x="16" y="20" width="2" height="2" fill="white" />
          <rect x="16" y="22" width="2" height="2" fill="white" />
          <rect x="16" y="24" width="2" height="2" fill="white" />
          <rect x="18" y="22" width="2" height="2" fill="white" />
          <rect x="18" y="24" width="2" height="2" fill="white" />
          <rect x="20" y="24" width="2" height="2" fill="white" />
        </svg>
        
        {/* Hover indicator - small pixel dot */}
        {isHovering && (
          <div
            className="absolute"
            style={{
              right: "-4px",
              top: "8px",
              width: "6px",
              height: "6px",
              background: "#dc2626",
              animation: "pulse 0.5s ease-in-out infinite",
              imageRendering: "pixelated",
            }}
          />
        )}
      </div>
    </>
  )
}
