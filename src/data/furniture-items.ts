/**
 * Простые модели мебели для редактора
 */

export interface FurnitureItem {
  id: string
  name: string
  icon: string
  width: number  // в клетках
  height: number // в клетках
  color: string
  category: 'sofa' | 'table' | 'bed' | 'storage' | 'rug'
}

export const furnitureItems: FurnitureItem[] = [
  // Диваны
  {
    id: 'sofa-small',
    name: 'Маленький диван',
    icon: '🛋️',
    width: 2,
    height: 1,
    color: '#8B7355',
    category: 'sofa'
  },
  {
    id: 'sofa-medium',
    name: 'Средний диван',
    icon: '🛋️',
    width: 3,
    height: 1,
    color: '#8B7355',
    category: 'sofa'
  },
  {
    id: 'sofa-large',
    name: 'Большой диван',
    icon: '🛋️',
    width: 4,
    height: 1,
    color: '#8B7355',
    category: 'sofa'
  },
  {
    id: 'armchair',
    name: 'Кресло',
    icon: '🪑',
    width: 1,
    height: 1,
    color: '#7A6A5D',
    category: 'sofa'
  },

  // Столы
  {
    id: 'table-small',
    name: 'Маленький стол',
    icon: '🪑',
    width: 2,
    height: 1,
    color: '#8B6F47',
    category: 'table'
  },
  {
    id: 'table-dining',
    name: 'Обеденный стол',
    icon: '🍽️',
    width: 3,
    height: 2,
    color: '#8B6F47',
    category: 'table'
  },
  {
    id: 'table-coffee',
    name: 'Журнальный столик',
    icon: '☕',
    width: 2,
    height: 1,
    color: '#6B5344',
    category: 'table'
  },
  {
    id: 'desk',
    name: 'Рабочий стол',
    icon: '💻',
    width: 3,
    height: 1,
    color: '#4A3C2E',
    category: 'table'
  },

  // Кровати
  {
    id: 'bed-single',
    name: 'Односпальная кровать',
    icon: '🛏️',
    width: 2,
    height: 3,
    color: '#8A7A6A',
    category: 'bed'
  },
  {
    id: 'bed-double',
    name: 'Двуспальная кровать',
    icon: '🛏️',
    width: 3,
    height: 3,
    color: '#7A6A5A',
    category: 'bed'
  },
  {
    id: 'bed-king',
    name: 'Кровать King',
    icon: '🛏️',
    width: 4,
    height: 4,
    color: '#5A4A3A',
    category: 'bed'
  },

  // Хранение
  {
    id: 'wardrobe',
    name: 'Шкаф',
    icon: '🚪',
    width: 2,
    height: 1,
    color: '#6B5A4A',
    category: 'storage'
  },
  {
    id: 'dresser',
    name: 'Комод',
    icon: '🗄️',
    width: 2,
    height: 1,
    color: '#8A7565',
    category: 'storage'
  },
  {
    id: 'bookshelf',
    name: 'Книжная полка',
    icon: '📚',
    width: 2,
    height: 1,
    color: '#9B8575',
    category: 'storage'
  },
  {
    id: 'nightstand',
    name: 'Тумбочка',
    icon: '🕯️',
    width: 1,
    height: 1,
    color: '#8A7560',
    category: 'storage'
  },

  // Ковры
  {
    id: 'rug-small',
    name: 'Маленький ковер',
    icon: '🟥',
    width: 2,
    height: 2,
    color: '#C44536',
    category: 'rug'
  },
  {
    id: 'rug-medium',
    name: 'Средний ковер',
    icon: '🟦',
    width: 3,
    height: 2,
    color: '#4A6FA5',
    category: 'rug'
  },
  {
    id: 'rug-large',
    name: 'Большой ковер',
    icon: '🟩',
    width: 4,
    height: 3,
    color: '#6B8E4E',
    category: 'rug'
  },
  {
    id: 'rug-runner',
    name: 'Дорожка',
    icon: '🟨',
    width: 1,
    height: 3,
    color: '#D4A574',
    category: 'rug'
  }
]

export const furnitureCategories = [
  { id: 'sofa', name: 'Мягкая мебель', icon: '🛋️' },
  { id: 'table', name: 'Столы', icon: '🪑' },
  { id: 'bed', name: 'Кровати', icon: '🛏️' },
  { id: 'storage', name: 'Хранение', icon: '🗄️' },
  { id: 'rug', name: 'Ковры', icon: '🟥' }
]
