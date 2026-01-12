import { Terminal } from "@/components/terminal"
import { Header } from "@/components/header"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Terminal",
  description: "Interactive terminal interface - explore commands, discover easter eggs, and learn more about Harshavardhan.",
}

export default function AskPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen pt-20 pb-8 px-4 sm:px-6 bg-background">
        <div className="mx-auto max-w-4xl">
          <div className="mb-6 text-center">
            <h1 className="text-2xl sm:text-3xl font-bold font-mono mb-2">
              <span className="text-primary">~/</span>terminal
            </h1>
            <p className="text-muted-foreground text-sm font-mono">
              Type <span className="text-primary">'help'</span> to get started
            </p>
          </div>
          <Terminal />
        </div>
      </main>
    </>
  )
}
