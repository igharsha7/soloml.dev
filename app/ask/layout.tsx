import { CursorGlow } from "@/components/cursor-glow"

export default function AskLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <div className="relative h-screen overflow-hidden scanlines">
      <CursorGlow />
      <div className="relative z-10 h-full">
        {children}
      </div>
    </div>
  )
}
