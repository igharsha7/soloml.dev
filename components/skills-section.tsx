"use client"

import { useRef } from "react"
import { motion, useScroll, useTransform } from "framer-motion"

const skills = [
  {
    title: "AI/ML",
    description: "Building intelligent systems with modern ML frameworks and LLMs.",
    techs: ["PyTorch", "TensorFlow", "LangChain", "OpenAI"]
  },
  {
    title: "Cloud Architecture",
    description: "Designing scalable, resilient infrastructure on major cloud platforms.",
    techs: ["AWS", "GCP", "Azure", "Kubernetes"]
  },
  {
    title: "Web3/Blockchain",
    description: "Developing decentralized applications and smart contracts.",
    techs: ["Solidity", "Ethereum", "Web3.js", "IPFS"]
  },
  {
    title: "Full Stack Dev",
    description: "Creating end-to-end applications with modern frameworks.",
    techs: ["Next.js", "React", "Node.js", "PostgreSQL"]
  },
]

export function SkillsSection() {
  const containerRef = useRef<HTMLDivElement>(null)
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  })

  // Different speeds for parallax depth effect
  const titleY = useTransform(scrollYProgress, [0, 1], [60, -60])
  const subtitleY = useTransform(scrollYProgress, [0, 1], [40, -40])
  const card1Y = useTransform(scrollYProgress, [0, 1], [80, -40])
  const card2Y = useTransform(scrollYProgress, [0, 1], [100, -60])
  const card3Y = useTransform(scrollYProgress, [0, 1], [80, -40])
  const card4Y = useTransform(scrollYProgress, [0, 1], [100, -60])
  
  const cardTransforms = [card1Y, card2Y, card3Y, card4Y]

  return (
    <section id="skills" ref={containerRef} className="px-4 sm:px-6 py-20 sm:py-28 border-t border-border/30 overflow-hidden">
      <div className="mx-auto max-w-7xl">
        {/* Header with parallax */}
        <div className="mb-10 sm:mb-14 space-y-3">
          <motion.p 
            style={{ y: titleY }}
            className="font-mono text-xs uppercase tracking-[0.25em] sm:tracking-[0.35em] text-primary"
          >
            Expertise
          </motion.p>
          <motion.h2 
            style={{ y: titleY }}
            className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl"
          >
            Skills & Tech
          </motion.h2>
          <motion.p 
            style={{ y: subtitleY }}
            className="max-w-2xl text-base sm:text-lg text-muted-foreground leading-relaxed"
          >
            I specialize in the intersection of AI, Cloud Infrastructure, and Modern Web technologies.
          </motion.p>
        </div>

        {/* Cards with staggered parallax */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {skills.map((skill, i) => (
            <motion.div
              key={skill.title}
              style={{ y: cardTransforms[i] }}
              className="group relative overflow-hidden rounded-xl border border-border/50 bg-card/20 backdrop-blur-sm p-6 transition-all duration-400 hover:border-primary/40 hover:bg-card/40 hover-lift"
            >
              <h3 className="text-lg font-bold mb-2 group-hover:text-primary transition-colors">{skill.title}</h3>
              <p className="text-sm text-muted-foreground mb-4">{skill.description}</p>
              <div className="flex flex-wrap gap-2">
                {skill.techs.map((tech) => (
                  <span
                    key={tech}
                    className="px-2 py-1 rounded-md bg-secondary/30 text-xs font-mono text-muted-foreground"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              <div className="absolute bottom-0 left-0 h-1 w-0 bg-primary transition-all duration-500 group-hover:w-full" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
