/**
 * Soft Furniture Generators
 * 
 * Defines models for sofas, armchairs, ottomans, and other soft furniture.
 * 
 * @module soft-furniture-generators
 */

import type { FurnitureModel } from '@/types/furniture'

/**
 * Collection of soft furniture models.
 * Includes sofas, armchairs, ottomans with various sizes.
 */
export const softFurnitureModels: FurnitureModel[] = [
  // Sofas
  {
    id: 'sofa-modern',
    name: 'Modern Sofa',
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
      realWorldDimensions: '100-200×50×50 cm',
      description: 'Contemporary sofa with clean lines and comfortable cushions'
    }
  },
  {
    id: 'sofa-sectional',
    name: 'Sectional Sofa',
    category: 'soft-furniture',
    baseColor: '#6B5D52',
    accentColor: '#8A7968',
    dimensions: {
      small: { width: 3, depth: 2, height: 1 },
      medium: { width: 4, depth: 2, height: 1 },
      large: { width: 5, depth: 3, height: 1 }
    },
    availableSizes: ['small', 'medium', 'large'],
    defaultSize: 'medium',
    metadata: {
      realWorldDimensions: '150-250×100-150×50 cm',
      description: 'L-shaped sectional sofa perfect for corner placement'
    }
  },
  {
    id: 'loveseat',
    name: 'Loveseat',
    category: 'soft-furniture',
    baseColor: '#9B8B7E',
    accentColor: '#B5A599',
    dimensions: {
      small: { width: 2, depth: 1, height: 1 },
      medium: { width: 2, depth: 1, height: 1 },
      large: { width: 3, depth: 1, height: 1 }
    },
    availableSizes: ['small', 'medium', 'large'],
    defaultSize: 'small',
    metadata: {
      realWorldDimensions: '100-150×50×50 cm',
      description: 'Compact two-seater sofa ideal for small spaces'
    }
  },

  // Armchairs
  {
    id: 'armchair-classic',
    name: 'Classic Armchair',
    category: 'soft-furniture',
    baseColor: '#7A6A5D',
    accentColor: '#95857A',
    dimensions: {
      small: { width: 1, depth: 1, height: 1 },
      medium: { width: 1, depth: 1, height: 1 },
      large: { width: 2, depth: 1, height: 1 }
    },
    availableSizes: ['small', 'large'],
    defaultSize: 'small',
    metadata: {
      realWorldDimensions: '50-100×50×50 cm',
      description: 'Traditional armchair with padded armrests'
    }
  },
  {
    id: 'armchair-modern',
    name: 'Modern Armchair',
    category: 'soft-furniture',
    baseColor: '#5A4A3D',
    accentColor: '#6F5E4F',
    dimensions: {
      small: { width: 1, depth: 1, height: 1 },
      medium: { width: 1, depth: 1, height: 1 },
      large: { width: 1, depth: 1, height: 1 }
    },
    availableSizes: ['small'],
    defaultSize: 'small',
    metadata: {
      realWorldDimensions: '50×50×50 cm',
      description: 'Sleek modern armchair with minimalist design'
    }
  },

  // Ottomans and Poufs
  {
    id: 'ottoman',
    name: 'Ottoman',
    category: 'soft-furniture',
    baseColor: '#A89080',
    accentColor: '#C2AFA0',
    dimensions: {
      small: { width: 1, depth: 1, height: 1 },
      medium: { width: 1, depth: 1, height: 1 },
      large: { width: 2, depth: 1, height: 1 }
    },
    availableSizes: ['small', 'large'],
    defaultSize: 'small',
    metadata: {
      realWorldDimensions: '50-100×50×40 cm',
      description: 'Versatile ottoman for seating or footrest'
    }
  },
  {
    id: 'pouf',
    name: 'Pouf',
    category: 'soft-furniture',
    baseColor: '#B5A090',
    accentColor: '#D0C0B0',
    dimensions: {
      small: { width: 1, depth: 1, height: 1 },
      medium: { width: 1, depth: 1, height: 1 },
      large: { width: 1, depth: 1, height: 1 }
    },
    availableSizes: ['small'],
    defaultSize: 'small',
    metadata: {
      realWorldDimensions: '50×50×40 cm',
      description: 'Soft pouf perfect for casual seating'
    }
  },

  // Chaise Lounge
  {
    id: 'chaise-lounge',
    name: 'Chaise Lounge',
    category: 'soft-furniture',
    baseColor: '#8A7A6D',
    accentColor: '#A59588',
    dimensions: {
      small: { width: 2, depth: 1, height: 1 },
      medium: { width: 3, depth: 1, height: 1 },
      large: { width: 4, depth: 1, height: 1 }
    },
    availableSizes: ['small', 'medium', 'large'],
    defaultSize: 'medium',
    metadata: {
      realWorldDimensions: '100-200×50×50 cm',
      description: 'Elegant chaise lounge for relaxation'
    }
  }
]
