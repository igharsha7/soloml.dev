# Project Context & Recent Changes Report

## Overview
This document summarizes the recent major updates to the Portfolio Website, specifically focusing on the Introduction page, 3D visualizations, and interactive components. It serves as a context hand-off for future development.

## 🚀 Key Features Implemented

### 1. Interactive 3D GitHub-Style Globe
**Location:** `components/ui/github-globe.tsx`
**Usage:** `app/(public)/introduction/page.tsx`

A high-fidelity 3D globe visualization inspired by GitHub's homepage, replacing the previous static profile section.

-   **Technology:** built with `three.js`, `three-globe`, and `@react-three/fiber`.
-   **Visual Style:**
    -   **Theme:** Dark aesthetic (`#0a0a1a`) with vibrant red atmosphere and white/pink high-contrast country polygons.
    -   **Markers:** Custom "📍" label and pulsing rings at **Hyderabad, India**.
    -   **Connections:** Animated arcs connecting major global cities to Hyderabad.
-   **Critical Configuration:**
    -   **Camera Position:** Manually tuned, fixed to `(150, 80, -250)` to ensure the globe loads facing India/Asia.
    -   **Aspect Ratio:** Fixed to `1.0` to prevent distortion.
    -   **Lighting:** Boosted ambient and directional lighting intensities (1.2 - 1.5) for maximum visibility against the dark background.
-   **Implementation Note:** Uses `<primitive object={globeRef.current} />` to render the `ThreeGlobe` instance within React Three Fiber to avoid TypeScript/JSX intrinsic element errors.

### 2. Animated Journey Timeline
**Location:** `components/ui/timeline.tsx`
**Usage:** `app/(public)/introduction/page.tsx`

A scroll-linked, animated timeline component inspired by Aceternity UI.

-   **Features:**
    -   Sticky year headers that stay in view while scrolling content.
    -   Animated gradient beam that fills as the user scrolls.
    -   Fade-in animations for timeline entries.
-   **Content:** Contains the user's specific journey:
    -   **2018:** Started Python (School).
    -   **2019-2021:** Hardware/PC Building/Tech Deep Dive.
    -   **2023:** Joined GITAM University (AI/ML).
    -   **2024:** First ML Model (Linear Regression Stock Predictor).
    -   **2025:** GitHub Community Lead.
    -   **Now:** Building in Public (LLMs, RAG, Multi-Agent, Web, Cloud, System Design).

### 3. Hero Section Enhancements
-   **Resume Download:** Added a styled button linking to `/resume.pdf`. Note: The actual PDF file needs to be placed in the `public/` directory.
-   **Animations:** Staggered "fade-in-up" animations for text, badges, and the globe.

---

## 📂 File Structure & Key Components

```
/
├── app/
│   └── (public)/
│       └── introduction/
│           └── page.tsx       # Main Intro page. Integrates World (Globe) and Timeline.
├── components/
│   └── ui/
│       ├── github-globe.tsx   # The 3D Globe component. Contains camera & light logic.
│       └── timeline.tsx       # The animated scroll timeline component.
├── data/
│   └── globe.json             # GeoJSON data for country polygons (TopoJSON/GeoJSON format).
└── public/
    └── resume.pdf             # (Action Required) User needs to place PDF here.
```

## 🛠 Dependencies Added
-   `three`
-   `three-globe`
-   `@react-three/fiber`
-   `@react-three/drei`
-   `framer-motion` (Used for timeline animations)
-   `lucide-react` (Icons: Download, Zap, Brain, etc.)

## ⚠️ Important Notes for Next Agent
1.  **Globe Camera:** If adjusting the globe's starting view, modify the `camera.position.set(X, Y, Z)` in `github-globe.tsx`.
    -   Current: `(150, 80, -250)` (Faces India).
    -   X+ is Right, Y+ is Up, Z+ is Towards Viewer.
2.  **Resume:** The download button points to `/resume.pdf`. Ensure this file exists in the `public` folder, otherwise it will 404.
3.  **Globe R3F Integration:** We use `extend({ ThreeGlobe })` but render using `<primitive>` to bypass strict TypeScript checks on intrinsic elements. Do not revert to `<threeGlobe />` without fixing the type definitions first.

## Status
-   **Globe:** ✅ Functional, facing India, high visibility.
-   **Timeline:** ✅ Animated, content updated.
-   **Resume:** ⚠️ Button ready, awaiting file upload.
