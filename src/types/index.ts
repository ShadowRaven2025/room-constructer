// Базовые типы для сетки пола и мебели
export interface GridCell {
  x: number
  y: number
  type: 'empty' | 'floor' | 'carpet'
  material?: string
  floorType?: 'wood' | 'tile' | 'laminate' | 'carpet'
}

// Отдельная сетка для стен (независимая от пола)
export interface WallCell {
  x: number
  y: number
  hasWall: boolean
  wallpaperId?: string
}

// Типы объектов
export interface ObjectItem {
  id: string
  name: string
  category: 'furniture' | 'appliance' | 'decor'
  width: number
  height: number
  icon: string
  model?: string // для 3D модели
}

// Размещенный объект
export interface PlacedObject {
  id: string
  objectId: string
  x: number
  y: number
  rotation: 0 | 90 | 180 | 270
  // Extended fields for furniture system
  size?: 'small' | 'medium' | 'large'
  customColors?: {
    base?: string
    accent?: string
  }
  // Wall items
  isWallItem?: boolean
  wallSide?: 'top' | 'right' | 'bottom' | 'left'
}

// Материалы
export interface Material {
  id: string
  name: string
  category: 'wall' | 'floor' | 'ceiling'
  texture: string
  color: string
}

// Настройки материалов
export interface MaterialSettings {
  walls: string
  floor: string
  ceiling: string
}

// Настройки камеры
export interface CameraSettings {
  view: '2d' | '3d'
  zoom: number
  rotation: number
}

// Сегмент стены
export interface WallSegment {
  id: string
  startX: number
  startY: number
  endX: number
  endY: number
  height: number
  wallpaperId?: string
}

// Данные комнаты
export interface RoomData {
  grid: GridCell[][] // Сетка пола и мебели (20x20)
  wallGrid: WallCell[][] // Независимая сетка стен (20x20)
  objects: PlacedObject[]
  walls: WallSegment[]
  wallItems: PlacedObject[]
  materials: MaterialSettings
  camera: CameraSettings
}

// Проект
export interface Project {
  id: string
  name: string
  description?: string
  userId: string
  roomData: RoomData
  isPublic: boolean
  shareToken?: string
  createdAt: string
  updatedAt: string
}

// Пользователь
export interface User {
  id: string
  email: string
  name?: string
  createdAt: string
}