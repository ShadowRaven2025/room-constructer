# Furniture System Documentation

## Overview

The Furniture System is a modular architecture for programmatically generating isometric pixel-art furniture models with support for both 2D top-down and 3D isometric viewing modes. The system integrates with the room editor and uses the Canvas API to generate sprites in real-time.

## Table of Contents

- [Architecture](#architecture)
- [Core Components](#core-components)
- [Getting Started](#getting-started)
- [API Reference](#api-reference)
- [Adding New Furniture](#adding-new-furniture)
- [Examples](#examples)
- [Performance](#performance)
- [Troubleshooting](#troubleshooting)

## Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                     Furniture System                         │
├─────────────────────────────────────────────────────────────┤
│                                                               │
│  ┌──────────────┐      ┌──────────────┐      ┌───────────┐ │
│  │   Furniture  │      │  Isometric   │      │  Sprite   │ │
│  │   Catalog    │─────▶│  Renderer    │─────▶│  Cache    │ │
│  └──────────────┘      └──────────────┘      └───────────┘ │
│         │                      │                             │
│         │                      │                             │
│         ▼                      ▼                             │
│  ┌──────────────┐      ┌──────────────┐                    │
│  │  Furniture   │      │   Canvas     │                    │
│  │  Generators  │      │   Drawing    │                    │
│  └──────────────┘      └──────────────┘                    │
│                                                               │
└─────────────────────────────────────────────────────────────┘
```

### Key Design Principles

1. **Programmatic Generation** - All models are created through code without external files
2. **Caching** - Generated sprites are cached for performance optimization
3. **Modularity** - Each furniture category is implemented as a separate generator
4. **Type Safety** - Full TypeScript typing for all components
5. **Scalability** - Easy addition of new furniture types

## Core Components

### 1. Furniture Catalog (`catalog.ts`)

The central registry for all furniture models. Manages model definitions and provides query methods.

**Key Features:**
- Model registration and retrieval
- Category-based filtering
- Search functionality
- Dimension queries

### 2. Isometric Renderer (`renderer.ts`)

Generates pixel-art sprites for furniture models in both 2D and 3D views.

**Key Features:**
- 2D top-down rendering
- 3D isometric rendering
- Rotation support (90° increments)
- Pixel-art shading
- Consistent 16 pixels per grid unit

### 3. Sprite Cache (`cache.ts`)

In-memory cache for generated sprites with LRU eviction.

**Key Features:**
- Fast sprite retrieval
- Automatic cache management
- Performance statistics
- Configurable cache size (default: 200 entries)

### 4. Furniture Generators (`generators/`)

Category-specific generators that define furniture models and rendering logic.

**Categories:**
- `soft-furniture.ts` - Sofas, armchairs, ottomans
- `tables.ts` - Dining tables, desks, coffee tables
- `storage.ts` - Wardrobes, dressers, bookshelves
- `beds.ts` - Single, double, queen, king beds
- `kitchen.ts` - Counters, appliances, sinks
- `appliances.ts` - TVs, washing machines, microwaves
- `decor.ts` - Plants, rugs, paintings, lamps

## Getting Started

### Installation

The furniture system is part of the main application. No additional installation required.

### Basic Usage

```typescript
import { FurnitureCatalog } from '@/lib/furniture/catalog'
import { IsometricRenderer } from '@/lib/furniture/renderer'
import { SpriteCache } from '@/lib/furniture/cache'

// Initialize the system
const catalog = new FurnitureCatalog()
const renderer = new IsometricRenderer()
const cache = new SpriteCache()

// Get a furniture model
const sofa = catalog.getModel('sofa-modern')

// Generate a sprite
const sprite = renderer.generateSprite(sofa, {
  modelId: 'sofa-modern',
  size: 'medium',
  rotation: 0,
  viewMode: '3d',
  pixelsPerUnit: 16
})

// Use the sprite
ctx.drawImage(sprite.canvas, x, y)
```

### Using with React Components

```typescript
import { useFurnitureStore } from '@/store/furniture-store'

function FurnitureSelector() {
  const { catalog, selectFurniture } = useFurnitureStore()
  
  const sofas = catalog.getByCategory('soft-furniture')
  
  return (
    <div>
      {sofas.map(model => (
        <button 
          key={model.id}
          onClick={() => selectFurniture(model.id, 'medium')}
        >
          {model.name}
        </button>
      ))}
    </div>
  )
}
```

## API Reference

### FurnitureCatalog

#### `getModel(id: string): FurnitureModel | undefined`

Retrieves a furniture model by its unique ID.

```typescript
const sofa = catalog.getModel('sofa-modern')
if (sofa) {
  console.log(sofa.name) // "Современный диван"
}
```

#### `getByCategory(category: FurnitureCategory): FurnitureModel[]`

Returns all furniture models in a specific category.

```typescript
const tables = catalog.getByCategory('tables')
console.log(tables.length) // Number of table models
```

#### `getCategories(): FurnitureCategory[]`

Returns all available furniture categories.

```typescript
const categories = catalog.getCategories()
// ['soft-furniture', 'tables', 'storage', ...]
```

#### `search(query: string): FurnitureModel[]`

Searches for furniture models by name or description.

```typescript
const results = catalog.search('диван')
// Returns all sofa models
```

#### `getDimensions(modelId: string, size: SizeVariant): FurnitureDimensions`

Gets the dimensions for a specific model and size variant.

```typescript
const dims = catalog.getDimensions('sofa-modern', 'medium')
// { width: 3, depth: 1, height: 1 }
```

#### `registerModel(model: FurnitureModel): void`

Registers a new furniture model in the catalog.

```typescript
catalog.registerModel({
  id: 'custom-chair',
  name: 'Custom Chair',
  category: 'soft-furniture',
  baseColor: '#8B7355',
  dimensions: {
    small: { width: 1, depth: 1, height: 1 }
  },
  availableSizes: ['small'],
  defaultSize: 'small',
  metadata: {
    realWorldDimensions: '50x50x85 см',
    description: 'Custom chair model'
  }
})
```

### IsometricRenderer

#### `generateSprite(model: FurnitureModel, config: SpriteConfig): GeneratedSprite`

Generates a pixel-art sprite for the given furniture model.

```typescript
const sprite = renderer.generateSprite(model, {
  modelId: 'sofa-modern',
  size: 'medium',
  rotation: 90,
  viewMode: '3d',
  pixelsPerUnit: 16
})

// Use the generated canvas
ctx.drawImage(sprite.canvas, x, y)
```

**Parameters:**
- `model` - The furniture model to render
- `config` - Sprite configuration object
  - `modelId` - Unique model identifier
  - `size` - Size variant ('small', 'medium', 'large')
  - `rotation` - Rotation angle (0, 90, 180, 270)
  - `viewMode` - View mode ('2d' or '3d')
  - `pixelsPerUnit` - Pixels per grid unit (default: 16)

**Returns:**
- `GeneratedSprite` object containing:
  - `canvas` - HTMLCanvasElement with the rendered sprite
  - `width` - Canvas width in pixels
  - `height` - Canvas height in pixels
  - `config` - The configuration used
  - `timestamp` - Generation timestamp

### SpriteCache

#### `get(config: SpriteConfig): GeneratedSprite | undefined`

Retrieves a cached sprite if available.

```typescript
const cached = cache.get(config)
if (cached) {
  // Use cached sprite
  ctx.drawImage(cached.canvas, x, y)
} else {
  // Generate new sprite
  const sprite = renderer.generateSprite(model, config)
  cache.set(config, sprite)
}
```

#### `set(config: SpriteConfig, sprite: GeneratedSprite): void`

Stores a generated sprite in the cache.

```typescript
const sprite = renderer.generateSprite(model, config)
cache.set(config, sprite)
```

#### `clear(): void`

Clears all cached sprites.

```typescript
cache.clear()
```

#### `getStats(): { size: number, hitRate: number }`

Returns cache statistics.

```typescript
const stats = cache.getStats()
console.log(`Cache size: ${stats.size}`)
console.log(`Hit rate: ${stats.hitRate}%`)
```

### Furniture Store (Zustand)

#### `selectFurniture(modelId: string, size: SizeVariant): void`

Selects furniture for placement.

```typescript
const { selectFurniture } = useFurnitureStore()
selectFurniture('sofa-modern', 'medium')
```

#### `clearSelection(): void`

Clears the current furniture selection.

```typescript
const { clearSelection } = useFurnitureStore()
clearSelection()
```

#### `placeFurniture(x: number, y: number, rotation: Rotation): void`

Places the selected furniture at the specified grid position.

```typescript
const { placeFurniture } = useFurnitureStore()
placeFurniture(5, 10, 0)
```

#### `getSprite(config: SpriteConfig): GeneratedSprite`

Gets a sprite with automatic caching.

```typescript
const { getSprite } = useFurnitureStore()
const sprite = getSprite({
  modelId: 'sofa-modern',
  size: 'medium',
  rotation: 0,
  viewMode: '3d',
  pixelsPerUnit: 16
})
```

## Adding New Furniture

### Step 1: Define the Model

Create a new model definition in the appropriate generator file:

```typescript
// src/lib/furniture/generators/soft-furniture.ts

export const customChairModel: FurnitureModel = {
  id: 'chair-custom',
  name: 'Custom Chair',
  category: 'soft-furniture',
  baseColor: '#8B7355',
  accentColor: '#A0826D',
  dimensions: {
    small: { width: 1, depth: 1, height: 1 }
  },
  availableSizes: ['small'],
  defaultSize: 'small',
  metadata: {
    realWorldDimensions: '50x50x85 см',
    description: 'A custom designed chair'
  }
}
```

### Step 2: Add to Model Array

Add your model to the category's model array:

```typescript
export const softFurnitureModels: FurnitureModel[] = [
  sofaModel,
  armchairModel,
  customChairModel, // Add here
  // ... other models
]
```

### Step 3: Implement Custom Rendering (Optional)

If your furniture needs special rendering logic:

```typescript
export function renderSoftFurniture(
  ctx: CanvasRenderingContext2D,
  model: FurnitureModel,
  dimensions: FurnitureDimensions,
  viewMode: ViewMode
): void {
  if (model.id === 'chair-custom') {
    // Custom rendering logic
    renderCustomChair(ctx, dimensions, viewMode)
  } else {
    // Default rendering
    renderDefaultSoftFurniture(ctx, model, dimensions, viewMode)
  }
}

function renderCustomChair(
  ctx: CanvasRenderingContext2D,
  dimensions: FurnitureDimensions,
  viewMode: ViewMode
): void {
  // Your custom drawing code here
  const pixelsPerUnit = 16
  const width = dimensions.width * pixelsPerUnit
  const depth = dimensions.depth * pixelsPerUnit
  
  if (viewMode === '2d') {
    // 2D top-down view
    ctx.fillStyle = '#8B7355'
    ctx.fillRect(0, 0, width, depth)
  } else {
    // 3D isometric view
    // Draw isometric box with custom details
  }
}
```

### Step 4: Register in Catalog

The catalog automatically loads all models from generator files during initialization. No manual registration needed unless adding models dynamically.

### Step 5: Test Your Model

```typescript
// Test the new model
const catalog = new FurnitureCatalog()
const chair = catalog.getModel('chair-custom')

console.log(chair?.name) // "Custom Chair"
console.log(chair?.dimensions.small) // { width: 1, depth: 1, height: 1 }
```

## Examples

### Example 1: Display Furniture Catalog

```typescript
import { FurnitureCatalog } from '@/lib/furniture/catalog'

function FurnitureCatalogPanel() {
  const catalog = new FurnitureCatalog()
  const categories = catalog.getCategories()
  
  return (
    <div className="catalog">
      {categories.map(category => {
        const models = catalog.getByCategory(category)
        return (
          <div key={category}>
            <h3>{category}</h3>
            <div className="models">
              {models.map(model => (
                <div key={model.id}>
                  <h4>{model.name}</h4>
                  <p>{model.metadata.description}</p>
                  <p>Sizes: {model.availableSizes.join(', ')}</p>
                </div>
              ))}
            </div>
          </div>
        )
      })}
    </div>
  )
}
```

### Example 2: Render Furniture Preview

```typescript
import { useEffect, useRef } from 'react'
import { IsometricRenderer } from '@/lib/furniture/renderer'
import { FurnitureCatalog } from '@/lib/furniture/catalog'

function FurniturePreview({ 
  modelId, 
  size = 'medium',
  viewMode = '3d' 
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  
  useEffect(() => {
    if (!canvasRef.current) return
    
    const catalog = new FurnitureCatalog()
    const renderer = new IsometricRenderer()
    const model = catalog.getModel(modelId)
    
    if (!model) return
    
    const sprite = renderer.generateSprite(model, {
      modelId,
      size,
      rotation: 0,
      viewMode,
      pixelsPerUnit: 16
    })
    
    const ctx = canvasRef.current.getContext('2d')
    if (ctx) {
      ctx.clearRect(0, 0, sprite.width, sprite.height)
      ctx.drawImage(sprite.canvas, 0, 0)
    }
  }, [modelId, size, viewMode])
  
  return <canvas ref={canvasRef} />
}
```

### Example 3: Place Furniture on Grid

```typescript
import { useFurnitureStore } from '@/store/furniture-store'
import { useRoomStore } from '@/store/room-store'

function GridCanvas() {
  const { selectedFurniture, getSprite } = useFurnitureStore()
  const { roomData, addObject } = useRoomStore()
  
  const handleGridClick = (x: number, y: number) => {
    if (!selectedFurniture) return
    
    // Create placed furniture object
    const placed: PlacedFurniture = {
      id: crypto.randomUUID(),
      furnitureId: selectedFurniture.modelId,
      x,
      y,
      rotation: 0,
      size: selectedFurniture.size
    }
    
    // Add to room
    addObject(placed)
  }
  
  const renderFurniture = (ctx: CanvasRenderingContext2D) => {
    roomData.objects.forEach(obj => {
      const sprite = getSprite({
        modelId: obj.furnitureId,
        size: obj.size,
        rotation: obj.rotation,
        viewMode: roomData.camera.view,
        pixelsPerUnit: 16
      })
      
      ctx.drawImage(sprite.canvas, obj.x * 16, obj.y * 16)
    })
  }
  
  return (
    <canvas 
      onClick={(e) => {
        const rect = e.currentTarget.getBoundingClientRect()
        const x = Math.floor((e.clientX - rect.left) / 16)
        const y = Math.floor((e.clientY - rect.top) / 16)
        handleGridClick(x, y)
      }}
    />
  )
}
```

### Example 4: Rotate Furniture

```typescript
function RotateFurnitureButton({ furnitureId }: { furnitureId: string }) {
  const { roomData, updateObject } = useRoomStore()
  
  const rotateFurniture = () => {
    const furniture = roomData.objects.find(obj => obj.id === furnitureId)
    if (!furniture) return
    
    const newRotation = ((furniture.rotation + 90) % 360) as Rotation
    
    updateObject(furnitureId, {
      ...furniture,
      rotation: newRotation
    })
  }
  
  return (
    <button onClick={rotateFurniture}>
      Rotate 90°
    </button>
  )
}
```

### Example 5: Search Furniture

```typescript
function FurnitureSearch() {
  const [query, setQuery] = useState('')
  const [results, setResults] = useState<FurnitureModel[]>([])
  const catalog = new FurnitureCatalog()
  
  const handleSearch = (searchQuery: string) => {
    setQuery(searchQuery)
    if (searchQuery.trim()) {
      setResults(catalog.search(searchQuery))
    } else {
      setResults([])
    }
  }
  
  return (
    <div>
      <input 
        type="text"
        value={query}
        onChange={(e) => handleSearch(e.target.value)}
        placeholder="Search furniture..."
      />
      <div className="results">
        {results.map(model => (
          <div key={model.id}>
            <h4>{model.name}</h4>
            <p>{model.metadata.description}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
```

### Example 6: Custom Color Furniture

```typescript
function CustomColorFurniture() {
  const { selectFurniture, placeFurniture } = useFurnitureStore()
  const [baseColor, setBaseColor] = useState('#8B7355')
  const [accentColor, setAccentColor] = useState('#A0826D')
  
  const placeCustomColoredFurniture = (x: number, y: number) => {
    const placed: PlacedFurniture = {
      id: crypto.randomUUID(),
      furnitureId: 'sofa-modern',
      x,
      y,
      rotation: 0,
      size: 'medium',
      customColors: {
        base: baseColor,
        accent: accentColor
      }
    }
    
    // Add to room with custom colors
    addObject(placed)
  }
  
  return (
    <div>
      <input 
        type="color" 
        value={baseColor}
        onChange={(e) => setBaseColor(e.target.value)}
      />
      <input 
        type="color" 
        value={accentColor}
        onChange={(e) => setAccentColor(e.target.value)}
      />
    </div>
  )
}
```

## Performance

### Optimization Strategies

1. **Sprite Caching**
   - All generated sprites are cached in memory
   - LRU eviction when cache reaches 200 entries
   - Pre-load popular furniture models

2. **Lazy Loading**
   - Sprites generated on-demand
   - Categories loaded asynchronously

3. **Canvas Optimization**
   - Use OffscreenCanvas for background generation
   - Batch rendering for multiple objects
   - Reuse canvas contexts

4. **Memory Management**
   - Cache size limit (200 sprites)
   - Automatic cleanup of unused sprites
   - Memory usage monitoring

### Performance Targets

- Sprite generation: < 100ms
- Furniture placement: < 50ms
- View mode switch: < 200ms
- Object rotation: < 50ms
- Catalog loading: < 500ms

### Monitoring Performance

```typescript
// Monitor cache performance
const stats = cache.getStats()
console.log(`Cache size: ${stats.size}`)
console.log(`Hit rate: ${stats.hitRate}%`)

// Monitor sprite generation time
const start = performance.now()
const sprite = renderer.generateSprite(model, config)
const duration = performance.now() - start
console.log(`Sprite generated in ${duration}ms`)
```

## Troubleshooting

### Common Issues

#### Issue: Furniture not rendering

**Solution:**
1. Check if model exists in catalog
2. Verify sprite configuration is valid
3. Check console for errors
4. Ensure canvas context is available

```typescript
const model = catalog.getModel(modelId)
if (!model) {
  console.error(`Model ${modelId} not found`)
  return
}
```

#### Issue: Poor performance with many furniture items

**Solution:**
1. Enable sprite caching
2. Use batch rendering
3. Implement viewport culling
4. Reduce pixelsPerUnit for distant objects

```typescript
// Only render visible furniture
const visibleFurniture = furniture.filter(item => 
  isInViewport(item.x, item.y, viewport)
)
```

#### Issue: Sprites look blurry

**Solution:**
1. Disable image smoothing on canvas
2. Use integer coordinates
3. Ensure pixelsPerUnit is consistent

```typescript
ctx.imageSmoothingEnabled = false
ctx.drawImage(sprite.canvas, Math.floor(x), Math.floor(y))
```

#### Issue: Memory leaks

**Solution:**
1. Clear cache periodically
2. Remove event listeners
3. Dispose of unused canvases

```typescript
// Clear cache when changing rooms
useEffect(() => {
  return () => {
    cache.clear()
  }
}, [roomId])
```

### Error Codes

- `MODEL_NOT_FOUND` - Requested furniture model doesn't exist
- `INVALID_SIZE` - Size variant not available for model
- `RENDER_FAILED` - Sprite generation failed
- `CACHE_ERROR` - Cache operation failed
- `INVALID_DIMENSIONS` - Furniture dimensions are invalid

### Getting Help

If you encounter issues not covered here:

1. Check the console for error messages
2. Review the design document in `.kiro/specs/furniture-models-system/design.md`
3. Check the requirements in `.kiro/specs/furniture-models-system/requirements.md`
4. Review the implementation tasks in `.kiro/specs/furniture-models-system/tasks.md`

## License

This furniture system is part of the room editor application.
