/**
 * Storage Furniture Generators
 * 
 * Defines models for wardrobes, dressers, bookshelves, and other storage furniture.
 * 
 * @module storage-generators
 */

import type { FurnitureModel } from '@/types/furniture'

/**
 * Collection of storage furniture models.
 * Includes wardrobes, dressers, bookshelves, cabinets, and chests.
 */
export const storageModels: FurnitureModel[] = [
  // Wardrobes
  {
    id: 'wardrobe-2door',
    name: '2-Door Wardrobe',
    category: 'storage',
    baseColor: '#6B5A4A',
    accentColor: '#86705E',
    dimensions: {
      small: { width: 2, depth: 1, height: 3 },
      medium: { width: 2, depth: 1, height: 3 },
      large: { width: 2, depth: 1, height: 3 }
    },
    availableSizes: ['medium'],
    defaultSize: 'medium',
    metadata: {
      realWorldDimensions: '100×50×180 cm',
      description: 'Classic two-door wardrobe for clothing storage'
    }
  },
  {
    id: 'wardrobe-3door',
    name: '3-Door Wardrobe',
    category: 'storage',
    baseColor: '#5D4D3D',
    accentColor: '#786351',
    dimensions: {
      small: { width: 3, depth: 1, height: 3 },
      medium: { width: 3, depth: 1, height: 3 },
      large: { width: 4, depth: 1, height: 3 }
    },
    availableSizes: ['small', 'large'],
    defaultSize: 'small',
    metadata: {
      realWorldDimensions: '150-200×50×180 cm',
      description: 'Spacious three-door wardrobe with ample storage'
    }
  },
  {
    id: 'wardrobe-sliding',
    name: 'Sliding Door Wardrobe',
    category: 'storage',
    baseColor: '#4F3F2F',
    accentColor: '#645446',
    dimensions: {
      small: { width: 3, depth: 1, height: 3 },
      medium: { width: 4, depth: 1, height: 3 },
      large: { width: 5, depth: 1, height: 3 }
    },
    availableSizes: ['small', 'medium', 'large'],
    defaultSize: 'medium',
    metadata: {
      realWorldDimensions: '150-250×50×180 cm',
      description: 'Modern wardrobe with sliding doors'
    }
  },

  // Dressers
  {
    id: 'dresser-3drawer',
    name: '3-Drawer Dresser',
    category: 'storage',
    baseColor: '#8A7565',
    accentColor: '#A59080',
    dimensions: {
      small: { width: 2, depth: 1, height: 1 },
      medium: { width: 2, depth: 1, height: 1 },
      large: { width: 3, depth: 1, height: 1 }
    },
    availableSizes: ['small', 'large'],
    defaultSize: 'small',
    metadata: {
      realWorldDimensions: '100-150×50×80 cm',
      description: 'Compact dresser with three drawers'
    }
  },
  {
    id: 'dresser-6drawer',
    name: '6-Drawer Dresser',
    category: 'storage',
    baseColor: '#7A6555',
    accentColor: '#958070',
    dimensions: {
      small: { width: 2, depth: 1, height: 2 },
      medium: { width: 3, depth: 1, height: 2 },
      large: { width: 3, depth: 1, height: 2 }
    },
    availableSizes: ['small', 'medium'],
    defaultSize: 'medium',
    metadata: {
      realWorldDimensions: '100-150×50×120 cm',
      description: 'Tall dresser with six drawers for maximum storage'
    }
  },

  // Bookshelves
  {
    id: 'bookshelf-small',
    name: 'Small Bookshelf',
    category: 'storage',
    baseColor: '#9B8575',
    accentColor: '#B6A090',
    dimensions: {
      small: { width: 1, depth: 1, height: 2 },
      medium: { width: 2, depth: 1, height: 2 },
      large: { width: 2, depth: 1, height: 2 }
    },
    availableSizes: ['small', 'medium'],
    defaultSize: 'small',
    metadata: {
      realWorldDimensions: '50-100×50×120 cm',
      description: 'Compact bookshelf for small collections'
    }
  },
  {
    id: 'bookshelf-large',
    name: 'Large Bookshelf',
    category: 'storage',
    baseColor: '#8B7565',
    accentColor: '#A69080',
    dimensions: {
      small: { width: 2, depth: 1, height: 3 },
      medium: { width: 3, depth: 1, height: 3 },
      large: { width: 4, depth: 1, height: 3 }
    },
    availableSizes: ['small', 'medium', 'large'],
    defaultSize: 'medium',
    metadata: {
      realWorldDimensions: '100-200×50×180 cm',
      description: 'Tall bookshelf with multiple shelves'
    }
  },

  // Cabinets
  {
    id: 'cabinet-low',
    name: 'Low Cabinet',
    category: 'storage',
    baseColor: '#6A5A4A',
    accentColor: '#85705E',
    dimensions: {
      small: { width: 2, depth: 1, height: 1 },
      medium: { width: 3, depth: 1, height: 1 },
      large: { width: 4, depth: 1, height: 1 }
    },
    availableSizes: ['small', 'medium', 'large'],
    defaultSize: 'medium',
    metadata: {
      realWorldDimensions: '100-200×50×80 cm',
      description: 'Low storage cabinet with doors'
    }
  },
  {
    id: 'cabinet-tall',
    name: 'Tall Cabinet',
    category: 'storage',
    baseColor: '#5A4A3A',
    accentColor: '#6F5F4F',
    dimensions: {
      small: { width: 1, depth: 1, height: 3 },
      medium: { width: 2, depth: 1, height: 3 },
      large: { width: 2, depth: 1, height: 3 }
    },
    availableSizes: ['small', 'medium'],
    defaultSize: 'small',
    metadata: {
      realWorldDimensions: '50-100×50×180 cm',
      description: 'Tall narrow cabinet for vertical storage'
    }
  },

  // Chest
  {
    id: 'chest',
    name: 'Storage Chest',
    category: 'storage',
    baseColor: '#7A6050',
    accentColor: '#95756B',
    dimensions: {
      small: { width: 2, depth: 1, height: 1 },
      medium: { width: 3, depth: 1, height: 1 },
      large: { width: 3, depth: 2, height: 1 }
    },
    availableSizes: ['small', 'medium', 'large'],
    defaultSize: 'medium',
    metadata: {
      realWorldDimensions: '100-150×50-100×60 cm',
      description: 'Traditional storage chest with hinged lid'
    }
  },

  // Shelving Unit
  {
    id: 'shelving-unit',
    name: 'Shelving Unit',
    category: 'storage',
    baseColor: '#9A8A7A',
    accentColor: '#B5A595',
    dimensions: {
      small: { width: 2, depth: 1, height: 2 },
      medium: { width: 3, depth: 1, height: 3 },
      large: { width: 4, depth: 1, height: 3 }
    },
    availableSizes: ['small', 'medium', 'large'],
    defaultSize: 'medium',
    metadata: {
      realWorldDimensions: '100-200×50×120-180 cm',
      description: 'Open shelving unit for display and storage'
    }
  },

  // TV Stand
  {
    id: 'tv-stand',
    name: 'TV Stand',
    category: 'storage',
    baseColor: '#4A3A2A',
    accentColor: '#5F4F3F',
    dimensions: {
      small: { width: 2, depth: 1, height: 1 },
      medium: { width: 3, depth: 1, height: 1 },
      large: { width: 4, depth: 1, height: 1 }
    },
    availableSizes: ['small', 'medium', 'large'],
    defaultSize: 'medium',
    metadata: {
      realWorldDimensions: '100-200×50×60 cm',
      description: 'Media console with storage for TV and electronics'
    }
  }
]
