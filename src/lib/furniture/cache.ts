/**
 * Sprite Cache System
 * 
 * Implements LRU (Least Recently Used) caching for generated furniture sprites.
 * Improves performance by avoiding redundant sprite generation.
 * 
 * @module sprite-cache
 */

import type { GeneratedSprite, SpriteConfig, CacheStats } from '@/types/furniture'

/**
 * Cache entry with access tracking for LRU eviction.
 */
interface CacheEntry {
  sprite: GeneratedSprite
  lastAccessed: number
}

/**
 * Sprite cache with LRU eviction policy.
 * Stores generated sprites to avoid redundant rendering.
 * 
 * @class SpriteCache
 * 
 * @example
 * const cache = new SpriteCache(200)
 * const key = cache.getCacheKey(config)
 * const sprite = cache.get(key)
 * if (!sprite) {
 *   const newSprite = renderer.generateSprite(config)
 *   cache.set(key, newSprite)
 * }
 */
export class SpriteCache {
  private cache: Map<string, CacheEntry> = new Map()
  private maxSize: number
  private hits: number = 0
  private misses: number = 0

  /**
   * Creates a new sprite cache.
   * 
   * @param maxSize - Maximum number of sprites to cache (default: 200)
   */
  constructor(maxSize: number = 200) {
    this.maxSize = maxSize
  }

  /**
   * Generates a unique cache key from sprite configuration.
   * 
   * @param config - Sprite configuration
   * @returns Cache key string
   * 
   * @example
   * const key = cache.getCacheKey({
   *   modelId: 'sofa-modern',
   *   size: 'medium',
   *   rotation: 90,
   *   viewMode: '3d',
   *   pixelsPerUnit: 16
   * })
   * // Returns: "sofa-modern:medium:90:3d:16"
   */
  getCacheKey(config: SpriteConfig): string {
    return `${config.modelId}:${config.size}:${config.rotation}:${config.viewMode}:${config.pixelsPerUnit}`
  }

  /**
   * Retrieves a sprite from cache.
   * Updates access time for LRU tracking.
   * 
   * @param key - Cache key
   * @returns Cached sprite or undefined if not found
   */
  get(key: string): GeneratedSprite | undefined {
    const entry = this.cache.get(key)
    
    if (entry) {
      // Update access time for LRU
      entry.lastAccessed = Date.now()
      this.hits++
      return entry.sprite
    }
    
    this.misses++
    return undefined
  }

  /**
   * Stores a sprite in cache.
   * Evicts least recently used sprite if cache is full.
   * 
   * @param key - Cache key
   * @param sprite - Generated sprite to cache
   */
  set(key: string, sprite: GeneratedSprite): void {
    // If cache is full, evict LRU entry
    if (this.cache.size >= this.maxSize) {
      this.evictLRU()
    }

    this.cache.set(key, {
      sprite,
      lastAccessed: Date.now()
    })
  }

  /**
   * Evicts the least recently used sprite from cache.
   * @private
   */
  private evictLRU(): void {
    let oldestKey: string | null = null
    let oldestTime = Infinity

    for (const [key, entry] of this.cache.entries()) {
      if (entry.lastAccessed < oldestTime) {
        oldestTime = entry.lastAccessed
        oldestKey = key
      }
    }

    if (oldestKey) {
      this.cache.delete(oldestKey)
    }
  }

  /**
   * Gets cache statistics for monitoring.
   * 
   * @returns Cache statistics including size and hit rate
   * 
   * @example
   * const stats = cache.getStats()
   * console.log(`Cache hit rate: ${stats.hitRate}%`)
   */
  getStats(): CacheStats {
    const total = this.hits + this.misses
    const hitRate = total > 0 ? (this.hits / total) * 100 : 0

    return {
      size: this.cache.size,
      hitRate: Math.round(hitRate * 100) / 100,
      hits: this.hits,
      misses: this.misses
    }
  }

  /**
   * Clears all cached sprites.
   * Resets hit/miss counters.
   */
  clear(): void {
    this.cache.clear()
    this.hits = 0
    this.misses = 0
  }

  /**
   * Removes a specific sprite from cache.
   * 
   * @param key - Cache key to remove
   * @returns True if sprite was removed, false if not found
   */
  delete(key: string): boolean {
    return this.cache.delete(key)
  }

  /**
   * Checks if a sprite is cached.
   * 
   * @param key - Cache key to check
   * @returns True if sprite is cached
   */
  has(key: string): boolean {
    return this.cache.has(key)
  }

  /**
   * Gets current cache size.
   * 
   * @returns Number of cached sprites
   */
  get size(): number {
    return this.cache.size
  }
}
