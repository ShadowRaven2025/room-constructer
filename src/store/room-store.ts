import { create } from 'zustand'
import { RoomData, PlacedObject, GridCell, WallCell, WallSegment } from '@/types'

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
  updateWallGrid: (x: number, y: number, cell: Partial<WallCell>) => void
  addObject: (object: PlacedObject) => void
  removeObject: (id: string) => void
  updateObject: (id: string, updates: Partial<PlacedObject>) => void
  addWallItem: (item: PlacedObject) => void
  removeWallItem: (id: string) => void
  addWallSegment: (wall: WallSegment) => void
  removeWallSegment: (id: string) => void
  setWallpaper: (wallpaperId: string) => void
  setMaterial: (surface: 'walls' | 'floor' | 'ceiling', materialId: string) => void
  setView: (view: '2d' | '3d') => void
  resetRoom: () => void
  createRoom: (shape: 'rectangle' | 'square' | 'l-shape' | 'custom', floorType: 'wood' | 'tile' | 'laminate' | 'carpet', width: number, height: number, wallHeight?: number, addWalls?: boolean) => void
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
  wallGrid: Array.from({ length: 20 }, (_, y) =>
    Array.from({ length: 20 }, (_, x) => ({
      x,
      y,
      hasWall: false
    }))
  ),
  objects: [],
  walls: [],
  wallItems: [],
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

  updateWallGrid: (x, y, updates) => set((state) => {
    const newWallGrid = [...state.roomData.wallGrid]
    newWallGrid[y] = [...newWallGrid[y]]
    newWallGrid[y][x] = { ...newWallGrid[y][x], ...updates }
    
    return {
      roomData: {
        ...state.roomData,
        wallGrid: newWallGrid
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

  addWallItem: (item) => set((state) => ({
    roomData: {
      ...state.roomData,
      wallItems: [...state.roomData.wallItems, item]
    }
  })),

  removeWallItem: (id) => set((state) => ({
    roomData: {
      ...state.roomData,
      wallItems: state.roomData.wallItems.filter(item => item.id !== id)
    }
  })),

  addWallSegment: (wall) => set((state) => ({
    roomData: {
      ...state.roomData,
      walls: [...state.roomData.walls, wall]
    }
  })),

  removeWallSegment: (id) => set((state) => ({
    roomData: {
      ...state.roomData,
      walls: state.roomData.walls.filter(wall => wall.id !== id)
    }
  })),

  setWallpaper: (wallpaperId) => set((state) => {
    const newWallGrid = state.roomData.wallGrid.map(row =>
      row.map(cell => ({
        ...cell,
        wallpaperId: cell.hasWall ? wallpaperId : cell.wallpaperId
      }))
    )
    
    return {
      roomData: {
        ...state.roomData,
        wallGrid: newWallGrid
      }
    }
  }),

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

  createRoom: (shape, floorType, width, height, wallHeight = 3, addWalls = true) => set((state) => {
    const newGrid: GridCell[][] = Array.from({ length: 20 }, (_, y) =>
      Array.from({ length: 20 }, (_, x) => ({
        x,
        y,
        type: 'empty' as GridCell['type']
      }))
    )

    const newWallGrid: WallCell[][] = Array.from({ length: 20 }, (_, y) =>
      Array.from({ length: 20 }, (_, x) => ({
        x,
        y,
        hasWall: false
      }))
    )

    if (shape === 'custom') {
      return {
        roomData: {
          ...state.roomData,
          grid: newGrid,
          wallGrid: newWallGrid,
          objects: [],
          wallItems: []
        },
        selectedFloorType: floorType
      }
    }

    const startX = Math.floor((20 - width) / 2)
    const startY = Math.floor((20 - height) / 2)

    // Функция для добавления стен по периметру (в отдельную сетку)
    const addPerimeterWalls = (minX: number, minY: number, maxX: number, maxY: number) => {
      if (!addWalls) return
      
      // Верхняя и нижняя стены
      for (let x = minX; x < maxX; x++) {
        if (x >= 0 && x < 20) {
          if (minY >= 0 && minY < 20) newWallGrid[minY][x].hasWall = true
          if (maxY - 1 >= 0 && maxY - 1 < 20) newWallGrid[maxY - 1][x].hasWall = true
        }
      }
      
      // Левая и правая стены
      for (let y = minY; y < maxY; y++) {
        if (y >= 0 && y < 20) {
          if (minX >= 0 && minX < 20) newWallGrid[y][minX].hasWall = true
          if (maxX - 1 >= 0 && maxX - 1 < 20) newWallGrid[y][maxX - 1].hasWall = true
        }
      }
    }

    if (shape === 'rectangle' || shape === 'square') {
      // Добавляем пол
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
      
      // Добавляем стены по периметру
      addPerimeterWalls(startX, startY, startX + width, startY + height)
    } else if (shape === 'l-shape') {
      const shortSide = Math.floor(width * 0.6)
      
      // Добавляем пол для вертикальной части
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
      
      // Добавляем пол для горизонтальной части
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
      
      // Добавляем стены для Г-образной комнаты
      if (addWalls) {
        // Внешний периметр вертикальной части
        for (let y = startY; y < startY + height; y++) {
          if (y >= 0 && y < 20) {
            if (startX >= 0 && startX < 20) newWallGrid[y][startX].hasWall = true // Левая стена
            if (y < startY + shortSide && startX + shortSide - 1 >= 0 && startX + shortSide - 1 < 20) {
              newWallGrid[y][startX + shortSide - 1].hasWall = true // Правая стена вертикальной части
            }
          }
        }
        
        // Верхняя стена
        for (let x = startX; x < startX + shortSide; x++) {
          if (x >= 0 && x < 20 && startY >= 0 && startY < 20) {
            newWallGrid[startY][x].hasWall = true
          }
        }
        
        // Внешний периметр горизонтальной части
        for (let x = startX + shortSide; x < startX + width; x++) {
          if (x >= 0 && x < 20) {
            if (startY + shortSide >= 0 && startY + shortSide < 20) {
              newWallGrid[startY + shortSide][x].hasWall = true // Верхняя стена горизонтальной части
            }
          }
        }
        
        // Нижняя стена
        for (let x = startX; x < startX + width; x++) {
          if (x >= 0 && x < 20 && startY + height - 1 >= 0 && startY + height - 1 < 20) {
            newWallGrid[startY + height - 1][x].hasWall = true
          }
        }
        
        // Правая стена
        for (let y = startY + shortSide; y < startY + height; y++) {
          if (y >= 0 && y < 20 && startX + width - 1 >= 0 && startX + width - 1 < 20) {
            newWallGrid[y][startX + width - 1].hasWall = true
          }
        }
      }
    }

    return {
      roomData: {
        ...state.roomData,
        grid: newGrid,
        wallGrid: newWallGrid,
        objects: [],
        wallItems: []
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