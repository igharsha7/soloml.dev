"use client"

import { useState } from "react"
import Link from "next/link"
import { cn } from "@/lib/utils"
import { Github, Star, GitFork, ExternalLink, Sparkles } from "lucide-react"
import { allProjects, type Project } from "contentlayer/generated"

// Sort projects by order field
const projects = allProjects.sort((a, b) => (a.order ?? 99) - (b.order ?? 99))

const filters = ["all", "shipped", "in-progress", "archived"]

export function ProjectsGrid() {
  const [activeFilter, setActiveFilter] = useState("all")

  const filteredProjects =
    activeFilter === "all"
      ? projects.slice(0, 6)
      : projects.filter((p) => p.status === activeFilter).slice(0, 6)

  return (
    <section id="projects" className="px-4 sm:px-6 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 sm:mb-14 flex flex-col gap-6 sm:gap-8 sm:flex-row sm:items-end sm:justify-between">
          <div className="space-y-3">
            <p className="font-mono text-xs uppercase tracking-[0.25em] sm:tracking-[0.35em] text-primary">Artifacts</p>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">Projects</h2>
          </div>

          <div className="flex gap-2 overflow-x-auto pb-2 -mx-4 px-4 sm:mx-0 sm:px-0 sm:overflow-visible sm:flex-wrap scrollbar-hide">
            {filters.map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={cn(
                  "shrink-0 rounded-lg border px-5 py-2.5 font-mono text-xs uppercase tracking-wider transition-all duration-300 active:scale-[0.98]",
                  activeFilter === filter
                    ? "border-primary bg-primary/15 text-primary shadow-sm shadow-primary/20"
                    : "border-border text-muted-foreground hover:border-foreground/50 hover:text-foreground hover:bg-secondary/50",
                )}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>

        <div className="mt-16 flex justify-center">
          <Link
            href="/projects"
            className="group relative inline-flex items-center justify-center gap-3 overflow-hidden rounded-xl border border-border bg-card/50 glass px-8 py-4 font-mono text-sm text-muted-foreground transition-all duration-300 hover:border-primary/50 hover:text-primary hover:bg-primary/5 active:scale-[0.98]"
          >
            <span className="relative z-10">view all projects</span>
            <span className="relative z-10 transition-transform duration-300 group-hover:translate-x-1">→</span>
          </Link>
        </div>
      </div>
    </section>
  )
}

function ProjectCard({ project }: { project: Project }) {
  return (
    <article
      className={cn(
        "group relative overflow-hidden rounded-xl border bg-card/20 backdrop-blur-sm p-6 sm:p-7 transition-all duration-400 active:scale-[0.99] hover-lift hover:border-primary/40 hover:bg-card/40",
        project.highlight
          ? "sm:col-span-2 lg:col-span-2 border-primary/30 bg-gradient-to-br from-primary/5 via-card/30 to-primary/5"
          : "border-border/40",
        project.featured && !project.highlight && "sm:col-span-2 lg:col-span-1",
      )}
    >
      {project.highlight && (
        <div className="absolute left-5 top-5 flex items-center gap-2 rounded-full border border-primary/40 bg-primary/15 px-3.5 py-1.5 animate-pulse-glow">
          <Sparkles className="h-3.5 w-3.5 text-primary" />
          <span className="font-mono text-[10px] uppercase tracking-wider text-primary font-medium">
            Featured
          </span>
        </div>
      )}

      {/* Status indicator */}
      <div
        className={cn(
          "absolute right-5 top-5 flex items-center gap-2.5",
          project.highlight && "top-5",
        )}
      >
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

      <div
        className={cn(
          "mb-5 font-mono text-xs text-muted-foreground",
          project.highlight && "mt-10",
        )}
      >
        {project.year}
      </div>

      <h3
        className={cn(
          "mb-3 font-bold tracking-tight transition-all duration-300 group-hover:text-gradient",
          project.highlight ? "text-xl sm:text-2xl" : "text-lg sm:text-xl",
        )}
      >
        {project.title}
      </h3>

      <p
        className={cn(
          "mb-5 text-sm leading-relaxed text-muted-foreground",
          project.highlight ? "line-clamp-3" : "line-clamp-2",
        )}
      >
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
        {project.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-md border border-border/80 bg-secondary/60 px-2.5 py-1 font-mono text-xs text-secondary-foreground transition-colors hover:border-primary/50 hover:bg-primary/10"
          >
            {tag}
          </span>
        ))}
      </div>

      <div className="flex items-center gap-4">
        {project.url && (
          <a
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 font-mono text-xs text-muted-foreground hover:text-primary transition-all duration-300 group/link"
            onClick={(e) => e.stopPropagation()}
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
            onClick={(e) => e.stopPropagation()}
          >
            <ExternalLink className="h-4 w-4 transition-transform group-hover/link:scale-110 group-hover/link:rotate-12" />
            <span className="underline-animate">live</span>
          </a>
        )}
      </div>

      <div className="absolute bottom-0 left-0 h-1 w-0 bg-gradient-to-r from-primary via-primary/80 to-transparent transition-all duration-500 group-hover:w-full" />
    </article>
  )
}
