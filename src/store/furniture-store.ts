/**
 * Furniture Store
 * 
 * Zustand store for managing furniture selection, placement, and sprite generation.
 * Integrates with FurnitureCatalog, IsometricRenderer, and SpriteCache.
 * 
 * @module furniture-store
 */

import { create } from 'zustand'
import type {
  FurnitureModel,
  SizeVariant,
  GeneratedSprite,
  PlacedFurniture,
  ViewMode,
  Rotation
} from '@/types/furniture'
import { FurnitureCatalog } from '@/lib/furniture/catalog'
import { IsometricRenderer } from '@/lib/furniture/renderer'
import { SpriteCache } from '@/lib/furniture/cache'

interface FurnitureStore {
  // State
  selectedFurniture: FurnitureModel | null
  selectedSize: SizeVariant
  selectedRotation: Rotation
  
  // Instances
  catalog: FurnitureCatalog
  renderer: IsometricRenderer
  cache: SpriteCache

  // Actions
  selectFurniture: (furnitureId: string) => void
  clearSelection: () => void
  setSize: (size: SizeVariant) => void
  setRotation: (rotation: Rotation) => void
  
  // Sprite generation
  getSprite: (
    furnitureId: string,
    size: SizeVariant,
    rotation: Rotation,
    viewMode: ViewMode,
    pixelsPerUnit?: number
  ) => GeneratedSprite
  
  // Cache management
  clearCache: () => void
  getCacheStats: () => ReturnType<SpriteCache['getStats']>
}

/**
 * Furniture store hook.
 * Manages furniture selection and sprite generation.
 * 
 * @example
 * const { selectFurniture, selectedFurniture, getSprite } = useFurnitureStore()
 * 
 * // Select a furniture model
 * selectFurniture('sofa-modern')
 * 
 * // Get a sprite
 * const sprite = getSprite('sofa-modern', 'medium', 0, '3d')
 */
export const useFurnitureStore = create<FurnitureStore>((set, get) => ({
  // Initial state
  selectedFurniture: null,
  selectedSize: 'medium',
  selectedRotation: 0,
  
  // Initialize instances
  catalog: FurnitureCatalog.getInstance(),
  renderer: new IsometricRenderer(),
  cache: new SpriteCache(200),

  /**
   * Selects a furniture model by ID.
   * Automatically sets the default size for the model.
   */
  selectFurniture: (furnitureId: string) => {
    const { catalog } = get()
    
    try {
      const model = catalog.getModel(furnitureId)
      set({
        selectedFurniture: model,
        selectedSize: model.defaultSize,
        selectedRotation: 0
      })
    } catch (error) {
      console.error('Failed to select furniture:', error)
      set({ selectedFurniture: null })
    }
  },

  /**
   * Clears the current furniture selection.
   */
  clearSelection: () => {
    set({
      selectedFurniture: null,
      selectedSize: 'medium',
      selectedRotation: 0
    })
  },

  /**
   * Sets the selected size variant.
   */
  setSize: (size: SizeVariant) => {
    const { selectedFurniture } = get()
    
    if (selectedFurniture && selectedFurniture.availableSizes.includes(size)) {
      set({ selectedSize: size })
    }
  },

  /**
   * Sets the rotation angle.
   */
  setRotation: (rotation: Rotation) => {
    set({ selectedRotation: rotation })
  },

  /**
   * Gets or generates a sprite for furniture.
   * Uses cache to avoid redundant generation.
   */
  getSprite: (
    furnitureId: string,
    size: SizeVariant,
    rotation: Rotation,
    viewMode: ViewMode,
    pixelsPerUnit: number = 16
  ): GeneratedSprite => {
    const { catalog, renderer, cache } = get()

    // Create sprite config
    const config = {
      modelId: furnitureId,
      size,
      rotation,
      viewMode,
      pixelsPerUnit
    }

    // Check cache first
    const cacheKey = cache.getCacheKey(config)
    const cachedSprite = cache.get(cacheKey)
    
    if (cachedSprite) {
      return cachedSprite
    }

    // Generate new sprite
    try {
      const model = catalog.getModel(furnitureId)
      const sprite = renderer.generateSprite(model, config)
      
      // Cache the sprite
      cache.set(cacheKey, sprite)
      
      return sprite
    } catch (error) {
      console.error('Failed to generate sprite:', error)
      
      // Return a placeholder sprite
      const canvas = document.createElement('canvas')
      canvas.width = pixelsPerUnit
      canvas.height = pixelsPerUnit
      const ctx = canvas.getContext('2d')
      
      if (ctx) {
        ctx.fillStyle = '#FF0000'
        ctx.fillRect(0, 0, canvas.width, canvas.height)
      }
      
      return {
        canvas,
        width: canvas.width,
        height: canvas.height,
        config,
        timestamp: Date.now()
      }
    }
  },

  /**
   * Clears the sprite cache.
   */
  clearCache: () => {
    const { cache } = get()
    cache.clear()
  },

  /**
   * Gets cache statistics.
   */
  getCacheStats: () => {
    const { cache } = get()
    return cache.getStats()
  }
}))

/**
 * Helper hook for accessing the furniture catalog.
 * 
 * @example
 * const catalog = useFurnitureCatalog()
 * const sofas = catalog.getByCategory('soft-furniture')
 */
export const useFurnitureCatalog = () => {
  return useFurnitureStore(state => state.catalog)
}

/**
 * Helper hook for sprite generation.
 * 
 * @example
 * const getSprite = useGetSprite()
 * const sprite = getSprite('sofa-modern', 'medium', 0, '3d')
 */
export const useGetSprite = () => {
  return useFurnitureStore(state => state.getSprite)
}
