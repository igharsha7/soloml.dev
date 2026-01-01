"use client"

import DotGrid from "@/components/dot-grid"

export function ParallaxBackground() {
    return (
        <div className="fixed inset-0 -z-30 pointer-events-none overflow-hidden select-none">
            {/* Solid dark background */}
            <div className="absolute inset-0 bg-[#0a0a0f] dark:bg-[#0a0a0f]" />
            
            {/* Subtle ambient glow */}
            <div className="absolute top-[20%] left-[15%] w-[500px] h-[500px] bg-primary/5 rounded-full blur-[180px]" />
            <div className="absolute top-[60%] right-[10%] w-[400px] h-[400px] bg-primary/4 rounded-full blur-[150px]" />
            
            {/* Dot grid overlay */}
            <DotGrid
                dotSize={1.5}
                gap={32}
                dotColor="#dc2626"
                opacity={0.15}
                className="z-10"
            />
        </div>
    )
}
