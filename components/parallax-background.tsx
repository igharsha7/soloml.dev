"use client"

import { motion, useScroll, useTransform, useSpring } from "framer-motion"

export function ParallaxBackground() {
    const { scrollY } = useScroll()

    const smoothOptions = { damping: 25, stiffness: 70, mass: 0.8 }

    // 3 distinct speeds for true parallax depth
    // Extended range to cover full page scroll (typically 3000-5000px)
    // Back layer: slowest (0.1x scroll speed)
    // Middle layer: medium (0.3x scroll speed)  
    // Front layer: fastest (0.6x scroll speed)
    
    const backY = useTransform(scrollY, [0, 5000], [0, 500])
    const middleY = useTransform(scrollY, [0, 5000], [0, 1500])
    const frontY = useTransform(scrollY, [0, 5000], [0, 3000])

    const springBack = useSpring(backY, smoothOptions)
    const springMiddle = useSpring(middleY, smoothOptions)
    const springFront = useSpring(frontY, smoothOptions)

    return (
        <div className="fixed inset-0 -z-30 pointer-events-none overflow-hidden select-none">
            
            {/* Base solid color - prevents white flash */}
            <div className="absolute inset-0 bg-[#0d0d12] dark:bg-[#0d0d12]" />
            
            {/* ═══════════════════════════════════════════════════════════════
                LAYER 1: BACK (Farthest) - Large subtle elements, moves slowest
            ═══════════════════════════════════════════════════════════════ */}
            <motion.div
                style={{ y: springBack }}
                className="absolute -inset-[20%]"
            >
                {/* Large ambient glow orbs */}
                <div className="absolute top-[5%] left-[10%] w-[600px] h-[600px] bg-primary/6 rounded-full blur-[150px]" />
                <div className="absolute top-[50%] right-[5%] w-[500px] h-[500px] bg-primary/5 rounded-full blur-[130px]" />
                <div className="absolute top-[90%] left-[20%] w-[700px] h-[700px] bg-primary/4 rounded-full blur-[160px]" />
                
                {/* Large sparse grid - very subtle */}
                <div
                    className="absolute inset-0 opacity-[0.12]"
                    style={{
                        backgroundImage: `radial-gradient(rgba(220, 38, 38, 0.5) 1px, transparent 1px)`,
                        backgroundSize: '80px 80px',
                    }}
                />
            </motion.div>

            {/* ═══════════════════════════════════════════════════════════════
                LAYER 2: MIDDLE - Medium elements, moves at medium speed
            ═══════════════════════════════════════════════════════════════ */}
            <motion.div
                style={{ y: springMiddle }}
                className="absolute -inset-[50%]"
            >
                {/* Medium grid pattern */}
                <div
                    className="absolute inset-0 opacity-[0.2]"
                    style={{
                        backgroundImage: `radial-gradient(rgba(220, 38, 38, 0.7) 1.5px, transparent 1.5px)`,
                        backgroundSize: '50px 50px',
                        backgroundPosition: '25px 25px', // Offset so it doesn't overlap with back layer
                    }}
                />
                
                {/* Scattered crosses */}
                <svg className="absolute inset-0 w-full h-full opacity-[0.15]" xmlns="http://www.w3.org/2000/svg">
                    <defs>
                        <pattern id="middle-crosses" x="0" y="0" width="250" height="250" patternUnits="userSpaceOnUse">
                            <path d="M125 110v30M110 125h30" stroke="currentColor" strokeWidth="1.5" className="text-primary" />
                        </pattern>
                    </defs>
                    <rect width="100%" height="100%" fill="url(#middle-crosses)" />
                </svg>
            </motion.div>

            {/* ═══════════════════════════════════════════════════════════════
                LAYER 3: FRONT (Nearest) - Small sharp elements, moves fastest
            ═══════════════════════════════════════════════════════════════ */}
            <motion.div
                style={{ y: springFront }}
                className="absolute -inset-[100%]"
            >
                {/* Floating geometric shapes */}
                <svg className="absolute inset-0 w-full h-full opacity-[0.25]" xmlns="http://www.w3.org/2000/svg">
                    <defs>
                        <pattern id="front-shapes" x="0" y="0" width="300" height="300" patternUnits="userSpaceOnUse">
                            {/* Diamond */}
                            <rect x="140" y="140" width="20" height="20" stroke="currentColor" strokeWidth="1.5" fill="none" className="text-primary" transform="rotate(45 150 150)" />
                            {/* Circle */}
                            <circle cx="60" cy="240" r="8" stroke="currentColor" strokeWidth="1.5" fill="none" className="text-primary" />
                            {/* Dot */}
                            <circle cx="250" cy="60" r="3" className="fill-primary" />
                            {/* Small plus */}
                            <path d="M220 180v12M214 186h12" stroke="currentColor" strokeWidth="1" className="text-primary" />
                        </pattern>
                    </defs>
                    <rect width="100%" height="100%" fill="url(#front-shapes)" />
                </svg>

                {/* Bright accent dots */}
                <svg className="absolute inset-0 w-full h-full opacity-[0.3]" xmlns="http://www.w3.org/2000/svg">
                    <defs>
                        <pattern id="front-dots" x="0" y="0" width="200" height="200" patternUnits="userSpaceOnUse">
                            <circle cx="100" cy="100" r="2" className="fill-primary" />
                        </pattern>
                    </defs>
                    <rect width="100%" height="100%" fill="url(#front-dots)" />
                </svg>
            </motion.div>
        </div>
    )
}
