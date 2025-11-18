/**
 * Appliance Generators
 * 
 * Defines models for standalone appliances like TVs, washing machines, etc.
 * 
 * @module appliance-generators
 */

import type { FurnitureModel } from '@/types/furniture'

/**
 * Collection of appliance models.
 * Includes TVs, washing machines, dryers, microwaves, and air conditioners.
 */
export const applianceModels: FurnitureModel[] = [
  // Televisions
  {
    id: 'tv-32',
    name: '32" TV',
    category: 'appliances',
    baseColor: '#202020',
    accentColor: '#404040',
    dimensions: {
      small: { width: 1, depth: 1, height: 1 },
      medium: { width: 1, depth: 1, height: 1 },
      large: { width: 1, depth: 1, height: 1 }
    },
    availableSizes: ['small'],
    defaultSize: 'small',
    metadata: {
      realWorldDimensions: '73×43×7 cm',
      description: 'Compact 32-inch flat screen TV'
    }
  },
  {
    id: 'tv-50',
    name: '50" TV',
    category: 'appliances',
    baseColor: '#181818',
    accentColor: '#383838',
    dimensions: {
      small: { width: 2, depth: 1, height: 1 },
      medium: { width: 2, depth: 1, height: 1 },
      large: { width: 2, depth: 1, height: 1 }
    },
    availableSizes: ['medium'],
    defaultSize: 'medium',
    metadata: {
      realWorldDimensions: '112×65×8 cm',
      description: 'Medium 50-inch flat screen TV'
    }
  },
  {
    id: 'tv-65',
    name: '65" TV',
    category: 'appliances',
    baseColor: '#101010',
    accentColor: '#303030',
    dimensions: {
      small: { width: 3, depth: 1, height: 2 },
      medium: { width: 3, depth: 1, height: 2 },
      large: { width: 3, depth: 1, height: 2 }
    },
    availableSizes: ['large'],
    defaultSize: 'large',
    metadata: {
      realWorldDimensions: '145×83×9 cm',
      description: 'Large 65-inch flat screen TV'
    }
  },

  // Washing Machine
  {
    id: 'washing-machine',
    name: 'Washing Machine',
    category: 'appliances',
    baseColor: '#F0F0F0',
    accentColor: '#C0C0C0',
    dimensions: {
      small: { width: 1, depth: 1, height: 1 },
      medium: { width: 1, depth: 1, height: 1 },
      large: { width: 1, depth: 1, height: 1 }
    },
    availableSizes: ['small'],
    defaultSize: 'small',
    metadata: {
      realWorldDimensions: '60×60×85 cm',
      description: 'Front-loading washing machine'
    }
  },

  // Dryer
  {
    id: 'dryer',
    name: 'Dryer',
    category: 'appliances',
    baseColor: '#E8E8E8',
    accentColor: '#B8B8B8',
    dimensions: {
      small: { width: 1, depth: 1, height: 1 },
      medium: { width: 1, depth: 1, height: 1 },
      large: { width: 1, depth: 1, height: 1 }
    },
    availableSizes: ['small'],
    defaultSize: 'small',
    metadata: {
      realWorldDimensions: '60×60×85 cm',
      description: 'Electric clothes dryer'
    }
  },

  // Microwave (standalone)
  {
    id: 'microwave',
    name: 'Microwave',
    category: 'appliances',
    baseColor: '#D8D8D8',
    accentColor: '#A8A8A8',
    dimensions: {
      small: { width: 1, depth: 1, height: 1 },
      medium: { width: 1, depth: 1, height: 1 },
      large: { width: 1, depth: 1, height: 1 }
    },
    availableSizes: ['small'],
    defaultSize: 'small',
    metadata: {
      realWorldDimensions: '50×40×30 cm',
      description: 'Countertop microwave oven'
    }
  },

  // Air Conditioner
  {
    id: 'air-conditioner',
    name: 'Air Conditioner',
    category: 'appliances',
    baseColor: '#F8F8F8',
    accentColor: '#D0D0D0',
    dimensions: {
      small: { width: 1, depth: 1, height: 1 },
      medium: { width: 2, depth: 1, height: 1 },
      large: { width: 2, depth: 1, height: 1 }
    },
    availableSizes: ['small', 'medium'],
    defaultSize: 'small',
    metadata: {
      realWorldDimensions: '80-100×30×25 cm',
      description: 'Wall-mounted air conditioning unit'
    }
  },

  // Water Heater
  {
    id: 'water-heater',
    name: 'Water Heater',
    category: 'appliances',
    baseColor: '#E0E0E0',
    accentColor: '#B0B0B0',
    dimensions: {
      small: { width: 1, depth: 1, height: 2 },
      medium: { width: 1, depth: 1, height: 2 },
      large: { width: 1, depth: 1, height: 3 }
    },
    availableSizes: ['small', 'large'],
    defaultSize: 'small',
    metadata: {
      realWorldDimensions: '50×50×100-150 cm',
      description: 'Electric water heater tank'
    }
  },

  // Vacuum Cleaner (stored)
  {
    id: 'vacuum-cleaner',
    name: 'Vacuum Cleaner',
    category: 'appliances',
    baseColor: '#606060',
    accentColor: '#808080',
    dimensions: {
      small: { width: 1, depth: 1, height: 1 },
      medium: { width: 1, depth: 1, height: 1 },
      large: { width: 1, depth: 1, height: 1 }
    },
    availableSizes: ['small'],
    defaultSize: 'small',
    metadata: {
      realWorldDimensions: '30×30×40 cm',
      description: 'Upright vacuum cleaner'
    }
  },

  // Fan
  {
    id: 'fan',
    name: 'Standing Fan',
    category: 'appliances',
    baseColor: '#A0A0A0',
    accentColor: '#C0C0C0',
    dimensions: {
      small: { width: 1, depth: 1, height: 2 },
      medium: { width: 1, depth: 1, height: 2 },
      large: { width: 1, depth: 1, height: 2 }
    },
    availableSizes: ['small'],
    defaultSize: 'small',
    metadata: {
      realWorldDimensions: '40×40×120 cm',
      description: 'Oscillating standing fan'
    }
  },

  // Space Heater
  {
    id: 'space-heater',
    name: 'Space Heater',
    category: 'appliances',
    baseColor: '#505050',
    accentColor: '#707070',
    dimensions: {
      small: { width: 1, depth: 1, height: 1 },
      medium: { width: 1, depth: 1, height: 1 },
      large: { width: 1, depth: 1, height: 1 }
    },
    availableSizes: ['small'],
    defaultSize: 'small',
    metadata: {
      realWorldDimensions: '30×30×50 cm',
      description: 'Portable electric space heater'
    }
  }
]
