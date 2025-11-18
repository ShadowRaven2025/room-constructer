/**
 * Furniture System
 * 
 * Main entry point for the furniture system.
 * Exports all public APIs, classes, and utilities.
 * 
 * @module furniture
 */

// Core classes
export { FurnitureCatalog } from './catalog'
export { IsometricRenderer } from './renderer'
export { SpriteCache } from './cache'

// Generators (for advanced usage)
export { softFurnitureModels } from './generators/soft-furniture'
export { tableModels } from './generators/tables'
export { storageModels } from './generators/storage'
export { bedModels } from './generators/beds'
export { kitchenModels } from './generators/kitchen'
export { applianceModels } from './generators/appliances'
export { decorModels } from './generators/decor'

// Re-export types
export type {
  FurnitureModel,
  FurnitureCategory,
  FurnitureDimensions,
  SizeVariant,
  ViewMode,
  Rotation,
  SpriteConfig,
  GeneratedSprite,
  PlacedFurniture,
  CacheStats,
  CatalogQueryOptions,
  RenderContext,
  CollisionBounds,
  CollisionResult,
  FurnitureErrorCode
} from '@/types/furniture'

export { FurnitureError, FurnitureErrorCodes } from '@/types/furniture'
