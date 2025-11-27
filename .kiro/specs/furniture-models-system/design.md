# Design Document - Система моделей мебели

## Overview

Система моделей мебели представляет собой модульную архитектуру для программной генерации изометрических пиксель-арт моделей мебели с поддержкой двух режимов отображения (2D вид сверху и 3D изометрия). Система интегрируется с существующим редактором комнат и использует Canvas API для генерации спрайтов в реальном времени.

### Key Design Principles

1. **Программная генерация** - все модели создаются через код без внешних файлов
2. **Кэширование** - сгенерированные спрайты кэшируются для оптимизации производительности
3. **Модульность** - каждая категория мебели реализована как отдельный генератор
4. **Типобезопасность** - полная типизация TypeScript для всех компонентов
5. **Масштабируемость** - легкое добавление новых типов мебели

## Architecture

### High-Level Architecture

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
                          │
                          ▼
              ┌───────────────────────┐
              │   Room Store          │
              │   (Zustand)           │
              └───────────────────────┘
                          │
                          ▼
              ┌───────────────────────┐
              │   Editor UI           │
              │   Components          │
              └───────────────────────┘
```

### Component Interaction Flow

```
User selects furniture
        │
        ▼
FurnitureCatalog queries available models
        │
        ▼
FurnitureGenerator creates model definition
        │
        ▼
IsometricRenderer generates pixel art sprite
        │
        ▼
SpriteCache stores generated sprite
        │
        ▼
Canvas displays furniture in editor
        │
        ▼
RoomStore saves placed furniture data
```

## Components and Interfaces

### 1. Furniture Type System

**Location:** `src/types/furniture.ts`

```typescript
// Базовые типы
export type FurnitureCategory = 
  | 'soft-furniture'
  | 'tables'
  | 'storage'
  | 'beds'
  | 'kitchen'
  | 'appliances'
  | 'decor'

export type SizeVariant = 'small' | 'medium' | 'large'

export type ViewMode = '2d' | '3d'

export type Rotation = 0 | 90 | 180 | 270

// Размеры в клетках сетки
export interface FurnitureDimensions {
  width: number  // в GridUnits
  depth: number  // в GridUnits
  height: number // в GridUnits (для визуализации)
}

// Определение модели мебели
export interface FurnitureModel {
  id: string
  name: string
  category: FurnitureCategory
  baseColor: string
  accentColor?: string
  dimensions: Record<SizeVariant, FurnitureDimensions>
  availableSizes: SizeVariant[]
  defaultSize: SizeVariant
  metadata: {
    realWorldDimensions: string // например "200x90x80 см"
    description: string
  }
}

// Конфигурация для генерации спрайта
export interface SpriteConfig {
  modelId: string
  size: SizeVariant
  rotation: Rotation
  viewMode: ViewMode
  pixelsPerUnit: number // 16 пикселей на клетку
}

// Сгенерированный спрайт
export interface GeneratedSprite {
  canvas: HTMLCanvasElement
  width: number
  height: number
  config: SpriteConfig
  timestamp: number
}

// Размещенная мебель (расширение PlacedObject)
export interface PlacedFurniture {
  id: string
  furnitureId: string
  x: number
  y: number
  rotation: Rotation
  size: SizeVariant
  customColors?: {
    base?: string
    accent?: string
  }
}
```

### 2. Furniture Catalog

**Location:** `src/lib/furniture/catalog.ts`

```typescript
export class FurnitureCatalog {
  private models: Map<string, FurnitureModel>
  
  constructor() {
    this.models = new Map()
    this.initializeCatalog()
  }
  
  // Инициализация всех моделей
  private initializeCatalog(): void
  
  // Получение модели по ID
  getModel(id: string): FurnitureModel | undefined
  
  // Получение всех моделей категории
  getByCategory(category: FurnitureCategory): FurnitureModel[]
  
  // Получение всех категорий
  getCategories(): FurnitureCategory[]
  
  // Поиск моделей
  search(query: string): FurnitureModel[]
  
  // Получение размеров модели
  getDimensions(modelId: string, size: SizeVariant): FurnitureDimensions
  
  // Регистрация новой модели
  registerModel(model: FurnitureModel): void
}
```

### 3. Isometric Renderer

**Location:** `src/lib/furniture/renderer.ts`

```typescript
export class IsometricRenderer {
  private pixelsPerUnit: number = 16
  
  // Генерация спрайта
  generateSprite(model: FurnitureModel, config: SpriteConfig): GeneratedSprite
  
  // 2D вид сверху
  private render2DTopView(
    ctx: CanvasRenderingContext2D,
    model: FurnitureModel,
    dimensions: FurnitureDimensions
  ): void
  
  // 3D изометрический вид
  private render3DIsometric(
    ctx: CanvasRenderingContext2D,
    model: FurnitureModel,
    dimensions: FurnitureDimensions
  ): void
  
  // Применение поворота
  private applyRotation(
    canvas: HTMLCanvasElement,
    rotation: Rotation
  ): HTMLCanvasElement
  
  // Рисование изометрического куба
  private drawIsometricBox(
    ctx: CanvasRenderingContext2D,
    x: number, y: number,
    width: number, depth: number, height: number,
    colors: { top: string, left: string, right: string }
  ): void
  
  // Пиксель-арт сглаживание
  private applyPixelArtShading(
    ctx: CanvasRenderingContext2D,
    x: number, y: number,
    width: number, height: number
  ): void
}
```

### 4. Sprite Cache

**Location:** `src/lib/furniture/cache.ts`

```typescript
export class SpriteCache {
  private cache: Map<string, GeneratedSprite>
  private maxCacheSize: number = 200
  
  // Генерация ключа кэша
  private getCacheKey(config: SpriteConfig): string
  
  // Получение из кэша
  get(config: SpriteConfig): GeneratedSprite | undefined
  
  // Сохранение в кэш
  set(config: SpriteConfig, sprite: GeneratedSprite): void
  
  // Очистка старых записей
  private evictOldEntries(): void
  
  // Полная очистка
  clear(): void
  
  // Получение статистики
  getStats(): { size: number, hitRate: number }
}
```

### 5. Furniture Generators

**Location:** `src/lib/furniture/generators/`

Каждая категория имеет свой генератор:

```typescript
// generators/soft-furniture.ts
export const softFurnitureModels: FurnitureModel[] = [
  {
    id: 'sofa-modern',
    name: 'Современный диван',
    category: 'soft-furniture',
    baseColor: '#8B7355',
    accentColor: '#A0826D',
    dimensions: {
      small: { width: 2, depth: 1, height: 1 },
      medium: { width: 3, depth: 1, height: 1 },
      large: { width: 4, depth: 1, height: 1 }
    },
    availableSizes: ['small', 'medium', 'large'],
    defaultSize: 'medium',
    metadata: {
      realWorldDimensions: '150x80x85 см (medium)',
      description: 'Современный диван с мягкой обивкой'
    }
  },
  // ... другие модели
]

// Специализированная отрисовка для категории
export function renderSoftFurniture(
  ctx: CanvasRenderingContext2D,
  model: FurnitureModel,
  dimensions: FurnitureDimensions,
  viewMode: ViewMode
): void {
  // Специфичная логика отрисовки мягкой мебели
}
```

Аналогичные генераторы для:
- `generators/tables.ts`
- `generators/storage.ts`
- `generators/beds.ts`
- `generators/kitchen.ts`
- `generators/appliances.ts`
- `generators/decor.ts`

### 6. Furniture Store Integration

**Location:** `src/store/furniture-store.ts`

```typescript
interface FurnitureStore {
  // Каталог
  catalog: FurnitureCatalog
  
  // Выбранная мебель для размещения
  selectedFurniture: {
    modelId: string
    size: SizeVariant
  } | null
  
  // Действия
  selectFurniture: (modelId: string, size: SizeVariant) => void
  clearSelection: () => void
  
  // Размещение мебели
  placeFurniture: (x: number, y: number, rotation: Rotation) => void
  
  // Получение спрайта
  getSprite: (config: SpriteConfig) => GeneratedSprite
}
```

### 7. UI Components

**Location:** `src/components/furniture/`

```typescript
// FurnitureCatalogPanel.tsx
export function FurnitureCatalogPanel() {
  // Панель с категориями и списком мебели
  // Поиск и фильтрация
  // Выбор размера
}

// FurniturePreview.tsx
export function FurniturePreview({ 
  modelId, 
  size, 
  viewMode 
}: FurniturePreviewProps) {
  // Предпросмотр мебели с использованием IsometricRenderer
}

// FurnitureCanvas.tsx
export function FurnitureCanvas() {
  // Canvas для отображения мебели в редакторе
  // Интеграция с Fabric.js или нативным Canvas
}

// FurnitureSizeSelector.tsx
export function FurnitureSizeSelector({
  availableSizes,
  selected,
  onChange
}: FurnitureSizeSelectorProps) {
  // Выбор размера мебели
}
```

## Data Models

### Furniture Catalog Structure

```typescript
const catalogStructure = {
  'soft-furniture': [
    'sofa-modern', 'sofa-classic', 'sofa-sectional',
    'armchair-modern', 'armchair-classic',
    'ottoman-square', 'ottoman-round',
    'loveseat'
  ],
  'tables': [
    'dining-table-rect', 'dining-table-round',
    'coffee-table-rect', 'coffee-table-round',
    'desk-simple', 'desk-corner',
    'side-table', 'console-table'
  ],
  'storage': [
    'wardrobe-2door', 'wardrobe-3door',
    'dresser-3drawer', 'dresser-6drawer',
    'bookshelf-small', 'bookshelf-large',
    'cabinet-low', 'cabinet-tall',
    'chest'
  ],
  'beds': [
    'bed-single', 'bed-double', 'bed-queen', 'bed-king',
    'bunk-bed', 'daybed'
  ],
  'kitchen': [
    'counter-straight', 'counter-corner', 'counter-island',
    'refrigerator', 'stove', 'dishwasher',
    'sink-single', 'sink-double',
    'oven', 'microwave-built'
  ],
  'appliances': [
    'tv-32', 'tv-50', 'tv-65',
    'washing-machine', 'dryer',
    'microwave-counter',
    'ac-unit'
  ],
  'decor': [
    'plant-small', 'plant-medium', 'plant-large', 'plant-tree',
    'rug-small', 'rug-medium', 'rug-large',
    'painting-small', 'painting-large',
    'lamp-floor', 'lamp-table',
    'mirror-wall', 'mirror-floor'
  ]
}
```

### Dimension Standards

```typescript
// 1 GridUnit = 50 см в реальном мире
const dimensionStandards = {
  'sofa': { 
    small: { w: 2, d: 1, h: 1 },   // 100x50x50 см
    medium: { w: 3, d: 1, h: 1 },  // 150x50x50 см
    large: { w: 4, d: 1, h: 1 }    // 200x50x50 см
  },
  'dining-table': {
    small: { w: 2, d: 2, h: 1 },   // 100x100x75 см
    medium: { w: 3, d: 2, h: 1 },  // 150x100x75 см
    large: { w: 4, d: 2, h: 1 }    // 200x100x75 см
  },
  'bed-double': {
    medium: { w: 3, d: 4, h: 1 }   // 150x200x50 см
  },
  // ... остальные стандарты
}
```

## Error Handling

### Error Types

```typescript
export class FurnitureError extends Error {
  constructor(message: string, public code: string) {
    super(message)
    this.name = 'FurnitureError'
  }
}

export const FurnitureErrorCodes = {
  MODEL_NOT_FOUND: 'MODEL_NOT_FOUND',
  INVALID_SIZE: 'INVALID_SIZE',
  RENDER_FAILED: 'RENDER_FAILED',
  CACHE_ERROR: 'CACHE_ERROR',
  INVALID_DIMENSIONS: 'INVALID_DIMENSIONS'
} as const
```

### Error Handling Strategy

1. **Model Not Found**: Возврат fallback модели или placeholder
2. **Render Failure**: Логирование ошибки, показ простого прямоугольника
3. **Cache Errors**: Пропуск кэша, прямая генерация
4. **Invalid Dimensions**: Валидация с выбросом исключения

```typescript
try {
  const sprite = renderer.generateSprite(model, config)
} catch (error) {
  if (error instanceof FurnitureError) {
    console.error(`Furniture error [${error.code}]:`, error.message)
    // Fallback логика
    return generatePlaceholderSprite(config)
  }
  throw error
}
```

## Testing Strategy

### Unit Tests

```typescript
// catalog.test.ts
describe('FurnitureCatalog', () => {
  test('should return all models for category', () => {
    const catalog = new FurnitureCatalog()
    const sofas = catalog.getByCategory('soft-furniture')
    expect(sofas.length).toBeGreaterThan(0)
  })
  
  test('should return correct dimensions for size', () => {
    const catalog = new FurnitureCatalog()
    const dims = catalog.getDimensions('sofa-modern', 'medium')
    expect(dims).toEqual({ width: 3, depth: 1, height: 1 })
  })
})

// renderer.test.ts
describe('IsometricRenderer', () => {
  test('should generate sprite with correct dimensions', () => {
    const renderer = new IsometricRenderer()
    const model = createTestModel()
    const sprite = renderer.generateSprite(model, testConfig)
    expect(sprite.width).toBe(48) // 3 units * 16 pixels
  })
  
  test('should apply rotation correctly', () => {
    // Тест поворота спрайта
  })
})

// cache.test.ts
describe('SpriteCache', () => {
  test('should cache and retrieve sprites', () => {
    const cache = new SpriteCache()
    const sprite = createTestSprite()
    cache.set(testConfig, sprite)
    expect(cache.get(testConfig)).toBe(sprite)
  })
  
  test('should evict old entries when full', () => {
    // Тест очистки кэша
  })
})
```

### Integration Tests

```typescript
// furniture-system.test.ts
describe('Furniture System Integration', () => {
  test('should place furniture on grid', () => {
    // Тест размещения мебели
  })
  
  test('should rotate furniture and update dimensions', () => {
    // Тест поворота
  })
  
  test('should switch between 2D and 3D views', () => {
    // Тест переключения режимов
  })
})
```

### Visual Regression Tests

```typescript
// Использование jest-image-snapshot для проверки визуального вывода
test('sofa renders correctly in 2D view', () => {
  const canvas = renderFurniture('sofa-modern', '2d')
  expect(canvas).toMatchImageSnapshot()
})
```

## Performance Considerations

### Optimization Strategies

1. **Sprite Caching**
   - Кэширование всех сгенерированных спрайтов
   - LRU eviction при достижении лимита
   - Предзагрузка популярных моделей

2. **Lazy Loading**
   - Генерация спрайтов по требованию
   - Асинхронная загрузка категорий

3. **Canvas Optimization**
   - Использование OffscreenCanvas для фоновой генерации
   - Batch rendering для множественных объектов
   - Переиспользование canvas контекстов

4. **Memory Management**
   - Ограничение размера кэша (200 спрайтов)
   - Очистка неиспользуемых спрайтов
   - Мониторинг использования памяти

### Performance Targets

- Генерация спрайта: < 100ms
- Размещение мебели: < 50ms
- Переключение режима просмотра: < 200ms
- Поворот объекта: < 50ms
- Загрузка каталога: < 500ms

## Integration Points

### With Existing Systems

1. **Room Store Integration**
```typescript
// Расширение PlacedObject для поддержки мебели
interface PlacedObject {
  id: string
  objectId: string // теперь furnitureId
  x: number
  y: number
  rotation: Rotation
  // Новые поля
  size?: SizeVariant
  customColors?: { base?: string, accent?: string }
}
```

2. **Editor Integration**
```typescript
// Добавление мебели в редактор
const handleFurniturePlacement = (x: number, y: number) => {
  const { selectedFurniture } = useFurnitureStore()
  if (selectedFurniture) {
    const placed: PlacedFurniture = {
      id: generateId(),
      furnitureId: selectedFurniture.modelId,
      x, y,
      rotation: 0,
      size: selectedFurniture.size
    }
    roomStore.addObject(placed)
  }
}
```

3. **Renderer Integration**
```typescript
// Отрисовка мебели в Canvas редактора
const renderFurnitureOnGrid = (
  ctx: CanvasRenderingContext2D,
  furniture: PlacedFurniture[]
) => {
  furniture.forEach(item => {
    const sprite = furnitureStore.getSprite({
      modelId: item.furnitureId,
      size: item.size,
      rotation: item.rotation,
      viewMode: roomStore.roomData.camera.view,
      pixelsPerUnit: 16
    })
    ctx.drawImage(sprite.canvas, item.x * 16, item.y * 16)
  })
}
```

## Future Enhancements

1. **Custom Furniture Creator**
   - Пользовательский редактор мебели
   - Сохранение пользовательских моделей

2. **Material System**
   - Применение различных материалов к мебели
   - Текстуры дерева, ткани, металла

3. **Animation Support**
   - Анимация открытия дверей шкафов
   - Анимация выдвижения ящиков

4. **Import/Export**
   - Экспорт моделей в JSON
   - Импорт пользовательских моделей

5. **AI-Powered Suggestions**
   - Рекомендации по расстановке мебели
   - Автоматическая оптимизация пространства
