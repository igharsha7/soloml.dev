"use client"

import { useState, useEffect, useRef } from "react"
import { cn } from "@/lib/utils"
import { Github, Star, GitFork, ExternalLink, Sparkles, Search, Filter, LayoutGrid, LayoutList, Zap } from "lucide-react"
import { Input } from "@/components/ui/input"
import { allProjects, type Project } from "contentlayer/generated"
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion"

// Sort projects by order
const projects = allProjects.sort((a, b) => (a.order ?? 99) - (b.order ?? 99))

const filters = ["all", "shipped", "in-progress", "archived"]
const allTags = [...new Set(projects.flatMap((p) => p.tags))]

// 3D Tilt Card Component
function TiltCard({
  children,
  className,
  ...props
}: {
  children: React.ReactNode
  className?: string
  [key: string]: any
}) {
  const ref = useRef<HTMLDivElement>(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)

  const mouseXSpring = useSpring(x, { stiffness: 300, damping: 30 })
  const mouseYSpring = useSpring(y, { stiffness: 300, damping: 30 })

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["7deg", "-7deg"])
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-7deg", "7deg"])

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = ref.current?.getBoundingClientRect()
    if (!rect) return

    const width = rect.width
    const height = rect.height
    const mouseX = e.clientX - rect.left
    const mouseY = e.clientY - rect.top

    x.set((mouseX / width) - 0.5)
    y.set((mouseY / height) - 0.5)
  }

  const handleMouseLeave = () => {
    x.set(0)
    y.set(0)
  }

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
      }}
      className={className}
      {...props}
    >
      <div style={{ transform: "translateZ(50px)", transformStyle: "preserve-3d" }}>
        {children}
      </div>
    </motion.div>
  )
}

// Animated Counter
function AnimatedCounter({ value, duration = 1.5 }: { value: number; duration?: number }) {
  const [count, setCount] = useState(0)
  const ref = useRef<HTMLSpanElement>(null)
  const [hasAnimated, setHasAnimated] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated) {
          setHasAnimated(true)
          let start = 0
          const end = value
          const stepTime = (duration * 1000) / end

          const timer = setInterval(() => {
            start += 1
            setCount(start)
            if (start >= end) clearInterval(timer)
          }, stepTime)
        }
      },
      { threshold: 0.5 }
    )

    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [value, duration, hasAnimated])

  return <span ref={ref}>{count}</span>
}

export function ProjectsPageContent() {
  const [activeFilter, setActiveFilter] = useState("all")
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedTags, setSelectedTags] = useState<string[]>([])
  const [hoveredProject, setHoveredProject] = useState<string | null>(null)
  const [isVisible, setIsVisible] = useState(false)
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid")
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  const filteredProjects = projects.filter((p) => {
    const matchesFilter = activeFilter === "all" || p.status === activeFilter
    const matchesSearch =
      searchQuery === "" ||
      p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.description.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesTags = selectedTags.length === 0 || selectedTags.some((tag) => p.tags.includes(tag))
    return matchesFilter && matchesSearch && matchesTags
  })

  const toggleTag = (tag: string) => {
    setSelectedTags((prev) => (prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]))
  }

  // Stats
  const totalProjects = projects.length
  const shippedProjects = projects.filter(p => p.status === "shipped").length
  const inProgressProjects = projects.filter(p => p.status === "in-progress").length

  return (
    <section ref={sectionRef} className="px-4 sm:px-6 py-12 sm:py-20">
      <div className="mx-auto max-w-7xl">
        {/* Hero */}
        <div className={cn("mb-12 sm:mb-16 space-y-4 opacity-0", isVisible && "animate-fade-in-up")}>
          <p className="font-mono text-xs uppercase tracking-[0.25em] sm:tracking-[0.35em] text-primary">Artifacts</p>
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
            All Projects
          </h1>
          <p className="max-w-2xl text-base sm:text-lg text-muted-foreground leading-relaxed">
            A collection of AI/ML experiments, web applications, and tools. Built with passion and purpose.
          </p>
        </div>

        {/* Stats Bar */}
        <div className={cn("mb-10 grid grid-cols-3 gap-4 opacity-0", isVisible && "animate-fade-in-up stagger-1")}>
          <div className="rounded-xl border border-border/50 bg-card/30 glass p-4 text-center group hover:border-primary/50 transition-all">
            <div className="text-3xl font-bold text-foreground mb-1">
              <AnimatedCounter value={totalProjects} />
            </div>
            <p className="font-mono text-xs text-muted-foreground group-hover:text-primary transition-colors">Total Projects</p>
          </div>
          <div className="rounded-xl border border-border/50 bg-card/30 glass p-4 text-center group hover:border-primary/50 transition-all">
            <div className="text-3xl font-bold text-primary mb-1">
              <AnimatedCounter value={shippedProjects} />
            </div>
            <p className="font-mono text-xs text-muted-foreground group-hover:text-primary transition-colors">Shipped</p>
          </div>
          <div className="rounded-xl border border-border/50 bg-card/30 glass p-4 text-center group hover:border-yellow-500/50 transition-all">
            <div className="text-3xl font-bold text-yellow-500 mb-1">
              <AnimatedCounter value={inProgressProjects} />
            </div>
            <p className="font-mono text-xs text-muted-foreground group-hover:text-yellow-500 transition-colors">In Progress</p>
          </div>
        </div>

        {/* Search and Filters */}
        <div className={cn("mb-10 space-y-6 opacity-0", isVisible && "animate-fade-in-up stagger-2")}>
          {/* Search + View Toggle */}
          <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
            <div className="relative max-w-md flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Search projects..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 bg-card/40 border-border/60 focus:border-primary/50"
              />
            </div>

            {/* View Toggle */}
            <div className="flex items-center gap-2 rounded-lg border border-border/60 p-1 bg-card/30">
              <button
                onClick={() => setViewMode("grid")}
                className={cn(
                  "p-2 rounded-md transition-all",
                  viewMode === "grid"
                    ? "bg-primary/20 text-primary"
                    : "text-muted-foreground hover:text-foreground"
                )}
                title="Grid view"
              >
                <LayoutGrid className="h-4 w-4" />
              </button>
              <button
                onClick={() => setViewMode("list")}
                className={cn(
                  "p-2 rounded-md transition-all",
                  viewMode === "list"
                    ? "bg-primary/20 text-primary"
                    : "text-muted-foreground hover:text-foreground"
                )}
                title="List view"
              >
                <LayoutList className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Status Filters */}
          <div className="flex flex-wrap gap-2">
            {filters.map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={cn(
                  "rounded-lg border px-4 py-2 font-mono text-xs uppercase tracking-wider transition-all duration-300 active:scale-[0.98]",
                  activeFilter === filter
                    ? "border-primary bg-primary/15 text-primary shadow-sm shadow-primary/20"
                    : "border-border text-muted-foreground hover:border-foreground/50 hover:text-foreground hover:bg-secondary/50",
                )}
              >
                {filter === "in-progress" ? (
                  <span className="flex items-center gap-2">
                    <Zap className="h-3 w-3" />
                    {filter}
                  </span>
                ) : filter}
              </button>
            ))}
          </div>

          {/* Tag Filters */}
          <div className="flex flex-wrap gap-2">
            <Filter className="h-4 w-4 text-muted-foreground mr-2 self-center" />
            {allTags.slice(0, 12).map((tag) => (
              <button
                key={tag}
                onClick={() => toggleTag(tag)}
                className={cn(
                  "rounded-md border px-2.5 py-1 font-mono text-xs transition-all duration-200",
                  selectedTags.includes(tag)
                    ? "border-primary/50 bg-primary/10 text-primary"
                    : "border-border/60 bg-secondary/40 text-muted-foreground hover:border-primary/30 hover:text-foreground",
                )}
              >
                {tag}
              </button>
            ))}
            {selectedTags.length > 0 && (
              <button
                onClick={() => setSelectedTags([])}
                className="rounded-md border border-destructive/50 bg-destructive/10 px-2.5 py-1 font-mono text-xs text-destructive hover:bg-destructive/20 transition-all"
              >
                Clear
              </button>
            )}
          </div>
        </div>

        {/* Projects Grid / List */}
        <motion.div
          layout
          className={cn(
            "gap-5",
            viewMode === "grid" ? "grid sm:grid-cols-2 lg:grid-cols-3" : "flex flex-col"
          )}
        >
          {filteredProjects.map((project, index) => (
            <TiltCard
              key={project.slug}
              className={cn(
                "perspective-1000",
                viewMode === "grid" && project.highlight && "sm:col-span-2 lg:col-span-2"
              )}
            >
              <motion.article
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05, duration: 0.4 }}
                className={cn(
                  "group relative overflow-hidden rounded-xl border bg-card/40 glass transition-all duration-400 active:scale-[0.99]",
                  viewMode === "grid" ? "p-6 sm:p-7" : "p-4 sm:p-6 flex flex-col sm:flex-row sm:items-center gap-4",
                  hoveredProject === project.slug && "border-primary/40 bg-card/70 shadow-lg shadow-primary/5",
                  project.highlight
                    ? "border-primary/30 bg-gradient-to-br from-primary/8 via-card/50 to-primary/8"
                    : "border-border/60",
                )}
                onMouseEnter={() => setHoveredProject(project.slug)}
                onMouseLeave={() => setHoveredProject(null)}
              >
                {/* Spotlight effect */}
                <div
                  className={cn(
                    "pointer-events-none absolute -inset-px rounded-xl opacity-0 transition-opacity duration-500",
                    hoveredProject === project.slug && "opacity-100"
                  )}
                  style={{
                    background: "radial-gradient(600px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(255,255,255,0.04), transparent 40%)"
                  }}
                />

                {viewMode === "grid" ? (
                  // Grid Layout
                  <>
                    {project.highlight && (
                      <div className="absolute left-5 top-5 flex items-center gap-2 rounded-full border border-primary/40 bg-primary/15 px-3.5 py-1.5 animate-pulse-glow">
                        <Sparkles className="h-3.5 w-3.5 text-primary" />
                        <span className="font-mono text-[10px] uppercase tracking-wider text-primary font-medium">
                          Featured
                        </span>
                      </div>
                    )}

                    <div className={cn("absolute right-5 top-5 flex items-center gap-2.5", project.highlight && "top-5")}>
                      <span
                        className={cn(
                          "h-2.5 w-2.5 rounded-full transition-shadow duration-300",
                          project.status === "shipped" && "bg-primary shadow-sm shadow-primary/50",
                          project.status === "in-progress" && "bg-yellow-500 animate-pulse shadow-sm shadow-yellow-500/50",
                          project.status === "archived" && "bg-muted-foreground",
                        )}
                      />
                      <span className="font-mono text-xs text-muted-foreground">{project.status}</span>
                    </div>

                    <div className={cn("mb-5 font-mono text-xs text-muted-foreground", project.highlight && "mt-10")}>
                      {project.year}
                    </div>

                    <h3 className={cn(
                      "mb-3 font-bold tracking-tight transition-all duration-300 group-hover:text-gradient",
                      project.highlight ? "text-xl sm:text-2xl" : "text-lg sm:text-xl"
                    )}>
                      {project.title}
                    </h3>

                    <p className={cn(
                      "mb-5 text-sm leading-relaxed text-muted-foreground",
                      project.highlight ? "line-clamp-3" : "line-clamp-2"
                    )}>
                      {project.description}
                    </p>

                    <div className="mb-5 flex items-center gap-5 font-mono text-xs text-muted-foreground">
                      <span className="flex items-center gap-1.5 transition-colors group-hover:text-yellow-500">
                        <Star className="h-3.5 w-3.5" />
                        {project.stars ?? 0}
                      </span>
                      <span className="flex items-center gap-1.5 transition-colors group-hover:text-foreground">
                        <GitFork className="h-3.5 w-3.5" />
                        {project.forks ?? 0}
                      </span>
                    </div>

                    <div className="mb-5 flex flex-wrap gap-2">
                      {project.tags.slice(0, 4).map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md border border-border/80 bg-secondary/60 px-2.5 py-1 font-mono text-xs text-secondary-foreground transition-colors hover:border-primary/50 hover:bg-primary/10"
                        >
                          {tag}
                        </span>
                      ))}
                      {project.tags.length > 4 && (
                        <span className="rounded-md bg-secondary/40 px-2 py-1 font-mono text-xs text-muted-foreground">
                          +{project.tags.length - 4}
                        </span>
                      )}
                    </div>

                    <div className="flex items-center gap-4">
                      {project.url && (
                        <a
                          href={project.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-2 font-mono text-xs text-muted-foreground hover:text-primary transition-all duration-300 group/link"
                        >
                          <Github className="h-4 w-4 transition-transform group-hover/link:scale-110" />
                          <span className="underline-animate">source</span>
                        </a>
                      )}
                      {project.homepage && (
                        <a
                          href={project.homepage}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-2 font-mono text-xs text-primary hover:text-foreground transition-all duration-300 group/link"
                        >
                          <ExternalLink className="h-4 w-4 transition-transform group-hover/link:scale-110 group-hover/link:rotate-12" />
                          <span className="underline-animate">live</span>
                        </a>
                      )}
                    </div>

                    <div className="absolute bottom-0 left-0 h-1 w-0 bg-gradient-to-r from-primary via-primary/80 to-transparent transition-all duration-500 group-hover:w-full" />
                  </>
                ) : (
                  // List Layout
                  <>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-3 mb-2">
                        <span
                          className={cn(
                            "h-2 w-2 rounded-full shrink-0",
                            project.status === "shipped" && "bg-primary",
                            project.status === "in-progress" && "bg-yellow-500 animate-pulse",
                            project.status === "archived" && "bg-muted-foreground",
                          )}
                        />
                        <h3 className="font-bold tracking-tight group-hover:text-gradient transition-all truncate">
                          {project.title}
                        </h3>
                        <span className="font-mono text-xs text-muted-foreground shrink-0">{project.year}</span>
                      </div>
                      <p className="text-sm text-muted-foreground line-clamp-1 mb-2">
                        {project.description}
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {project.tags.slice(0, 3).map((tag) => (
                          <span
                            key={tag}
                            className="rounded border border-border/60 bg-secondary/40 px-2 py-0.5 font-mono text-[10px] text-muted-foreground"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div className="flex items-center gap-3 shrink-0">
                      {project.url && (
                        <a
                          href={project.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-2 rounded-lg border border-border/50 bg-secondary/30 text-muted-foreground hover:text-primary hover:border-primary/50 transition-all"
                        >
                          <Github className="h-4 w-4" />
                        </a>
                      )}
                      {project.homepage && (
                        <a
                          href={project.homepage}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-2 rounded-lg border border-primary/50 bg-primary/10 text-primary hover:bg-primary/20 transition-all"
                        >
                          <ExternalLink className="h-4 w-4" />
                        </a>
                      )}
                    </div>
                  </>
                )}
              </motion.article>
            </TiltCard>
          ))}
        </motion.div>

        {filteredProjects.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20"
          >
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-secondary/50 mb-4">
              <Search className="h-6 w-6 text-muted-foreground" />
            </div>
            <p className="font-mono text-sm text-muted-foreground">No projects found matching your criteria.</p>
            <button
              onClick={() => {
                setSearchQuery("")
                setSelectedTags([])
                setActiveFilter("all")
              }}
              className="mt-4 font-mono text-xs text-primary hover:underline"
            >
              Clear all filters
            </button>
          </motion.div>
        )}
      </div>
    </section>
  )
}
