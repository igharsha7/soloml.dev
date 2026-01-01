# Changelog - Visual & Parallax Overhaul

**Date:** January 1, 2026
**Focus:** Enhancing visual depth, parallax scrolling effects, and navigation logic.

## 🚀 New Features & Enhancements

### 1. Multi-Layer Parallax Background
*   **Replaced** static backgrounds with a dynamic **Deep Space Parallax System** (`components/parallax-background.tsx`).
*   **Features:**
    *   **Infinite Scrolling:** Background elements loop indefinitely using repeated SVG patterns and mapped scroll ranges (100,000px+).
    *   **3 Layers of Depth:**
        *   **Base:** Static "Matrix" dot grid (Infinite distance).
        *   **Mid Layer:** Floating Crosses (`+`) moving at 0.2x speed.
        *   **Front Layer:** Geometric shapes (Circles/Squares) moving at 0.4x speed.
    *   **Physics-based Movement:** All layers use `framer-motion` springs (`damping: 20`, `stiffness: 100`) for a heavy, premium feel.

### 2. Global Glassmorphism & Transparency
*   **Objective:** Ensure the new parallax background is visible across the entire site, not just the hero section.
*   **Implementation:**
    *   Updated `app/globals.css` to enable transparency in Dark Mode.
    *   **Background opacity:** Reduced to ~85% (`oklch(... / 0.85)`).
    *   **Card opacity:** Reduced to 60% (`oklch(... / 0.6)`).
    *   **Result:** The starfield background now "shines through" the Skills cards, Project grid, and other sections.

### 3. Custom Pixel Cursor
*   **Replaced** the default cursor with a custom **Pixel Art Arrowhead** (`components/custom-cursor.tsx`).
*   **Design:** Sharp vector-based SVG with Black outline, Red inner stroke, and White fill.
*   **Interactivity:** Scales down slightly on click events for tactile feedback.

### 4. Component-Level Parallax Support
*   **Hero Section:** Added scrolling parallax to text, terminal window, and floating badges.
*   **Skills Section:**
    *   Converted to Client Component (`"use client"`).
    *   Added **Staggered Parallax** to skill cards (Even/Odd columns move in opposite directions).
*   **Projects Grid:**
    *   Added **Parallax Depth**: The "Artifacts" header and "View All" button move at different speeds relative to the project cards.
    *   Refactored structure to fix duplicate code issues.

## 🐛 Bug Fixes & Refinements

*   **Navigation Logic:**
    *   Fixed **"Connect" Link**: Now correctly scrolls to `#connect` on homepage and redirects from other pages.
    *   Fixed **"Ask" Button**: Now correctly links to `/introduction`.
    *   Removed redundant hash-scrolling logic (simplified to native Next.js behavior).
*   **Build Fixes:** Addressed `"use client"` directive errors in `skills-section.tsx`.
*   **TypeScript:** Fixed `ResizeObserver` type errors in `dot-grid.tsx` (before replacing it).
*   **Parallax Glitches:** Fixed an issue where the background grid would visual "end" on long pages by mapping the scroll transform to a massive range.

## 🛠 Technical Stack Additions
*   **Framer Motion:** Heavily utilized `useScroll`, `useTransform`, and `useSpring` hooks.
*   **GSAP:** Installed for potential future advanced animations (currently using Framer Motion).
*   **Tailwind CSS:** Leveraged `oklch` color spaces with alpha channels for the new transparency system.
