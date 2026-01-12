"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

interface TextPressureProps {
    text: string;
    className?: string;
    minWeight?: number;
    maxWeight?: number;
    minWidth?: number;
    maxWidth?: number;
    flex?: boolean;
    alpha?: boolean;
    stroke?: boolean;
}

export function TextPressure({
    text,
    className,
    minWeight = 100,
    maxWeight = 900,
    minWidth = 100,
    maxWidth = 100,
    flex = true,
    alpha = false,
    stroke = false,
}: TextPressureProps) {
    const containerRef = useRef<HTMLDivElement>(null);
    const spansRef = useRef<(HTMLSpanElement | null)[]>([]);
    const [isActive, setIsActive] = useState(false);

    const chars = text.split("");

    useEffect(() => {
        const container = containerRef.current;
        if (!container) return;

        const handleMouseMove = (e: MouseEvent) => {
            const rect = container.getBoundingClientRect();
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

                const maxDistance = 150;
                const proximity = Math.max(0, 1 - distance / maxDistance);

                // Calculate font weight based on proximity
                const weight = minWeight + (maxWeight - minWeight) * proximity;

                // Calculate font stretch if flex is enabled
                const width = flex
                    ? minWidth + (maxWidth - minWidth) * proximity
                    : 100;

                // Calculate opacity if alpha is enabled
                const opacity = alpha ? 0.3 + 0.7 * proximity : 1;

                span.style.fontWeight = `${Math.round(weight)}`;
                span.style.fontStretch = `${Math.round(width)}%`;
                span.style.opacity = `${opacity}`;

                if (stroke) {
                    span.style.webkitTextStroke = `${proximity * 2}px currentColor`;
                }
            });
        };

        const handleMouseEnter = () => setIsActive(true);
        const handleMouseLeave = () => {
            setIsActive(false);
            // Reset all spans
            spansRef.current.forEach((span) => {
                if (!span) return;
                span.style.fontWeight = `${minWeight}`;
                span.style.fontStretch = `${minWidth}%`;
                span.style.opacity = "1";
                if (stroke) {
                    span.style.webkitTextStroke = "0px currentColor";
                }
            });
        };

        container.addEventListener("mousemove", handleMouseMove);
        container.addEventListener("mouseenter", handleMouseEnter);
        container.addEventListener("mouseleave", handleMouseLeave);

        return () => {
            container.removeEventListener("mousemove", handleMouseMove);
            container.removeEventListener("mouseenter", handleMouseEnter);
            container.removeEventListener("mouseleave", handleMouseLeave);
        };
    }, [minWeight, maxWeight, minWidth, maxWidth, flex, alpha, stroke]);

    return (
        <div
            ref={containerRef}
            className={cn("inline-block cursor-default select-none", className)}
        >
            {chars.map((char, i) => (
                <span
                    key={i}
                    ref={(el) => {
                        spansRef.current[i] = el;
                    }}
                    className="inline-block transition-all duration-100 ease-out"
                    style={{
                        fontWeight: minWeight,
                        fontStretch: `${minWidth}%`,
                    }}
                >
                    {char === " " ? "\u00A0" : char}
                </span>
            ))}
        </div>
    );
}
