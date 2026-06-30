# Gurkamal Dhiman — Portfolio

Personal portfolio site built with Next.js 16, Three.js, Framer Motion, and Tailwind CSS v4. Dark space galaxy theme.

## Running Locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Deploying to Vercel

1. Push this folder to a GitHub repo
2. Import the repo in [Vercel](https://vercel.com)
3. Vercel auto-detects Next.js — click Deploy

No environment variables required.

## Customisation Checklist

Search for `// TODO:` to find all placeholders:

| File | What to update |
|------|----------------|
| `src/app/layout.tsx` | Your domain in `openGraph.url` |
| `src/sections/Hero.tsx` | Real GitHub + LinkedIn URLs |
| `src/sections/About.tsx` | University name and graduation year |
| `src/sections/Projects.tsx` | GitHub repo links |
| `src/sections/Contact.tsx` | Social URLs |

## Project Structure

```
src/
├── app/
│   ├── layout.tsx          # Root layout, Space Grotesk + Inter fonts, SEO metadata
│   ├── page.tsx            # Main page: LoadingScreen → Navbar → all sections
│   └── globals.css         # Tailwind v4 + custom CSS (glass, glow, scrollbar)
├── components/
│   ├── Navbar.tsx          # Floating glass nav with active-section indicator
│   ├── LoadingScreen.tsx   # Animated GD monogram loader with progress bar
│   ├── CursorGlow.tsx      # Custom cursor glow trail (desktop only)
│   ├── icons.tsx           # Inline SVG brand icons (GitHub, LinkedIn)
│   └── three/
│       └── GalaxyScene.tsx # Three.js: 6k-star field + wireframe icosahedron
└── sections/
    ├── Hero.tsx            # Full-screen hero, typewriter role, lazy 3D galaxy
    ├── About.tsx           # Bio paragraphs, stat cards, highlight grid
    ├── Projects.tsx        # Perspective-tilt project cards with glow hover
    ├── Skills.tsx          # Animated skill tag clusters grouped by category
    ├── Experience.tsx      # Animated timeline with pulsing dots
    └── Contact.tsx         # Email CTA, copy-to-clipboard, social links
```

## Tech Stack

- **Next.js 16** (App Router, React 19, TypeScript)
- **Three.js + React Three Fiber** — galaxy particle system, wireframe sphere
- **Framer Motion 12** — scroll-reveal, loading screen, cursor, tilt cards
- **Tailwind CSS v4** — utility styling with `@theme` custom tokens
- **Lucide React** — icon library
