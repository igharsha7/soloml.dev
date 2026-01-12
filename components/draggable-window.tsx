"use client"

import { useState, useRef, useCallback, useEffect } from "react"
import { cn } from "@/lib/utils"
import { X, Minus, Square, Plus, Terminal as TerminalIcon } from "lucide-react"

interface Position {
  x: number
  y: number
}

interface Size {
  width: number
  height: number
}

interface WindowProps {
  id: string
  title: string
  children: React.ReactNode
  initialPosition?: Position
  initialSize?: Size
  onClose: (id: string) => void
  onFocus: (id: string) => void
  zIndex: number
  isActive: boolean
}

export function DraggableWindow({
  id,
  title,
  children,
  initialPosition = { x: 50, y: 50 },
  initialSize = { width: 700, height: 500 },
  onClose,
  onFocus,
  zIndex,
  isActive,
}: WindowProps) {
  const [position, setPosition] = useState<Position>(initialPosition)
  const [size, setSize] = useState<Size>(initialSize)
  const [isDragging, setIsDragging] = useState(false)
  const [isResizing, setIsResizing] = useState(false)
  const [isMaximized, setIsMaximized] = useState(false)
  const [isMinimized, setIsMinimized] = useState(false)
  const [preMaximizeState, setPreMaximizeState] = useState<{ position: Position; size: Size } | null>(null)
  
  const windowRef = useRef<HTMLDivElement>(null)
  const dragOffset = useRef<Position>({ x: 0, y: 0 })
  const resizeStart = useRef<{ x: number; y: number; width: number; height: number }>({ x: 0, y: 0, width: 0, height: 0 })

  // Handle dragging
  const handleMouseDown = useCallback((e: React.MouseEvent) => {
    if (isMaximized) return
    onFocus(id)
    setIsDragging(true)
    dragOffset.current = {
      x: e.clientX - position.x,
      y: e.clientY - position.y,
    }
  }, [id, isMaximized, onFocus, position])

  const handleMouseMove = useCallback((e: MouseEvent) => {
    if (isDragging) {
      const newX = Math.max(0, Math.min(e.clientX - dragOffset.current.x, window.innerWidth - 100))
      const newY = Math.max(0, Math.min(e.clientY - dragOffset.current.y, window.innerHeight - 100))
      setPosition({ x: newX, y: newY })
    }
    if (isResizing) {
      const deltaX = e.clientX - resizeStart.current.x
      const deltaY = e.clientY - resizeStart.current.y
      setSize({
        width: Math.max(400, resizeStart.current.width + deltaX),
        height: Math.max(300, resizeStart.current.height + deltaY),
      })
    }
  }, [isDragging, isResizing])

  const handleMouseUp = useCallback(() => {
    setIsDragging(false)
    setIsResizing(false)
  }, [])

  useEffect(() => {
    if (isDragging || isResizing) {
      window.addEventListener("mousemove", handleMouseMove)
      window.addEventListener("mouseup", handleMouseUp)
      return () => {
        window.removeEventListener("mousemove", handleMouseMove)
        window.removeEventListener("mouseup", handleMouseUp)
      }
    }
  }, [isDragging, isResizing, handleMouseMove, handleMouseUp])

  // Handle resize
  const handleResizeStart = useCallback((e: React.MouseEvent) => {
    e.stopPropagation()
    if (isMaximized) return
    setIsResizing(true)
    resizeStart.current = {
      x: e.clientX,
      y: e.clientY,
      width: size.width,
      height: size.height,
    }
  }, [isMaximized, size])

  // Window controls
  const handleMaximize = useCallback(() => {
    if (isMaximized) {
      if (preMaximizeState) {
        setPosition(preMaximizeState.position)
        setSize(preMaximizeState.size)
      }
      setIsMaximized(false)
    } else {
      setPreMaximizeState({ position, size })
      setPosition({ x: 0, y: 64 }) // Account for navbar height
      setSize({ width: window.innerWidth, height: window.innerHeight - 64 - 60 }) // navbar + dock
      setIsMaximized(true)
    }
  }, [isMaximized, position, size, preMaximizeState])

  const handleMinimize = useCallback(() => {
    setIsMinimized(!isMinimized)
  }, [isMinimized])

  if (isMinimized) {
    return (
      <div
        className="fixed bottom-4 left-4 bg-[#1a1a24] border border-border/50 rounded-lg px-4 py-2 cursor-pointer hover:bg-[#252532] transition-colors flex items-center gap-2"
        style={{ zIndex }}
        onClick={() => {
          setIsMinimized(false)
          onFocus(id)
        }}
      >
        <TerminalIcon className="w-4 h-4 text-primary" />
        <span className="text-xs font-mono text-muted-foreground">{title}</span>
      </div>
    )
  }

  return (
    <div
      ref={windowRef}
      className={cn(
        "fixed bg-[#0a0a0f] rounded-lg border overflow-hidden shadow-2xl transition-shadow",
        isActive ? "border-primary/50 shadow-primary/10" : "border-border/30",
        isDragging && "cursor-grabbing select-none"
      )}
      style={{
        left: position.x,
        top: position.y,
        width: isMaximized ? "100%" : size.width,
        height: isMaximized ? "calc(100vh - 60px)" : size.height,
        zIndex,
      }}
      onClick={() => onFocus(id)}
    >
      {/* Title bar */}
      <div
        className={cn(
          "flex items-center justify-between px-4 py-2 cursor-grab",
          isActive ? "bg-[#1a1a24]" : "bg-[#141418]",
          isDragging && "cursor-grabbing"
        )}
        onMouseDown={handleMouseDown}
        onDoubleClick={handleMaximize}
      >
        <div className="flex items-center gap-3">
          {/* Traffic lights */}
          <div className="flex gap-2">
            <button
              onClick={(e) => { e.stopPropagation(); onClose(id) }}
              className="w-3 h-3 rounded-full bg-red-500 hover:bg-red-400 transition-colors group flex items-center justify-center cursor-none"
            >
              <X className="w-2 h-2 text-red-900 opacity-0 group-hover:opacity-100" />
            </button>
            <button
              onClick={(e) => { e.stopPropagation(); handleMinimize() }}
              className="w-3 h-3 rounded-full bg-yellow-500 hover:bg-yellow-400 transition-colors group flex items-center justify-center cursor-none"
            >
              <Minus className="w-2 h-2 text-yellow-900 opacity-0 group-hover:opacity-100" />
            </button>
            <button
              onClick={(e) => { e.stopPropagation(); handleMaximize() }}
              className="w-3 h-3 rounded-full bg-green-500 hover:bg-green-400 transition-colors group flex items-center justify-center cursor-none"
            >
              <Square className="w-1.5 h-1.5 text-green-900 opacity-0 group-hover:opacity-100" />
            </button>
          </div>
          <span className="text-xs font-mono text-muted-foreground">{title}</span>
        </div>
        <TerminalIcon className="w-4 h-4 text-muted-foreground" />
      </div>

      {/* Content */}
      <div className="h-[calc(100%-36px)] overflow-hidden">
        {children}
      </div>

      {/* Resize handle */}
      {!isMaximized && (
        <div
          className="absolute bottom-0 right-0 w-4 h-4 cursor-se-resize"
          onMouseDown={handleResizeStart}
        >
          <svg className="w-4 h-4 text-muted-foreground/30" viewBox="0 0 24 24">
            <path fill="currentColor" d="M22 22H20V20H22V22ZM22 18H20V16H22V18ZM18 22H16V20H18V22ZM22 14H20V12H22V14ZM18 18H16V16H18V18ZM14 22H12V20H14V22Z" />
          </svg>
        </div>
      )}
    </div>
  )
}

interface WindowManagerProps {
  children: (props: { 
    windows: WindowState[]
    createWindow: () => void
    closeWindow: (id: string) => void
    focusWindow: (id: string) => void
  }) => React.ReactNode
}

export interface WindowState {
  id: string
  position: Position
  zIndex: number
}

export function WindowManager({ children }: WindowManagerProps) {
  const [windows, setWindows] = useState<WindowState[]>([
    { id: "terminal-1", position: { x: 100, y: 80 }, zIndex: 1 }
  ])
  const [maxZIndex, setMaxZIndex] = useState(1)

  const createWindow = useCallback(() => {
    // Limit max windows to 5
    if (windows.length >= 5) return
    
    const newId = `terminal-${Date.now()}`
    const offset = (windows.length % 5) * 30
    setMaxZIndex(prev => prev + 1)
    setWindows(prev => [
      ...prev,
      { 
        id: newId, 
        position: { x: 100 + offset, y: 80 + offset }, 
        zIndex: maxZIndex + 1 
      }
    ])
  }, [windows.length, maxZIndex])

  const closeWindow = useCallback((id: string) => {
    setWindows(prev => {
      // Don't close if it's the last window
      if (prev.length <= 1) return prev
      return prev.filter(w => w.id !== id)
    })
  }, [])

  const focusWindow = useCallback((id: string) => {
    setMaxZIndex(prev => prev + 1)
    setWindows(prev => prev.map(w => 
      w.id === id ? { ...w, zIndex: maxZIndex + 1 } : w
    ))
  }, [maxZIndex])

  return (
    <>
      {children({ windows, createWindow, closeWindow, focusWindow })}
    </>
  )
}

// Dock component for spawning new windows
interface DockProps {
  onNewTerminal: () => void
  windowCount: number
}

export function Dock({ onNewTerminal, windowCount }: DockProps) {
  const canAddMore = windowCount < 5
  
  return (
    <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-50">
      <div className="flex items-center gap-2 bg-[#1a1a24]/90 backdrop-blur-xl border border-border/50 rounded-2xl px-4 py-2 shadow-xl">
        <button
          onClick={onNewTerminal}
          disabled={!canAddMore}
          className={cn(
            "relative flex flex-col items-center gap-1 p-2 rounded-xl transition-colors group",
            canAddMore ? "hover:bg-white/5" : "opacity-50 cursor-not-allowed"
          )}
          title={canAddMore ? "New Terminal" : "Maximum 5 windows"}
        >
          <div className="relative">
            <TerminalIcon className={cn(
              "w-8 h-8 text-primary transition-transform",
              canAddMore && "group-hover:scale-110"
            )} />
            {canAddMore && (
              <Plus className="absolute -top-1 -right-1 w-4 h-4 text-green-500 bg-[#1a1a24] rounded-full" />
            )}
          </div>
          <span className="text-[10px] font-mono text-muted-foreground">Terminal</span>
          {windowCount > 0 && (
            <div className="absolute top-0 right-0 w-5 h-5 bg-primary text-primary-foreground text-[10px] font-bold rounded-full flex items-center justify-center">
              {windowCount}
            </div>
          )}
        </button>
      </div>
    </div>
  )
}
