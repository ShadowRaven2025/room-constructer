/**
 * Furniture System Type Definitions
 * 
 * This file contains all TypeScript type definitions for the furniture system,
 * including models, sprites, configurations, and placement data.
 * 
 * @module furniture-types
 */

/**
 * Available furniture categories in the system.
 * Each category groups related furniture types together.
 * 
 * @typedef {string} FurnitureCategory
 */
export type FurnitureCategory = 
  | 'soft-furniture'  // Sofas, armchairs, ottomans
  | 'tables'          // Dining tables, desks, coffee tables
  | 'storage'         // Wardrobes, dressers, bookshelves
  | 'beds'            // All types of beds
  | 'kitchen'         // Kitchen counters and built-in appliances
  | 'appliances'      // Standalone appliances (TV, washing machine, etc.)
  | 'decor'           // Plants, rugs, paintings, lamps

/**
 * Size variants available for furniture models.
 * Not all furniture supports all sizes.
 * 
 * @typedef {string} SizeVariant
 */
export type SizeVariant = 'small' | 'medium' | 'large'

/**
 * View modes for rendering furniture.
 * - '2d': Top-down orthographic view
 * - '3d': Isometric 3D view with depth
 * 
 * @typedef {string} ViewMode
 */
export type ViewMode = '2d' | '3d'

/**
 * Rotation angles for furniture placement.
 * Furniture can be rotated in 90-degree increments.
 * 
 * @typedef {number} Rotation
 */
export type Rotation = 0 | 90 | 180 | 270

/**
 * Dimensions of a furniture piece in grid units.
 * 1 grid unit = 50 cm in real world.
 * 
 * @interface FurnitureDimensions
 * @property {number} width - Width in grid units (X-axis)
 * @property {number} depth - Depth in grid units (Y-axis)
 * @property {number} height - Height in grid units (Z-axis, for visual representation)
 * 
 * @example
 * // A medium sofa: 150×50×50 cm
 * const dimensions: FurnitureDimensions = {
 *   width: 3,  // 150 cm
 *   depth: 1,  // 50 cm
 *   height: 1  // 50 cm
 * }
 */
export interface FurnitureDimensions {
  width: number
  depth: number
  height: number
}

/**
 * Complete definition of a furniture model.
 * Contains all metadata, dimensions, and visual properties.
 * 
 * @interface FurnitureModel
 * @property {string} id - Unique identifier (kebab-case)
 * @property {string} name - Display name for users
 * @property {FurnitureCategory} category - Category this furniture belongs to
 * @property {string} baseColor - Primary color in hex format (#RRGGBB)
 * @property {string} [accentColor] - Optional secondary color in hex format
 * @property {Record<SizeVariant, FurnitureDimensions>} dimensions - Dimensions for each size
 * @property {SizeVariant[]} availableSizes - Which sizes are available
 * @property {SizeVariant} defaultSize - Default size when first selected
 * @property {Object} metadata - Additional information
 * @property {string} metadata.realWorldDimensions - Real-world size description
 * @property {string} metadata.description - User-facing description
 * 
 * @example
 * const sofaModel: FurnitureModel = {
 *   id: 'sofa-modern',
 *   name: 'Modern Sofa',
 *   category: 'soft-furniture',
 *   baseColor: '#8B7355',
 *   accentColor: '#A0826D',
 *   dimensions: {
 *     small: { width: 2, depth: 1, height: 1 },
 *     medium: { width: 3, depth: 1, height: 1 },
 *     large: { width: 4, depth: 1, height: 1 }
 *   },
 *   availableSizes: ['small', 'medium', 'large'],
 *   defaultSize: 'medium',
 *   metadata: {
 *     realWorldDimensions: '150×50×50 cm (medium)',
 *     description: 'Contemporary sofa with clean lines'
 *   }
 * }
 */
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
    realWorldDimensions: string
    description: string
  }
}

/**
 * Configuration for generating a furniture sprite.
 * Used by the IsometricRenderer to create pixel art sprites.
 * 
 * @interface SpriteConfig
 * @property {string} modelId - ID of the furniture model to render
 * @property {SizeVariant} size - Size variant to render
 * @property {Rotation} rotation - Rotation angle in degrees
 * @property {ViewMode} viewMode - 2D or 3D view mode
 * @property {number} pixelsPerUnit - Pixels per grid unit (typically 16)
 * 
 * @example
 * const config: SpriteConfig = {
 *   modelId: 'sofa-modern',
 *   size: 'medium',
 *   rotation: 90,
 *   viewMode: '3d',
 *   pixelsPerUnit: 16
 * }
 */
export interface SpriteConfig {
  modelId: string
  size: SizeVariant
  rotation: Rotation
  viewMode: ViewMode
  pixelsPerUnit: number
}

/**
 * A generated sprite with its canvas and metadata.
 * Created by the IsometricRenderer and cached for performance.
 * 
 * @interface GeneratedSprite
 * @property {HTMLCanvasElement} canvas - Canvas element containing the rendered sprite
 * @property {number} width - Canvas width in pixels
 * @property {number} height - Canvas height in pixels
 * @property {SpriteConfig} config - Configuration used to generate this sprite
 * @property {number} timestamp - Generation timestamp (milliseconds since epoch)
 * 
 * @example
 * const sprite: GeneratedSprite = {
 *   canvas: canvasElement,
 *   width: 48,
 *   height: 32,
 *   config: spriteConfig,
 *   timestamp: Date.now()
 * }
 */
export interface GeneratedSprite {
  canvas: HTMLCanvasElement
  width: number
  height: number
  config: SpriteConfig
  timestamp: number
}

/**
 * A furniture piece that has been placed in the room.
 * Extends the base PlacedObject with furniture-specific properties.
 * 
 * @interface PlacedFurniture
 * @property {string} id - Unique instance ID
 * @property {string} furnitureId - ID of the furniture model
 * @property {number} x - X position on grid
 * @property {number} y - Y position on grid
 * @property {Rotation} rotation - Current rotation angle
 * @property {SizeVariant} size - Selected size variant
 * @property {Object} [customColors] - Optional custom colors
 * @property {string} [customColors.base] - Custom base color (hex)
 * @property {string} [customColors.accent] - Custom accent color (hex)
 * 
 * @example
 * const placedSofa: PlacedFurniture = {
 *   id: 'placed-123',
 *   furnitureId: 'sofa-modern',
 *   x: 5,
 *   y: 10,
 *   rotation: 90,
 *   size: 'medium',
 *   customColors: {
 *     base: '#FF0000',
 *     accent: '#FFAAAA'
 *   }
 * }
 */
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

/**
 * Cache statistics for monitoring performance.
 * 
 * @interface CacheStats
 * @property {number} size - Current number of cached sprites
 * @property {number} hitRate - Cache hit rate as percentage (0-100)
 * @property {number} [hits] - Total cache hits
 * @property {number} [misses] - Total cache misses
 * 
 * @example
 * const stats: CacheStats = {
 *   size: 45,
 *   hitRate: 87.5,
 *   hits: 350,
 *   misses: 50
 * }
 */
export interface CacheStats {
  size: number
  hitRate: number
  hits?: number
  misses?: number
}

/**
 * Error codes for furniture system errors.
 * Used for consistent error handling across the system.
 * 
 * @enum {string}
 */
export const FurnitureErrorCodes = {
  /** Requested furniture model was not found in catalog */
  MODEL_NOT_FOUND: 'MODEL_NOT_FOUND',
  
  /** Requested size variant is not available for this model */
  INVALID_SIZE: 'INVALID_SIZE',
  
  /** Sprite rendering failed */
  RENDER_FAILED: 'RENDER_FAILED',
  
  /** Cache operation failed */
  CACHE_ERROR: 'CACHE_ERROR',
  
  /** Furniture dimensions are invalid */
  INVALID_DIMENSIONS: 'INVALID_DIMENSIONS',
  
  /** Furniture placement would cause collision */
  COLLISION_DETECTED: 'COLLISION_DETECTED',
  
  /** Invalid rotation angle */
  INVALID_ROTATION: 'INVALID_ROTATION'
} as const

/**
 * Type for furniture error codes.
 * 
 * @typedef {string} FurnitureErrorCode
 */
export type FurnitureErrorCode = typeof FurnitureErrorCodes[keyof typeof FurnitureErrorCodes]

/**
 * Custom error class for furniture system errors.
 * Includes error code for programmatic error handling.
 * 
 * @class FurnitureError
 * @extends Error
 * @property {string} name - Error name ('FurnitureError')
 * @property {string} message - Error message
 * @property {FurnitureErrorCode} code - Error code
 * 
 * @example
 * throw new FurnitureError(
 *   'Sofa model not found',
 *   FurnitureErrorCodes.MODEL_NOT_FOUND
 * )
 */
export class FurnitureError extends Error {
  constructor(message: string, public code: FurnitureErrorCode) {
    super(message)
    this.name = 'FurnitureError'
  }
}

/**
 * Options for furniture catalog queries.
 * 
 * @interface CatalogQueryOptions
 * @property {FurnitureCategory} [category] - Filter by category
 * @property {SizeVariant} [size] - Filter by available size
 * @property {string} [search] - Search term for name/description
 * @property {number} [limit] - Maximum results to return
 * @property {number} [offset] - Number of results to skip
 * 
 * @example
 * const options: CatalogQueryOptions = {
 *   category: 'soft-furniture',
 *   size: 'medium',
 *   search: 'sofa',
 *   limit: 10
 * }
 */
export interface CatalogQueryOptions {
  category?: FurnitureCategory
  size?: SizeVariant
  search?: string
  limit?: number
  offset?: number
}

/**
 * Render context for custom furniture rendering.
 * Passed to custom render functions.
 * 
 * @interface RenderContext
 * @property {CanvasRenderingContext2D} ctx - Canvas 2D context
 * @property {FurnitureModel} model - Furniture model being rendered
 * @property {FurnitureDimensions} dimensions - Dimensions for current size
 * @property {ViewMode} viewMode - Current view mode
 * @property {number} pixelsPerUnit - Pixels per grid unit
 * @property {Object} [customColors] - Optional custom colors
 * @property {string} [customColors.base] - Custom base color
 * @property {string} [customColors.accent] - Custom accent color
 * 
 * @example
 * function renderCustomFurniture(context: RenderContext): void {
 *   const { ctx, model, dimensions, viewMode } = context
 *   // Custom rendering code
 * }
 */
export interface RenderContext {
  ctx: CanvasRenderingContext2D
  model: FurnitureModel
  dimensions: FurnitureDimensions
  viewMode: ViewMode
  pixelsPerUnit: number
  customColors?: {
    base?: string
    accent?: string
  }
}

/**
 * Collision bounds for furniture placement validation.
 * 
 * @interface CollisionBounds
 * @property {number} x - X position on grid
 * @property {number} y - Y position on grid
 * @property {number} width - Width in grid units
 * @property {number} height - Height in grid units (depth)
 * 
 * @example
 * const bounds: CollisionBounds = {
 *   x: 5,
 *   y: 10,
 *   width: 3,
 *   height: 1
 * }
 */
export interface CollisionBounds {
  x: number
  y: number
  width: number
  height: number
}

/**
 * Result of a collision check.
 * 
 * @interface CollisionResult
 * @property {boolean} hasCollision - Whether collision was detected
 * @property {string[]} [collidingIds] - IDs of colliding furniture
 * @property {string} [reason] - Reason for collision
 * 
 * @example
 * const result: CollisionResult = {
 *   hasCollision: true,
 *   collidingIds: ['placed-123', 'placed-456'],
 *   reason: 'Overlaps with existing furniture'
 * }
 */
export interface CollisionResult {
  hasCollision: boolean
  collidingIds?: string[]
  reason?: string
}
