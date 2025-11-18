/**
 * Decor Generators
 * 
 * Defines models for decorative items like plants, rugs, paintings, lamps, and mirrors.
 * 
 * @module decor-generators
 */

import type { FurnitureModel } from '@/types/furniture'

/**
 * Collection of decorative item models.
 * Includes plants, rugs, paintings, lamps, and mirrors.
 */
export const decorModels: FurnitureModel[] = [
  // Plants
  {
    id: 'plant-small',
    name: 'Small Plant',
    category: 'decor',
    baseColor: '#4A7C59',
    accentColor: '#6B9D7A',
    dimensions: {
      small: { width: 1, depth: 1, height: 1 },
      medium: { width: 1, depth: 1, height: 1 },
      large: { width: 1, depth: 1, height: 1 }
    },
    availableSizes: ['small'],
    defaultSize: 'small',
    metadata: {
      realWorldDimensions: '30×30×40 cm',
      description: 'Small potted plant for tabletops'
    }
  },
  {
    id: 'plant-medium',
    name: 'Medium Plant',
    category: 'decor',
    baseColor: '#3A6C49',
    accentColor: '#5B8D6A',
    dimensions: {
      small: { width: 1, depth: 1, height: 1 },
      medium: { width: 1, depth: 1, height: 1 },
      large: { width: 1, depth: 1, height: 1 }
    },
    availableSizes: ['medium'],
    defaultSize: 'medium',
    metadata: {
      realWorldDimensions: '40×40×80 cm',
      description: 'Medium floor plant'
    }
  },
  {
    id: 'plant-large',
    name: 'Large Plant',
    category: 'decor',
    baseColor: '#2A5C39',
    accentColor: '#4B7D5A',
    dimensions: {
      small: { width: 1, depth: 1, height: 2 },
      medium: { width: 1, depth: 1, height: 2 },
      large: { width: 1, depth: 1, height: 2 }
    },
    availableSizes: ['large'],
    defaultSize: 'large',
    metadata: {
      realWorldDimensions: '50×50×120 cm',
      description: 'Large decorative floor plant'
    }
  },
  {
    id: 'plant-tree',
    name: 'Indoor Tree',
    category: 'decor',
    baseColor: '#1A4C29',
    accentColor: '#3B6D4A',
    dimensions: {
      small: { width: 1, depth: 1, height: 3 },
      medium: { width: 1, depth: 1, height: 3 },
      large: { width: 2, depth: 2, height: 3 }
    },
    availableSizes: ['small', 'large'],
    defaultSize: 'small',
    metadata: {
      realWorldDimensions: '60-100×60-100×180 cm',
      description: 'Tall indoor tree plant'
    }
  },

  // Rugs
  {
    id: 'rug-small',
    name: 'Small Rug',
    category: 'decor',
    baseColor: '#8B7355',
    accentColor: '#A68E70',
    dimensions: {
      small: { width: 2, depth: 1, height: 1 },
      medium: { width: 2, depth: 1, height: 1 },
      large: { width: 2, depth: 1, height: 1 }
    },
    availableSizes: ['small'],
    defaultSize: 'small',
    metadata: {
      realWorldDimensions: '100×60×1 cm',
      description: 'Small decorative rug'
    }
  },
  {
    id: 'rug-medium',
    name: 'Medium Rug',
    category: 'decor',
    baseColor: '#7B6345',
    accentColor: '#967E60',
    dimensions: {
      small: { width: 3, depth: 2, height: 1 },
      medium: { width: 3, depth: 2, height: 1 },
      large: { width: 3, depth: 2, height: 1 }
    },
    availableSizes: ['medium'],
    defaultSize: 'medium',
    metadata: {
      realWorldDimensions: '150×100×1 cm',
      description: 'Medium area rug'
    }
  },
  {
    id: 'rug-large',
    name: 'Large Rug',
    category: 'decor',
    baseColor: '#6B5335',
    accentColor: '#866E50',
    dimensions: {
      small: { width: 4, depth: 3, height: 1 },
      medium: { width: 4, depth: 3, height: 1 },
      large: { width: 5, depth: 4, height: 1 }
    },
    availableSizes: ['small', 'large'],
    defaultSize: 'small',
    metadata: {
      realWorldDimensions: '200-250×150-200×1 cm',
      description: 'Large area rug for living spaces'
    }
  },

  // Paintings
  {
    id: 'painting-small',
    name: 'Small Painting',
    category: 'decor',
    baseColor: '#8A7A6A',
    accentColor: '#A5958B',
    dimensions: {
      small: { width: 1, depth: 1, height: 1 },
      medium: { width: 1, depth: 1, height: 1 },
      large: { width: 1, depth: 1, height: 1 }
    },
    availableSizes: ['small'],
    defaultSize: 'small',
    metadata: {
      realWorldDimensions: '40×50×3 cm',
      description: 'Small framed painting or artwork'
    }
  },
  {
    id: 'painting-large',
    name: 'Large Painting',
    category: 'decor',
    baseColor: '#7A6A5A',
    accentColor: '#95857A',
    dimensions: {
      small: { width: 2, depth: 1, height: 2 },
      medium: { width: 2, depth: 1, height: 2 },
      large: { width: 3, depth: 1, height: 2 }
    },
    availableSizes: ['small', 'large'],
    defaultSize: 'small',
    metadata: {
      realWorldDimensions: '100-150×100×3 cm',
      description: 'Large statement artwork'
    }
  },

  // Lamps
  {
    id: 'lamp-floor',
    name: 'Floor Lamp',
    category: 'decor',
    baseColor: '#6A5A4A',
    accentColor: '#F5E6D3',
    dimensions: {
      small: { width: 1, depth: 1, height: 2 },
      medium: { width: 1, depth: 1, height: 2 },
      large: { width: 1, depth: 1, height: 2 }
    },
    availableSizes: ['small'],
    defaultSize: 'small',
    metadata: {
      realWorldDimensions: '30×30×150 cm',
      description: 'Standing floor lamp'
    }
  },
  {
    id: 'lamp-table',
    name: 'Table Lamp',
    category: 'decor',
    baseColor: '#7A6A5A',
    accentColor: '#F5E6D3',
    dimensions: {
      small: { width: 1, depth: 1, height: 1 },
      medium: { width: 1, depth: 1, height: 1 },
      large: { width: 1, depth: 1, height: 1 }
    },
    availableSizes: ['small'],
    defaultSize: 'small',
    metadata: {
      realWorldDimensions: '25×25×50 cm',
      description: 'Decorative table lamp'
    }
  },
  {
    id: 'lamp-desk',
    name: 'Desk Lamp',
    category: 'decor',
    baseColor: '#5A4A3A',
    accentColor: '#E5D6C3',
    dimensions: {
      small: { width: 1, depth: 1, height: 1 },
      medium: { width: 1, depth: 1, height: 1 },
      large: { width: 1, depth: 1, height: 1 }
    },
    availableSizes: ['small'],
    defaultSize: 'small',
    metadata: {
      realWorldDimensions: '20×20×40 cm',
      description: 'Adjustable desk lamp'
    }
  },

  // Mirrors
  {
    id: 'mirror-wall',
    name: 'Wall Mirror',
    category: 'decor',
    baseColor: '#C0C0C0',
    accentColor: '#8A7A6A',
    dimensions: {
      small: { width: 1, depth: 1, height: 1 },
      medium: { width: 1, depth: 1, height: 2 },
      large: { width: 2, depth: 1, height: 2 }
    },
    availableSizes: ['small', 'medium', 'large'],
    defaultSize: 'medium',
    metadata: {
      realWorldDimensions: '50-100×3×60-120 cm',
      description: 'Decorative wall-mounted mirror'
    }
  },
  {
    id: 'mirror-floor',
    name: 'Floor Mirror',
    category: 'decor',
    baseColor: '#B0B0B0',
    accentColor: '#7A6A5A',
    dimensions: {
      small: { width: 1, depth: 1, height: 2 },
      medium: { width: 1, depth: 1, height: 3 },
      large: { width: 2, depth: 1, height: 3 }
    },
    availableSizes: ['small', 'medium', 'large'],
    defaultSize: 'medium',
    metadata: {
      realWorldDimensions: '50-100×50×120-180 cm',
      description: 'Full-length standing mirror'
    }
  },

  // Vases
  {
    id: 'vase',
    name: 'Decorative Vase',
    category: 'decor',
    baseColor: '#9A8A7A',
    accentColor: '#B5A595',
    dimensions: {
      small: { width: 1, depth: 1, height: 1 },
      medium: { width: 1, depth: 1, height: 1 },
      large: { width: 1, depth: 1, height: 1 }
    },
    availableSizes: ['small'],
    defaultSize: 'small',
    metadata: {
      realWorldDimensions: '20×20×40 cm',
      description: 'Decorative vase for flowers'
    }
  },

  // Clock
  {
    id: 'clock-wall',
    name: 'Wall Clock',
    category: 'decor',
    baseColor: '#4A3A2A',
    accentColor: '#F5F5F5',
    dimensions: {
      small: { width: 1, depth: 1, height: 1 },
      medium: { width: 1, depth: 1, height: 1 },
      large: { width: 1, depth: 1, height: 1 }
    },
    availableSizes: ['small'],
    defaultSize: 'small',
    metadata: {
      realWorldDimensions: '30×5×30 cm',
      description: 'Round wall clock'
    }
  }
]
