"use client"

import { memo, useCallback, useEffect, useRef } from "react"

interface GlowingEffectProps {
    spread?: number
    glow?: boolean
    disabled?: boolean
    proximity?: number
    inactiveZone?: number
    borderWidth?: number
}

export const GlowingEffect = memo(function GlowingEffect({
    spread = 40,
    glow = true,
    disabled = false,
    proximity = 64,
    inactiveZone = 0.01,
    borderWidth = 1,
}: GlowingEffectProps) {
    const containerRef = useRef<HTMLDivElement>(null)
    const lastPosition = useRef({ x: 0, y: 0 })
    const animationFrameRef = useRef<number | undefined>(undefined)

    const handleMouseMove = useCallback(
        (e: MouseEvent) => {
            if (disabled || !containerRef.current) return

            const container = containerRef.current
            const parent = container.parentElement
            if (!parent) return

            const rect = parent.getBoundingClientRect()
            const x = e.clientX - rect.left
            const y = e.clientY - rect.top

            // Check if mouse is within proximity
            const isNear =
                x >= -proximity &&
                x <= rect.width + proximity &&
                y >= -proximity &&
                y <= rect.height + proximity

            if (!isNear) {
                container.style.opacity = "0"
                return
            }

            // Calculate distance from center for inactive zone
            const centerX = rect.width / 2
            const centerY = rect.height / 2
            const distanceFromCenter = Math.sqrt(
                Math.pow((x - centerX) / rect.width, 2) +
                Math.pow((y - centerY) / rect.height, 2)
            )

            if (distanceFromCenter < inactiveZone) {
                container.style.opacity = "0"
                return
            }

            // Smooth position update
            lastPosition.current = { x, y }

            if (animationFrameRef.current) {
                cancelAnimationFrame(animationFrameRef.current)
            }

            animationFrameRef.current = requestAnimationFrame(() => {
                container.style.opacity = "1"
                container.style.setProperty("--glow-x", `${x}px`)
                container.style.setProperty("--glow-y", `${y}px`)
            })
        },
        [disabled, proximity, inactiveZone]
    )

    const handleMouseLeave = useCallback(() => {
        if (containerRef.current) {
            containerRef.current.style.opacity = "0"
        }
    }, [])

    useEffect(() => {
        const parent = containerRef.current?.parentElement
        if (!parent) return

        parent.addEventListener("mousemove", handleMouseMove)
        parent.addEventListener("mouseleave", handleMouseLeave)

        return () => {
            parent.removeEventListener("mousemove", handleMouseMove)
            parent.removeEventListener("mouseleave", handleMouseLeave)
            if (animationFrameRef.current) {
                cancelAnimationFrame(animationFrameRef.current)
            }
        }
    }, [handleMouseMove, handleMouseLeave])

    if (disabled) return null

    return (
        <div
            ref={containerRef}
            className="pointer-events-none absolute inset-0 z-0 overflow-hidden rounded-xl opacity-0 transition-opacity duration-300"
            style={{
                // @ts-ignore
                "--spread": `${spread}px`,
                "--border-width": `${borderWidth}px`,
            }}
        >
            {/* Glow effect */}
            {glow && (
                <div
                    className="absolute inset-0"
                    style={{
                        background: `radial-gradient(circle ${spread * 2}px at var(--glow-x, 50%) var(--glow-y, 50%), var(--primary) 0%, transparent 70%)`,
                        opacity: 0.4,
                    }}
                />
            )}
            {/* Border glow */}
            <div
                className="absolute inset-0 rounded-xl"
                style={{
                    background: `radial-gradient(circle ${spread}px at var(--glow-x, 50%) var(--glow-y, 50%), var(--primary) 0%, transparent 70%)`,
                    mask: `linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)`,
                    maskComposite: "xor",
                    WebkitMaskComposite: "xor",
                    padding: borderWidth,
                }}
            />
        </div>
    )
})
