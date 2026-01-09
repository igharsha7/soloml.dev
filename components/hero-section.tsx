"use client"

import Link from "next/link"
import { useEffect, useState } from "react"
import { motion, useScroll, useTransform } from "framer-motion"

const roles = [
  "building AI systems",
  "crafting cloud solutions",
  "exploring Web3",
  "engineering full-stack apps",
  "forging ML models",
]

export function HeroSection() {
  const [currentRole, setCurrentRole] = useState(0)
  const [displayText, setDisplayText] = useState("")
  const [isDeleting, setIsDeleting] = useState(false)

  // Parallax scroll effect - use window scroll for reliable detection
  const { scrollY } = useScroll()

  // Transform scroll position to parallax values
  // Increased values for more pronounced depth effect
  const y1 = useTransform(scrollY, [0, 300], [0, 300])   // Background - moves a lot
  const y2 = useTransform(scrollY, [0, 300], [0, 200])   // Terminal card
  const y3 = useTransform(scrollY, [0, 300], [0, 80])    // Content - stays more stable
  const y4 = useTransform(scrollY, [0, 300], [0, 180])   // Floating badge 1
  const y5 = useTransform(scrollY, [0, 300], [0, 250])   // Floating badge 2 - fastest
  const bgScale = useTransform(scrollY, [0, 300], [1, 1.5])
  const opacity = useTransform(scrollY, [0, 200], [1, 0])

  useEffect(() => {
    const targetText = roles[currentRole]
    const timeout = setTimeout(
      () => {
        if (!isDeleting) {
          if (displayText.length < targetText.length) {
            setDisplayText(targetText.slice(0, displayText.length + 1))
          } else {
            setTimeout(() => setIsDeleting(true), 2000)
          }
        } else {
          if (displayText.length > 0) {
            setDisplayText(displayText.slice(0, -1))
          } else {
            setIsDeleting(false)
            setCurrentRole((prev) => (prev + 1) % roles.length)
          }
        }
      },
      isDeleting ? 50 : 100,
    )
    return () => clearTimeout(timeout)
  }, [displayText, isDeleting, currentRole])

  return (
    <section className="relative px-4 sm:px-6 pt-28 sm:pt-36 pb-16 sm:pb-24 overflow-hidden">
      {/* Parallax background glow */}
      <motion.div
        style={{ y: y1, opacity }}
        className="absolute inset-0 -z-20"
      >
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-accent/10 rounded-full blur-3xl" />
      </motion.div>

      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-20 lg:items-center lg:min-h-[70vh]">
          {/* Left column - Text */}
          <motion.div
            style={{ y: y3 }}
            className="space-y-8 sm:space-y-10"
          >
            <div className="space-y-3 animate-fade-in-up">
              <p className="font-mono text-xs uppercase tracking-[0.25em] sm:tracking-[0.35em] text-primary">
                soloML — AI • Cloud • Web3 • Full Stack
              </p>
              <h1 className="text-4xl font-bold tracking-tight sm:text-4xl lg:text-5xl xl:text-6xl text-balance">
                Hi, I'm Harshavardhan
                <br />
                <span className="bg-gradient-to-l from-primary/50 to-accent text-transparent bg-clip-text typing-cursor">
                  {displayText}
                </span>
              </h1>
            </div>

            <p className="max-w-lg text-base sm:text-lg leading-relaxed text-muted-foreground animate-fade-in-up stagger-2">
              Welcome to my digital workspace where AI meets infrastructure. I build intelligent systems, architect
              cloud solutions, explore decentralized technologies, and craft full-stack applications. This is where
              ideas transform into reality, one line of code at a time.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 animate-fade-in-up stagger-3">
              <a
                href="#projects"
                onClick={(e) => {
                  e.preventDefault()
                  document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })
                }}
                className="group relative inline-flex items-center justify-center gap-3 overflow-hidden rounded-lg border border-primary bg-primary/10 px-7 py-4 sm:py-3.5 font-mono text-sm text-primary transition-all duration-500 hover:bg-primary hover:text-primary-foreground active:scale-[0.98]"
              >
                <span className="relative z-10">explore projects</span>
                <span className="relative z-10 transition-transform duration-300 group-hover:translate-x-1">→</span>
                {/* Animated background */}
                <span className="absolute inset-0 -translate-x-full bg-primary transition-transform duration-500 group-hover:translate-x-0" />
              </a>
              <Link
                href="/introduction"
                className="group inline-flex items-center justify-center gap-3 rounded-lg border border-border px-7 py-4 sm:py-3.5 font-mono text-sm text-muted-foreground transition-all duration-300 hover:border-foreground hover:text-foreground hover:bg-secondary/50 active:scale-[0.98]"
              >
                <span>introduction</span>
                <span className="opacity-0 -translate-x-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0">
                  →
                </span>
              </Link>
            </div>
          </motion.div>

          {/* Right column - ASCII Art / Visual */}
          <motion.div
            style={{ y: y2 }}
            className="relative animate-scale-in stagger-4"
          >
            <div className="relative rounded-xl border border-border bg-card/60 glass p-5 sm:p-8 hover-lift">
              {/* Terminal header dots */}
              <div className="absolute top-4 left-4 flex items-center gap-2">
                <div className="h-3 w-3 rounded-full bg-destructive/60 transition-colors hover:bg-destructive" />
                <div className="h-3 w-3 rounded-full bg-yellow-500/60 transition-colors hover:bg-yellow-500" />
                <div className="h-3 w-3 rounded-full transition-colors hover:bg-primary bg-green-600" />
              </div>
              <div className="absolute top-3.5 left-1/2 -translate-x-1/2 bg-background/50 rounded-md px-3 py-1 font-mono text-xs text-muted-foreground">
                terminal://soloml
              </div>

              <pre className="mt-6 font-mono text-[10px] leading-tight text-primary/80 sm:text-xs md:text-sm whitespace-pre" style={{ fontFamily: 'monospace' }}>
                <span className="sm:hidden">{`┌───────────────────────┐
│  ███╗   ███╗██╗       │
│  ████╗ ████║██║       │
│  ██╔████╔██║██║       │
│  ██║╚██╔╝██║██║       │
│  ██║ ╚═╝ ██║███████╗  │
│  ╚═╝     ╚═╝╚══════╝  │
│                       │
│  > projects built:10+ │
│  > status: forging    │
└───────────────────────┘`}</span>
                <span className="hidden sm:block">{`┌─────────────────────────────────────┐
│                                     │
│  ███████╗ ██████╗ ██╗      ██████╗  │
│  ██╔════╝██╔═══██╗██║     ██╔═══██╗ │
│  ███████╗██║   ██║██║     ██║   ██║ │
│  ╚════██║██║   ██║██║     ██║   ██║ │
│  ███████║╚██████╔╝███████╗╚██████╔╝ │
│  ╚══════╝ ╚═════╝ ╚══════╝ ╚═════╝  │
│                                     │
│  ███╗   ███╗██╗                     │
│  ████╗ ████║██║                     │
│  ██╔████╔██║██║                     │
│  ██║╚██╔╝██║██║                     │
│  ██║ ╚═╝ ██║███████╗                │
│  ╚═╝     ╚═╝╚══════╝                │
│                                     │
│          Harsha                     │
│                                     │
│   > projects built: 10+             │
│   > status: forging                 │
│   > last seen building: today       │
│                                     │
└─────────────────────────────────────┘`}</span>
              </pre>
            </div>

            {/* Floating badges with parallax */}
            <motion.div
              style={{ y: y4 }}
              className="absolute -right-2 sm:-right-6 -top-2 sm:-top-6 rounded-lg border border-primary/40 bg-primary/15 glass px-3 sm:px-4 py-1.5 font-mono text-[11px] sm:text-xs text-primary animate-float"
            >
              <span className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
                v0.1.0
              </span>
            </motion.div>
            <motion.div
              style={{ y: y5 }}
              className="absolute -bottom-8 sm:-bottom-12 -left-2 sm:-left-6 rounded-lg border border-border bg-card glass px-3 sm:px-4 py-1.5 font-mono text-[11px] sm:text-xs text-muted-foreground animate-float"
            >
              Dec. 2025
            </motion.div>

            <motion.div
              style={{ y: y1, scale: bgScale }}
              className="absolute -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] rounded-full bg-primary/5 blur-3xl"
            />
          </motion.div>
        </div>
      </div>

      {/* Mouse Scroll Indicator */}
      <motion.div
        style={{ opacity }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden lg:flex flex-col items-center gap-3 animate-fade-in stagger-6"
      >
        <button
          onClick={() => {
            document.getElementById("skills")?.scrollIntoView({ behavior: "smooth" })
          }}
          className="group flex flex-col items-center gap-2 cursor-pointer transition-all duration-300 hover:scale-110"
          aria-label="Scroll to skills section"
        >
          {/* Mouse SVG */}
          <svg
            width="24"
            height="38"
            viewBox="0 0 24 38"
            fill="none"
            className="text-muted-foreground group-hover:text-primary transition-colors duration-300"
          >
            {/* Mouse outline */}
            <rect
              x="1"
              y="1"
              width="22"
              height="36"
              rx="11"
              stroke="currentColor"
              strokeWidth="2"
              fill="none"
            />
            {/* Scroll wheel - animated dot */}
            <circle
              cx="12"
              cy="10"
              r="3"
              fill="currentColor"
              className="animate-scroll-wheel"
            />
          </svg>

          <span className="font-mono text-[10px] text-muted-foreground group-hover:text-primary transition-colors">
            scroll
          </span>
        </button>
      </motion.div>
    </section>
  )
}
