/**
 * Furniture Catalog
 * 
 * Central registry for all furniture models.
 * Provides search, filtering, and model retrieval functionality.
 * 
 * @module furniture-catalog
 */

import type {
  FurnitureModel,
  FurnitureCategory,
  FurnitureDimensions,
  SizeVariant,
  CatalogQueryOptions
} from '@/types/furniture'
import { FurnitureError, FurnitureErrorCodes } from '@/types/furniture'

// Import all generators
import { softFurnitureModels } from './generators/soft-furniture'
import { tableModels } from './generators/tables'
import { storageModels } from './generators/storage'
import { bedModels } from './generators/beds'
import { kitchenModels } from './generators/kitchen'
import { applianceModels } from './generators/appliances'
import { decorModels } from './generators/decor'

/**
 * Furniture catalog singleton.
 * Manages all available furniture models and provides query methods.
 * 
 * @class FurnitureCatalog
 * 
 * @example
 * const catalog = FurnitureCatalog.getInstance()
 * const sofa = catalog.getModel('sofa-modern')
 * const sofas = catalog.getByCategory('soft-furniture')
 */
export class FurnitureCatalog {
  private static instance: FurnitureCatalog
  private models: Map<string, FurnitureModel> = new Map()
  private categoryIndex: Map<FurnitureCategory, FurnitureModel[]> = new Map()

  private constructor() {
    this.initializeCatalog()
  }

  /**
   * Gets the singleton instance of the catalog.
   * 
   * @returns Furniture catalog instance
   */
  static getInstance(): FurnitureCatalog {
    if (!FurnitureCatalog.instance) {
      FurnitureCatalog.instance = new FurnitureCatalog()
    }
    return FurnitureCatalog.instance
  }

  /**
   * Initializes the catalog with all furniture models.
   * @private
   */
  private initializeCatalog(): void {
    const allModels = [
      ...softFurnitureModels,
      ...tableModels,
      ...storageModels,
      ...bedModels,
      ...kitchenModels,
      ...applianceModels,
      ...decorModels
    ]

    // Build model index
    for (const model of allModels) {
      this.models.set(model.id, model)

      // Build category index
      if (!this.categoryIndex.has(model.category)) {
        this.categoryIndex.set(model.category, [])
      }
      this.categoryIndex.get(model.category)!.push(model)
    }
  }

  /**
   * Gets a furniture model by ID.
   * 
   * @param id - Model ID
   * @returns Furniture model
   * @throws {FurnitureError} If model not found
   * 
   * @example
   * const sofa = catalog.getModel('sofa-modern')
   */
  getModel(id: string): FurnitureModel {
    const model = this.models.get(id)
    if (!model) {
      throw new FurnitureError(
        `Furniture model '${id}' not found`,
        FurnitureErrorCodes.MODEL_NOT_FOUND
      )
    }
    return model
  }

  /**
   * Gets all furniture models in a category.
   * 
   * @param category - Furniture category
   * @returns Array of furniture models
   * 
   * @example
   * const sofas = catalog.getByCategory('soft-furniture')
   */
  getByCategory(category: FurnitureCategory): FurnitureModel[] {
    return this.categoryIndex.get(category) || []
  }

  /**
   * Gets all available categories.
   * 
   * @returns Array of category names
   * 
   * @example
   * const categories = catalog.getCategories()
   * // ['soft-furniture', 'tables', 'storage', ...]
   */
  getCategories(): FurnitureCategory[] {
    return Array.from(this.categoryIndex.keys())
  }

  /**
   * Searches for furniture models by name or description.
   * 
   * @param query - Search query
   * @param options - Optional query options
   * @returns Array of matching furniture models
   * 
   * @example
   * const results = catalog.search('sofa', { category: 'soft-furniture' })
   */
  search(query: string, options?: CatalogQueryOptions): FurnitureModel[] {
    const lowerQuery = query.toLowerCase()
    let results = Array.from(this.models.values())

    // Filter by search term
    results = results.filter(model => 
      model.name.toLowerCase().includes(lowerQuery) ||
      model.metadata.description.toLowerCase().includes(lowerQuery) ||
      model.id.toLowerCase().includes(lowerQuery)
    )

    // Apply filters
    if (options?.category) {
      results = results.filter(model => model.category === options.category)
    }

    if (options?.size) {
      results = results.filter(model => 
        model.availableSizes.includes(options.size!)
      )
    }

    // Apply pagination
    if (options?.offset !== undefined) {
      results = results.slice(options.offset)
    }

    if (options?.limit !== undefined) {
      results = results.slice(0, options.limit)
    }

    return results
  }

  /**
   * Gets dimensions for a specific model and size.
   * 
   * @param modelId - Model ID
   * @param size - Size variant
   * @returns Furniture dimensions
   * @throws {FurnitureError} If model or size not found
   * 
   * @example
   * const dims = catalog.getDimensions('sofa-modern', 'medium')
   * // { width: 3, depth: 1, height: 1 }
   */
  getDimensions(modelId: string, size: SizeVariant): FurnitureDimensions {
    const model = this.getModel(modelId)
    
    if (!model.availableSizes.includes(size)) {
      throw new FurnitureError(
        `Size '${size}' not available for model '${modelId}'`,
        FurnitureErrorCodes.INVALID_SIZE
      )
    }

    const dimensions = model.dimensions[size]
    if (!dimensions) {
      throw new FurnitureError(
        `Dimensions not defined for size '${size}' of model '${modelId}'`,
        FurnitureErrorCodes.INVALID_DIMENSIONS
      )
    }

    return dimensions
  }

  /**
   * Registers a custom furniture model.
   * Allows extending the catalog with user-defined models.
   * 
   * @param model - Furniture model to register
   * @throws {Error} If model ID already exists
   * 
   * @example
   * catalog.registerModel({
   *   id: 'custom-sofa',
   *   name: 'Custom Sofa',
   *   category: 'soft-furniture',
   *   // ... other properties
   * })
   */
  registerModel(model: FurnitureModel): void {
    if (this.models.has(model.id)) {
      throw new Error(`Model with ID '${model.id}' already exists`)
    }

    this.models.set(model.id, model)

    if (!this.categoryIndex.has(model.category)) {
      this.categoryIndex.set(model.category, [])
    }
    this.categoryIndex.get(model.category)!.push(model)
  }

  /**
   * Gets all furniture models.
   * 
   * @returns Array of all furniture models
   * 
   * @example
   * const allModels = catalog.getAllModels()
   */
  getAllModels(): FurnitureModel[] {
    return Array.from(this.models.values())
  }

  /**
   * Gets the total number of models in the catalog.
   * 
   * @returns Number of models
   */
  getModelCount(): number {
    return this.models.size
  }

  /**
   * Checks if a model exists in the catalog.
   * 
   * @param id - Model ID
   * @returns True if model exists
   */
  hasModel(id: string): boolean {
    return this.models.has(id)
  }
}
