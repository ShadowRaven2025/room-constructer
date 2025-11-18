import { create } from 'zustand'
import { RoomData, PlacedObject, GridCell } from '@/types'

interface RoomStore {
  // Состояние
  roomData: RoomData
  projectName: string
  selectedTool: 'wall' | 'floor' | 'carpet' | 'object' | 'select'
  selectedObject: string | null
  selectedFloorType: 'wood' | 'tile' | 'laminate' | 'carpet'
  selectedFurnitureId: string | null
  
  // Действия
  setProjectName: (name: string) => void
  setSelectedTool: (tool: 'wall' | 'floor' | 'carpet' | 'object' | 'select') => void
  setSelectedObject: (objectId: string | null) => void
  setSelectedFloorType: (type: 'wood' | 'tile' | 'laminate' | 'carpet') => void
  setSelectedFurnitureId: (id: string | null) => void
  updateGrid: (x: number, y: number, cell: Partial<GridCell>) => void
  addObject: (object: PlacedObject) => void
  removeObject: (id: string) => void
  updateObject: (id: string, updates: Partial<PlacedObject>) => void
  setMaterial: (surface: 'walls' | 'floor' | 'ceiling', materialId: string) => void
  setView: (view: '2d' | '3d') => void
  resetRoom: () => void
  createRoom: (shape: 'rectangle' | 'square' | 'l-shape' | 'custom', floorType: 'wood' | 'tile' | 'laminate' | 'carpet', width: number, height: number) => void
  canPlaceFurniture: (x: number, y: number, width: number, height: number) => boolean
}

const initialRoomData: RoomData = {
  grid: Array.from({ length: 20 }, (_, y) =>
    Array.from({ length: 20 }, (_, x) => ({
      x,
      y,
      type: 'empty'
    }))
  ),
  objects: [],
  materials: {
    walls: 'default-wall',
    floor: 'default-floor',
    ceiling: 'default-ceiling'
  },
  camera: {
    view: '2d',
    zoom: 1,
    rotation: 0
  }
}

export const useRoomStore = create<RoomStore>((set, get) => ({
  roomData: initialRoomData,
  projectName: 'Моя комната',
  selectedTool: 'floor',
  selectedObject: null,
  selectedFloorType: 'wood',
  selectedFurnitureId: null,

  setProjectName: (name) => set({ projectName: name }),

  setSelectedTool: (tool) => set({ selectedTool: tool }),
  
  setSelectedObject: (objectId) => set({ selectedObject: objectId }),

  setSelectedFloorType: (type) => set({ selectedFloorType: type }),

  setSelectedFurnitureId: (id) => set({ selectedFurnitureId: id }),

  updateGrid: (x, y, updates) => set((state) => {
    const newGrid = [...state.roomData.grid]
    newGrid[y] = [...newGrid[y]]
    newGrid[y][x] = { ...newGrid[y][x], ...updates }
    
    return {
      roomData: {
        ...state.roomData,
        grid: newGrid
      }
    }
  }),

  addObject: (object) => set((state) => ({
    roomData: {
      ...state.roomData,
      objects: [...state.roomData.objects, object]
    }
  })),

  removeObject: (id) => set((state) => ({
    roomData: {
      ...state.roomData,
      objects: state.roomData.objects.filter(obj => obj.id !== id)
    }
  })),

  updateObject: (id, updates) => set((state) => ({
    roomData: {
      ...state.roomData,
      objects: state.roomData.objects.map(obj =>
        obj.id === id ? { ...obj, ...updates } : obj
      )
    }
  })),

  setMaterial: (surface, materialId) => set((state) => ({
    roomData: {
      ...state.roomData,
      materials: {
        ...state.roomData.materials,
        [surface]: materialId
      }
    }
  })),

  setView: (view) => set((state) => ({
    roomData: {
      ...state.roomData,
      camera: {
        ...state.roomData.camera,
        view
      }
    }
  })),

  resetRoom: () => set({ 
    roomData: initialRoomData, 
    selectedFloorType: 'wood',
    selectedFurnitureId: null 
  }),

  createRoom: (shape, floorType, width, height) => set((state) => {
    const newGrid: GridCell[][] = Array.from({ length: 20 }, (_, y) =>
      Array.from({ length: 20 }, (_, x) => ({
        x,
        y,
        type: 'empty' as GridCell['type']
      }))
    )

    if (shape === 'custom') {
      return {
        roomData: {
          ...state.roomData,
          grid: newGrid,
          objects: []
        },
        selectedFloorType: floorType
      }
    }

    const startX = Math.floor((20 - width) / 2)
    const startY = Math.floor((20 - height) / 2)

    if (shape === 'rectangle' || shape === 'square') {
      for (let y = startY; y < startY + height; y++) {
        for (let x = startX; x < startX + width; x++) {
          if (x >= 0 && x < 20 && y >= 0 && y < 20) {
            newGrid[y][x] = {
              x,
              y,
              type: 'floor' as const,
              floorType
            }
          }
        }
      }
    } else if (shape === 'l-shape') {
      const shortSide = Math.floor(width * 0.6)
      for (let y = startY; y < startY + height; y++) {
        for (let x = startX; x < startX + shortSide; x++) {
          if (x >= 0 && x < 20 && y >= 0 && y < 20) {
            newGrid[y][x] = {
              x,
              y,
              type: 'floor' as const,
              floorType
            }
          }
        }
      }
      for (let y = startY + shortSide; y < startY + height; y++) {
        for (let x = startX; x < startX + width; x++) {
          if (x >= 0 && x < 20 && y >= 0 && y < 20) {
            newGrid[y][x] = {
              x,
              y,
              type: 'floor' as const,
              floorType
            }
          }
        }
      }
    }

    return {
      roomData: {
        ...state.roomData,
        grid: newGrid,
        objects: []
      },
      selectedFloorType: floorType
    }
  }),

  canPlaceFurniture: (x, y, width, height) => {
    const state = get()
    
    // Проверяем все клетки, которые займет мебель
    for (let dy = 0; dy < height; dy++) {
      for (let dx = 0; dx < width; dx++) {
        const checkX = x + dx
        const checkY = y + dy
        
        // Проверка границ
        if (checkX >= 20 || checkY >= 20 || checkX < 0 || checkY < 0) {
          return false
        }
        
        const cell = state.roomData.grid[checkY]?.[checkX]
        
        // Проверка типа клетки
        if (!cell || (cell.type !== 'floor' && cell.type !== 'carpet')) {
          return false
        }
        
        // Проверка на пересечение с другой мебелью
        const hasObject = state.roomData.objects.some(obj => {
          // Простая проверка пересечения (нужно будет улучшить с учетом размера объекта)
          return obj.x === checkX && obj.y === checkY
        })
        
        if (hasObject) {
          return false
        }
      }
    }
    
    return true
  }
}))