"use client"

import { cn } from "@/lib/utils"
import { useState, useRef, useEffect, memo, type ComponentType, type SVGProps } from "react"
import Image from "next/image"

// Import icons from developer-icons
import {
    Docker,
    Kubernetes,
    GoogleCloud,
    AWS,
    VercelLight,
    Git,
    GitHubLight,
    Linux,
    React as ReactIcon,
    NextJs,
    TypeScript,
    JavaScript,
    HTML5,
    CSS3,
    TailwindCSS,
    NodeJs,
    FastAPI,
    MongoDB,
    PostgreSQL,
    Supabase,
    Firebase,
    Redis,
    Prisma,
} from "developer-icons"

// Memoized local SVG icon component
const LocalIcon = memo(function LocalIcon({ name, className }: { name: string; className?: string }) {
    return (
        <Image
            src={`/icons/${name}.svg`}
            alt={name}
            width={32}
            height={32}
            className={cn("w-8 h-8", className)}
            loading="lazy"
        />
    )
})

interface TechItem {
    name: string
    Icon?: ComponentType<SVGProps<SVGSVGElement>>
    localIcon?: string
    url: string
    color: string
    invert?: boolean
}

interface TechCategory {
    title: string
    techs: TechItem[]
    direction?: "left" | "right"
}

const techCategories: TechCategory[] = [
    {
        title: "AI/ML & LLMs",
        direction: "left",
        techs: [
            { name: "Python", localIcon: "python", url: "https://python.org", color: "#3776AB" },
            { name: "PyTorch", localIcon: "pytorch", url: "https://pytorch.org", color: "#EE4C2C" },
            { name: "Hugging Face", localIcon: "huggingface", url: "https://huggingface.co", color: "#FFD21E" },
            { name: "Scikit-learn", localIcon: "scikitlearn", url: "https://scikit-learn.org", color: "#F7931E" },
            { name: "LangChain", localIcon: "langchain", url: "https://langchain.com", color: "#1C3C3C", invert: true },
            { name: "LangGraph", localIcon: "langgraph", url: "https://langchain-ai.github.io/langgraph/", color: "#1C3C3C", invert: true },
            { name: "Ollama", localIcon: "ollama", url: "https://ollama.com", color: "#ffffff", invert: true },
            { name: "vLLM", localIcon: "vllm", url: "https://docs.vllm.ai", color: "#7C3AED" },
            { name: "Streamlit", localIcon: "streamlit", url: "https://streamlit.io", color: "#FF4B4B" },
            { name: "n8n", localIcon: "n8n", url: "https://n8n.io", color: "#EA4B71" },
            { name: "v0", localIcon: "v0", url: "https://v0.dev", color: "#ffffff", invert: true },
        ],
    },
    {
        title: "Cloud & DevOps",
        direction: "right",
        techs: [
            { name: "Docker", Icon: Docker, url: "https://docker.com", color: "#2496ED" },
            { name: "Kubernetes", Icon: Kubernetes, url: "https://kubernetes.io", color: "#326CE5" },
            { name: "Google Cloud", Icon: GoogleCloud, url: "https://cloud.google.com", color: "#4285F4" },
            { name: "AWS", Icon: AWS, url: "https://aws.amazon.com", color: "#FF9900" },
            { name: "Vercel", Icon: VercelLight, url: "https://vercel.com", color: "#ffffff" },
            { name: "Git", Icon: Git, url: "https://git-scm.com", color: "#F05032" },
            { name: "GitHub", Icon: GitHubLight, url: "https://github.com", color: "#ffffff" },
            { name: "Linux", Icon: Linux, url: "https://linux.org", color: "#FCC624" },
        ],
    },
    {
        title: "Frontend",
        direction: "left",
        techs: [
            { name: "React", Icon: ReactIcon, url: "https://react.dev", color: "#61DAFB" },
            { name: "Next.js", Icon: NextJs, url: "https://nextjs.org", color: "#ffffff", invert: true },
            { name: "TypeScript", Icon: TypeScript, url: "https://typescriptlang.org", color: "#3178C6" },
            { name: "JavaScript", Icon: JavaScript, url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript", color: "#F7DF1E" },
            { name: "HTML5", Icon: HTML5, url: "https://developer.mozilla.org/en-US/docs/Web/HTML", color: "#E34F26" },
            { name: "CSS3", Icon: CSS3, url: "https://developer.mozilla.org/en-US/docs/Web/CSS", color: "#1572B6" },
            { name: "Tailwind CSS", Icon: TailwindCSS, url: "https://tailwindcss.com", color: "#06B6D4" },
        ],
    },
    {
        title: "Backend & Databases",
        direction: "right",
        techs: [
            { name: "Node.js", Icon: NodeJs, url: "https://nodejs.org", color: "#339933" },
            { name: "FastAPI", Icon: FastAPI, url: "https://fastapi.tiangolo.com", color: "#009688" },
            { name: "MongoDB", Icon: MongoDB, url: "https://mongodb.com", color: "#47A248" },
            { name: "PostgreSQL", Icon: PostgreSQL, url: "https://postgresql.org", color: "#4169E1" },
            { name: "Supabase", Icon: Supabase, url: "https://supabase.com", color: "#3FCF8E" },
            { name: "Firebase", Icon: Firebase, url: "https://firebase.google.com", color: "#FFCA28" },
            { name: "Redis", Icon: Redis, url: "https://redis.io", color: "#DC382D" },
            { name: "Prisma", Icon: Prisma, url: "https://prisma.io", color: "#5A67D8", invert: true },
        ],
    },
]

// Memoized tech item component - pure CSS hover, no heavy effects
const TechItemCard = memo(function TechItemCard({ tech }: { tech: TechItem }) {
    return (
        <a
            href={tech.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group/item relative flex-shrink-0 flex items-center gap-3 px-4 py-3 rounded-xl border border-border/50 bg-card/30 backdrop-blur-sm transition-all duration-300 hover:bg-card/60 hover:border-primary/50 hover:scale-105 hover:-translate-y-1 hover:shadow-lg hover:shadow-primary/10"
        >
            {/* Logo */}
            <div className="transition-transform duration-300 group-hover/item:scale-110">
                {tech.Icon ? (
                    <tech.Icon
                        className={cn(
                            "w-8 h-8",
                            tech.invert && "dark:invert"
                        )}
                    />
                ) : tech.localIcon ? (
                    <LocalIcon
                        name={tech.localIcon}
                        className={tech.invert ? "dark:invert" : undefined}
                    />
                ) : null}
            </div>

            {/* Name */}
            <span className="font-mono text-sm text-muted-foreground group-hover/item:text-foreground transition-colors whitespace-nowrap">
                {tech.name}
            </span>
        </a>
    )
})

// Optimized carousel using CSS animation instead of JS animation frame
const TechCarousel = memo(function TechCarousel({ category }: { category: TechCategory }) {
    const { title, techs, direction = "left" } = category
    const [isPaused, setIsPaused] = useState(false)
    const [isVisible, setIsVisible] = useState(false)
    const containerRef = useRef<HTMLDivElement>(null)

    // Use Intersection Observer to only animate when visible
    useEffect(() => {
        const container = containerRef.current
        if (!container) return

        const observer = new IntersectionObserver(
            ([entry]) => {
                setIsVisible(entry.isIntersecting)
            },
            { threshold: 0.1 }
        )

        observer.observe(container)
        return () => observer.disconnect()
    }, [])

    // Duplicate items for seamless loop
    const items = [...techs, ...techs]

    // Calculate animation duration based on number of items (consistent speed)
    const duration = techs.length * 3 // 3 seconds per item

    return (
        <div className="space-y-4" ref={containerRef}>
            {/* Category Title */}
            <div className="flex items-center gap-3">
                <h3 className="font-mono text-sm uppercase tracking-wider text-primary">{title}</h3>
                <div className="flex-1 h-px bg-gradient-to-r from-primary/50 to-transparent" />
            </div>

            {/* Carousel Container */}
            <div
                className="relative overflow-hidden"
                onMouseEnter={() => setIsPaused(true)}
                onMouseLeave={() => setIsPaused(false)}
            >
                {/* Gradient Masks */}
                <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none" />
                <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none" />

                {/* Scrolling Container - CSS Animation */}
                <div
                    className={cn(
                        "flex gap-6 py-4 w-max",
                        direction === "left" ? "animate-scroll-left" : "animate-scroll-right"
                    )}
                    style={{
                        animationDuration: `${duration}s`,
                        animationPlayState: isPaused || !isVisible ? 'paused' : 'running',
                    }}
                >
                    {items.map((tech, index) => (
                        <TechItemCard 
                            key={`${tech.name}-${index}`} 
                            tech={tech} 
                        />
                    ))}
                </div>
            </div>
        </div>
    )
})

export function TechCarouselSection() {
    return (
        <section id="skills" className="px-4 sm:px-6 py-20 sm:py-28 border-t border-border/30">
            <div className="mx-auto max-w-7xl">
                {/* Header */}
                <div className="mb-12 sm:mb-16 space-y-3">
                    <p className="font-mono text-xs uppercase tracking-[0.25em] sm:tracking-[0.35em] text-primary">
                        Expertise
                    </p>
                    <h2 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
                        Skills & Tech
                    </h2>
                    <p className="max-w-2xl text-base sm:text-lg text-muted-foreground leading-relaxed">
                        Technologies I work with across AI, Cloud Infrastructure, and Full Stack development.
                    </p>
                </div>

                {/* Carousels */}
                <div className="space-y-10">
                    {techCategories.map((category) => (
                        <TechCarousel key={category.title} category={category} />
                    ))}
                </div>
            </div>
        </section>
    )
}
