"use client"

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
  return (
    <section id="skills" className="px-4 sm:px-6 py-20 sm:py-28 border-t border-border/30">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-10 sm:mb-14 space-y-3">
          <p className="font-mono text-xs uppercase tracking-[0.25em] sm:tracking-[0.35em] text-primary">
            Expertise
          </p>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
            Skills & Tech
          </h2>
          <p className="max-w-2xl text-base sm:text-lg text-muted-foreground leading-relaxed">
            I specialize in the intersection of AI, Cloud Infrastructure, and Modern Web technologies.
          </p>
        </div>

        {/* Cards */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {skills.map((skill) => (
            <div
              key={skill.title}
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
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
