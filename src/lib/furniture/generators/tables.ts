/**
 * Table Generators
 * 
 * Defines models for dining tables, desks, coffee tables, and other table types.
 * 
 * @module table-generators
 */

import type { FurnitureModel } from '@/types/furniture'

/**
 * Collection of table models.
 * Includes dining tables, desks, coffee tables, side tables, and consoles.
 */
export const tableModels: FurnitureModel[] = [
  // Dining Tables
  {
    id: 'dining-table-rectangular',
    name: 'Rectangular Dining Table',
    category: 'tables',
    baseColor: '#8B6F47',
    accentColor: '#A68A5E',
    dimensions: {
      small: { width: 2, depth: 1, height: 1 },
      medium: { width: 3, depth: 2, height: 1 },
      large: { width: 4, depth: 2, height: 1 }
    },
    availableSizes: ['small', 'medium', 'large'],
    defaultSize: 'medium',
    metadata: {
      realWorldDimensions: '100-200×50-100×75 cm',
      description: 'Classic rectangular dining table for family meals'
    }
  },
  {
    id: 'dining-table-round',
    name: 'Round Dining Table',
    category: 'tables',
    baseColor: '#7A5C3D',
    accentColor: '#95714E',
    dimensions: {
      small: { width: 2, depth: 2, height: 1 },
      medium: { width: 3, depth: 3, height: 1 },
      large: { width: 4, depth: 4, height: 1 }
    },
    availableSizes: ['small', 'medium', 'large'],
    defaultSize: 'medium',
    metadata: {
      realWorldDimensions: 'Ø100-200×75 cm',
      description: 'Round dining table for intimate gatherings'
    }
  },

  // Coffee Tables
  {
    id: 'coffee-table-rectangular',
    name: 'Coffee Table',
    category: 'tables',
    baseColor: '#6B5344',
    accentColor: '#866855',
    dimensions: {
      small: { width: 2, depth: 1, height: 1 },
      medium: { width: 3, depth: 2, height: 1 },
      large: { width: 4, depth: 2, height: 1 }
    },
    availableSizes: ['small', 'medium', 'large'],
    defaultSize: 'medium',
    metadata: {
      realWorldDimensions: '100-200×50-100×40 cm',
      description: 'Low coffee table for living room'
    }
  },
  {
    id: 'coffee-table-round',
    name: 'Round Coffee Table',
    category: 'tables',
    baseColor: '#5D4A3C',
    accentColor: '#785F4D',
    dimensions: {
      small: { width: 1, depth: 1, height: 1 },
      medium: { width: 2, depth: 2, height: 1 },
      large: { width: 3, depth: 3, height: 1 }
    },
    availableSizes: ['small', 'medium', 'large'],
    defaultSize: 'medium',
    metadata: {
      realWorldDimensions: 'Ø50-150×40 cm',
      description: 'Round coffee table with modern design'
    }
  },

  // Desks
  {
    id: 'desk-straight',
    name: 'Straight Desk',
    category: 'tables',
    baseColor: '#4A3C2E',
    accentColor: '#5F4F3F',
    dimensions: {
      small: { width: 2, depth: 1, height: 1 },
      medium: { width: 3, depth: 1, height: 1 },
      large: { width: 4, depth: 2, height: 1 }
    },
    availableSizes: ['small', 'medium', 'large'],
    defaultSize: 'medium',
    metadata: {
      realWorldDimensions: '100-200×50-100×75 cm',
      description: 'Simple straight desk for home office'
    }
  },
  {
    id: 'desk-corner',
    name: 'Corner Desk',
    category: 'tables',
    baseColor: '#3D2F21',
    accentColor: '#524436',
    dimensions: {
      small: { width: 2, depth: 2, height: 1 },
      medium: { width: 3, depth: 3, height: 1 },
      large: { width: 4, depth: 4, height: 1 }
    },
    availableSizes: ['small', 'medium', 'large'],
    defaultSize: 'medium',
    metadata: {
      realWorldDimensions: '100-200×100-200×75 cm',
      description: 'L-shaped corner desk for maximum workspace'
    }
  },

  // Side Tables
  {
    id: 'side-table',
    name: 'Side Table',
    category: 'tables',
    baseColor: '#9B8570',
    accentColor: '#B6A08B',
    dimensions: {
      small: { width: 1, depth: 1, height: 1 },
      medium: { width: 1, depth: 1, height: 1 },
      large: { width: 1, depth: 1, height: 1 }
    },
    availableSizes: ['small'],
    defaultSize: 'small',
    metadata: {
      realWorldDimensions: '50×50×60 cm',
      description: 'Compact side table for bedside or sofa'
    }
  },
  {
    id: 'nightstand',
    name: 'Nightstand',
    category: 'tables',
    baseColor: '#8A7560',
    accentColor: '#A5907B',
    dimensions: {
      small: { width: 1, depth: 1, height: 1 },
      medium: { width: 1, depth: 1, height: 1 },
      large: { width: 1, depth: 1, height: 1 }
    },
    availableSizes: ['small'],
    defaultSize: 'small',
    metadata: {
      realWorldDimensions: '50×50×60 cm',
      description: 'Bedside nightstand with storage'
    }
  },

  // Console Tables
  {
    id: 'console-table',
    name: 'Console Table',
    category: 'tables',
    baseColor: '#7A6550',
    accentColor: '#95806B',
    dimensions: {
      small: { width: 2, depth: 1, height: 1 },
      medium: { width: 3, depth: 1, height: 1 },
      large: { width: 4, depth: 1, height: 1 }
    },
    availableSizes: ['small', 'medium', 'large'],
    defaultSize: 'medium',
    metadata: {
      realWorldDimensions: '100-200×50×80 cm',
      description: 'Narrow console table for hallways and entryways'
    }
  },

  // Bar Table
  {
    id: 'bar-table',
    name: 'Bar Table',
    category: 'tables',
    baseColor: '#5A4A3A',
    accentColor: '#6F5F4F',
    dimensions: {
      small: { width: 1, depth: 1, height: 2 },
      medium: { width: 2, depth: 1, height: 2 },
      large: { width: 3, depth: 1, height: 2 }
    },
    availableSizes: ['small', 'medium', 'large'],
    defaultSize: 'medium',
    metadata: {
      realWorldDimensions: '50-150×50×105 cm',
      description: 'High bar table for standing or bar stools'
    }
  }
]
