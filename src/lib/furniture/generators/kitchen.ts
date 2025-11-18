/**
 * Kitchen Furniture Generators
 * 
 * Defines models for kitchen counters, appliances, and fixtures.
 * 
 * @module kitchen-generators
 */

import type { FurnitureModel } from '@/types/furniture'

/**
 * Collection of kitchen furniture and appliance models.
 * Includes counters, refrigerators, stoves, sinks, and built-in appliances.
 */
export const kitchenModels: FurnitureModel[] = [
  // Kitchen Counters
  {
    id: 'counter-straight',
    name: 'Straight Counter',
    category: 'kitchen',
    baseColor: '#D4C4B4',
    accentColor: '#8A7A6A',
    dimensions: {
      small: { width: 2, depth: 1, height: 1 },
      medium: { width: 3, depth: 1, height: 1 },
      large: { width: 4, depth: 1, height: 1 }
    },
    availableSizes: ['small', 'medium', 'large'],
    defaultSize: 'medium',
    metadata: {
      realWorldDimensions: '100-200×60×90 cm',
      description: 'Standard kitchen counter with cabinets'
    }
  },
  {
    id: 'counter-corner',
    name: 'Corner Counter',
    category: 'kitchen',
    baseColor: '#C4B4A4',
    accentColor: '#7A6A5A',
    dimensions: {
      small: { width: 2, depth: 2, height: 1 },
      medium: { width: 2, depth: 2, height: 1 },
      large: { width: 3, depth: 3, height: 1 }
    },
    availableSizes: ['small', 'large'],
    defaultSize: 'small',
    metadata: {
      realWorldDimensions: '100-150×100-150×90 cm',
      description: 'L-shaped corner counter unit'
    }
  },
  {
    id: 'kitchen-island',
    name: 'Kitchen Island',
    category: 'kitchen',
    baseColor: '#B4A494',
    accentColor: '#6A5A4A',
    dimensions: {
      small: { width: 2, depth: 2, height: 1 },
      medium: { width: 3, depth: 2, height: 1 },
      large: { width: 4, depth: 2, height: 1 }
    },
    availableSizes: ['small', 'medium', 'large'],
    defaultSize: 'medium',
    metadata: {
      realWorldDimensions: '100-200×100×90 cm',
      description: 'Freestanding kitchen island with storage'
    }
  },

  // Refrigerators
  {
    id: 'refrigerator',
    name: 'Refrigerator',
    category: 'kitchen',
    baseColor: '#E8E8E8',
    accentColor: '#C0C0C0',
    dimensions: {
      small: { width: 1, depth: 1, height: 2 },
      medium: { width: 1, depth: 1, height: 3 },
      large: { width: 2, depth: 1, height: 3 }
    },
    availableSizes: ['small', 'medium', 'large'],
    defaultSize: 'medium',
    metadata: {
      realWorldDimensions: '60-120×60×120-180 cm',
      description: 'Standard refrigerator with freezer'
    }
  },

  // Stoves and Ovens
  {
    id: 'stove',
    name: 'Stove',
    category: 'kitchen',
    baseColor: '#F0F0F0',
    accentColor: '#303030',
    dimensions: {
      small: { width: 1, depth: 1, height: 1 },
      medium: { width: 1, depth: 1, height: 1 },
      large: { width: 2, depth: 1, height: 1 }
    },
    availableSizes: ['small', 'large'],
    defaultSize: 'small',
    metadata: {
      realWorldDimensions: '60-120×60×90 cm',
      description: 'Electric or gas stove with oven'
    }
  },
  {
    id: 'oven-builtin',
    name: 'Built-in Oven',
    category: 'kitchen',
    baseColor: '#E0E0E0',
    accentColor: '#404040',
    dimensions: {
      small: { width: 1, depth: 1, height: 1 },
      medium: { width: 1, depth: 1, height: 1 },
      large: { width: 1, depth: 1, height: 1 }
    },
    availableSizes: ['small'],
    defaultSize: 'small',
    metadata: {
      realWorldDimensions: '60×60×60 cm',
      description: 'Built-in wall oven'
    }
  },

  // Dishwasher
  {
    id: 'dishwasher',
    name: 'Dishwasher',
    category: 'kitchen',
    baseColor: '#D8D8D8',
    accentColor: '#A0A0A0',
    dimensions: {
      small: { width: 1, depth: 1, height: 1 },
      medium: { width: 1, depth: 1, height: 1 },
      large: { width: 1, depth: 1, height: 1 }
    },
    availableSizes: ['small'],
    defaultSize: 'small',
    metadata: {
      realWorldDimensions: '60×60×85 cm',
      description: 'Built-in dishwasher'
    }
  },

  // Sinks
  {
    id: 'sink-single',
    name: 'Single Sink',
    category: 'kitchen',
    baseColor: '#C8C8C8',
    accentColor: '#909090',
    dimensions: {
      small: { width: 1, depth: 1, height: 1 },
      medium: { width: 1, depth: 1, height: 1 },
      large: { width: 1, depth: 1, height: 1 }
    },
    availableSizes: ['small'],
    defaultSize: 'small',
    metadata: {
      realWorldDimensions: '60×60×20 cm',
      description: 'Single basin kitchen sink'
    }
  },
  {
    id: 'sink-double',
    name: 'Double Sink',
    category: 'kitchen',
    baseColor: '#C0C0C0',
    accentColor: '#888888',
    dimensions: {
      small: { width: 2, depth: 1, height: 1 },
      medium: { width: 2, depth: 1, height: 1 },
      large: { width: 2, depth: 1, height: 1 }
    },
    availableSizes: ['small'],
    defaultSize: 'small',
    metadata: {
      realWorldDimensions: '100×60×20 cm',
      description: 'Double basin kitchen sink'
    }
  },

  // Microwave
  {
    id: 'microwave-builtin',
    name: 'Built-in Microwave',
    category: 'kitchen',
    baseColor: '#E8E8E8',
    accentColor: '#505050',
    dimensions: {
      small: { width: 1, depth: 1, height: 1 },
      medium: { width: 1, depth: 1, height: 1 },
      large: { width: 1, depth: 1, height: 1 }
    },
    availableSizes: ['small'],
    defaultSize: 'small',
    metadata: {
      realWorldDimensions: '60×40×40 cm',
      description: 'Built-in microwave oven'
    }
  },

  // Range Hood
  {
    id: 'range-hood',
    name: 'Range Hood',
    category: 'kitchen',
    baseColor: '#B8B8B8',
    accentColor: '#707070',
    dimensions: {
      small: { width: 1, depth: 1, height: 1 },
      medium: { width: 2, depth: 1, height: 1 },
      large: { width: 2, depth: 1, height: 1 }
    },
    availableSizes: ['small', 'medium'],
    defaultSize: 'small',
    metadata: {
      realWorldDimensions: '60-90×50×40 cm',
      description: 'Ventilation hood for stove'
    }
  }
]
