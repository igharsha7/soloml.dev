"use client"

import { cn } from "@/lib/utils"

const timelineItems = [
  {
    year: "2025",
    title: "soloML Founder",
    description: "Launched soloML workspace to focus on AI/ML infrastructure and cloud-native applications.",
    tag: "current",
  },
  {
    year: "2024",
    title: "Senior AI Engineer",
    description: "Led development of distributed LLM systems and implemented RAG pipelines for enterprise clients.",
    tag: "experience",
  },
  {
    year: "2023",
    title: "Cloud Architect",
    description: "Designed and scaled multi-cloud environments, focusing on high availability and security.",
    tag: "experience",
  },
  {
    year: "2022",
    title: "Full Stack Developer",
    description: "Built and deployed various Web3 and decentralized finance applications.",
    tag: "experience",
  },
]

export function Timeline() {
  return (
    <section id="timeline" className="px-4 sm:px-6 py-20 sm:py-28 border-t border-border/30">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 sm:mb-14 space-y-3 animate-fade-in-up">
          <p className="font-mono text-xs uppercase tracking-[0.25em] sm:tracking-[0.35em] text-primary">History</p>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">The Journey</h2>
          <p className="max-w-2xl text-base sm:text-lg text-muted-foreground leading-relaxed">
            My evolution through the digital landscape, from systems engineering to AI innovation.
          </p>
        </div>

        <div className="relative space-y-8 before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-border before:to-transparent">
          {timelineItems.map((item, index) => (
            <div
              key={index}
              className={cn(
                "relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group animate-fade-in-up",
              )}
              style={{ animationDelay: `${index * 150}ms` }}
            >
              {/* Dot */}
              <div className="flex items-center justify-center w-10 h-10 rounded-full border border-border/50 bg-card/20 backdrop-blur-sm absolute left-0 md:left-1/2 md:-ml-5 z-10 transition-all duration-300 group-hover:border-primary/50 group-hover:bg-primary/10">
                <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              </div>

              {/* Content */}
              <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] rounded-xl border border-border/50 bg-card/20 backdrop-blur-sm p-6 transition-all duration-400 hover:border-primary/40 hover:bg-card/40 hover-lift">
                <div className="flex items-center justify-between gap-4 mb-2">
                  <span className="font-mono text-sm font-bold text-primary">{item.year}</span>
                  <span className="px-2 py-0.5 rounded-md border border-border bg-secondary/50 font-mono text-[10px] uppercase text-muted-foreground group-hover:text-foreground transition-colors">
                    {item.tag}
                  </span>
                </div>
                <h3 className="text-lg font-bold mb-2 group-hover:text-gradient transition-all duration-300">
                  {item.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
