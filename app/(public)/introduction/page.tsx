"use client";

import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";
import { GlowingEffect } from "@/components/ui/glowing-effect";
import { BlurToPressureText } from "@/components/ui/blur-to-pressure-text";
import {
  Code2,
  Brain,
  Cloud,
  Globe,
  Users,
  Sparkles,
  GraduationCap,
  Github,
  Cpu,
  MessageSquare,
  Lightbulb,
  ArrowRight,
  MapPin,
  BookOpen,
  Zap,
  Heart,
  Terminal,
  PlayCircle
} from "lucide-react";
import Link from "next/link";

export default function IntroductionPage() {
  const [isVisible, setIsVisible] = useState(false);
  const [activeTab, setActiveTab] = useState<"about" | "skills" | "community">("about");

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <div className="relative">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] px-4 sm:px-6 pt-28 sm:pt-32 pb-16 sm:pb-20 flex items-center">
        <div className="mx-auto max-w-6xl w-full">
          <div className="grid lg:grid-cols-5 gap-12 lg:gap-16 items-center">
            {/* Text Content - Takes 3 columns */}
            <div className={cn("lg:col-span-3 space-y-8 opacity-0", isVisible && "animate-fade-in-up")}>
              {/* Name & Title */}
              <div className="space-y-4">
                <div className="flex items-center gap-3 text-muted-foreground">
                  <span className="h-px w-8 bg-primary"></span>
                  <span className="font-mono text-xs uppercase tracking-[0.2em]">Hey, I&apos;m</span>
                </div>

                <h1 className="text-5xl tracking-tight sm:text-6xl lg:text-7xl">
                  <BlurToPressureText
                    text="Harshavardhan"
                    blurDelay={40}
                    minWeight={400}
                    maxWeight={900}
                  />
                </h1>

                <div className="flex items-center gap-4 flex-wrap">
                  <span className="inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-4 py-1.5 font-mono text-sm text-primary">
                    <Terminal className="h-3.5 w-3.5" />
                    soloML
                  </span>
                  <span className="text-muted-foreground text-lg">AI/ML • Cloud • Full Stack</span>
                </div>
              </div>

              {/* Quick Bio */}
              <div className="space-y-4 text-lg text-muted-foreground leading-relaxed max-w-2xl">
                <p>
                  I&apos;m a <span className="text-foreground font-medium">20-year-old developer</span> who
                  can&apos;t stop asking <span className="text-primary">&quot;why&quot;</span> and{" "}
                  <span className="text-primary">&quot;how&quot;</span>. That curiosity has driven me from
                  taking apart gadgets as a kid to building AI systems today.
                </p>
                <p>
                  Currently pursuing CSE with AI/ML specialization at{" "}
                  <span className="text-foreground font-medium">GITAM University</span>, where I also lead
                  the <span className="text-foreground font-medium">GitHub Community GITAM</span>—helping fellow
                  students navigate the ever-changing tech landscape.
                </p>
              </div>

              {/* Quick Stats */}
              <div className="grid grid-cols-3 gap-6 pt-4">
                <div className="space-y-1">
                  <p className="text-3xl font-bold text-foreground">3+</p>
                  <p className="font-mono text-xs text-muted-foreground uppercase tracking-wider">Years Coding</p>
                </div>
                <div className="space-y-1">
                  <p className="text-3xl font-bold text-primary">9+</p>
                  <p className="font-mono text-xs text-muted-foreground uppercase tracking-wider">Projects Built</p>
                </div>
                <div className="space-y-1">
                  <p className="text-3xl font-bold text-foreground">7+</p>
                  <p className="font-mono text-xs text-muted-foreground uppercase tracking-wider">Communities</p>
                </div>
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-wrap gap-4 pt-2">
                <Link
                  href="/#projects"
                  className="group inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3 font-mono text-sm text-primary-foreground transition-all duration-300 hover:bg-primary/90 hover:shadow-lg hover:shadow-primary/25"
                >
                  <span>View My Work</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
                <Link
                  href="/#connect"
                  className="group inline-flex items-center gap-2 rounded-xl border border-border px-6 py-3 font-mono text-sm text-muted-foreground transition-all duration-300 hover:border-foreground hover:text-foreground hover:bg-secondary/50"
                >
                  <MessageSquare className="h-4 w-4" />
                  <span>Let&apos;s Talk</span>
                </Link>
              </div>
            </div>

            {/* Profile Picture - Takes 2 columns */}
            <div className={cn(
              "lg:col-span-2 relative flex justify-center opacity-0",
              isVisible && "animate-fade-in-up stagger-2"
            )}>
              <div className="relative w-[320px] h-[420px]">
                {/* Neural Network Background */}
                <svg
                  className="absolute inset-0 w-full h-full opacity-40"
                  viewBox="0 0 320 420"
                  fill="none"
                >
                  {/* Animated nodes */}
                  {[
                    { cx: 40, cy: 60 }, { cx: 160, cy: 30 }, { cx: 280, cy: 70 },
                    { cx: 30, cy: 180 }, { cx: 290, cy: 160 },
                    { cx: 50, cy: 300 }, { cx: 270, cy: 290 },
                    { cx: 40, cy: 380 }, { cx: 160, cy: 400 }, { cx: 280, cy: 370 },
                  ].map((node, i) => (
                    <g key={i}>
                      <circle
                        cx={node.cx}
                        cy={node.cy}
                        r="4"
                        fill="#ff4444"
                        className="animate-pulse"
                        style={{ animationDelay: `${i * 200}ms` }}
                      />
                      <circle
                        cx={node.cx}
                        cy={node.cy}
                        r="8"
                        fill="none"
                        stroke="#ff4444"
                        strokeWidth="1"
                        opacity="0.3"
                      />
                    </g>
                  ))}
                  {/* Connecting lines */}
                  <g stroke="#ff4444" strokeWidth="1" opacity="0.2">
                    <line x1="40" y1="60" x2="160" y2="30" />
                    <line x1="160" y1="30" x2="280" y2="70" />
                    <line x1="40" y1="60" x2="30" y2="180" />
                    <line x1="280" y1="70" x2="290" y2="160" />
                    <line x1="30" y1="180" x2="50" y2="300" />
                    <line x1="290" y1="160" x2="270" y2="290" />
                    <line x1="50" y1="300" x2="40" y2="380" />
                    <line x1="270" y1="290" x2="280" y2="370" />
                    <line x1="40" y1="380" x2="160" y2="400" />
                    <line x1="160" y1="400" x2="280" y2="370" />
                    {/* Cross connections */}
                    <line x1="30" y1="180" x2="290" y2="160" opacity="0.1" />
                    <line x1="50" y1="300" x2="270" y2="290" opacity="0.1" />
                  </g>
                </svg>

                {/* Ambient red glow */}
                <div className="absolute inset-0 bg-gradient-radial from-primary/20 via-transparent to-transparent blur-2xl scale-110" />

                {/* Profile Image Container */}
                <div className="relative z-10 w-full h-full flex items-center justify-center">
                  {/* Image with duotone effect */}
                  <div
                    className="relative"
                    style={{
                      filter: "drop-shadow(0 0 40px rgba(255, 68, 68, 0.4)) drop-shadow(0 0 80px rgba(255, 68, 68, 0.2))"
                    }}
                  >
                    {/* Grayscale base layer */}
                    <img
                      src="/profile-picture.png"
                      alt="Harshavardhan"
                      className="w-[300px] h-auto max-h-[420px] object-contain relative"
                      style={{
                        filter: "grayscale(100%) contrast(1.15) brightness(0.95)",
                      }}
                    />
                    {/* Red tint overlay - only affects the image pixels */}
                    <img
                      src="/profile-picture.png"
                      alt=""
                      aria-hidden="true"
                      className="absolute inset-0 w-[300px] h-auto max-h-[420px] object-contain pointer-events-none"
                      style={{
                        filter: "grayscale(100%) contrast(1.15) brightness(0.95) sepia(100%) hue-rotate(-15deg) saturate(3)",
                        mixBlendMode: "soft-light",
                        opacity: 0.6,
                      }}
                    />
                  </div>
                </div>

                {/* Scanlines overlay */}
                <div
                  className="absolute inset-0 z-20 pointer-events-none opacity-[0.02]"
                  style={{
                    backgroundImage: "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(255,255,255,0.5) 2px, rgba(255,255,255,0.5) 4px)",
                  }}
                />

                {/* Info card overlay */}
                <div className="absolute -bottom-2 -left-6 z-50 rounded-xl border border-border/50 bg-card/90 backdrop-blur-md p-4 shadow-xl">
                  <div className="flex items-center gap-3">
                    <div className="flex items-center justify-center w-10 h-10 rounded-full bg-primary/10 border border-primary/20">
                      <MapPin className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-mono text-xs text-muted-foreground">Based in</p>
                      <p className="font-medium text-sm">Hyderabad, India</p>
                    </div>
                  </div>
                </div>

                {/* Corner accent - top right */}
                <div className="absolute -top-2 -right-2 w-16 h-16 border-t border-r border-primary/40 rounded-tr-xl" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content - Tabbed Navigation */}
      <section className="relative px-4 sm:px-6 py-16 sm:py-24 border-t border-border/30">
        <div className="mx-auto max-w-6xl">
          {/* Tab Navigation */}
          <div className={cn("mb-12 opacity-0", isVisible && "animate-fade-in-up stagger-1")}>
            <div className="flex flex-wrap gap-2 p-1.5 rounded-xl bg-secondary/30 border border-border/50 w-fit">
              {[
                { id: "about" as const, label: "My Story", icon: BookOpen },
                { id: "skills" as const, label: "What I Do", icon: Code2 },
                { id: "community" as const, label: "Community", icon: Users },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={cn(
                    "flex items-center gap-2 px-5 py-2.5 rounded-lg font-mono text-sm transition-all duration-300",
                    activeTab === tab.id
                      ? "bg-primary text-primary-foreground shadow-md"
                      : "text-muted-foreground hover:text-foreground hover:bg-secondary/50"
                  )}
                >
                  <tab.icon className="h-4 w-4" />
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Tab Content */}
          <div className="min-h-[500px]">
            {/* About Tab */}
            {activeTab === "about" && (
              <div className={cn("space-y-12 opacity-0", isVisible && "animate-fade-in")}>
                {/* Origin Story */}
                <div className="grid lg:grid-cols-2 gap-12">
                  <div className="space-y-6">
                    <div>
                      <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary mb-3">
                        How It Started
                      </p>
                      <h2 className="text-3xl font-bold tracking-tight">
                        The Curious Kid Who Never Stopped Asking
                      </h2>
                    </div>
                    <div className="space-y-4 text-muted-foreground leading-relaxed">
                      <p>
                        I&apos;ve been fascinated by technology for as long as I can remember. While other
                        kids were content with just using gadgets, I was the one asking <em>&quot;but how does
                          it actually work?&quot;</em> That curiosity led me down the rabbit hole of
                        programming, hardware, and everything in between.
                      </p>
                      <p>
                        Growing up, I spent countless hours watching <span className="text-foreground">Linus Tech Tips</span>,
                        <span className="text-foreground"> MKBHD</span>, and <span className="text-foreground">Mrwhosetheboss</span>—absorbing
                        everything about PCs, servers, and the tech industry.
                      </p>
                    </div>
                  </div>

                  <div className="space-y-6">
                    <div>
                      <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary mb-3">
                        The Learning Style
                      </p>
                      <h2 className="text-3xl font-bold tracking-tight">
                        Visualize, Understand, Explain
                      </h2>
                    </div>
                    <div className="space-y-4 text-muted-foreground leading-relaxed">
                      <p>
                        I&apos;m a visual learner. Complex concepts click for me when I can see them, map them
                        out, and understand the relationships between components. This learning style has
                        given me a unique superpower: <span className="text-foreground">explaining complex
                          tech to people who aren&apos;t technical</span>.
                      </p>
                      <p>
                        Whether it&apos;s breaking down how neural networks learn or explaining cloud architecture,
                        I love making the intimidating accessible.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Timeline */}
                <div className="pt-8">
                  <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary mb-6">
                    The Journey So Far
                  </p>
                  <div className="relative">
                    <div className="absolute left-4 top-0 bottom-0 w-px bg-gradient-to-b from-primary via-primary/50 to-transparent" />

                    <div className="space-y-8">
                      {[
                        {
                          period: "Early Days",
                          title: "First Lines of Code",
                          description: "Started with HTML/CSS, broke things, learned from mistakes. The feedback loop was addictive.",
                          icon: Terminal,
                        },
                        {
                          period: "Discovery",
                          title: "Found My Passion in AI/ML",
                          description: "Trained my first model, saw it make predictions, and was hooked. The idea that machines could learn fascinated me.",
                          icon: Brain,
                        },
                        {
                          period: "2023 - Present",
                          title: "GITAM & Beyond",
                          description: "Pursuing CSE with AI/ML specialization. Started leading the GitHub Community. Attending every tech meetup I could find.",
                          icon: GraduationCap,
                        },
                        {
                          period: "Now",
                          title: "Building in Public",
                          description: "Working on multiple projects, learning something new every day, and sharing the journey with the community.",
                          icon: Zap,
                        },
                      ].map((item) => (
                        <div key={item.title} className="relative pl-12">
                          <div className="absolute left-0 top-0 w-8 h-8 rounded-full bg-card border-2 border-primary/50 flex items-center justify-center">
                            <item.icon className="h-4 w-4 text-primary" />
                          </div>
                          <div className="pt-0.5">
                            <p className="font-mono text-xs text-muted-foreground mb-1">{item.period}</p>
                            <h3 className="font-bold text-lg mb-2">{item.title}</h3>
                            <p className="text-muted-foreground text-sm leading-relaxed">{item.description}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Skills Tab */}
            {activeTab === "skills" && (
              <div className={cn("space-y-12 opacity-0", isVisible && "animate-fade-in")}>
                <div className="grid sm:grid-cols-2 gap-6">
                  {[
                    {
                      icon: Brain,
                      title: "AI & Machine Learning",
                      description: "From classical ML to deep learning and LLMs. Building models that learn, predict, and generate. Currently exploring LangChain, RAG systems, and multi-agent architectures.",
                      techs: ["Python", "TensorFlow", "PyTorch", "LangChain", "Scikit-learn"],
                    },
                    {
                      icon: Cloud,
                      title: "Cloud & Infrastructure",
                      description: "Designing and deploying scalable systems on cloud platforms. Containerization, orchestration, and infrastructure as code.",
                      techs: ["AWS", "GCP", "Docker", "Kubernetes", "Terraform"],
                    },
                    {
                      icon: Globe,
                      title: "Full Stack Development",
                      description: "End-to-end web applications from database design to pixel-perfect frontends. Modern frameworks and best practices.",
                      techs: ["Next.js", "React", "TypeScript", "Node.js", "PostgreSQL"],
                    },
                    {
                      icon: Cpu,
                      title: "Hardware & Systems",
                      description: "PC building enthusiast. Understanding the hardware that runs our software. Server configurations, performance optimization.",
                      techs: ["PC Building", "Linux", "Networking", "Server Admin"],
                    },
                  ].map((skill) => (
                    <div
                      key={skill.title}
                      className="relative rounded-2xl border border-border/50 p-2"
                    >
                      <GlowingEffect
                        spread={40}
                        glow={true}
                        disabled={false}
                        proximity={64}
                        inactiveZone={0.01}
                      />
                      <div className="relative rounded-xl bg-card/50 p-6 h-full">
                        <skill.icon className="h-8 w-8 text-primary mb-4" />
                        <h3 className="font-bold text-xl mb-3">{skill.title}</h3>
                        <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                          {skill.description}
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {skill.techs.map((tech) => (
                            <span
                              key={tech}
                              className="rounded-md bg-secondary/50 border border-border/50 px-2 py-1 font-mono text-xs text-muted-foreground"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* What I'm Currently Learning */}
                <div className="relative rounded-2xl border border-border/50 p-2">
                  <GlowingEffect
                    spread={40}
                    glow={true}
                    disabled={false}
                    proximity={64}
                    inactiveZone={0.01}
                  />
                  <div className="relative rounded-xl bg-card/50 p-6 sm:p-8">
                    <div className="flex items-center gap-3 mb-4">
                      <Sparkles className="h-5 w-5 text-primary animate-pulse" />
                      <h3 className="font-mono text-sm uppercase tracking-wider text-primary">
                        Currently Exploring
                      </h3>
                    </div>
                    <p className="text-muted-foreground leading-relaxed mb-4">
                      I&apos;m always learning something new. Right now, I&apos;m diving deeper into:
                    </p>
                    <div className="flex flex-wrap gap-3">
                      {["LangGraph", "Multi-Agent Systems", "RAG Pipelines", "Vector Databases", "Chaos Engineering"].map((topic) => (
                        <span
                          key={topic}
                          className="rounded-full bg-primary/10 border border-primary/30 px-4 py-2 font-mono text-sm text-primary"
                        >
                          {topic}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Community Tab */}
            {activeTab === "community" && (
              <div className={cn("space-y-12 opacity-0", isVisible && "animate-fade-in")}>
                {/* GitHub Community Lead */}
                <div className="relative rounded-2xl border border-border/50 p-2">
                  <GlowingEffect
                    spread={40}
                    glow={true}
                    disabled={false}
                    proximity={64}
                    inactiveZone={0.01}
                  />
                  <div className="relative rounded-xl bg-card/50 overflow-hidden">
                    <div className="p-6 sm:p-8 border-b border-border/30">
                      <div className="flex items-start gap-4">
                        <div className="flex items-center justify-center w-14 h-14 rounded-xl bg-primary/10 border border-primary/30">
                          <Github className="h-7 w-7 text-primary" />
                        </div>
                        <div>
                          <h3 className="font-bold text-2xl mb-2">GitHub Community GITAM</h3>
                          <p className="text-muted-foreground">Community Lead • Helping students navigate tech</p>
                        </div>
                      </div>
                    </div>
                    <div className="p-6 sm:p-8">
                      <p className="text-muted-foreground leading-relaxed mb-6">
                        As the lead of GitHub Community at GITAM, I help juniors and peers understand the
                        current tech landscape. From Git workflows to open source contributions, from
                        understanding industry trends to building their first projects—I&apos;m there to guide
                        and support.
                      </p>
                      <div className="grid sm:grid-cols-3 gap-4">
                        <div className="rounded-lg bg-secondary/30 border border-border/30 p-4 text-center">
                          <p className="text-2xl font-bold text-foreground">100+</p>
                          <p className="font-mono text-xs text-muted-foreground">Students Mentored</p>
                        </div>
                        <div className="rounded-lg bg-secondary/30 border border-border/30 p-4 text-center">
                          <p className="text-2xl font-bold text-primary">10+</p>
                          <p className="font-mono text-xs text-muted-foreground">Sessions Conducted</p>
                        </div>
                        <div className="rounded-lg bg-secondary/30 border border-border/30 p-4 text-center">
                          <p className="text-2xl font-bold text-foreground">2025</p>
                          <p className="font-mono text-xs text-muted-foreground">Started Leading</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Communities Grid */}
                <div>
                  <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary mb-4">
                    Communities I&apos;m Part Of
                  </p>
                  <p className="text-muted-foreground mb-6 max-w-2xl">
                    I actively attend meetups and events from various tech communities in Hyderabad.
                  </p>
                  <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    {[
                      { name: "Hyd DAO", type: "Web3" },
                      { name: "MongoDB", type: "Database" },
                      { name: "Postman", type: "API" },
                      { name: "GitHub", type: "Open Source" },
                      { name: "HydPy", type: "Python" },
                      { name: "GDG Hyderabad", type: "Google" },
                      { name: "GDG Cloud Hyd", type: "Cloud" },
                    ].map((community) => (
                      <div
                        key={community.name}
                        className="relative rounded-xl border border-border/50 p-1"
                      >
                        <GlowingEffect
                          spread={30}
                          glow={true}
                          disabled={false}
                          proximity={48}
                          inactiveZone={0.01}
                        />
                        <div className="relative rounded-lg bg-card/50 p-4">
                          <p className="font-medium text-foreground">
                            {community.name}
                          </p>
                          <p className="font-mono text-xs text-muted-foreground">{community.type}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Why Community */}
                <div className="relative rounded-2xl border border-border/50 p-2">
                  <GlowingEffect
                    spread={40}
                    glow={true}
                    disabled={false}
                    proximity={64}
                    inactiveZone={0.01}
                  />
                  <div className="relative rounded-xl bg-card/50 p-6 sm:p-8">
                    <div className="flex items-center gap-3 mb-4">
                      <Heart className="h-5 w-5 text-primary" />
                      <h3 className="font-bold text-xl">Why Community Matters</h3>
                    </div>
                    <p className="text-muted-foreground leading-relaxed">
                      The best way to grow is through community. Every meetup, every conversation, every
                      shared struggle and success—they all contribute to who I am as a developer.
                      There&apos;s something magical about being in a room full of people who are just as
                      curious and passionate as you are.
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="relative px-4 sm:px-6 py-16 sm:py-24 border-t border-border/30">
        <div className="mx-auto max-w-4xl text-center">
          <div className={cn("opacity-0", isVisible && "animate-fade-in-up")}>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-6">
              Let&apos;s Build Something Together
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto mb-8">
              Whether you want to collaborate on a project, discuss ideas, or just say hi—I&apos;m
              always open to connecting with fellow builders and learners.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link
                href="/#projects"
                className="group inline-flex items-center gap-2 rounded-xl bg-primary px-8 py-4 font-mono text-sm text-primary-foreground transition-all duration-300 hover:bg-primary/90 hover:shadow-lg hover:shadow-primary/25"
              >
                <PlayCircle className="h-4 w-4" />
                <span>Explore My Projects</span>
              </Link>
              <Link
                href="/#connect"
                className="group inline-flex items-center gap-2 rounded-xl border border-border px-8 py-4 font-mono text-sm text-foreground transition-all duration-300 hover:border-primary hover:bg-primary/5"
              >
                <MessageSquare className="h-4 w-4" />
                <span>Get in Touch</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
