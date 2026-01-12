"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { cn } from "@/lib/utils";

interface BlurToPressureTextProps {
    text: string;
    className?: string;
    // Blur animation props
    blurDelay?: number;
    // Pressure props
    minWeight?: number;
    maxWeight?: number;
}

export function BlurToPressureText({
    text,
    className,
    blurDelay = 40,
    minWeight = 400,
    maxWeight = 900,
}: BlurToPressureTextProps) {
    const [hasAnimated, setHasAnimated] = useState(false);
    const [isInView, setIsInView] = useState(false);
    const containerRef = useRef<HTMLDivElement>(null);
    const spansRef = useRef<(HTMLSpanElement | null)[]>([]);

    const chars = text.split("");

    // Intersection observer for blur entry
    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsInView(true);
                    observer.disconnect();
                }
            },
            { threshold: 0.1 }
        );

        if (containerRef.current) {
            observer.observe(containerRef.current);
        }

        return () => observer.disconnect();
    }, []);

    // Mark animation as complete
    useEffect(() => {
        if (isInView) {
            const timeout = setTimeout(() => {
                setHasAnimated(true);
            }, chars.length * blurDelay + 600);
            return () => clearTimeout(timeout);
        }
    }, [isInView, chars.length, blurDelay]);

    // Pressure effect handler
    const handleMouseMove = useCallback(
        (e: MouseEvent) => {
            if (!hasAnimated || !containerRef.current) return;

            const rect = containerRef.current.getBoundingClientRect();
            const mouseX = e.clientX - rect.left;
            const mouseY = e.clientY - rect.top;

            spansRef.current.forEach((span) => {
                if (!span) return;

                const spanRect = span.getBoundingClientRect();
                const spanCenterX = spanRect.left + spanRect.width / 2 - rect.left;
                const spanCenterY = spanRect.top + spanRect.height / 2 - rect.top;

                const distance = Math.sqrt(
                    Math.pow(mouseX - spanCenterX, 2) + Math.pow(mouseY - spanCenterY, 2)
                );

                const maxDistance = 120;
                const proximity = Math.max(0, 1 - distance / maxDistance);

                const weight = minWeight + (maxWeight - minWeight) * proximity;
                span.style.fontWeight = `${Math.round(weight)}`;
            });
        },
        [hasAnimated, minWeight, maxWeight]
    );

    const handleMouseLeave = useCallback(() => {
        spansRef.current.forEach((span) => {
            if (!span) return;
            span.style.fontWeight = `${minWeight}`;
        });
    }, [minWeight]);

    useEffect(() => {
        const container = containerRef.current;
        if (!container || !hasAnimated) return;

        container.addEventListener("mousemove", handleMouseMove);
        container.addEventListener("mouseleave", handleMouseLeave);

        return () => {
            container.removeEventListener("mousemove", handleMouseMove);
            container.removeEventListener("mouseleave", handleMouseLeave);
        };
    }, [hasAnimated, handleMouseMove, handleMouseLeave]);

    return (
        <div
            ref={containerRef}
            className={cn(
                "inline-block cursor-default select-none",
                hasAnimated && "cursor-crosshair",
                className
            )}
        >
            {chars.map((char, i) => (
                <span
                    key={i}
                    ref={(el) => {
                        spansRef.current[i] = el;
                    }}
                    className="inline-block will-change-[opacity,filter,transform,font-weight]"
                    style={{
                        // Blur animation styles
                        opacity: isInView ? 1 : 0,
                        filter: isInView ? "blur(0px)" : "blur(10px)",
                        transform: isInView ? "translateY(0px)" : "translateY(10px)",
                        // Transitions
                        transitionProperty: hasAnimated
                            ? "font-weight"
                            : "opacity, filter, transform",
                        transitionDuration: hasAnimated ? "100ms" : "600ms",
                        transitionTimingFunction: hasAnimated
                            ? "ease-out"
                            : "cubic-bezier(0.16, 1, 0.3, 1)",
                        transitionDelay: hasAnimated ? "0ms" : `${i * blurDelay}ms`,
                        // Font weight
                        fontWeight: minWeight,
                    }}
                >
                    {char === " " ? "\u00A0" : char}
                </span>
            ))}
        </div>
    );
}
