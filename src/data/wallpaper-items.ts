/**
 * Обои для стен
 */

export interface WallpaperItem {
  id: string
  name: string
  color: string
  pattern: 'solid' | 'stripes' | 'dots' | 'floral' | 'geometric' | 'brick'
  category: 'modern' | 'classic' | 'texture'
}

export const wallpaperItems: WallpaperItem[] = [
  // Современные
  {
    id: 'white',
    name: 'Белый',
    color: '#FFFFFF',
    pattern: 'solid',
    category: 'modern'
  },
  {
    id: 'light-gray',
    name: 'Светло-серый',
    color: '#E5E7EB',
    pattern: 'solid',
    category: 'modern'
  },
  {
    id: 'beige',
    name: 'Бежевый',
    color: '#F5F5DC',
    pattern: 'solid',
    category: 'modern'
  },
  {
    id: 'light-blue',
    name: 'Голубой',
    color: '#DBEAFE',
    pattern: 'solid',
    category: 'modern'
  },
  {
    id: 'mint',
    name: 'Мятный',
    color: '#D1FAE5',
    pattern: 'solid',
    category: 'modern'
  },
  {
    id: 'lavender',
    name: 'Лавандовый',
    color: '#E9D5FF',
    pattern: 'solid',
    category: 'modern'
  },

  // Классические
  {
    id: 'stripes-blue',
    name: 'Синие полосы',
    color: '#3B82F6',
    pattern: 'stripes',
    category: 'classic'
  },
  {
    id: 'stripes-gold',
    name: 'Золотые полосы',
    color: '#D4AF37',
    pattern: 'stripes',
    category: 'classic'
  },
  {
    id: 'dots-gray',
    name: 'Серый горошек',
    color: '#9CA3AF',
    pattern: 'dots',
    category: 'classic'
  },
  {
    id: 'floral-pink',
    name: 'Розовые цветы',
    color: '#F9A8D4',
    pattern: 'floral',
    category: 'classic'
  },
  {
    id: 'floral-green',
    name: 'Зеленые цветы',
    color: '#86EFAC',
    pattern: 'floral',
    category: 'classic'
  },

  // Текстуры
  {
    id: 'brick-red',
    name: 'Красный кирпич',
    color: '#DC2626',
    pattern: 'brick',
    category: 'texture'
  },
  {
    id: 'brick-white',
    name: 'Белый кирпич',
    color: '#F3F4F6',
    pattern: 'brick',
    category: 'texture'
  },
  {
    id: 'geometric-gray',
    name: 'Серая геометрия',
    color: '#6B7280',
    pattern: 'geometric',
    category: 'texture'
  },
  {
    id: 'geometric-blue',
    name: 'Синяя геометрия',
    color: '#60A5FA',
    pattern: 'geometric',
    category: 'texture'
  }
]

export const wallpaperCategories = [
  { id: 'modern', name: 'Современные', icon: '🎨' },
  { id: 'classic', name: 'Классические', icon: '🌸' },
  { id: 'texture', name: 'Текстуры', icon: '🧱' }
]
