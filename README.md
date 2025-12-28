# Portfolio Website - Technical Documentation

A modern portfolio website built with Next.js, featuring custom cursor interactions, scroll-based animations, and a dynamic navigation system with scroll spy functionality.

## Tech Stack

### Core Framework
- **Next.js 16.1.0** - React framework with App Router
- **React 19.2.3** - UI library
- **TypeScript 5.9.3** - Type safety

### Styling
- **Tailwind CSS 4.1.9** - Utility-first CSS framework
- **PostCSS 8.5** - CSS processing
- **Radix UI** - Headless UI component primitives
- **shadcn/ui** - Component library built on Radix UI

### Key Dependencies
- **next-themes 0.4.6** - Theme management (dark/light mode)
- **framer-motion 12.23.26** - Animation library
- **lucide-react 0.454.0** - Icon library
- **class-variance-authority 0.7.1** - Component variant management
- **zod 3.25.76** - Schema validation
- **@vercel/analytics** - Analytics integration

### Development Tools
- **pnpm** - Package manager
- **ESLint** - Code linting
- **TypeScript** - Static type checking

## Project Structure

```
/
├── app/                    # Next.js App Router pages
│   ├── (public)/          # Route group for public pages
│   │   ├── blog/          # Blog listing and posts
│   │   ├── introduction/  # Introduction page
│   │   └── projects/      # Projects page
│   ├── layout.tsx         # Root layout with theme provider
│   ├── page.tsx           # Homepage
│   └── globals.css        # Global styles and CSS variables
├── components/            # React components
│   ├── ui/                # shadcn/ui base components
│   ├── header.tsx         # Navigation header with scroll spy
│   ├── footer.tsx         # Footer/Connect section
│   ├── hero-section.tsx   # Hero section with typing animation
│   ├── skills-section.tsx # Skills display
│   ├── timeline.tsx       # Timeline/Journey section
│   ├── projects-grid.tsx  # Projects grid display
│   ├── custom-cursor.tsx  # Custom mouse cursor
│   ├── cursor-glow.tsx    # Cursor glow effect
│   └── scroll-extras.tsx  # Scroll to top button with progress
├── lib/                   # Utility functions
│   ├── utils.ts           # Utility functions (cn helper)
│   ├── structured-data.ts # SEO structured data
│   └── blog-data.tsx      # Blog post data
└── public/                # Static assets
```

## Customizations Implemented

### 1. Custom Mouse Cursor

**File:** `components/custom-cursor.tsx`

Replaces the default browser cursor with a custom interactive cursor system.

**Features:**
- Custom ">" character cursor that follows mouse movement
- Expanding ring on hover over interactive elements
- Terminal-style accent indicator on hover
- Smooth trail effect
- Click animation feedback
- Visibility on all backgrounds (red, dark, light)
- Only active on desktop (hidden on mobile/touch devices)

**Technical Implementation:**
- Uses `requestAnimationFrame` for smooth tracking
- Z-index management (z-[10000]) to ensure visibility above all elements
- Pointer events disabled to allow interaction with underlying elements
- CSS custom properties for theme-aware colors

### 2. Navigation Header with Scroll Spy

**File:** `components/header.tsx`

Dynamic navigation system with scroll-based section detection and animated underline.

**Features:**
- Scroll spy detects active section as user scrolls
- Animated underline that smoothly transitions between sections
- Active state highlighting for current section
- Special styling for "Ask" button (RAG feature indicator)
- Responsive mobile menu
- Pathname-based active states for different pages

**Navigation Items:**
- Home (/#)
- Skills (/#skills)
- Journey (/#timeline)
- Projects (/#projects)
- Connect (/#connect)
- Ask (/introduction) - Special styled button

**Technical Implementation:**
- Uses `getBoundingClientRect()` for section position detection
- Scroll offset calculation (200px) to account for header height
- Single animated underline element that transitions between positions
- Dynamic position calculation using `data-nav-item` attributes
- State management for active section tracking

### 3. Scroll Progress Indicator

**File:** `components/scroll-extras.tsx`

Scroll-to-top button with circular progress indicator showing scroll completion.

**Features:**
- Circular progress border using SVG
- Progress fills as user scrolls down the page
- Smooth stroke-dasharray animation
- Only appears after scrolling 100px
- Links to top of page on click

**Technical Implementation:**
- SVG circle with `stroke-dasharray` and `stroke-dashoffset` for progress
- Progress calculation: `(scrollTop / maxScroll) * 100`
- Uses `document.body.scrollHeight` for accurate page height
- Rotated -90 degrees to start from top
- Smooth transitions with `duration-500 ease-out`

### 4. Hero Section ASCII Art Fix

**File:** `components/hero-section.tsx`

Fixed ASCII art rendering for "soloML" text in terminal-style display.

**Changes:**
- Added `whitespace-pre` class to preserve spacing
- Removed `overflow-hidden` that was clipping content
- Adjusted font sizing and line height for better visibility
- Responsive ASCII art (different versions for mobile/desktop)

### 5. Memoji Image Styling

**File:** `components/header.tsx`

Removed container styling from memoji image in header logo.

**Changes:**
- Removed border, background, and glass effects
- Changed to `object-contain` for proper image display
- Reduced size from 40x40 to 32x32 pixels
- Simplified hover effects

### 6. Navigation Menu Updates

**File:** `components/header.tsx`

Updated navigation structure and active state handling.

**Changes:**
- Removed "Skills" from initial menu (later re-added with scroll spy)
- Added all sections: Home, Skills, Journey, Projects, Connect, Ask
- "Ask" button mapped to `/introduction` page
- Special styling for "Ask" button with pulsing indicator
- Active state detection for `/projects` and `/introduction` pages

## Component Details

### Custom Cursor Component

The custom cursor uses a layered approach:
1. Main cursor element with ">" character
2. Outer ring that expands on hover
3. Trail effect for smooth visual feedback
4. Terminal-style accent for interactive elements

**Z-Index Hierarchy:**
- Custom cursor: z-[10000]
- Cursor trail: z-[9999]
- Scroll button: z-[9999]
- Header: z-50

### Scroll Spy Algorithm

The scroll spy implementation:
1. Filters navigation items with `sectionId`
2. Gets bounding rectangles for each section
3. Calculates scroll position with offset (200px for header)
4. Determines active section by checking which section's top is above the offset point
5. Updates active index state
6. Triggers underline position recalculation

### Progress Calculation

Scroll progress uses:
- `document.body.scrollHeight` for total page height
- `window.innerHeight` for viewport height
- `window.scrollY` for current scroll position
- Formula: `(scrollY / (scrollHeight - innerHeight)) * 100`

## Styling System

### CSS Variables

The project uses CSS custom properties for theming:
- `--primary`: Red accent color (oklch format)
- `--background`: Background color
- `--foreground`: Text color
- `--border`: Border color
- `--glow-color`: Cursor glow color

### Theme Support

- Dark mode (default)
- Light mode
- System preference detection
- Theme persistence via localStorage

### Animation Utilities

Custom animations defined in `globals.css`:
- `fade-in-up`: Fade and slide up
- `fade-in-down`: Fade and slide down
- `scale-in`: Scale from 0.95 to 1
- `float`: Vertical floating animation
- `blink`: Cursor blink animation
- Stagger delays (stagger-1 through stagger-8)

## Browser Compatibility

- Modern browsers with CSS custom properties support
- SVG support required for progress indicator
- `requestAnimationFrame` for smooth animations
- Touch devices: Custom cursor disabled, standard cursor used

## Performance Considerations

- Passive scroll event listeners for better performance
- `requestAnimationFrame` for cursor tracking
- CSS transitions instead of JavaScript animations where possible
- Lazy loading for images
- Code splitting via Next.js App Router

## Development

### Prerequisites
- Node.js 18 or newer
- pnpm (recommended) or npm

### Installation
```bash
pnpm install
```

### Development Server
```bash
pnpm dev
```

### Build
```bash
pnpm build
```

### Production Server
```bash
pnpm start
```

## Configuration

### Next.js Config
- TypeScript build errors ignored (for development)
- Images unoptimized (can be configured for production)
- App Router enabled

### Tailwind Config
- Uses CSS variables for theming
- Custom font families (Geist, Geist Mono, Space Grotesk)
- Custom animations via `tw-animate-css`

## Notes

- The custom cursor is hidden on mobile devices (lg breakpoint and above only)
- Scroll spy only active on homepage (`/`)
- Progress indicator uses circular SVG for reliable animation
- Navigation underline animation uses absolute positioning with CSS transitions
- All interactive elements have proper accessibility attributes
