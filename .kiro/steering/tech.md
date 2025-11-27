# Technology Stack

## Framework & Core
- **Next.js 15.5.3** with App Router
- **React 19.1.0** (client-side rendering for interactive components)
- **TypeScript 5** for type safety
- **pnpm** as package manager

## State Management
- **Zustand 5.0.8** for global state (room data, tool selection, furniture placement)
- Store pattern: Single store per domain (room-store.ts, furniture-store.ts)

## UI & Styling
- **Pure CSS** (NO Tailwind) - custom glassmorphism design system in `globals.css`
- **CSS Variables** for theming (light/dark mode)
- **shadcn/ui components** (button, card, dialog, input, label, form, navigation-menu, sonner)
- **Lucide React** for icons
- **next-themes** for theme switching

## Graphics & Rendering
- **Fabric.js 6.7.1** for 2D canvas manipulation
- **Three.js 0.180.0** for 3D/isometric rendering (planned)

## Form Handling
- **react-hook-form 7.62.0** with **zod 4.1.9** for validation
- **@hookform/resolvers** for zod integration

## Build System
- **Turbopack** (Next.js 15 default) for fast builds
- **ESLint 9** for linting

## Common Commands

```bash
# Development
pnpm dev              # Start dev server (localhost:3000)

# Build & Production
pnpm build            # Production build with Turbopack
pnpm start            # Start production server

# Code Quality
pnpm lint             # Run ESLint
```

## Path Aliases
- `@/*` maps to `src/*` (configured in tsconfig.json)

## Environment
- Node.js target: ES2017
- Module system: ESNext with bundler resolution
- Strict TypeScript mode enabled
