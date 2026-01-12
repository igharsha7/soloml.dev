"use client"

import { useState, useRef, useEffect, useCallback } from "react"
import { useRouter } from "next/navigation"
import { cn } from "@/lib/utils"

interface TerminalLine {
  type: "input" | "output" | "ascii" | "error" | "system"
  content: string
  isTyping?: boolean
}

// ASCII Art
const ASCII_LOGO = `
                 _       __  __ _     
      ___  ___  | | ___  |  \\/  | |    
     / __|/ _ \\ | |/ _ \\ | |\\/| | |    
     \\__ \\ (_) || | (_) || |  | | |___ 
     |___/\\___/ |_|\\___/ |_|  |_|_____|
                                       
`

const NEOFETCH = `
      ___          harsha@soloml
     /   \\         -------------
    |  o  |   OS    > Brain.js v25.0
    |     |   Host  > Hyderabad, India
     \\___/    Kernel> AI/ML + Cloud + Web3
              Shell > TypeScript/Python
    [=====]   DE    > VS Code + Neovim
    [=====]   WM    > Next.js 16
    [=====]   Theme > Dark Mode Only
    [=====]   GPU   > RTX 4060 Ti 8GB
    [=====]   CPU   > i5-13600K
              RAM   > 16GB @ 3600MHz
`

const COFFEE_ASCII = `
       ( (
        ) )
      ........
      |      |]
      \\      /
       \`----'
    Brewing coffee...
`

const HACK_FRAMES = [
  "Initializing kernel exploit...",
  "Bypassing firewall... [##--------] 20%",
  "Injecting payload... [####------] 40%",
  "Decrypting mainframe... [######----] 60%",
  "Accessing root... [########--] 80%",
  "ACCESS GRANTED [##########] 100%",
  "",
  "Just kidding. This is a portfolio website.",
]

const GAMING_QUOTES = [
  "GG EZ (it was not ez)",
  "I'm not camping, I'm strategically waiting.",
  "Lag killed me, definitely not my aim.",
  "One more game... *3 hours later*",
  "It's not about the KD, it's about sending a message.",
  "Trust the process, mute the teammates.",
  "Skill issue? Nah, gaming chair issue.",
  "I'm not toxic, I'm competitively passionate.",
]

const DEV_JOKES = [
  "Why do programmers prefer dark mode? Because light attracts bugs.",
  "A SQL query walks into a bar, walks up to two tables and asks, 'Can I join you?'",
  "Why do Java developers wear glasses? Because they can't C#.",
  "There are only 10 types of people: those who understand binary and those who don't.",
  "// This code works, I have no idea why.",
  "It works on my machine ¯\\_(ツ)_/¯",
  "Console.log('I am a senior developer now')",
  "Git commit -m 'Fixed bug' (narrator: he did not fix the bug)",
]

const FORTUNES = [
  "A great opportunity will present itself. git push it.",
  "Your code will compile on the first try today. (Just kidding)",
  "The mass of all the stars in the universe are nothing compared to your tech debt.",
  "Today's mass deployment will go smoothly. Probably. Maybe. Backup first.",
  "You will find that one missing semicolon within the hour.",
  "Stack Overflow will have the exact answer you need.",
  "Your pull request will be approved without changes requested.",
]

// Command handlers
const commands: Record<string, (args: string[], state: TerminalState) => CommandResult> = {
  help: () => ({
    output: `
SOLOML TERMINAL v1.0 - Available Commands
==========================================

[CORE]           [PROFESSIONAL]    [PC BUILD]      [GAMING]
 help             skills            specs/build     games
 clear            projects          benchmark       steam
 whoami           resume            rgb             nowplaying
 about            contact           temps           gg
 neofetch         github            fps
                  stack
                  learning

[AI/ML]          [NAVIGATION]      [EASTER EGGS]
 train            home              Try: sudo, hack, vim,
 predict          intro             coffee, matrix, party,
 gpu              ls                flip, roll, fortune...
 epoch            cd <page>         Type 'snake' for a game!
`,
    type: "output",
  }),

  clear: () => ({ output: "", type: "system", clear: true }),

  whoami: () => ({
    output: `
+------------------------------------------+
|  Harshavardhan (igharsha7)               |
|  ------------------------------------    |
|  > AI/ML Engineer & Full Stack Dev       |
|  > Hyderabad, India                      |
|  > GITAM University - AI/ML              |
|  > GitHub Community Lead                 |
|                                          |
|  Building at the intersection of         |
|  AI, Cloud, and Web technologies.        |
+------------------------------------------+
`,
    type: "output",
  }),

  about: () => ({
    output: `
Welcome to my digital workspace where AI meets infrastructure.

I'm Harshavardhan - a developer who started with Python in 2018, 
got deep into PC building and hardware in 2019-2021, and now I'm 
pursuing AI/ML at GITAM University.

I build intelligent systems, architect cloud solutions, explore 
decentralized technologies, and craft full-stack applications. 
Currently focused on LLMs, RAG systems, Multi-Agent architectures, 
and modern web development.

When I'm not coding, you'll find me gaming (FPS enthusiast!) or 
tinkering with my PC build.

This is where ideas transform into reality, one line of code at a time.
`,
    type: "output",
  }),

  neofetch: () => ({ output: NEOFETCH, type: "output" }),

  skills: () => ({
    output: `
TECHNICAL SKILLS
================

Languages
  Python      [#################---]  85%
  TypeScript  [###############-----]  75%
  JavaScript  [###############-----]  75%
  Java        [##########----------]  50%

AI/ML
  TensorFlow  [#############-------]  65%
  PyTorch     [###########---------]  55%
  LangChain   [#############-------]  65%
  RAG Systems [##############------]  70%

Cloud & DevOps
  AWS         [#############-------]  65%
  Vercel      [################----]  80%
  Docker      [###########---------]  55%

Frontend
  React/Next  [################----]  80%
  Tailwind    [##################--]  90%
`,
    type: "output",
  }),

  projects: () => ({
    output: `
PROJECTS
========

> soloML Portfolio
  This website! Built with Next.js 16, React 19,
  Three.js, and lots of caffeine.
  https://soloml.dev

> Stock Predictor ML Model
  Linear regression model for stock price prediction.
  My first ML project (2024).

> More projects coming soon...
  Currently building in public. Stay tuned!

View all: https://github.com/igharsha7
`,
    type: "output",
  }),

  learning: () => ({
    output: `
LEARNING LOG
============

An append-only chronicle of my learning journey.
Updated every 2 days with new skills, technologies,
and insights.

Categories:
  [AI/ML]       - LLMs, RAG, Multi-Agent Systems
  [Web Dev]     - React, Next.js, TypeScript
  [DevOps]      - Docker, K8s, Cloud
  [System Design] - Architecture, Scaling

Opening learning log...
> /learning
`,
    type: "output",
    action: () => window.location.href = "/learning",
  }),

  resume: () => ({
    output: `
Resume

Downloading resume.pdf...
> /resume.pdf

[Note: Make sure resume.pdf exists in the public folder!]
`,
    type: "output",
    action: () => window.open("/resume.pdf", "_blank"),
  }),

  contact: () => ({
    output: `
CONTACT
=======

  Email     >  harsha@soloml.dev
  GitHub    >  github.com/igharsha7
  X/Twitter >  x.com/LUCIFER007YT
  LinkedIn  >  linkedin.com/in/igharsha7
  Steam     >  steamcommunity.com/id/igharsha7

  DMs are open! Let's build something cool together.
`,
    type: "output",
  }),

  github: () => ({
    output: `
GitHub Profile

Opening github.com/igharsha7...
`,
    type: "output",
    action: () => window.open("https://github.com/igharsha7", "_blank"),
  }),

  stack: () => ({
    output: `
CURRENT FAVORITE STACK
======================

  > Vercel      - Deployment & Edge Functions
  > TensorFlow  - ML/AI Models & Training
  > AWS         - Cloud Infrastructure & Services

  + Next.js, TypeScript, Python, Tailwind CSS
`,
    type: "output",
  }),

  specs: () => ({
    output: `
PC BUILD SPECS
==============

  +-------+---------------------------+
  | GPU   | NVIDIA RTX 4060 Ti        |
  |       | 8GB GDDR6 VRAM            |
  +-------+---------------------------+
  | CPU   | Intel Core i5-13600K      |
  |       | 14 Cores / 20 Threads     |
  +-------+---------------------------+
  | RAM   | 16GB DDR4                 |
  |       | 3600MHz                   |
  +-------+---------------------------+

  Status: Ready for gaming & ML training!
`,
    type: "output",
  }),

  build: () => commands.specs([], {} as TerminalState),

  benchmark: () => ({
    output: "benchmark",
    type: "system",
    animation: "benchmark",
  }),

  rgb: (args, state) => ({
    output: state.rgbMode 
      ? `
RGB Mode: DISABLED
------------------
Your eyes thank you.
Power consumption: -500W
Gamer cred: Lost
`
      : `
RGB Mode: ENABLED
-----------------
 R  G  B    R  G  B    R  G  B
[#][#][#]  [#][#][#]  [#][#][#]

+500% FPS (not really)
+1000 Gamer Points
RTX 4060 Ti is now GAMING

WARNING: May cause seizures of joy
`,
    type: "output",
    toggleRgb: true,
  }),

  temps: () => ({
    output: `
SYSTEM TEMPERATURES
-------------------
CPU: ${55 + Math.floor(Math.random() * 15)}C  [########--] Normal
GPU: ${48 + Math.floor(Math.random() * 12)}C  [#######---] Cool
SSD: ${35 + Math.floor(Math.random() * 8)}C   [#####-----] Chill
RAM: ${42 + Math.floor(Math.random() * 6)}C   [######----] Fine

Status: All systems nominal
`,
    type: "output",
  }),

  fps: () => ({
    output: `
FPS COUNTER
-----------
Current FPS: ${Math.floor(Math.random() * 30) + 60}
Average FPS: ${Math.floor(Math.random() * 20) + 55}
1% Low: ${Math.floor(Math.random() * 15) + 45}

This website is running at cinematic ${Math.floor(Math.random() * 10) + 58} FPS.
(Your RTX 4060 Ti is crying at being used for a website)
`,
    type: "output",
  }),

  games: () => ({
    output: `
FAVORITE GAMES
--------------
* Call of Duty Series (MW, MW2, MW3, Warzone)
* Counter-Strike 2
* Open World RPGs (Witcher 3, Cyberpunk 2077, GTA V)
* FPS Games in general

Genre preference: If it has guns and explosions, I'm in.

Current addiction level: [########--] 80%
`,
    type: "output",
  }),

  steam: () => ({
    output: `
Steam Profile

Opening Steam profile...
> steamcommunity.com/id/igharsha7
`,
    type: "output",
    action: () => window.open("https://steamcommunity.com/id/igharsha7", "_blank"),
  }),

  nowplaying: () => ({
    output: `
NOW PLAYING
-----------
Call of Duty: Modern Warfare 3 (2023)

Status: Probably getting wrecked in multiplayer
Mood: "One more match" (x47)
`,
    type: "output",
  }),

  gg: () => ({
    output: `\n${GAMING_QUOTES[Math.floor(Math.random() * GAMING_QUOTES.length)]}\n`,
    type: "output",
  }),

  // Easter Eggs
  "sudo rm -rf /": () => ({
    output: `
Permission denied.

Nice try. Did you really think that would work? 
This is a portfolio website, not your Linux box.
`,
    type: "error",
  }),

  "sudo hire-me": () => ({
    output: "hire",
    type: "system",
    animation: "hire",
  }),

  hack: () => ({
    output: "hack",
    type: "system",
    animation: "hack",
  }),

  coffee: () => ({
    output: COFFEE_ASCII,
    type: "output",
  }),

  ping: (args) => ({
    output: `
PING ${args[0] || "google.com"} (142.250.185.78): 56 data bytes
64 bytes from 142.250.185.78: icmp_seq=0 ttl=117 time=${Math.floor(Math.random() * 20) + 10}ms
64 bytes from 142.250.185.78: icmp_seq=1 ttl=117 time=${Math.floor(Math.random() * 20) + 10}ms
64 bytes from 142.250.185.78: icmp_seq=2 ttl=117 time=${Math.floor(Math.random() * 20) + 10}ms

--- ${args[0] || "google.com"} ping statistics ---
3 packets transmitted, 3 received, 0% packet loss

(This is fake. You're in a web browser.)
`,
    type: "output",
  }),

  matrix: () => ({
    output: "matrix",
    type: "system",
    animation: "matrix",
  }),

  party: () => ({
    output: "party",
    type: "system",
    animation: "party",
  }),

  flip: () => ({
    output: `\nFlipping coin...\n\nResult: ${Math.random() > 0.5 ? "HEADS" : "TAILS"}\n`,
    type: "output",
  }),

  roll: () => ({
    output: `\nRolling dice...\n\nResult: ${Math.floor(Math.random() * 6) + 1}\n`,
    type: "output",
  }),

  fortune: () => ({
    output: `\n${FORTUNES[Math.floor(Math.random() * FORTUNES.length)]}\n`,
    type: "output",
  }),

  joke: () => ({
    output: `\n${DEV_JOKES[Math.floor(Math.random() * DEV_JOKES.length)]}\n`,
    type: "output",
  }),

  secret: () => ({
    output: `
There are 7 secret commands hidden in this terminal.
You've found ${Math.floor(Math.random() * 4) + 1} so far.

Hint: Try some classic Linux memes...
`,
    type: "output",
  }),

  history: (args, state) => ({
    output: state.history.length > 0 
      ? `\nCommand History:\n${state.history.map((cmd, i) => `  ${i + 1}. ${cmd}`).join("\n")}\n`
      : "\nNo commands in history yet.\n",
    type: "output",
  }),

  exit: () => ({
    output: `
You can check out any time you like,
But you can never leave...

(Redirecting to home in 3 seconds)
`,
    type: "output",
    action: () => setTimeout(() => window.location.href = "/", 3000),
  }),

  vim: () => ({
    output: "vim",
    type: "system",
    animation: "vim",
  }),

  emacs: () => ({
    output: `
Ah, I see you're a person of culture.

Loading Emacs...
Just kidding. This is a web terminal.
But respect for the choice.
`,
    type: "output",
  }),

  btw: () => ({
    output: `
I use Arch btw.

(I don't actually. But it's tradition.)
`,
    type: "output",
  }),

  "404": () => ({
    output: `
  _  _    ___  _  _   
 | || |  / _ \\| || |  
 | || |_| | | | || |_ 
 |__   _| |_| |__   _|
    |_|  \\___/   |_|  

Page not found. But you found this!
`,
    type: "output",
  }),

  // AI/ML Commands
  train: () => ({
    output: "train",
    type: "system",
    animation: "train",
  }),

  predict: () => ({
    output: `
PREDICTION MODEL v1.0
---------------------
Input: Analyzing visitor profile...

Processing...

Prediction: You will hire me.
Confidence: 99.97%
Loss: 0.0003

Model says: "Trust the gradient descent."
`,
    type: "output",
  }),

  gpu: () => ({
    output: `
GPU STATUS (NVIDIA RTX 4060 Ti)
-------------------------------
CUDA Version: 12.3
Driver: 545.84
Memory: 8192 MB GDDR6
Utilization: ${Math.floor(Math.random() * 30) + 5}%
Temperature: ${Math.floor(Math.random() * 15) + 50}C
Power: ${Math.floor(Math.random() * 50) + 80}W / 160W

Status: Ready for ML training
VRAM: [####------] ${Math.floor(Math.random() * 3) + 1}.2 GB / 8 GB used
`,
    type: "output",
  }),

  epoch: () => ({
    output: `
TRAINING LOG
------------
Epoch 1/100  [####################] loss: 0.8234 acc: 0.4521
Epoch 2/100  [####################] loss: 0.6891 acc: 0.5834
Epoch 3/100  [####################] loss: 0.5123 acc: 0.6912
Epoch 4/100  [####################] loss: 0.3456 acc: 0.7823
Epoch 5/100  [####################] loss: 0.2134 acc: 0.8534
...
Epoch 100/100 [####################] loss: 0.0234 acc: 0.9891

Training complete! Model saved to /models/brain.h5
`,
    type: "output",
  }),

  // Navigation
  home: () => ({
    output: "Navigating to home...",
    type: "output",
    navigate: "/",
  }),

  intro: () => ({
    output: "Navigating to introduction...",
    type: "output",
    navigate: "/introduction",
  }),

  ls: () => ({
    output: `
Available Pages
---------------
drwxr-xr-x  home/         - Main landing page
drwxr-xr-x  introduction/ - About me & journey
drwxr-xr-x  projects/     - Project showcase
drwxr-xr-x  learning/     - Learning log
drwxr-xr-x  ask/          - You are here!

Use 'cd <page>' to navigate.
`,
    type: "output",
  }),

  cd: (args) => {
    const page = args[0]?.toLowerCase()
    const pages: Record<string, string> = {
      home: "/",
      introduction: "/introduction",
      intro: "/introduction",
      projects: "/projects",
      learning: "/learning",
      log: "/learning",
      ask: "/ask",
      "~": "/",
      "..": "/",
    }
    
    if (!page) {
      return { output: "Usage: cd <page>\nTry: cd home, cd introduction, cd projects, cd learning", type: "error" }
    }
    
    if (pages[page]) {
      return { output: `Navigating to ${page}...`, type: "output", navigate: pages[page] }
    }
    
    return { output: `cd: no such directory: ${page}`, type: "error" }
  },

  // Mini game
  snake: () => ({
    output: "snake",
    type: "system",
    animation: "snake",
  }),
}

// Aliases
commands["sudo"] = (args) => {
  const fullCommand = args.join(" ")
  if (fullCommand === "rm -rf /" || fullCommand === "rm -rf / --no-preserve-root") {
    return commands["sudo rm -rf /"]([], {} as TerminalState)
  }
  if (fullCommand === "hire-me" || fullCommand === "hire me") {
    return commands["sudo hire-me"]([], {} as TerminalState)
  }
  return { output: "sudo: command not found. Try 'sudo hire-me' 😉", type: "error" }
}

interface CommandResult {
  output: string
  type: "input" | "output" | "ascii" | "error" | "system"
  clear?: boolean
  action?: () => void
  navigate?: string
  toggleRgb?: boolean
  animation?: string
}

interface TerminalState {
  history: string[]
  rgbMode: boolean
}

interface TerminalProps {
  hideHeader?: boolean
}

export function Terminal({ hideHeader = false }: TerminalProps) {
  const [lines, setLines] = useState<TerminalLine[]>([
    { type: "ascii", content: ASCII_LOGO },
    { type: "system", content: "Welcome to soloML Terminal v1.0" },
    { type: "system", content: "Type 'help' to see available commands.\n" },
  ])
  const [input, setInput] = useState("")
  const [historyIndex, setHistoryIndex] = useState(-1)
  const [commandHistory, setCommandHistory] = useState<string[]>([])
  const [rgbMode, setRgbMode] = useState(false)
  const [isTyping, setIsTyping] = useState(false)
  const [showSnake, setShowSnake] = useState(false)
  const [animation, setAnimation] = useState<string | null>(null)
  
  const inputRef = useRef<HTMLInputElement>(null)
  const terminalRef = useRef<HTMLDivElement>(null)
  const router = useRouter()

  // Auto-scroll to bottom
  useEffect(() => {
    if (terminalRef.current) {
      terminalRef.current.scrollTop = terminalRef.current.scrollHeight
    }
  }, [lines])

  // Focus input on click
  const focusInput = useCallback(() => {
    inputRef.current?.focus()
  }, [])

  // Typing animation
  const typeOutput = useCallback(async (text: string, type: TerminalLine["type"]) => {
    setIsTyping(true)
    const chars = text.split("")
    let current = ""
    
    for (const char of chars) {
      current += char
      setLines(prev => {
        const newLines = [...prev]
        const lastLine = newLines[newLines.length - 1]
        if (lastLine?.isTyping) {
          newLines[newLines.length - 1] = { type, content: current, isTyping: true }
        } else {
          newLines.push({ type, content: current, isTyping: true })
        }
        return newLines
      })
      await new Promise(r => setTimeout(r, type === "ascii" ? 1 : 8))
    }
    
    setLines(prev => {
      const newLines = [...prev]
      newLines[newLines.length - 1] = { type, content: current, isTyping: false }
      return newLines
    })
    setIsTyping(false)
  }, [])

  // Handle animations
  const runAnimation = useCallback(async (animationType: string) => {
    setAnimation(animationType)
    
    if (animationType === "hack") {
      for (const frame of HACK_FRAMES) {
        await typeOutput(frame, "output")
        await new Promise(r => setTimeout(r, 500))
      }
    } else if (animationType === "benchmark") {
      const benchmarks = [
        { name: "CPU Single-Core", score: 1823 },
        { name: "CPU Multi-Core", score: 14256 },
        { name: "GPU Compute", score: 18934 },
        { name: "Memory Speed", score: 3600 },
      ]
      
      setLines(prev => [...prev, { type: "output", content: "\nRUNNING BENCHMARK...\n" }])
      await new Promise(r => setTimeout(r, 500))
      
      for (const bench of benchmarks) {
        let progress = 0
        while (progress <= 100) {
          const bar = "#".repeat(Math.floor(progress / 5)) + "-".repeat(20 - Math.floor(progress / 5))
          setLines(prev => {
            const newLines = [...prev]
            const lastLine = newLines[newLines.length - 1]
            if (lastLine?.content.includes(bench.name)) {
              newLines[newLines.length - 1] = { 
                type: "output", 
                content: `${bench.name}: [${bar}] ${progress}%` 
              }
            } else {
              newLines.push({ 
                type: "output", 
                content: `${bench.name}: [${bar}] ${progress}%` 
              })
            }
            return newLines
          })
          progress += 5
          await new Promise(r => setTimeout(r, 50))
        }
        setLines(prev => {
          const newLines = [...prev]
          newLines[newLines.length - 1] = { 
            type: "output", 
            content: `${bench.name}: [####################] Score: ${bench.score + Math.floor(Math.random() * 200)}` 
          }
          return newLines
        })
        await new Promise(r => setTimeout(r, 300))
      }
      
      setLines(prev => [...prev, { 
        type: "output", 
        content: "\nBenchmark complete! Your rig is ready for action.\n" 
      }])
    } else if (animationType === "hire") {
      const steps = [
        "Unpacking developer...",
        "Installing dependencies...",
        "Configuring skills...",
        "Brewing coffee...",
        "Loading knowledge base...",
        "Deploying to production...",
        "",
        "Developer successfully installed!",
        "Contact: 05harsha16@gmail.com",
      ]
      
      for (const step of steps) {
        await typeOutput(step, "output")
        await new Promise(r => setTimeout(r, 400))
      }
    } else if (animationType === "train") {
      setLines(prev => [...prev, { type: "output", content: "\nTRAINING NEURAL NETWORK...\n" }])
      
      for (let epoch = 1; epoch <= 10; epoch++) {
        const loss = (1 - epoch * 0.09).toFixed(4)
        const acc = (0.4 + epoch * 0.055).toFixed(4)
        let progress = 0
        
        while (progress <= 100) {
          const bar = "#".repeat(Math.floor(progress / 5)) + "-".repeat(20 - Math.floor(progress / 5))
          setLines(prev => {
            const newLines = [...prev]
            const lastLine = newLines[newLines.length - 1]
            if (lastLine?.content.includes(`Epoch ${epoch}/10`)) {
              newLines[newLines.length - 1] = { 
                type: "output", 
                content: `Epoch ${epoch}/10 [${bar}] loss: ${loss} acc: ${acc}` 
              }
            } else {
              newLines.push({ 
                type: "output", 
                content: `Epoch ${epoch}/10 [${bar}] loss: ${loss} acc: ${acc}` 
              })
            }
            return newLines
          })
          progress += 10
          await new Promise(r => setTimeout(r, 30))
        }
        await new Promise(r => setTimeout(r, 100))
      }
      
      setLines(prev => [...prev, { 
        type: "output", 
        content: "\nTraining complete! Model saved.\n" 
      }])
    } else if (animationType === "party") {
      const partyFrames = [
        "*  *  *  *  *  *  *  *  *  *  *  *  *",
        " *  *  *  *  *  *  *  *  *  *  *  * ",
        "  *  *  *  *  *  *  *  *  *  *  *  *",
      ]
      const partyArt = `
    *    *    *    PARTY TIME!    *    *    *
       *         *         *         *
    ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~
    |                                      |
    |     <(^_^<)  (>^_^)>  <(^_^<)        |
    |                                      |
    |         Let's celebrate!             |
    |                                      |
    |    (>'.')>  <('.'<)  (>'.')>         |
    |                                      |
    ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~
       *         *         *         *
    *    *    *    *    *    *    *    *    *
`
      
      setLines(prev => [...prev, { type: "ascii", content: partyArt }])
      
      // Animate confetti
      for (let i = 0; i < 3; i++) {
        for (const frame of partyFrames) {
          setLines(prev => {
            const newLines = [...prev]
            if (newLines[newLines.length - 1]?.content.includes("*  *")) {
              newLines[newLines.length - 1] = { type: "ascii", content: frame }
            } else {
              newLines.push({ type: "ascii", content: frame })
            }
            return newLines
          })
          await new Promise(r => setTimeout(r, 150))
        }
      }
      
      setLines(prev => [...prev, { type: "output", content: "\nThe party never stops! Type any command to continue.\n" }])
    } else if (animationType === "matrix") {
      const matrixChars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%&*"
      setLines(prev => [...prev, { type: "output", content: "\nEntering the Matrix...\n" }])
      
      for (let i = 0; i < 5; i++) {
        let line = ""
        for (let j = 0; j < 50; j++) {
          line += matrixChars[Math.floor(Math.random() * matrixChars.length)]
        }
        setLines(prev => [...prev, { type: "ascii", content: line }])
        await new Promise(r => setTimeout(r, 100))
      }
      
      setLines(prev => [...prev, { type: "output", content: "\nWake up, Neo...\n" }])
    } else if (animationType === "vim") {
      const vimLines = [
        "~",
        "~",
        "~                    VIM - Vi IMproved",
        "~",
        "~                    version 9.0.1",
        "~               by Bram Moolenaar et al.",
        "~",
        "~           You have entered the void.",
        "~",
        "~",
      ]
      
      for (const line of vimLines) {
        setLines(prev => [...prev, { type: "ascii", content: line }])
        await new Promise(r => setTimeout(r, 50))
      }
      
      await new Promise(r => setTimeout(r, 500))
      
      const escapeAttempts = [
        ":q",
        "E37: No write since last change (add ! to override)",
        ":q!",
        "E354: Invalid register name",
        ":wq",
        "E212: Can't open file for writing",
        ":x",
        "E32: No file name",
        ":exit",
        "E492: Not an editor command: exit",
        "Ctrl+C",
        "Type :qa! to abandon all changes and exit",
        ":qa!",
        "...",
        "",
        "Just kidding! You're free. This is a web terminal.",
        "(But that's basically the real Vim experience)",
      ]
      
      for (const attempt of escapeAttempts) {
        if (attempt.startsWith(":") || attempt.startsWith("Ctrl")) {
          setLines(prev => [...prev, { type: "input", content: `> ${attempt}` }])
        } else if (attempt === "...") {
          setLines(prev => [...prev, { type: "system", content: attempt }])
        } else {
          setLines(prev => [...prev, { type: "error", content: attempt }])
        }
        await new Promise(r => setTimeout(r, 400))
      }
    } else if (animationType === "snake") {
      setShowSnake(true)
    }
    
    setAnimation(null)
  }, [typeOutput])

  // Handle command execution
  const executeCommand = useCallback(async (cmd: string) => {
    const trimmedCmd = cmd.trim().toLowerCase()
    if (!trimmedCmd) return

    // Add input line
    setLines(prev => [...prev, { type: "input", content: `visitor@soloml:~$ ${cmd}` }])
    
    // Add to history
    setCommandHistory(prev => [...prev, cmd])
    setHistoryIndex(-1)

    // Parse command
    const parts = trimmedCmd.split(" ")
    const command = parts[0]
    const args = parts.slice(1)

    // Find and execute command
    const handler = commands[command] || commands[trimmedCmd]
    
    if (handler) {
      const state: TerminalState = { history: commandHistory, rgbMode }
      const result = handler(args, state)
      
      if (result.clear) {
        setLines([
          { type: "ascii", content: ASCII_LOGO },
          { type: "system", content: "Terminal cleared.\n" },
        ])
        return
      }
      
      if (result.toggleRgb) {
        setRgbMode(!rgbMode)
      }
      
      if (result.animation) {
        await runAnimation(result.animation)
      } else if (result.output) {
        await typeOutput(result.output, result.type)
      }
      
      if (result.action) {
        result.action()
      }
      
      if (result.navigate) {
        setTimeout(() => router.push(result.navigate!), 500)
      }
    } else {
      await typeOutput(`Command not found: ${command}\nType 'help' to see available commands.`, "error")
    }
  }, [commandHistory, rgbMode, router, runAnimation, typeOutput])

  // Handle key events
  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && !isTyping) {
      executeCommand(input)
      setInput("")
    } else if (e.key === "ArrowUp") {
      e.preventDefault()
      if (commandHistory.length > 0) {
        const newIndex = historyIndex < commandHistory.length - 1 ? historyIndex + 1 : historyIndex
        setHistoryIndex(newIndex)
        setInput(commandHistory[commandHistory.length - 1 - newIndex] || "")
      }
    } else if (e.key === "ArrowDown") {
      e.preventDefault()
      if (historyIndex > 0) {
        const newIndex = historyIndex - 1
        setHistoryIndex(newIndex)
        setInput(commandHistory[commandHistory.length - 1 - newIndex] || "")
      } else {
        setHistoryIndex(-1)
        setInput("")
      }
    } else if (e.key === "Tab") {
      e.preventDefault()
      // Simple autocomplete
      const matches = Object.keys(commands).filter(cmd => cmd.startsWith(input.toLowerCase()))
      if (matches.length === 1) {
        setInput(matches[0])
      }
    } else if (e.key === "c" && e.ctrlKey) {
      setInput("")
      setLines(prev => [...prev, { type: "system", content: "^C" }])
    }
  }

  // Snake game component
  const SnakeGame = () => {
    const canvasRef = useRef<HTMLCanvasElement>(null)
    const [gameOver, setGameOver] = useState(false)
    const [score, setScore] = useState(0)
    const startedRef = useRef(false)
    const [, forceUpdate] = useState(0)
    
    // Use refs to avoid stale closure issues
    const gameStateRef = useRef({
      snake: [{ x: 10, y: 10 }],
      food: { x: 15, y: 15 },
      dx: 0,
      dy: 0,
      score: 0,
      gameOver: false,
    })
    
    const resetGame = useCallback(() => {
      gameStateRef.current = {
        snake: [{ x: 10, y: 10 }],
        food: { x: 15, y: 15 },
        dx: 0,
        dy: 0,
        score: 0,
        gameOver: false,
      }
      startedRef.current = false
      setGameOver(false)
      setScore(0)
      forceUpdate(n => n + 1)
    }, [])
    
    useEffect(() => {
      const canvas = canvasRef.current
      if (!canvas) return
      
      const ctx = canvas.getContext("2d")
      if (!ctx) return
      
      const gridSize = 20
      const tileCount = 20
      const state = gameStateRef.current
      
      const drawGame = () => {
        // Clear
        ctx.fillStyle = "#0a0a0f"
        ctx.fillRect(0, 0, canvas.width, canvas.height)
        
        // Draw grid
        ctx.strokeStyle = "#1a1a2e"
        for (let i = 0; i <= tileCount; i++) {
          ctx.beginPath()
          ctx.moveTo(i * gridSize, 0)
          ctx.lineTo(i * gridSize, canvas.height)
          ctx.stroke()
          ctx.beginPath()
          ctx.moveTo(0, i * gridSize)
          ctx.lineTo(canvas.width, i * gridSize)
          ctx.stroke()
        }
        
        // Draw snake
        state.snake.forEach((segment, i) => {
          ctx.fillStyle = i === 0 ? "#ef4444" : "#dc2626"
          ctx.fillRect(segment.x * gridSize + 1, segment.y * gridSize + 1, gridSize - 2, gridSize - 2)
        })
        
        // Draw food
        ctx.fillStyle = "#22c55e"
        ctx.beginPath()
        ctx.arc(
          state.food.x * gridSize + gridSize / 2,
          state.food.y * gridSize + gridSize / 2,
          gridSize / 2 - 2,
          0,
          Math.PI * 2
        )
        ctx.fill()
        
        // Draw score
        ctx.fillStyle = "#fff"
        ctx.font = "bold 16px monospace"
        ctx.fillText(`Score: ${state.score}`, 10, 25)
        
        // Draw start message if not started
        if (!startedRef.current && !gameStateRef.current.gameOver) {
          ctx.fillStyle = "rgba(0, 0, 0, 0.7)"
          ctx.fillRect(0, 0, canvas.width, canvas.height)
          ctx.fillStyle = "#fff"
          ctx.font = "bold 20px monospace"
          ctx.textAlign = "center"
          ctx.fillText("Press Arrow Key to Start", canvas.width / 2, canvas.height / 2)
          ctx.textAlign = "left"
        }
      }
      
      const moveSnake = () => {
        if (state.dx === 0 && state.dy === 0) return
        if (state.gameOver) return
        
        const head = { x: state.snake[0].x + state.dx, y: state.snake[0].y + state.dy }
        
        // Check collision with walls
        if (head.x < 0 || head.x >= tileCount || head.y < 0 || head.y >= tileCount) {
          state.gameOver = true
          setGameOver(true)
          return
        }
        
        // Check collision with self
        if (state.snake.some(segment => segment.x === head.x && segment.y === head.y)) {
          state.gameOver = true
          setGameOver(true)
          return
        }
        
        state.snake.unshift(head)
        
        // Check food collision
        if (head.x === state.food.x && head.y === state.food.y) {
          state.score += 10
          setScore(state.score)
          // Place new food not on snake
          let newFood: { x: number; y: number }
          do {
            newFood = {
              x: Math.floor(Math.random() * tileCount),
              y: Math.floor(Math.random() * tileCount),
            }
          } while (state.snake.some(s => s.x === newFood.x && s.y === newFood.y))
          state.food = newFood
        } else {
          state.snake.pop()
        }
      }
      
      const handleKey = (e: KeyboardEvent) => {
        const state = gameStateRef.current
        
        // Always prevent default for arrow keys and escape when snake game is active
        if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "Escape"].includes(e.key)) {
          e.preventDefault()
          e.stopPropagation()
        }
        
        if (state.gameOver && e.key !== "Escape") return
        
        switch (e.key) {
          case "ArrowUp":
            if (state.dy !== 1) { state.dx = 0; state.dy = -1; startedRef.current = true }
            break
          case "ArrowDown":
            if (state.dy !== -1) { state.dx = 0; state.dy = 1; startedRef.current = true }
            break
          case "ArrowLeft":
            if (state.dx !== 1) { state.dx = -1; state.dy = 0; startedRef.current = true }
            break
          case "ArrowRight":
            if (state.dx !== -1) { state.dx = 1; state.dy = 0; startedRef.current = true }
            break
          case "Escape":
            setShowSnake(false)
            break
        }
      }
      
      window.addEventListener("keydown", handleKey, { capture: true })
      
      const gameLoop = setInterval(() => {
        moveSnake()
        drawGame()
      }, 120)
      
      drawGame()
      
      return () => {
        clearInterval(gameLoop)
        window.removeEventListener("keydown", handleKey, { capture: true })
      }
    }, []) // Empty deps - game runs once until unmount
    
    return (
      <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95">
        <div className="text-center">
          <h2 className="text-2xl font-mono text-primary mb-4">SNAKE</h2>
          <canvas 
            ref={canvasRef} 
            width={400} 
            height={400} 
            className="border-2 border-primary/50 rounded bg-[#0a0a0f]"
          />
          <p className="text-muted-foreground mt-4 font-mono text-sm">
            Arrow keys to move | ESC to exit
          </p>
          {gameOver && (
            <div className="mt-4">
              <p className="text-red-500 font-mono text-lg">GAME OVER!</p>
              <p className="text-primary font-mono text-xl mt-1">Final Score: {score}</p>
              <div className="flex gap-2 justify-center mt-3">
                <button 
                  onClick={resetGame}
                  className="px-4 py-2 bg-primary text-primary-foreground rounded font-mono text-sm hover:bg-primary/90 transition-colors cursor-none"
                >
                  Play Again
                </button>
                <button 
                  onClick={() => setShowSnake(false)}
                  className="px-4 py-2 bg-muted text-muted-foreground rounded font-mono text-sm hover:bg-muted/80 transition-colors cursor-none"
                >
                  Close
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    )
  }

  return (
    <>
      {showSnake && <SnakeGame />}
      <div 
        className={cn(
          "w-full h-full bg-[#0a0a0f] overflow-hidden font-mono text-sm",
          !hideHeader && "min-h-[600px] rounded-lg border border-border/50",
          rgbMode && "animate-rgb-border"
        )}
        onClick={focusInput}
      >
        {/* Terminal header - only show if not hidden */}
        {!hideHeader && (
          <div className="flex items-center gap-2 px-4 py-3 bg-[#1a1a24] border-b border-border/50">
            <div className="flex gap-2">
              <div className="w-3 h-3 rounded-full bg-red-500" />
              <div className="w-3 h-3 rounded-full bg-yellow-500" />
              <div className="w-3 h-3 rounded-full bg-green-500" />
            </div>
            <span className="text-muted-foreground text-xs ml-2">visitor@soloml ~ terminal</span>
          </div>
        )}
        
        {/* Terminal content */}
        <div 
          ref={terminalRef}
          className={cn(
            "p-4 overflow-y-auto scrollbar-thin scrollbar-thumb-primary/20",
            hideHeader ? "h-full" : "h-[calc(100%-48px)]"
          )}
        >
          {lines.map((line, i) => (
            <div 
              key={i}
              className={cn(
                "whitespace-pre font-mono",
                line.type === "input" && "text-green-400",
                line.type === "output" && "text-foreground",
                line.type === "ascii" && "text-primary",
                line.type === "error" && "text-red-400",
                line.type === "system" && "text-muted-foreground",
                rgbMode && line.type === "ascii" && "animate-rgb-text"
              )}
            >
              {line.content}
            </div>
          ))}
          
          {/* Input line */}
          {!isTyping && (
            <div className={cn(
              "flex items-center",
              rgbMode ? "animate-rgb-text" : "text-green-400"
            )}>
              <span>{rgbMode ? "RGB@gamer:~$" : "visitor@soloml:~$"}&nbsp;</span>
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                className={cn(
                  "terminal-input flex-1 bg-transparent outline-none border-none ring-0 shadow-none focus:outline-none focus:ring-0 focus:border-none caret-primary",
                  rgbMode ? "animate-rgb-text" : "text-foreground"
                )}
                style={{ outline: 'none', border: 'none', boxShadow: 'none' }}
                autoFocus
                spellCheck={false}
                autoComplete="off"
              />
            </div>
          )}
        </div>
      </div>
    </>
  )
}
