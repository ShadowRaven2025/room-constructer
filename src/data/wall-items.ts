/**
 * Элементы для размещения на стенах
 */

export interface WallItem {
  id: string
  name: string
  icon: string
  width: number  // в клетках
  height: number // высота на стене
  color: string
  category: 'door' | 'window' | 'decor'
}

export const wallItems: WallItem[] = [
  // Двери
  {
    id: 'door-single',
    name: 'Одинарная дверь',
    icon: '🚪',
    width: 1,
    height: 2,
    color: '#8B7355',
    category: 'door'
  },
  {
    id: 'door-double',
    name: 'Двойная дверь',
    icon: '🚪',
    width: 2,
    height: 2,
    color: '#8B7355',
    category: 'door'
  },
  {
    id: 'door-sliding',
    name: 'Раздвижная дверь',
    icon: '🚪',
    width: 2,
    height: 2,
    color: '#A68A5E',
    category: 'door'
  },

  // Окна
  {
    id: 'window-small',
    name: 'Маленькое окно',
    icon: '🪟',
    width: 1,
    height: 1,
    color: '#87CEEB',
    category: 'window'
  },
  {
    id: 'window-medium',
    name: 'Среднее окно',
    icon: '🪟',
    width: 2,
    height: 1,
    color: '#87CEEB',
    category: 'window'
  },
  {
    id: 'window-large',
    name: 'Большое окно',
    icon: '🪟',
    width: 3,
    height: 2,
    color: '#87CEEB',
    category: 'window'
  },
  {
    id: 'window-panoramic',
    name: 'Панорамное окно',
    icon: '🪟',
    width: 4,
    height: 2,
    color: '#B0E0E6',
    category: 'window'
  },

  // Декор
  {
    id: 'painting-small',
    name: 'Маленькая картина',
    icon: '🖼️',
    width: 1,
    height: 1,
    color: '#D4AF37',
    category: 'decor'
  },
  {
    id: 'painting-medium',
    name: 'Средняя картина',
    icon: '🖼️',
    width: 2,
    height: 1,
    color: '#D4AF37',
    category: 'decor'
  },
  {
    id: 'painting-large',
    name: 'Большая картина',
    icon: '🖼️',
    width: 3,
    height: 2,
    color: '#D4AF37',
    category: 'decor'
  },
  {
    id: 'mirror',
    name: 'Зеркало',
    icon: '🪞',
    width: 1,
    height: 2,
    color: '#C0C0C0',
    category: 'decor'
  },
  {
    id: 'clock',
    name: 'Часы',
    icon: '🕐',
    width: 1,
    height: 1,
    color: '#8B4513',
    category: 'decor'
  },
  {
    id: 'shelf',
    name: 'Полка',
    icon: '📚',
    width: 2,
    height: 1,
    color: '#8B7355',
    category: 'decor'
  }
]

export const wallCategories = [
  { id: 'door', name: 'Двери', icon: '🚪' },
  { id: 'window', name: 'Окна', icon: '🪟' },
  { id: 'decor', name: 'Декор', icon: '🖼️' }
]
