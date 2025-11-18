/**
 * Bed Generators
 * 
 * Defines models for various bed types and sizes.
 * 
 * @module bed-generators
 */

import type { FurnitureModel } from '@/types/furniture'

/**
 * Collection of bed models.
 * Includes single, double, queen, king, bunk beds, and sofa beds.
 */
export const bedModels: FurnitureModel[] = [
  // Single Bed
  {
    id: 'bed-single',
    name: 'Single Bed',
    category: 'beds',
    baseColor: '#8A7A6A',
    accentColor: '#A5958B',
    dimensions: {
      small: { width: 2, depth: 3, height: 1 },
      medium: { width: 2, depth: 3, height: 1 },
      large: { width: 2, depth: 3, height: 1 }
    },
    availableSizes: ['small'],
    defaultSize: 'small',
    metadata: {
      realWorldDimensions: '90×190×50 cm',
      description: 'Standard single bed for one person'
    }
  },

  // Double Bed
  {
    id: 'bed-double',
    name: 'Double Bed',
    category: 'beds',
    baseColor: '#7A6A5A',
    accentColor: '#95857A',
    dimensions: {
      small: { width: 3, depth: 3, height: 1 },
      medium: { width: 3, depth: 4, height: 1 },
      large: { width: 3, depth: 4, height: 1 }
    },
    availableSizes: ['small', 'medium'],
    defaultSize: 'small',
    metadata: {
      realWorldDimensions: '140×190-200×50 cm',
      description: 'Comfortable double bed for two people'
    }
  },

  // Queen Bed
  {
    id: 'bed-queen',
    name: 'Queen Bed',
    category: 'beds',
    baseColor: '#6A5A4A',
    accentColor: '#85756A',
    dimensions: {
      small: { width: 3, depth: 4, height: 1 },
      medium: { width: 3, depth: 4, height: 1 },
      large: { width: 3, depth: 4, height: 1 }
    },
    availableSizes: ['medium'],
    defaultSize: 'medium',
    metadata: {
      realWorldDimensions: '160×200×50 cm',
      description: 'Spacious queen-size bed'
    }
  },

  // King Bed
  {
    id: 'bed-king',
    name: 'King Bed',
    category: 'beds',
    baseColor: '#5A4A3A',
    accentColor: '#6F5F4F',
    dimensions: {
      small: { width: 4, depth: 4, height: 1 },
      medium: { width: 4, depth: 4, height: 1 },
      large: { width: 4, depth: 4, height: 1 }
    },
    availableSizes: ['large'],
    defaultSize: 'large',
    metadata: {
      realWorldDimensions: '180×200×50 cm',
      description: 'Luxurious king-size bed with maximum space'
    }
  },

  // Bunk Bed
  {
    id: 'bed-bunk',
    name: 'Bunk Bed',
    category: 'beds',
    baseColor: '#9A8A7A',
    accentColor: '#B5A595',
    dimensions: {
      small: { width: 2, depth: 3, height: 3 },
      medium: { width: 2, depth: 3, height: 3 },
      large: { width: 2, depth: 3, height: 3 }
    },
    availableSizes: ['small'],
    defaultSize: 'small',
    metadata: {
      realWorldDimensions: '90×190×180 cm',
      description: 'Space-saving bunk bed with two levels'
    }
  },

  // Sofa Bed
  {
    id: 'sofa-bed',
    name: 'Sofa Bed',
    category: 'beds',
    baseColor: '#8B7B6B',
    accentColor: '#A6968B',
    dimensions: {
      small: { width: 2, depth: 1, height: 1 },
      medium: { width: 3, depth: 1, height: 1 },
      large: { width: 3, depth: 2, height: 1 }
    },
    availableSizes: ['small', 'medium', 'large'],
    defaultSize: 'medium',
    metadata: {
      realWorldDimensions: '100-150×50-100×50 cm',
      description: 'Convertible sofa bed for guests'
    }
  },

  // Day Bed
  {
    id: 'day-bed',
    name: 'Day Bed',
    category: 'beds',
    baseColor: '#7B6B5B',
    accentColor: '#96867B',
    dimensions: {
      small: { width: 2, depth: 2, height: 1 },
      medium: { width: 2, depth: 3, height: 1 },
      large: { width: 2, depth: 3, height: 1 }
    },
    availableSizes: ['small', 'medium'],
    defaultSize: 'medium',
    metadata: {
      realWorldDimensions: '90×100-190×50 cm',
      description: 'Versatile day bed for lounging and sleeping'
    }
  },

  // Crib
  {
    id: 'crib',
    name: 'Baby Crib',
    category: 'beds',
    baseColor: '#B5A595',
    accentColor: '#D0C0B0',
    dimensions: {
      small: { width: 1, depth: 2, height: 1 },
      medium: { width: 1, depth: 2, height: 1 },
      large: { width: 1, depth: 2, height: 1 }
    },
    availableSizes: ['small'],
    defaultSize: 'small',
    metadata: {
      realWorldDimensions: '60×120×80 cm',
      description: 'Safe and comfortable crib for babies'
    }
  }
]
