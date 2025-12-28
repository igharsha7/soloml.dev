"use client"

export function SkillsSection() {
  return (
    <section id="skills" className="px-4 sm:px-6 py-20 sm:py-28 border-t border-border/30">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 sm:mb-14 space-y-3 animate-fade-in-up">
          <p className="font-mono text-xs uppercase tracking-[0.25em] sm:tracking-[0.35em] text-primary">Expertise</p>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">Skills & Tech</h2>
          <p className="max-w-2xl text-base sm:text-lg text-muted-foreground leading-relaxed">
            I specialize in the intersection of AI, Cloud Infrastructure, and Modern Web technologies.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 animate-fade-in-up stagger-2">
          {["AI/ML", "Cloud Architecture", "Web3/Blockchain", "Full Stack Dev"].map((skill, i) => (
            <div
              key={skill}
              className="group relative overflow-hidden rounded-xl border border-border bg-card/40 glass p-6 transition-all duration-400 hover:border-primary/40 hover:bg-card/60 hover-lift"
              style={{ animationDelay: `${i * 100}ms` }}
            >
              <h3 className="text-lg font-bold mb-2 group-hover:text-primary transition-colors">{skill}</h3>
              <p className="text-xs text-muted-foreground">Expertise details coming soon...</p>
              <div className="absolute bottom-0 left-0 h-1 w-0 bg-primary transition-all duration-500 group-hover:w-full" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
