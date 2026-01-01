'use client'

import React, { useRef, useEffect, useCallback, useMemo } from 'react'

interface Dot {
    cx: number
    cy: number
}

export interface DotGridProps {
    dotSize?: number
    gap?: number
    dotColor?: string
    opacity?: number
    className?: string
    style?: React.CSSProperties
}

const DotGrid: React.FC<DotGridProps> = ({
    dotSize = 2,
    gap = 24,
    dotColor = '#dc2626',
    opacity = 0.3,
    className = '',
    style
}) => {
    const wrapperRef = useRef<HTMLDivElement>(null)
    const canvasRef = useRef<HTMLCanvasElement>(null)
    const dotsRef = useRef<Dot[]>([])

    const circlePath = useMemo(() => {
        if (typeof window === 'undefined' || !window.Path2D) return null

        const p = new Path2D()
        p.arc(0, 0, dotSize / 2, 0, Math.PI * 2)
        return p
    }, [dotSize])

    const buildGrid = useCallback(() => {
        const wrap = wrapperRef.current
        const canvas = canvasRef.current
        if (!wrap || !canvas) return

        const { width, height } = wrap.getBoundingClientRect()
        const dpr = window.devicePixelRatio || 1

        canvas.width = width * dpr
        canvas.height = height * dpr
        canvas.style.width = `${width}px`
        canvas.style.height = `${height}px`
        const ctx = canvas.getContext('2d')
        if (ctx) ctx.scale(dpr, dpr)

        const cols = Math.floor((width + gap) / (dotSize + gap))
        const rows = Math.floor((height + gap) / (dotSize + gap))
        const cell = dotSize + gap

        const gridW = cell * cols - gap
        const gridH = cell * rows - gap

        const extraX = width - gridW
        const extraY = height - gridH

        const startX = extraX / 2 + dotSize / 2
        const startY = extraY / 2 + dotSize / 2

        const dots: Dot[] = []
        for (let y = 0; y < rows; y++) {
            for (let x = 0; x < cols; x++) {
                const cx = startX + x * cell
                const cy = startY + y * cell
                dots.push({ cx, cy })
            }
        }
        dotsRef.current = dots
    }, [dotSize, gap])

    // Draw the static grid
    useEffect(() => {
        if (!circlePath) return

        let rafId: number

        const draw = () => {
            const canvas = canvasRef.current
            if (!canvas) return
            const ctx = canvas.getContext('2d')
            if (!ctx) return
            ctx.clearRect(0, 0, canvas.width, canvas.height)

            ctx.globalAlpha = opacity

            for (const dot of dotsRef.current) {
                ctx.save()
                ctx.translate(dot.cx, dot.cy)
                ctx.fillStyle = dotColor
                ctx.fill(circlePath)
                ctx.restore()
            }

            rafId = requestAnimationFrame(draw)
        }

        draw()
        return () => cancelAnimationFrame(rafId)
    }, [dotColor, opacity, circlePath])

    // Build grid on mount and resize
    useEffect(() => {
        buildGrid()
        let ro: ResizeObserver | null = null
        if (typeof window !== 'undefined' && typeof ResizeObserver !== 'undefined') {
            ro = new ResizeObserver(buildGrid)
            wrapperRef.current && ro.observe(wrapperRef.current)
        } else if (typeof window !== 'undefined') {
            window.addEventListener('resize', buildGrid)
        }
        return () => {
            if (ro) ro.disconnect()
            else if (typeof window !== 'undefined') window.removeEventListener('resize', buildGrid)
        }
    }, [buildGrid])

    return (
        <div
            ref={wrapperRef}
            className={`absolute inset-0 w-full h-full ${className}`}
            style={style}
        >
            <canvas
                ref={canvasRef}
                className="absolute inset-0 w-full h-full pointer-events-none"
            />
        </div>
    )
}

export default DotGrid
