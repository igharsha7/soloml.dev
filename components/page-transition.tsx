"use client"

import { motion, AnimatePresence } from "framer-motion"
import { usePathname } from "next/navigation"
import { useEffect, useState, useCallback, useMemo, useRef } from "react"

// Pool of dynamic statements for each route - randomly selected each transition
const routeMessagePools: Record<string, string[][]> = {
    "/": [
        ["> cd ~/home", "> loading workspace...", "> ready_"],
        ["> init home.tsx", "> compiling...", "> done_"],
        ["> navigating /", "> mounting views...", "> rendered_"],
        ["> return home", "> syncing state...", "> complete_"],
        ["> cd ~", "> loading assets...", "> online_"],
    ],
    "/introduction": [
        ["> load /introduction", "> init RAG...", "> active_"],
        ["> cd ~/ask", "> spinning AI...", "> loaded_"],
        ["> init assistant", "> embeddings...", "> ready_"],
        ["> load intro", "> warming LLM...", "> done_"],
        ["> import { AI }", "> vectorizing...", "> online_"],
    ],
    "/projects": [
        ["> cd ~/projects", "> fetching repos...", "> rendered_"],
        ["> ls -la projects/", "> indexing...", "> loaded_"],
        ["> git fetch --all", "> parsing...", "> ready_"],
        ["> load portfolio", "> mapping...", "> complete_"],
        ["> scan ./work", "> building...", "> mounted_"],
    ],
    "/ask": [
        ["> cd ~/ask", "> init terminal...", "> ready_"],
        ["> load shell.tsx", "> spawning...", "> active_"],
        ["> ./soloML --interactive", "> connecting...", "> online_"],
        ["> exec terminal", "> loading cmds...", "> done_"],
        ["> ssh harsha@soloml", "> handshake...", "> connected_"],
    ],
    "/learning": [
        ["> cd ~/learning", "> fetching log...", "> loaded_"],
        ["> cat learning.json", "> parsing...", "> ready_"],
        ["> tail -f knowledge.log", "> streaming...", "> live_"],
        ["> git log --oneline", "> reading...", "> displayed_"],
        ["> ls ~/brain/*", "> indexing...", "> done_"],
    ],
    default: [
        ["> navigating...", "> loading...", "> ready_"],
        ["> cd target/", "> importing...", "> complete_"],
        ["> route change", "> bundling...", "> done_"],
        ["> loading page", "> hydrating...", "> active_"],
        ["> switching view", "> rendering...", "> mounted_"],
    ],
}

function getRandomMessages(pathname: string): string[] {
    let pool: string[][]

    if (routeMessagePools[pathname]) {
        pool = routeMessagePools[pathname]
    } else {
        let found = false
        for (const route of Object.keys(routeMessagePools)) {
            if (route !== "default" && pathname.startsWith(route)) {
                pool = routeMessagePools[route]
                found = true
                break
            }
        }
        if (!found) {
            pool = routeMessagePools.default
        }
    }

    return pool![Math.floor(Math.random() * pool!.length)]
}

// Terminal typing component with progress callback
function TerminalText({
    messages,
    onComplete,
    onProgress,
}: {
    messages: string[]
    onComplete: () => void
    onProgress: (progress: number) => void
}) {
    const [displayedLines, setDisplayedLines] = useState<string[]>([])
    const [currentLineIndex, setCurrentLineIndex] = useState(0)
    const [currentCharIndex, setCurrentCharIndex] = useState(0)
    const [isComplete, setIsComplete] = useState(false)

    // Calculate total characters for progress
    const totalChars = useMemo(() =>
        messages.reduce((sum, msg) => sum + msg.length, 0),
        [messages]
    )

    // Calculate typed characters for progress
    const typedChars = useMemo(() => {
        let count = 0
        for (let i = 0; i < currentLineIndex; i++) {
            count += messages[i].length
        }
        count += currentCharIndex
        return count
    }, [currentLineIndex, currentCharIndex, messages])

    // Update progress based on typing
    useEffect(() => {
        const progress = totalChars > 0 ? (typedChars / totalChars) * 100 : 0
        onProgress(progress)
    }, [typedChars, totalChars, onProgress])

    useEffect(() => {
        if (currentLineIndex >= messages.length) {
            setIsComplete(true)
            onProgress(100)
            const timer = setTimeout(onComplete, 100)
            return () => clearTimeout(timer)
        }

        const currentMessage = messages[currentLineIndex]

        if (currentCharIndex < currentMessage.length) {
            // Type next character - FASTER: 8-15ms instead of 20-50ms
            const timer = setTimeout(() => {
                setDisplayedLines(prev => {
                    const newLines = [...prev]
                    newLines[currentLineIndex] = currentMessage.slice(0, currentCharIndex + 1)
                    return newLines
                })
                setCurrentCharIndex(prev => prev + 1)
            }, 8 + Math.random() * 7)

            return () => clearTimeout(timer)
        } else {
            // Move to next line - FASTER: 50ms instead of 100ms
            const timer = setTimeout(() => {
                setCurrentLineIndex(prev => prev + 1)
                setCurrentCharIndex(0)
            }, 50)

            return () => clearTimeout(timer)
        }
    }, [currentLineIndex, currentCharIndex, messages, onComplete, onProgress])

    return (
        <div className="font-mono text-sm md:text-base space-y-1">
            {displayedLines.map((line, index) => (
                <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -5 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.1 }}
                    className="text-primary"
                >
                    {line}
                </motion.div>
            ))}
            {!isComplete && (
                <span className="text-primary animate-pulse">▋</span>
            )}
        </div>
    )
}

// Progress bar component
function ProgressBar({ progress }: { progress: number }) {
    const width = 20
    const filled = Math.floor((progress / 100) * width)
    const empty = width - filled

    return (
        <div className="font-mono text-xs md:text-sm text-muted-foreground mt-3">
            <span className="text-primary">
                {"▓".repeat(filled)}
            </span>
            <span className="opacity-30">
                {"░".repeat(empty)}
            </span>
            <span className="ml-2 text-primary">{Math.floor(progress)}%</span>
        </div>
    )
}

export function PageTransition({ children }: { children: React.ReactNode }) {
    const pathname = usePathname()
    const [isTransitioning, setIsTransitioning] = useState(false)
    const [showContent, setShowContent] = useState(true)
    const [progress, setProgress] = useState(0)
    const [messages, setMessages] = useState<string[]>([])

    // Track previous pathname with ref
    const prevPathnameRef = useRef(pathname)
    const isMountedRef = useRef(false)

    // Handle route change - detect when pathname actually changes
    useEffect(() => {
        // Skip the initial mount
        if (!isMountedRef.current) {
            isMountedRef.current = true
            return
        }

        // Only trigger transition when pathname actually changes
        if (pathname !== prevPathnameRef.current && !isTransitioning) {
            console.log('Route change detected:', prevPathnameRef.current, '->', pathname)
            // Start transition with new random messages
            setMessages(getRandomMessages(pathname))
            setIsTransitioning(true)
            setShowContent(false)
            setProgress(0)
        }
    }, [pathname, isTransitioning])

    const handleProgressUpdate = useCallback((newProgress: number) => {
        setProgress(newProgress)
    }, [])

    const handleTransitionComplete = useCallback(() => {
        // Quick exit after typing completes
        setTimeout(() => {
            setShowContent(true)
            setIsTransitioning(false)
            // Update the previous pathname ref after transition completes
            prevPathnameRef.current = pathname
            setProgress(0)
        }, 80)
    }, [pathname])

    return (
        <>
            <AnimatePresence mode="wait">
                {isTransitioning && (
                    <motion.div
                        key="transition-overlay"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{
                            opacity: 0,
                            transition: { duration: 0.2, ease: "easeOut" }
                        }}
                        className="fixed inset-0 z-[9998] flex items-center justify-center"
                    >
                        {/* Glassmorphic backdrop */}
                        <motion.div
                            className="absolute inset-0 bg-background/60 backdrop-blur-2xl"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ duration: 0.15 }}
                        />

                        {/* Scanlines overlay */}
                        <div className="absolute inset-0 pointer-events-none opacity-20">
                            <div
                                className="w-full h-full"
                                style={{
                                    background: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(255,255,255,0.03) 2px, rgba(255,255,255,0.03) 4px)'
                                }}
                            />
                        </div>

                        {/* Glitch lines */}
                        <motion.div
                            className="absolute inset-0 pointer-events-none"
                            animate={{
                                opacity: [0, 0.3, 0, 0.2, 0],
                            }}
                            transition={{
                                duration: 0.4,
                                repeat: Infinity,
                                repeatType: "loop",
                            }}
                        >
                            {[...Array(3)].map((_, i) => (
                                <motion.div
                                    key={i}
                                    className="absolute h-[2px] bg-primary/50"
                                    style={{
                                        top: `${20 + i * 30}%`,
                                        left: 0,
                                        right: 0,
                                    }}
                                    animate={{
                                        scaleX: [0, 1, 0],
                                        x: ["-100%", "0%", "100%"],
                                    }}
                                    transition={{
                                        duration: 0.25,
                                        delay: i * 0.08,
                                        repeat: Infinity,
                                        repeatDelay: 0.3,
                                    }}
                                />
                            ))}
                        </motion.div>

                        {/* Terminal container */}
                        <motion.div
                            initial={{ scale: 0.95, opacity: 0, y: 10 }}
                            animate={{ scale: 1, opacity: 1, y: 0 }}
                            exit={{ scale: 0.98, opacity: 0, y: -5 }}
                            transition={{
                                type: "spring",
                                stiffness: 400,
                                damping: 30
                            }}
                            className="relative z-10 w-[90%] max-w-md"
                        >
                            {/* Terminal window with inline glassmorphism */}
                            <div
                                className="rounded-lg overflow-hidden shadow-2xl border"
                                style={{
                                    background: 'rgba(20, 20, 25, 0.85)',
                                    backdropFilter: 'blur(20px) saturate(180%)',
                                    WebkitBackdropFilter: 'blur(20px) saturate(180%)',
                                    borderColor: 'rgba(255, 255, 255, 0.1)',
                                }}
                            >
                                {/* Terminal header */}
                                <div
                                    className="flex items-center gap-2 px-4 py-2.5 border-b"
                                    style={{
                                        background: 'rgba(0, 0, 0, 0.3)',
                                        borderColor: 'rgba(255, 255, 255, 0.1)',
                                    }}
                                >
                                    <div className="flex gap-1.5">
                                        <div className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
                                        <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/80" />
                                        <div className="w-2.5 h-2.5 rounded-full bg-green-500/80" />
                                    </div>
                                    <span className="font-mono text-xs text-muted-foreground ml-2">
                                        soloml — zsh
                                    </span>
                                </div>

                                {/* Terminal body */}
                                <div className="p-4 md:p-5 min-h-[100px]">
                                    {messages.length > 0 ? (
                                        <TerminalText
                                            messages={messages}
                                            onComplete={handleTransitionComplete}
                                            onProgress={handleProgressUpdate}
                                        />
                                    ) : (
                                        <div className="font-mono text-sm text-primary">
                                            {"> loading..."}
                                            <span className="animate-pulse">▋</span>
                                        </div>
                                    )}
                                    <ProgressBar progress={progress} />
                                </div>
                            </div>

                            {/* Glow effect */}
                            <div className="absolute -inset-4 bg-primary/20 blur-3xl -z-10 rounded-full" />
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Page content */}
            <motion.div
                key={pathname}
                initial={{ opacity: 0 }}
                animate={{
                    opacity: showContent ? 1 : 0,
                }}
                transition={{ duration: 0.2 }}
            >
                {children}
            </motion.div>
        </>
    )
}
