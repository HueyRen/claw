# Tech Stack Decision — Prototype

## Chosen Stack
**Next.js 16 + Tailwind CSS + Framer Motion**

### Why This Stack
| Factor | Score | Notes |
|--------|-------|-------|
| Speed to build | ⭐⭐⭐⭐ | App Router + Tailwind = rapid iteration |
| Animation quality | ⭐⭐⭐⭐⭐ | Framer Motion = production-grade transitions |
| Deployment ease | ⭐⭐⭐⭐⭐ | Vercel one-click, zero config |
| Polish potential | ⭐⭐⭐⭐⭐ | Tailwind + Framer = very polished in short time |
| Vibe-coding friendly | ⭐⭐⭐⭐⭐ | Claude/AI excels at React + Tailwind generation |

### Alternatives Considered
- **v0.dev**: Fast but less control over animations and transitions
- **Vite + React**: Lighter, but Next.js deploys to Vercel with zero config
- **Plain HTML/CSS/JS**: No build step, but harder to manage multi-screen state

## Design Tokens

### Colors
```css
--background: #0f172a    /* Deep navy */
--foreground: #f1f5f9    /* Light gray */
--card: #1e293b          /* Dark blue-gray */
--card-border: #334155   /* Subtle border */
--primary: #10b981       /* Emerald green — growth/learning */
--accent: #f59e0b        /* Amber — XP/rewards, nods to Norton yellow */
--muted: #64748b         /* Dimmed text */
--success: #22c55e       /* Confirmation green */
```

### Typography
- **Primary**: Geist Sans (included with Next.js, clean/modern)
- **Mono**: Geist Mono (for timestamps, XP numbers)

### Screen Implementation Plan

| Screen | Method | Reason |
|--------|--------|--------|
| Splash (Framework intro) | Code | Simple layout, framework first |
| Meet Your Claw | Code | Linear flow, needs Claw animation |
| Connect Account | Code | One button, trust signals |
| Learning Animation | Code | Loading animation best in code |
| First Value Moment | Code ⭐ | Key screen — staggered card animation |
| Training Mission | Code | XP bar animation, celebration |
| Daily Digest | Code ⭐ | Most complex — interactive cards, timeline |
| Claw Evolution | Figma | Visual-heavy, faster in Figma |
| Progression Dashboard | Figma | Stats layout, faster in Figma |
| Suggest Mode Detail | Figma | Concept screen, quick mockup |

## Deployment
- **Platform**: Vercel
- **URL**: Will be auto-generated (e.g., neoclaw-prototype.vercel.app)
- **Build**: `npm run build` → static export
- **Fallback**: If deployment fails, record localhost demo video
