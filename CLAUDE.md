# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Horizon Coach is an immersive coaching website for Keyvan, featuring a multi-stage interactive journey experience with 3D visualizations. Built with React 19, Vite, Three.js, and Framer Motion. Supports English and Farsi (RTL) languages with light/dark themes.

## Commands

```bash
# Development
npm run dev          # Start dev server on port 3000

# Build
npm run build        # Production build

# Preview
npm run preview      # Preview production build
```

## Architecture

### Entry Flow
`index.html` → `index.tsx` → `App.tsx` → `Layout.tsx`

### View States
The app has two primary views controlled by `view` state in `App.tsx`:
- **landing**: Main marketing page with hero, philosophy, testimonials, about, booking, and contact sections
- **journey**: Interactive 3D experience (`HorizonHero` component)

### Component Structure

**Layout Components:**
- `Layout.tsx` - Root wrapper handling navigation, footer, theme, and language context
- `navbar.tsx` - Swiss design-inspired navigation with desktop/mobile variants

**Journey Experience:**
- `components/ui/horizon-hero-section.tsx` - Main 3D journey with Three.js scene (stars, nebula, mountains, atmosphere), uses EffectComposer for bloom
- `HeroJourney.tsx` - Legacy journey component (currently unused, replaced by HorizonHero)
- `components/ui/JourneyBackground.tsx` - Procedural mountain terrain with Three.js
- `components/ui/DataSphere.tsx` - Canvas-based particle sphere visualization

**UI Components:**
- `Reveal.tsx` - Intersection Observer scroll-triggered animations
- `Visuals.tsx` - Step-based gradient/blur background effects
- `components/ui/custom-cursor.tsx` - Custom animated cursor with Framer Motion springs

### State Management
- `lang`: Language state (`'en'` | `'fa'`) - affects RTL direction
- `theme`: Theme state (`'light'` | `'dark'`) - toggles `dark` class on document
- `view`: View state (`'landing'` | `'journey'`) - switches between main page and 3D experience

### Styling Architecture
- Tailwind CSS with custom configuration in `tailwind.config.js`
- CSS variables for theming defined in `index.html` (`:root` and `.dark`)
- Primary accent color: `#FF4D00` (Rebel Orange)
- Font stack: DM Sans (display), Cormorant Garamond (serif), Vazirmatn (Farsi support)

### Internationalization
Content strings in `constants.ts` keyed by language (`en`, `fa`). Types defined in `types.ts`.

### Key Libraries
- **Three.js**: 3D rendering with post-processing (UnrealBloomPass)
- **Framer Motion**: Animations, scroll-linked transforms, AnimatePresence
- **Lenis**: Smooth scrolling (loaded via CDN in index.html)
- **Radix UI**: Slot component for composition
- **Lucide React**: Icons

## Path Aliases
`@/*` maps to project root (configured in `vite.config.ts` and `tsconfig.json`)

## Environment Variables
- `GEMINI_API_KEY`: Set in `.env.local` for AI features (exposed as `process.env.API_KEY` and `process.env.GEMINI_API_KEY`)
- `VITE_LEAD_ENDPOINT`: Optional webhook URL to receive journey lead submissions (email + dream + fear)
