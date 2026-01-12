"use client";

import { useEffect, useState, useRef } from "react";
import { cn } from "@/lib/utils";

interface BlurTextProps {
    text: string;
    className?: string;
    delay?: number;
    animationFrom?: { opacity: number; filter: string; transform: string };
    animationTo?: { opacity: number; filter: string; transform: string };
    animateBy?: "words" | "letters";
    onAnimationComplete?: () => void;
}

export function BlurText({
    text,
    className,
    delay = 50,
    animationFrom = { opacity: 0, filter: "blur(10px)", transform: "translateY(10px)" },
    animationTo = { opacity: 1, filter: "blur(0px)", transform: "translateY(0px)" },
    animateBy = "letters",
    onAnimationComplete,
}: BlurTextProps) {
    const [isInView, setIsInView] = useState(false);
    const ref = useRef<HTMLSpanElement>(null);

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

        if (ref.current) {
            observer.observe(ref.current);
        }

        return () => observer.disconnect();
    }, []);

    const elements = animateBy === "words" ? text.split(" ") : text.split("");

    useEffect(() => {
        if (isInView && onAnimationComplete) {
            const timeout = setTimeout(
                onAnimationComplete,
                elements.length * delay + 500
            );
            return () => clearTimeout(timeout);
        }
    }, [isInView, elements.length, delay, onAnimationComplete]);

    return (
        <span ref={ref} className={cn("inline-flex flex-wrap", className)}>
            {elements.map((element, index) => (
                <span
                    key={index}
                    className="inline-block transition-all will-change-[opacity,filter,transform]"
                    style={{
                        opacity: isInView ? animationTo.opacity : animationFrom.opacity,
                        filter: isInView ? animationTo.filter : animationFrom.filter,
                        transform: isInView ? animationTo.transform : animationFrom.transform,
                        transitionDuration: "600ms",
                        transitionTimingFunction: "cubic-bezier(0.16, 1, 0.3, 1)",
                        transitionDelay: `${index * delay}ms`,
                    }}
                >
                    {element === " " ? "\u00A0" : element}
                    {animateBy === "words" && index < elements.length - 1 && "\u00A0"}
                </span>
            ))}
        </span>
    );
}
