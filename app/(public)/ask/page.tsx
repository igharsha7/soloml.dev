"use client"

import { Terminal } from "@/components/terminal"
import { Header } from "@/components/header"
import { DraggableWindow, WindowManager, Dock } from "@/components/draggable-window"

export default function AskPage() {
  return (
    <div className="h-screen overflow-hidden">
      <Header />
      <main className="h-full bg-background">
        {/* Desktop background with subtle grid */}
        <div className="fixed inset-0 bg-gradient-to-br from-background via-background to-primary/5">
          <div 
            className="absolute inset-0 opacity-[0.02]"
            style={{
              backgroundImage: `
                linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
                linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)
              `,
              backgroundSize: '50px 50px'
            }}
          />
        </div>

        {/* Desktop hint */}
        <div className="fixed top-24 left-1/2 -translate-x-1/2 text-center z-10 pointer-events-none">
          <p className="text-muted-foreground/50 text-sm font-mono">
            Drag windows to move • Click dock to spawn new terminals
          </p>
        </div>

        <WindowManager>
          {({ windows, createWindow, closeWindow, focusWindow }) => (
            <>
              {windows.map((win, index) => (
                <DraggableWindow
                  key={win.id}
                  id={win.id}
                  title={`visitor@soloml ~ terminal ${index + 1}`}
                  initialPosition={win.position}
                  onClose={closeWindow}
                  onFocus={focusWindow}
                  zIndex={win.zIndex}
                  isActive={win.zIndex === Math.max(...windows.map(w => w.zIndex))}
                >
                  <TerminalInstance />
                </DraggableWindow>
              ))}
              <Dock onNewTerminal={createWindow} windowCount={windows.length} />
            </>
          )}
        </WindowManager>
      </main>
    </div>
  )
}

// Separate terminal instance to maintain independent state
function TerminalInstance() {
  return <Terminal hideHeader />
}
