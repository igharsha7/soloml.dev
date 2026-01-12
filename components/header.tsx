"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { Github, Linkedin } from "lucide-react"
import { ThemeToggle } from "./theme-toggle"
import Link from "next/link"
import Image from "next/image"

// Custom X (Twitter) icon since Lucide doesn't have it
const XIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" className={className} fill="currentColor">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
)

const navItems = [
  { label: "Home", href: "/", sectionId: null },
  { label: "Skills", href: "/#skills", sectionId: "skills" },
  { label: "Projects", href: "/#projects", sectionId: "projects" },
  { label: "Learning", href: "/learning", sectionId: null },
  { label: "Connect", href: "/#connect", sectionId: "connect" },
  { label: "Ask", href: "/ask", special: true },
]

const socialLinks = [
  { label: "GitHub", href: "https://github.com/igharsha7", icon: Github },
  { label: "X", href: "https://x.com/LUCIFER007YT", icon: XIcon },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/igharsha7/", icon: Linkedin },
]

export function Header() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState<string | null>(null)
  const [activeIndex, setActiveIndex] = useState<number | null>(null)
  const [underlineStyle, setUnderlineStyle] = useState<{ left: string; width: string } | null>(null)
  const pathname = usePathname()

  const isActive = (item: typeof navItems[0]) => {
    // Check if on projects page
    if (item.label === "Projects" && pathname === "/projects") return true
    // Check if on learning page
    if (item.label === "Learning" && pathname === "/learning") return true
    // Ask button should NOT be highlighted when on introduction page
    // It already has special styling - no need for active state
    if (item.label === "Ask") return false
    // Check scroll spy for homepage sections
    if (pathname === "/" && item.sectionId) {
      return activeSection === item.sectionId
    }
    // Home is active when at top of homepage
    if (item.href === "/" && pathname === "/" && !activeSection) return true
    return false
  }

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    // Handle Home link when on homepage - smooth scroll to top
    if (href === "/" && pathname === "/") {
      e.preventDefault()
      window.scrollTo({ top: 0, behavior: "smooth" })
      return
    }

    // Only handle hash links for sections
    if (!href.startsWith("/#")) return

    // If already on homepage, handle smooth scroll
    if (pathname === "/") {
      e.preventDefault()

      // Handle section navigation (e.g., "/#skills" -> "#skills")
      const sectionId = href.substring(2) // Remove "/#" to get "skills"
      if (sectionId) {
        const element = document.getElementById(sectionId)
        if (element) {
          element.scrollIntoView({ behavior: "smooth" })
        }
      }
    }
    // If on another page, let the Link component handle navigation to homepage
    // The hash will automatically scroll to the section on page load
  }

  // Scroll spy to detect which section is in view (homepage only)
  // AND to detect scroll position for header glassmorphism (all pages)
  useEffect(() => {
    const handleScroll = () => {
      // Always update isScrolled for header glassmorphism effect
      setIsScrolled(window.scrollY > 20)

      // Section spy only works on homepage
      if (pathname !== "/") {
        return
      }

      const sections = navItems
        .filter(item => item.sectionId)
        .map(item => ({
          id: item.sectionId!,
          element: document.getElementById(item.sectionId!),
        }))
        .filter(s => s.element !== null)

      const scrollY = window.scrollY
      const offset = 200 // Offset for header

      // Find the current section
      let currentSection: string | null = null

      // Check if we're at the top (show Home as active)
      if (scrollY < 100) {
        currentSection = null
      } else {
        // Check each section from top to bottom
        for (const section of sections) {
          if (section.element) {
            const rect = section.element.getBoundingClientRect()
            const elementTop = rect.top + scrollY

            // Section is active if its top is above the offset point
            if (scrollY + offset >= elementTop - 100) {
              currentSection = section.id
            }
          }
        }
      }

      setActiveSection(currentSection)

      // Update active index for underline animation
      if (currentSection === null) {
        setActiveIndex(0) // Home
      } else {
        const sectionIndex = navItems.findIndex(item => item.sectionId === currentSection)
        if (sectionIndex !== -1) {
          setActiveIndex(sectionIndex)
        }
      }
    }

    window.addEventListener("scroll", handleScroll, { passive: true })
    handleScroll() // Initial check

    return () => window.removeEventListener("scroll", handleScroll)
  }, [pathname])

  // Update underline position when active index changes
  useEffect(() => {
    if (pathname === "/projects") {
      const projectsIndex = navItems.findIndex(item => item.label === "Projects")
      if (projectsIndex !== -1) {
        setActiveIndex(projectsIndex)
      }
    } else if (pathname === "/introduction") {
      // Don't show underline on introduction page - Ask button has its own styling
      setActiveIndex(null)
    }
  }, [pathname])

  // Calculate underline position based on active index
  useEffect(() => {
    if (activeIndex === null) return

    const updateUnderline = () => {
      const navElement = document.querySelector('[data-nav-container]') as HTMLElement
      if (!navElement) return

      const navItems = navElement.querySelectorAll('[data-nav-item]')
      if (activeIndex < navItems.length) {
        const activeItem = navItems[activeIndex] as HTMLElement
        const navRect = navElement.getBoundingClientRect()
        const itemRect = activeItem.getBoundingClientRect()

        const left = itemRect.left - navRect.left
        const width = itemRect.width

        setUnderlineStyle({
          left: `${left}px`,
          width: `${width}px`,
        })
      }
    }

    // Update on mount and when active index changes
    updateUnderline()
    window.addEventListener('resize', updateUnderline)

    return () => window.removeEventListener('resize', updateUnderline)
  }, [activeIndex])

  // Determine if header should have glassmorphism effect
  // - On homepage: only when scrolled
  // - On other pages: always show glassmorphism
  const showGlassmorphism = pathname !== "/" || isScrolled

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
        showGlassmorphism ? "border-b border-border/50 bg-background/60 backdrop-blur-xl shadow-sm" : "bg-transparent",
      )}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-4">
        <nav className="flex items-center justify-between">
          <Link href="/" className="group flex items-center gap-2">
            <div className="relative transition-all duration-300 group-hover:scale-105">
              <Image
                src="/images/memoji.png"
                alt="soloML Harsha Memoji"
                width={32}
                height={32}
                className="object-contain"
              />
            </div>
            <span className="font-mono text-sm tracking-tight">
              solo
              <span className="text-primary font-semibold">ML</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden items-center gap-1 md:flex relative" data-nav-container>
            {/* Animated underline that moves between sections */}
            {underlineStyle && (
              <span
                className="absolute bottom-1 h-0.5 bg-primary rounded-full transition-all duration-500 ease-out pointer-events-none"
                style={{
                  left: underlineStyle.left,
                  width: underlineStyle.width,
                }}
              />
            )}

            {navItems.map((item, index) => {
              const active = isActive(item)
              const isSpecial = "special" in item && item.special

              if (isSpecial) {
                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    className={cn(
                      "relative px-4 py-2.5 font-mono text-xs uppercase tracking-widest transition-all duration-300 rounded-lg ml-2",
                      "border border-primary/50 bg-primary/10 hover:border-primary hover:bg-primary hover:text-primary-foreground",
                      "group",
                      active && "bg-primary text-primary-foreground border-primary"
                    )}
                    onMouseEnter={() => setHoveredIndex(index)}
                    onMouseLeave={() => setHoveredIndex(null)}
                  >
                    {/* Pulsing dot indicator */}
                    <span className="absolute -right-1 -top-1 h-2 w-2 rounded-full bg-primary animate-pulse opacity-75" />

                    <span className="relative z-10 flex items-center gap-2">
                      <span>{item.label}</span>
                      <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-300">→</span>
                    </span>
                  </Link>
                )
              }

              return (
                <Link
                  key={item.label}
                  href={item.href}
                  data-nav-item
                  onClick={(e) => {
                    handleNavClick(e, item.href)
                  }}
                  className={cn(
                    "relative px-4 py-2.5 font-mono text-xs uppercase tracking-widest transition-all duration-300 rounded-lg",
                    active
                      ? "text-primary"
                      : "text-muted-foreground hover:text-foreground hover:bg-secondary/50",
                    hoveredIndex === index && !active && "text-foreground",
                  )}
                  onMouseEnter={() => setHoveredIndex(index)}
                  onMouseLeave={() => setHoveredIndex(null)}
                >
                  <span
                    className={cn(
                      "absolute left-1.5 text-primary transition-all duration-200",
                      active
                        ? "opacity-100 translate-x-0"
                        : hoveredIndex === index
                          ? "opacity-100 translate-x-0"
                          : "opacity-0 -translate-x-2",
                    )}
                  >
                    {">"}
                  </span>
                  <span
                    className={cn(
                      "transition-transform duration-200",
                      (hoveredIndex === index || active) && "translate-x-2",
                    )}
                  >
                    {item.label}
                  </span>
                </Link>
              )
            })}
            <div className="ml-2 flex items-center gap-1">
              <ThemeToggle />
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden items-center gap-1 sm:flex">
              {socialLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={link.label}
                  className="group relative flex h-9 w-9 items-center justify-center rounded-lg text-muted-foreground transition-all duration-300 hover:text-primary hover:bg-primary/10"
                >
                  <link.icon className="h-4 w-4 transition-transform duration-300 group-hover:scale-110" />
                  <span className="absolute -bottom-8 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md bg-card border border-border px-2.5 py-1 font-mono text-[10px] text-muted-foreground opacity-0 transition-all duration-200 group-hover:opacity-100 group-hover:-bottom-9 pointer-events-none shadow-lg">
                    {link.label}
                  </span>
                </a>
              ))}
            </div>

            <div className="hidden h-5 w-px bg-border sm:block" />

            <div className="hidden items-center gap-2.5 font-mono text-xs text-muted-foreground sm:flex px-3 py-1.5 rounded-full bg-secondary/50 border border-border/50">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
              </span>
              <span>status: building</span>
            </div>

            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-card/50 md:hidden transition-colors hover:bg-secondary"
              aria-label="Toggle menu"
            >
              <div className="flex flex-col gap-1.5 w-5">
                <span
                  className={cn(
                    "h-0.5 bg-foreground transition-all duration-300 origin-center",
                    isMobileMenuOpen ? "w-5 translate-y-2 rotate-45" : "w-5",
                  )}
                />
                <span
                  className={cn(
                    "h-0.5 w-3.5 bg-foreground transition-all duration-300",
                    isMobileMenuOpen && "opacity-0 translate-x-2",
                  )}
                />
                <span
                  className={cn(
                    "h-0.5 bg-foreground transition-all duration-300 origin-center",
                    isMobileMenuOpen ? "w-5 -translate-y-2 -rotate-45" : "w-5",
                  )}
                />
              </div>
            </button>
          </div>
        </nav>

        {/* Mobile Menu */}
        <div
          className={cn(
            " transition-all duration-400 md:hidden bg-background",
            isMobileMenuOpen ? "max-h-96 opacity-100 pt-4" : "max-h-0 opacity-0",
          )}
        >
          <div className="flex flex-col gap-1 border-t border-border/50 pt-4">
            {navItems.map((item, index) => {
              const active = isActive(item)
              const isSpecial = "special" in item && item.special

              if (isSpecial) {
                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={cn(
                      "relative flex items-center gap-3 rounded-lg px-4 py-3.5 font-mono text-sm uppercase tracking-widest transition-all duration-200",
                      "border border-primary/50 bg-primary/10 text-primary active:bg-primary active:text-primary-foreground",
                      "group overflow-hidden"
                    )}
                    style={{ animationDelay: `${index * 50}ms` }}
                  >
                    <span className="absolute -right-1 -top-1 h-2 w-2 rounded-full bg-primary animate-pulse opacity-75" />
                    <span className="text-primary">{">"}</span>
                    <span className="relative z-10">{item.label}</span>
                    <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-300">→</span>
                  </Link>
                )
              }

              return (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={cn(
                    "flex items-center gap-3 rounded-lg px-4 py-3.5 font-mono text-sm uppercase tracking-widest transition-all duration-200 active:bg-secondary hover:text-foreground hover:bg-secondary/50",
                    active ? "text-primary" : "text-muted-foreground",
                  )}
                  style={{ animationDelay: `${index * 50}ms` }}
                >
                  <span className="text-primary">{">"}</span>
                  {item.label}
                </Link>
              )
            })}

            <div className="mt-4 flex items-center gap-2 border-t border-border/50 pt-4 px-4">
              {socialLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={link.label}
                  className="flex h-11 w-11 items-center justify-center rounded-lg border border-border/50 text-muted-foreground transition-colors active:bg-secondary hover:border-primary/50 hover:text-primary hover:bg-primary/10"
                >
                  <link.icon className="h-4 w-4" />
                </a>
              ))}
              <div className="flex h-11 w-11 items-center justify-center rounded-lg border border-border/50">
                <ThemeToggle />
              </div>
            </div>

            <div className="mt-3 flex items-center gap-2.5 px-4 py-3 font-mono text-xs text-muted-foreground bg-secondary/30 rounded-lg mx-4 mb-2">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
              </span>
              <span>status: building</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}
