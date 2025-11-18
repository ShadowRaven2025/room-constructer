# Guide: Adding New Furniture Models

This guide walks you through the process of adding new furniture models to the system.

## Table of Contents

1. [Prerequisites](#prerequisites)
2. [Step-by-Step Process](#step-by-step-process)
3. [Model Definition](#model-definition)
4. [Custom Rendering](#custom-rendering)
5. [Testing Your Model](#testing-your-model)
6. [Best Practices](#best-practices)
7. [Examples](#examples)

## Prerequisites

Before adding new furniture, ensure you understand:

- TypeScript basics
- Canvas API for drawing
- Isometric projection principles
- The furniture type system (see `src/types/furniture.ts`)

## Step-by-Step Process

### Step 1: Choose the Right Category

Determine which category your furniture belongs to:

- `soft-furniture` - Sofas, chairs, ottomans
- `tables` - Dining tables, desks, coffee tables
- `storage` - Wardrobes, dressers, shelves
- `beds` - All types of beds
- `kitchen` - Kitchen counters and built-in appliances
- `appliances` - Standalone appliances
- `decor` - Plants, rugs, paintings, lamps

### Step 2: Create Model Definition

Navigate to the appropriate generator file in `src/lib/furniture/generators/`.

For example, to add a new sofa to `soft-furniture.ts`:

```typescript
// src/lib/furniture/generators/soft-furniture.ts

export const newSofaModel: FurnitureModel = {
  // Unique identifier (use kebab-case)
  id: 'sofa-scandinavian',
  
  // Display name (user-facing)
  name: 'Scandinavian Sofa',
  
  // Category
  category: 'soft-furniture',
  
  // Base color (hex format)
  baseColor: '#E8E8E8',
  
  // Optional accent color
  accentColor: '#D0D0D0',
  
  // Dimensions for each size variant
  dimensions: {
    small: { width: 2, depth: 1, height: 1 },
    medium: { width: 3, depth: 1, height: 1 },
    large: { width: 4, depth: 1, height: 1 }
  },
  
  // Which sizes are available
  availableSizes: ['small', 'medium', 'large'],
  
  // Default size when first selected
  defaultSize: 'medium',
  
  // Metadata
  metadata: {
    realWorldDimensions: '150×80×75 cm (medium)',
    description: 'Minimalist Scandinavian-style sofa with light upholstery'
  }
}
```

### Step 3: Add to Model Array

Add your model to the category's export array:

```typescript
export const softFurnitureModels: FurnitureModel[] = [
  sofaModernModel,
  sofaClassicModel,
  newSofaModel, // Add here
  armchairModel,
  // ... other models
]
```

### Step 4: Implement Custom Rendering (Optional)

If your furniture needs special rendering logic, modify the category's render function:

```typescript
export function renderSoftFurniture(
  ctx: CanvasRenderingContext2D,
  model: FurnitureModel,
  dimensions: FurnitureDimensions,
  viewMode: ViewMode
): void {
  // Check if this is your custom model
  if (model.id === 'sofa-scandinavian') {
    renderScandinavianSofa(ctx, model, dimensions, viewMode)
    return
  }
  
  // Default rendering for other models
  renderDefaultSoftFurniture(ctx, model, dimensions, viewMode)
}

function renderScandinavianSofa(
  ctx: CanvasRenderingContext2D,
  model: FurnitureModel,
  dimensions: FurnitureDimensions,
  viewMode: ViewMode
): void {
  const pixelsPerUnit = 16
  const width = dimensions.width * pixelsPerUnit
  const depth = dimensions.depth * pixelsPerUnit
  const height = dimensions.height * pixelsPerUnit
  
  if (viewMode === '2d') {
    // 2D top-down view
    ctx.fillStyle = model.baseColor
    ctx.fillRect(0, 0, width, depth)
    
    // Add cushion details
    ctx.fillStyle = model.accentColor || model.baseColor
    const cushionWidth = width / 3
    for (let i = 0; i < 3; i++) {
      ctx.fillRect(i * cushionWidth + 2, 2, cushionWidth - 4, depth - 4)
    }
  } else {
    // 3D isometric view
    renderIsometricScandinavianSofa(ctx, width, depth, height, model)
  }
}
```

### Step 5: Test Your Model

Create a test to verify your model works correctly:

```typescript
// In your test file
import { FurnitureCatalog } from '@/lib/furniture/catalog'
import { IsometricRenderer } from '@/lib/furniture/renderer'

describe('Scandinavian Sofa', () => {
  test('should be registered in catalog', () => {
    const catalog = new FurnitureCatalog()
    const model = catalog.getModel('sofa-scandinavian')
    
    expect(model).toBeDefined()
    expect(model?.name).toBe('Scandinavian Sofa')
    expect(model?.category).toBe('soft-furniture')
  })
  
  test('should have correct dimensions', () => {
    const catalog = new FurnitureCatalog()
    const dims = catalog.getDimensions('sofa-scandinavian', 'medium')
    
    expect(dims).toEqual({ width: 3, depth: 1, height: 1 })
  })
  
  test('should render without errors', () => {
    const catalog = new FurnitureCatalog()
    const renderer = new IsometricRenderer()
    const model = catalog.getModel('sofa-scandinavian')
    
    expect(() => {
      renderer.generateSprite(model!, {
        modelId: 'sofa-scandinavian',
        size: 'medium',
        rotation: 0,
        viewMode: '3d',
        pixelsPerUnit: 16
      })
    }).not.toThrow()
  })
})
```

## Model Definition

### Required Fields

```typescript
interface FurnitureModel {
  id: string                    // Unique identifier
  name: string                  // Display name
  category: FurnitureCategory   // Category
  baseColor: string             // Primary color (hex)
  dimensions: Record<SizeVariant, FurnitureDimensions>
  availableSizes: SizeVariant[] // Available sizes
  defaultSize: SizeVariant      // Default size
  metadata: {
    realWorldDimensions: string // Real-world size
    description: string         // Description
  }
}
```

### Optional Fields

```typescript
interface FurnitureModel {
  accentColor?: string          // Secondary color
  customColors?: {              // Custom color support
    base?: string
    accent?: string
  }
}
```

### Dimension Guidelines

Dimensions are in grid units where 1 unit = 50 cm:

```typescript
// Small chair: 50×50×85 cm
{ width: 1, depth: 1, height: 1 }

// Medium sofa: 150×80×75 cm
{ width: 3, depth: 1, height: 1 }

// Large dining table: 200×100×75 cm
{ width: 4, depth: 2, height: 1 }
```

**Rules:**
- Width and depth must be at least 1
- Height is for visual representation only
- Use realistic proportions based on real furniture
- Round to nearest 0.5 units if needed

### Color Guidelines

Use hex colors that match the furniture style:

```typescript
// Wood tones
'#8B4513' // Saddle Brown
'#654321' // Dark Brown
'#D2691E' // Chocolate

// Fabric colors
'#8B7355' // Tan
'#696969' // Dim Gray
'#2F4F4F' // Dark Slate Gray

// Modern colors
'#FFFFFF' // White
'#000000' // Black
'#C0C0C0' // Silver
```

## Custom Rendering

### 2D Top-Down View

For 2D view, draw a simple top-down representation:

```typescript
function render2DView(
  ctx: CanvasRenderingContext2D,
  model: FurnitureModel,
  dimensions: FurnitureDimensions
): void {
  const pixelsPerUnit = 16
  const width = dimensions.width * pixelsPerUnit
  const depth = dimensions.depth * pixelsPerUnit
  
  // Main body
  ctx.fillStyle = model.baseColor
  ctx.fillRect(0, 0, width, depth)
  
  // Border
  ctx.strokeStyle = '#000000'
  ctx.lineWidth = 1
  ctx.strokeRect(0, 0, width, depth)
  
  // Add details (optional)
  if (model.accentColor) {
    ctx.fillStyle = model.accentColor
    // Draw accent details
  }
}
```

### 3D Isometric View

For 3D view, use isometric projection:

```typescript
function render3DView(
  ctx: CanvasRenderingContext2D,
  model: FurnitureModel,
  dimensions: FurnitureDimensions
): void {
  const pixelsPerUnit = 16
  const w = dimensions.width * pixelsPerUnit
  const d = dimensions.depth * pixelsPerUnit
  const h = dimensions.height * pixelsPerUnit
  
  // Draw isometric box
  drawIsometricBox(ctx, 0, 0, w, d, h, {
    top: lighten(model.baseColor, 20),
    left: model.baseColor,
    right: darken(model.baseColor, 20)
  })
}

function drawIsometricBox(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  width: number,
  depth: number,
  height: number,
  colors: { top: string, left: string, right: string }
): void {
  // Calculate isometric coordinates
  const isoX = (width - depth) / 2
  const isoY = (width + depth) / 4
  
  // Top face
  ctx.fillStyle = colors.top
  ctx.beginPath()
  ctx.moveTo(x + isoX, y)
  ctx.lineTo(x + isoX + width / 2, y + width / 4)
  ctx.lineTo(x + isoX, y + isoY)
  ctx.lineTo(x + isoX - depth / 2, y + depth / 4)
  ctx.closePath()
  ctx.fill()
  
  // Left face
  ctx.fillStyle = colors.left
  ctx.beginPath()
  ctx.moveTo(x + isoX - depth / 2, y + depth / 4)
  ctx.lineTo(x + isoX, y + isoY)
  ctx.lineTo(x + isoX, y + isoY + height)
  ctx.lineTo(x + isoX - depth / 2, y + depth / 4 + height)
  ctx.closePath()
  ctx.fill()
  
  // Right face
  ctx.fillStyle = colors.right
  ctx.beginPath()
  ctx.moveTo(x + isoX, y + isoY)
  ctx.lineTo(x + isoX + width / 2, y + width / 4)
  ctx.lineTo(x + isoX + width / 2, y + width / 4 + height)
  ctx.lineTo(x + isoX, y + isoY + height)
  ctx.closePath()
  ctx.fill()
}
```

### Helper Functions

```typescript
// Lighten a color
function lighten(color: string, percent: number): string {
  const num = parseInt(color.replace('#', ''), 16)
  const amt = Math.round(2.55 * percent)
  const R = (num >> 16) + amt
  const G = (num >> 8 & 0x00FF) + amt
  const B = (num & 0x0000FF) + amt
  return '#' + (
    0x1000000 +
    (R < 255 ? R < 1 ? 0 : R : 255) * 0x10000 +
    (G < 255 ? G < 1 ? 0 : G : 255) * 0x100 +
    (B < 255 ? B < 1 ? 0 : B : 255)
  ).toString(16).slice(1)
}

// Darken a color
function darken(color: string, percent: number): string {
  return lighten(color, -percent)
}
```

## Testing Your Model

### Manual Testing

1. Start the development server
2. Open the furniture catalog panel
3. Navigate to your furniture's category
4. Select your furniture model
5. Try different sizes
6. Test rotation (0°, 90°, 180°, 270°)
7. Switch between 2D and 3D views
8. Place on grid and verify dimensions

### Automated Testing

```typescript
describe('New Furniture Model', () => {
  let catalog: FurnitureCatalog
  let renderer: IsometricRenderer
  
  beforeEach(() => {
    catalog = new FurnitureCatalog()
    renderer = new IsometricRenderer()
  })
  
  test('model exists in catalog', () => {
    const model = catalog.getModel('your-model-id')
    expect(model).toBeDefined()
  })
  
  test('has correct category', () => {
    const model = catalog.getModel('your-model-id')
    expect(model?.category).toBe('expected-category')
  })
  
  test('has valid dimensions', () => {
    const dims = catalog.getDimensions('your-model-id', 'medium')
    expect(dims.width).toBeGreaterThan(0)
    expect(dims.depth).toBeGreaterThan(0)
    expect(dims.height).toBeGreaterThan(0)
  })
  
  test('renders in 2D mode', () => {
    const model = catalog.getModel('your-model-id')
    const sprite = renderer.generateSprite(model!, {
      modelId: 'your-model-id',
      size: 'medium',
      rotation: 0,
      viewMode: '2d',
      pixelsPerUnit: 16
    })
    expect(sprite.canvas).toBeInstanceOf(HTMLCanvasElement)
  })
  
  test('renders in 3D mode', () => {
    const model = catalog.getModel('your-model-id')
    const sprite = renderer.generateSprite(model!, {
      modelId: 'your-model-id',
      size: 'medium',
      rotation: 0,
      viewMode: '3d',
      pixelsPerUnit: 16
    })
    expect(sprite.canvas).toBeInstanceOf(HTMLCanvasElement)
  })
  
  test('handles rotation', () => {
    const model = catalog.getModel('your-model-id')
    const rotations: Rotation[] = [0, 90, 180, 270]
    
    rotations.forEach(rotation => {
      expect(() => {
        renderer.generateSprite(model!, {
          modelId: 'your-model-id',
          size: 'medium',
          rotation,
          viewMode: '3d',
          pixelsPerUnit: 16
        })
      }).not.toThrow()
    })
  })
})
```

## Best Practices

### 1. Naming Conventions

- Use kebab-case for IDs: `sofa-modern`, `dining-table-rect`
- Use descriptive names: "Modern Sofa" not "Sofa 1"
- Include style or variant in name: "Scandinavian Sofa", "Classic Armchair"

### 2. Dimensions

- Use realistic proportions based on real furniture
- Round to nearest 0.5 grid units
- Consider how furniture will look at different sizes
- Test that furniture fits through doorways (typically 2 units wide)

### 3. Colors

- Use colors that match the furniture style
- Provide good contrast between base and accent colors
- Test colors in both 2D and 3D views
- Consider how colors look with pixel art shading

### 4. Performance

- Keep rendering code efficient
- Avoid complex calculations in render loops
- Use simple shapes for pixel art style
- Let the cache system handle optimization

### 5. Documentation

- Add JSDoc comments to custom render functions
- Document any special rendering techniques
- Include examples in comments
- Update CATALOG.md with your new model

## Examples

### Example 1: Simple Chair

```typescript
export const simpleChairModel: FurnitureModel = {
  id: 'chair-simple',
  name: 'Simple Chair',
  category: 'soft-furniture',
  baseColor: '#8B4513',
  dimensions: {
    small: { width: 1, depth: 1, height: 1 }
  },
  availableSizes: ['small'],
  defaultSize: 'small',
  metadata: {
    realWorldDimensions: '50×50×85 cm',
    description: 'Basic wooden chair'
  }
}

// Uses default rendering - no custom function needed
```

### Example 2: L-Shaped Desk

```typescript
export const lShapedDeskModel: FurnitureModel = {
  id: 'desk-l-shaped',
  name: 'L-Shaped Desk',
  category: 'tables',
  baseColor: '#8B4513',
  accentColor: '#654321',
  dimensions: {
    medium: { width: 3, depth: 2, height: 1 },
    large: { width: 4, depth: 3, height: 1 }
  },
  availableSizes: ['medium', 'large'],
  defaultSize: 'medium',
  metadata: {
    realWorldDimensions: '150×100×75 cm (medium)',
    description: 'Corner desk with L-shaped design'
  }
}

function renderLShapedDesk(
  ctx: CanvasRenderingContext2D,
  model: FurnitureModel,
  dimensions: FurnitureDimensions,
  viewMode: ViewMode
): void {
  const pixelsPerUnit = 16
  const w = dimensions.width * pixelsPerUnit
  const d = dimensions.depth * pixelsPerUnit
  
  if (viewMode === '2d') {
    // Draw L-shape
    ctx.fillStyle = model.baseColor
    
    // Horizontal part
    ctx.fillRect(0, 0, w, pixelsPerUnit)
    
    // Vertical part
    ctx.fillRect(0, 0, pixelsPerUnit, d)
  } else {
    // 3D isometric L-shape
    // ... isometric rendering code
  }
}
```

### Example 3: Plant with Pot

```typescript
export const plantModel: FurnitureModel = {
  id: 'plant-fiddle-leaf',
  name: 'Fiddle Leaf Fig',
  category: 'decor',
  baseColor: '#228B22',
  accentColor: '#8B4513',
  dimensions: {
    small: { width: 1, depth: 1, height: 1 },
    medium: { width: 1, depth: 1, height: 2 },
    large: { width: 1, depth: 1, height: 3 }
  },
  availableSizes: ['small', 'medium', 'large'],
  defaultSize: 'medium',
  metadata: {
    realWorldDimensions: '40×40×120 cm (medium)',
    description: 'Popular indoor plant with large leaves'
  }
}

function renderPlant(
  ctx: CanvasRenderingContext2D,
  model: FurnitureModel,
  dimensions: FurnitureDimensions,
  viewMode: ViewMode
): void {
  const pixelsPerUnit = 16
  const size = pixelsPerUnit
  
  if (viewMode === '2d') {
    // Draw circular pot from top
    ctx.fillStyle = model.accentColor
    ctx.beginPath()
    ctx.arc(size / 2, size / 2, size / 3, 0, Math.PI * 2)
    ctx.fill()
    
    // Draw leaves
    ctx.fillStyle = model.baseColor
    ctx.beginPath()
    ctx.arc(size / 2, size / 2, size / 2, 0, Math.PI * 2)
    ctx.fill()
  } else {
    // 3D isometric plant
    // Draw pot
    drawIsometricCylinder(ctx, size / 2, size / 3, model.accentColor)
    
    // Draw foliage
    drawIsometricSphere(ctx, size / 2, model.baseColor)
  }
}
```

## Troubleshooting

### Model not appearing in catalog

- Check that model is added to the category's model array
- Verify the ID is unique
- Ensure the category is correct
- Check for TypeScript errors

### Rendering issues

- Verify dimensions are positive numbers
- Check that colors are valid hex codes
- Ensure canvas context is available
- Test with default rendering first

### Performance problems

- Simplify rendering code
- Reduce number of draw calls
- Use caching effectively
- Avoid complex calculations

## Next Steps

After adding your furniture:

1. Update CATALOG.md with your model details
2. Add screenshots if possible
3. Write tests for your model
4. Document any special features
5. Consider adding size variants
6. Test in different view modes

## Resources

- [Canvas API Documentation](https://developer.mozilla.org/en-US/docs/Web/API/Canvas_API)
- [Isometric Projection Guide](https://en.wikipedia.org/wiki/Isometric_projection)
- Main README: `src/lib/furniture/README.md`
- Visual Catalog: `src/lib/furniture/CATALOG.md`
- Type Definitions: `src/types/furniture.ts`
