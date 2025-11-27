# Project Structure

## Directory Organization

```
src/
├── app/                    # Next.js App Router pages
│   ├── page.tsx           # Landing page
│   ├── layout.tsx         # Root layout with theme provider
│   ├── globals.css        # Glassmorphism CSS design system
│   ├── editor/            # Main room editor page
│   ├── furniture/         # Furniture catalog page
│   └── glass/             # Glassmorphism demo pages
├── components/
│   ├── ui/                # shadcn/ui base components
│   ├── floor/             # Floor rendering components
│   ├── furniture/         # Furniture icon & renderer components
│   ├── renderer/          # Isometric grid renderer
│   ├── auth/              # Authentication components (empty)
│   ├── grid/              # Grid editor components (empty)
│   ├── materials/         # Material system (empty)
│   └── objects/           # Object catalog components (empty)
├── store/
│   └── room-store.ts      # Zustand store for room state
├── types/
│   └── index.ts           # TypeScript type definitions
├── data/
│   └── furniture-items.ts # Furniture catalog data
├── lib/
│   └── utils.ts           # Utility functions (cn helper)
├── hooks/                 # Custom React hooks (empty)
└── contexts/              # React contexts (empty)

documents/                 # Project documentation
├── PRD.md                # Product requirements (Russian)
├── project-summary.md    # Project setup summary
└── plan-razrabotki.md    # Development plan

public/
└── assets/               # Static assets (furniture, textures, icons)
```

## Key Architectural Patterns

### Component Organization
- **UI components**: Reusable base components in `components/ui/`
- **Feature components**: Domain-specific components in feature folders (floor/, furniture/, etc.)
- **Page components**: Route-specific components in `app/` directory

### State Management
- **Zustand stores**: Single source of truth for domain state
- **Store location**: `src/store/` with descriptive names (room-store.ts)
- **Store structure**: State + actions in single object

### Type Definitions
- **Centralized types**: All shared types in `src/types/index.ts`
- **Key types**: GridCell, PlacedObject, RoomData, FurnitureItem

### Styling Approach
- **NO Tailwind classes** - use pure CSS with utility classes from globals.css
- **Glassmorphism classes**: `.glass`, `.glass-light`, `.glass-medium`, `.glass-heavy`
- **Component classes**: `.card`, `.btn`, `.input` with variants
- **CSS variables**: Use `var(--primary)`, `var(--background)`, etc.
- **Inline styles**: Acceptable for dynamic/component-specific styles

### Data Flow
1. User interaction → Component event handler
2. Event handler → Zustand store action
3. Store updates state → Components re-render
4. Visual feedback via state-driven rendering

## Naming Conventions
- **Files**: kebab-case for components (floor-renderer.tsx)
- **Components**: PascalCase (FloorRenderer)
- **Functions**: camelCase (canPlaceFurniture)
- **Constants**: UPPER_SNAKE_CASE (FLOOR_TYPES)
- **Types/Interfaces**: PascalCase (GridCell, RoomData)

## Import Order
1. React/Next.js imports
2. Third-party libraries
3. UI components (@/components/ui)
4. Feature components (@/components/*)
5. Store/hooks (@/store, @/hooks)
6. Types (@/types)
7. Utils/lib (@/lib)
8. Styles (if any)
