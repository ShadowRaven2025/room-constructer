'use client'

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { useRoomStore } from "@/store/room-store"
import { ThemeToggle } from "@/components/theme-toggle"
import { Home, Square, Box, Save, Grid as GridIcon, Eye, Trash2, Layers, RotateCw } from "lucide-react"
import Link from "next/link"
import { useState, useEffect } from "react"
import { useSearchParams } from "next/navigation"
import { furnitureItems, furnitureCategories, type FurnitureItem } from "@/data/furniture-items"
import { wallItems, wallCategories, type WallItem } from "@/data/wall-items"
import { wallpaperItems, wallpaperCategories, type WallpaperItem } from "@/data/wallpaper-items"
import { FurnitureIcon } from "@/components/furniture/FurnitureIcon"
import { FloorRenderer } from "@/components/floor/FloorRenderer"
import { GridCell } from "@/components/grid/GridCell"
import { WallGrid } from "@/components/grid/WallGrid"
import { RoomShapeDialog, type RoomShape } from "@/components/room/RoomShapeDialog"
import { Enhanced3DGrid } from "@/components/renderer/Enhanced3DGrid"
import { Plus, Edit } from "lucide-react"

const FLOOR_TYPES = [
  { id: 'wood', name: 'Дерево', color: '#8B7355' },
  { id: 'tile', name: 'Плитка', color: '#D4C4B4' },
  { id: 'laminate', name: 'Ламинат', color: '#A68A5E' },
  { id: 'carpet', name: 'Ковер', color: '#8B4513' }
] as const

export default function EditorPage() {
  const searchParams = useSearchParams()
  const { 
    projectName,
    setProjectName,
    selectedTool, 
    setSelectedTool, 
    roomData, 
    updateGrid,
    updateWallGrid,
    setView,
    resetRoom,
    createRoom,
    selectedFloorType,
    setSelectedFloorType,
    canPlaceFurniture,
    addObject,
    removeObject
  } = useRoomStore()
  
  const [hoveredCell, setHoveredCell] = useState<{x: number, y: number} | null>(null)
  const [showError, setShowError] = useState<{x: number, y: number} | null>(null)
  const [selectedFurniture, setSelectedFurniture] = useState<FurnitureItem | null>(null)
  const [selectedCategory, setSelectedCategory] = useState<string>('sofa')
  const [rotation, setRotation] = useState<0 | 90 | 180 | 270>(0)
  const [showRoomDialog, setShowRoomDialog] = useState(false)
  const [initialized, setInitialized] = useState(false)
  const [isDrawing, setIsDrawing] = useState(false)
  const [lastDrawnCell, setLastDrawnCell] = useState<{x: number, y: number} | null>(null)
  const [isWallEditMode, setIsWallEditMode] = useState(false)
  const [selectedWallItem, setSelectedWallItem] = useState<WallItem | null>(null)
  const [selectedWallCategory, setSelectedWallCategory] = useState<string>('door')
  const [selectedWallpaper, setSelectedWallpaper] = useState<WallpaperItem | null>(null)
  const [selectedWallpaperCategory, setSelectedWallpaperCategory] = useState<string>('modern')

  const handleCreateRoom = (shape: RoomShape, floorType: string, width: number, height: number, wallHeight: number, addWalls: boolean) => {
    createRoom(shape, floorType as any, width, height, wallHeight, addWalls)
  }

  useEffect(() => {
    if (initialized) return
    
    const shape = searchParams.get('shape') as RoomShape | null
    const floor = searchParams.get('floor')
    const width = searchParams.get('width')
    const height = searchParams.get('height')
    const name = searchParams.get('name')
    const wallHeightParam = searchParams.get('wallHeight')
    const addWallsParam = searchParams.get('addWalls')
    
    if (name) {
      setProjectName(name)
    }
    
    if (shape && floor) {
      const w = width ? parseInt(width) : 20
      const h = height ? parseInt(height) : 20
      const wallHeight = wallHeightParam ? parseFloat(wallHeightParam) : 3
      const addWalls = addWallsParam ? addWallsParam === 'true' : true
      
      const shapeData = {
        'rectangle': { width: 15, height: 10 },
        'square': { width: 12, height: 12 },
        'l-shape': { width: 15, height: 15 },
        'custom': { width: 0, height: 0 }
      }[shape] || { width: 15, height: 10 }
      
      createRoom(shape, floor as any, shapeData.width, shapeData.height, wallHeight, addWalls)
      setInitialized(true)
    } else {
      const hasFloor = roomData.grid.some(row => row.some(cell => cell.type === 'floor' || cell.type === 'carpet'))
      if (!hasFloor && roomData.objects.length === 0) {
        setShowRoomDialog(true)
      }
      setInitialized(true)
    }
  }, [searchParams, initialized, createRoom, setProjectName, roomData.grid, roomData.objects.length])

  const drawOnCell = (x: number, y: number, skipFurnitureCheck = false) => {
    if (lastDrawnCell?.x === x && lastDrawnCell?.y === y && isDrawing) {
      return
    }
    
    const currentCell = roomData.grid[y][x]
    const currentWallCell = roomData.wallGrid[y][x]
    
    if (selectedTool === 'wall') {
      updateWallGrid(x, y, { 
        hasWall: true
      })
      setLastDrawnCell({x, y})
    } else if (selectedTool === 'floor') {
      updateGrid(x, y, { 
        type: 'floor',
        floorType: selectedFloorType
      })
      setLastDrawnCell({x, y})
    } else if (selectedTool === 'carpet') {
      if (currentCell.type === 'floor') {
        updateGrid(x, y, { 
          type: 'carpet',
          floorType: 'carpet'
        })
        setLastDrawnCell({x, y})
      } else if (!skipFurnitureCheck) {
        setShowError({x, y})
        setTimeout(() => setShowError(null), 1000)
      }
    } else if (selectedTool === 'select') {
      const objectToRemove = getObjectAtCell(x, y)
      if (objectToRemove) {
        removeObject(objectToRemove.id)
        setLastDrawnCell({x, y})
      } else {
        // Удаление пола/ковра
        if (currentCell.type === 'floor' || currentCell.type === 'carpet') {
          updateGrid(x, y, { type: 'empty', floorType: undefined })
          setLastDrawnCell({x, y})
        }
        // Удаление стены (из отдельной сетки)
        if (currentWallCell.hasWall) {
          updateWallGrid(x, y, { hasWall: false })
          setLastDrawnCell({x, y})
        }
      }
    }
  }

  const handleCellClick = (x: number, y: number) => {
    if (isWallEditMode) {
      const currentWallCell = roomData.wallGrid[y][x]
      
      if (!currentWallCell.hasWall) {
        setShowError({x, y})
        setTimeout(() => setShowError(null), 1000)
        return
      }
      
      // Проверяем, есть ли уже элемент на этой стене
      const existingWallItem = roomData.wallItems.find(item => item.x === x && item.y === y)
      
      if (existingWallItem) {
        // Если элемент есть, удаляем его
        const { removeWallItem } = useRoomStore.getState()
        removeWallItem(existingWallItem.id)
      } else if (selectedWallItem) {
        // Если элемента нет и выбран новый элемент, добавляем его
        const { addWallItem } = useRoomStore.getState()
        addWallItem({
          id: `wall-item-${Date.now()}`,
          objectId: selectedWallItem.id,
          x,
          y,
          rotation: 0,
          isWallItem: true
        })
      }
    } else if (selectedTool === 'object' && selectedFurniture) {
      const width = rotation === 90 || rotation === 270 ? selectedFurniture.height : selectedFurniture.width
      const height = rotation === 90 || rotation === 270 ? selectedFurniture.width : selectedFurniture.height
      
      if (canPlaceFurniture(x, y, width, height)) {
        addObject({
          id: `furniture-${Date.now()}`,
          objectId: selectedFurniture.id,
          x,
          y,
          rotation
        })
      } else {
        setShowError({x, y})
        setTimeout(() => setShowError(null), 1000)
      }
    } else {
      drawOnCell(x, y)
    }
  }

  const handleMouseDown = (x: number, y: number) => {
    setIsDrawing(true)
    setLastDrawnCell(null)
    handleCellClick(x, y)
  }

  const handleMouseEnter = (x: number, y: number) => {
    setHoveredCell({x, y})
    if (isDrawing && selectedTool !== 'object') {
      drawOnCell(x, y, true)
    }
  }

  const handleMouseUp = () => {
    setIsDrawing(false)
    setLastDrawnCell(null)
  }

  useEffect(() => {
    const handleGlobalMouseUp = () => {
      setIsDrawing(false)
      setLastDrawnCell(null)
    }
    window.addEventListener('mouseup', handleGlobalMouseUp)
    return () => window.removeEventListener('mouseup', handleGlobalMouseUp)
  }, [])

  const getCellBorder = (cell: any, x: number, y: number) => {
    if (showError?.x === x && showError?.y === y) {
      return '2px solid #ef4444'
    }
    
    // Подсветка области для размещения мебели
    if (selectedTool === 'object' && selectedFurniture && hoveredCell) {
      const width = rotation === 90 || rotation === 270 ? selectedFurniture.height : selectedFurniture.width
      const height = rotation === 90 || rotation === 270 ? selectedFurniture.width : selectedFurniture.height
      
      if (x >= hoveredCell.x && x < hoveredCell.x + width &&
          y >= hoveredCell.y && y < hoveredCell.y + height) {
        const canPlace = canPlaceFurniture(hoveredCell.x, hoveredCell.y, width, height)
        return canPlace ? '2px solid #10b981' : '2px solid #ef4444'
      }
    }
    
    if (hoveredCell?.x === x && hoveredCell?.y === y) {
      return '2px solid var(--primary)'
    }
    return 'none'
  }

  const getObjectAtCell = (x: number, y: number) => {
    // Найти объект, который занимает эту клетку
    for (const obj of roomData.objects) {
      const furniture = getFurnitureById(obj.objectId)
      if (!furniture) continue
      
      const width = obj.rotation === 90 || obj.rotation === 270 ? furniture.height : furniture.width
      const height = obj.rotation === 90 || obj.rotation === 270 ? furniture.width : furniture.height
      
      if (x >= obj.x && x < obj.x + width && y >= obj.y && y < obj.y + height) {
        return obj
      }
    }
    return null
  }
  
  const isObjectOrigin = (obj: any, x: number, y: number) => {
    return obj.x === x && obj.y === y
  }

  const getFurnitureById = (id: string) => {
    return furnitureItems.find(f => f.id === id)
  }

  const filteredFurniture = furnitureItems.filter(f => f.category === selectedCategory)

  const handleRotate = () => {
    setRotation((prev) => {
      const rotations: (0 | 90 | 180 | 270)[] = [0, 90, 180, 270]
      const currentIndex = rotations.indexOf(prev)
      return rotations[(currentIndex + 1) % 4]
    })
  }

  return (
    <div style={{ 
      height: '100vh', 
      display: 'flex', 
      flexDirection: 'column',
      background: 'var(--background)'
    }}>
      {/* Header */}
      <header className="glass-light" style={{
        borderBottom: '1px solid var(--border)',
        padding: '0.75rem 1rem'
      }}>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link href="/" className="flex items-center gap-2">
              <Home style={{ width: '1.5rem', height: '1.5rem', color: 'var(--primary)' }} />
              <span className="font-semibold">Room Constructor</span>
            </Link>
            <div style={{ 
              height: '1.5rem', 
              width: '1px', 
              background: 'var(--border)' 
            }} />
            <span className="text-sm text-muted">{projectName}</span>
          </div>
          <div className="flex items-center gap-2">
            <Button 
              variant="outline" 
              size="sm"
              onClick={() => setShowRoomDialog(true)}
            >
              <Plus style={{ width: '1rem', height: '1rem', marginRight: '0.5rem' }} />
              Новая комната
            </Button>
            <Button 
              variant="outline" 
              size="sm"
              onClick={() => setView(roomData.camera.view === '2d' ? '3d' : '2d')}
            >
              <Eye style={{ width: '1rem', height: '1rem', marginRight: '0.5rem' }} />
              {roomData.camera.view === '2d' ? '2D' : '3D'}
            </Button>
            <Button 
              variant="outline" 
              size="sm"
              onClick={resetRoom}
            >
              <Trash2 style={{ width: '1rem', height: '1rem', marginRight: '0.5rem' }} />
              Очистить
            </Button>
            <ThemeToggle />
            <Button variant="primary" size="sm">
              <Save style={{ width: '1rem', height: '1rem', marginRight: '0.5rem' }} />
              Сохранить
            </Button>
          </div>
        </div>
      </header>

      <div className="flex" style={{ flex: 1, overflow: 'hidden' }}>
        {/* Left Sidebar */}
        <div className="glass-medium" style={{
          width: '18rem',
          borderRight: '1px solid var(--border)',
          padding: '1rem',
          overflowY: 'auto'
        }}>
          <div className="space-y-4">
            {/* Инструменты */}
            <Card>
              <CardHeader style={{ paddingBottom: '0.75rem' }}>
                <CardTitle style={{ fontSize: '0.875rem' }}>Инструменты</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <Button
                  variant={selectedTool === 'wall' ? 'primary' : 'outline'}
                  style={{ width: '100%', justifyContent: 'flex-start' }}
                  onClick={() => setSelectedTool('wall')}
                >
                  <Square style={{ width: '1rem', height: '1rem', marginRight: '0.5rem' }} />
                  Стены
                </Button>
                <Button
                  variant={selectedTool === 'floor' ? 'primary' : 'outline'}
                  style={{ width: '100%', justifyContent: 'flex-start' }}
                  onClick={() => setSelectedTool('floor')}
                >
                  <GridIcon style={{ width: '1rem', height: '1rem', marginRight: '0.5rem' }} />
                  Пол
                </Button>
                <Button
                  variant={selectedTool === 'carpet' ? 'primary' : 'outline'}
                  style={{ width: '100%', justifyContent: 'flex-start' }}
                  onClick={() => setSelectedTool('carpet')}
                >
                  <Layers style={{ width: '1rem', height: '1rem', marginRight: '0.5rem' }} />
                  Ковер
                </Button>
                <Button
                  variant={selectedTool === 'object' ? 'primary' : 'outline'}
                  style={{ width: '100%', justifyContent: 'flex-start' }}
                  onClick={() => setSelectedTool('object')}
                >
                  <Box style={{ width: '1rem', height: '1rem', marginRight: '0.5rem' }} />
                  Мебель
                </Button>
                <Button
                  variant={selectedTool === 'select' ? 'primary' : 'outline'}
                  style={{ width: '100%', justifyContent: 'flex-start' }}
                  onClick={() => setSelectedTool('select')}
                >
                  <Trash2 style={{ width: '1rem', height: '1rem', marginRight: '0.5rem' }} />
                  Удалить
                </Button>
                <div style={{ 
                  borderTop: '1px solid var(--border)', 
                  paddingTop: '1rem',
                  marginTop: '1rem'
                }}>
                  <Button
                    variant={isWallEditMode ? 'primary' : 'outline'}
                    style={{ width: '100%', justifyContent: 'flex-start' }}
                    onClick={() => {
                      setIsWallEditMode(!isWallEditMode)
                      if (!isWallEditMode) {
                        setSelectedTool('wall')
                      }
                    }}
                  >
                    <Edit style={{ width: '1rem', height: '1rem', marginRight: '0.5rem' }} />
                    {isWallEditMode ? 'Выйти из режима стен' : 'Редактировать стены'}
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Типы пола */}
            {selectedTool === 'floor' && (
              <Card>
                <CardHeader style={{ paddingBottom: '0.75rem' }}>
                  <CardTitle style={{ fontSize: '0.875rem' }}>Тип пола</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 gap-2">
                    {FLOOR_TYPES.map((floor) => (
                      <button
                        key={floor.id}
                        onClick={() => setSelectedFloorType(floor.id as any)}
                        style={{
                          padding: '0.5rem',
                          borderRadius: '0.5rem',
                          border: selectedFloorType === floor.id 
                            ? '2px solid var(--primary)' 
                            : '1px solid var(--border)',
                          background: selectedFloorType === floor.id 
                            ? 'var(--primary)' 
                            : 'var(--card)',
                          color: selectedFloorType === floor.id 
                            ? 'var(--primary-foreground)' 
                            : 'var(--foreground)',
                          cursor: 'pointer',
                          transition: 'all 0.2s',
                          display: 'flex',
                          flexDirection: 'column',
                          alignItems: 'center',
                          gap: '0.5rem',
                          position: 'relative',
                          overflow: 'hidden'
                        }}
                      >
                        <div style={{
                          width: '48px',
                          height: '48px',
                          borderRadius: '0.25rem',
                          overflow: 'hidden',
                          border: '1px solid var(--border)',
                          position: 'relative'
                        }}>
                          <FloorRenderer floorType={floor.id as any} size={48} />
                        </div>
                        <span style={{ fontSize: '0.75rem', fontWeight: 500 }}>
                          {floor.name}
                        </span>
                      </button>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Мебель */}
            {selectedTool === 'object' && (
              <>
                <Card>
                  <CardHeader style={{ paddingBottom: '0.75rem' }}>
                    <CardTitle style={{ fontSize: '0.875rem' }}>Категории</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-2 gap-2">
                      {furnitureCategories.map((cat) => (
                        <button
                          key={cat.id}
                          onClick={() => setSelectedCategory(cat.id)}
                          style={{
                            padding: '0.5rem',
                            borderRadius: '0.5rem',
                            border: selectedCategory === cat.id 
                              ? '2px solid var(--primary)' 
                              : '1px solid var(--border)',
                            background: selectedCategory === cat.id 
                              ? 'var(--primary)' 
                              : 'var(--card)',
                            color: selectedCategory === cat.id 
                              ? 'var(--primary-foreground)' 
                              : 'var(--foreground)',
                            cursor: 'pointer',
                            transition: 'all 0.2s',
                            fontSize: '0.75rem'
                          }}
                        >
                          <div>{cat.icon}</div>
                          <div>{cat.name}</div>
                        </button>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                {selectedFurniture && (
                  <Card style={{ background: 'var(--primary)', color: 'var(--primary-foreground)' }}>
                    <CardContent className="py-4">
                      <div className="flex items-center justify-between mb-3">
                        <div style={{ flex: 1 }}>
                          <div className="font-bold">{selectedFurniture.name}</div>
                          <div style={{ fontSize: '0.75rem', opacity: 0.9 }}>
                            {rotation === 90 || rotation === 270 
                              ? `${selectedFurniture.height}×${selectedFurniture.width}` 
                              : `${selectedFurniture.width}×${selectedFurniture.height}`} клеток
                          </div>
                        </div>
                        <div style={{
                          width: '3rem',
                          height: '3rem',
                          borderRadius: '0.5rem',
                          background: selectedFurniture.color,
                          boxShadow: 'inset 0 0 0 2px rgba(255,255,255,0.3)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center'
                        }}>
                          <FurnitureIcon type={selectedFurniture.id} size={32} color={selectedFurniture.color} />
                        </div>
                      </div>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={handleRotate}
                        style={{ width: '100%' }}
                      >
                        <RotateCw style={{ width: '1rem', height: '1rem', marginRight: '0.5rem' }} />
                        Повернуть ({rotation}°)
                      </Button>
                    </CardContent>
                  </Card>
                )}

                <Card>
                  <CardHeader style={{ paddingBottom: '0.75rem' }}>
                    <CardTitle style={{ fontSize: '0.875rem' }}>Выберите мебель</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {filteredFurniture.map((furniture) => (
                        <button
                          key={furniture.id}
                          onClick={() => {
                            setSelectedFurniture(furniture)
                            setRotation(0)
                          }}
                          style={{
                            width: '100%',
                            padding: '0.75rem',
                            borderRadius: '0.5rem',
                            border: selectedFurniture?.id === furniture.id 
                              ? '2px solid var(--primary)' 
                              : '1px solid var(--border)',
                            background: selectedFurniture?.id === furniture.id 
                              ? 'var(--primary)' 
                              : 'var(--card)',
                            color: selectedFurniture?.id === furniture.id 
                              ? 'var(--primary-foreground)' 
                              : 'var(--foreground)',
                            cursor: 'pointer',
                            transition: 'all 0.2s',
                            textAlign: 'left',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.5rem'
                          }}
                        >
                          <FurnitureIcon type={furniture.id} size={24} color={furniture.color} />
                          <div style={{ flex: 1 }}>
                            <div style={{ fontSize: '0.875rem', fontWeight: 500 }}>
                              {furniture.name}
                            </div>
                            <div style={{ fontSize: '0.75rem', opacity: 0.7 }}>
                              {furniture.width}×{furniture.height} клеток
                            </div>
                          </div>
                        </button>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </>
            )}

            {/* Элементы стен */}
            {isWallEditMode && (
              <>
                <Card>
                  <CardHeader style={{ paddingBottom: '0.75rem' }}>
                    <CardTitle style={{ fontSize: '0.875rem' }}>Обои</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-3 gap-2 mb-3">
                      {wallpaperCategories.map((cat) => (
                        <button
                          key={cat.id}
                          onClick={() => setSelectedWallpaperCategory(cat.id)}
                          style={{
                            padding: '0.5rem',
                            borderRadius: '0.5rem',
                            border: selectedWallpaperCategory === cat.id 
                              ? '2px solid var(--primary)' 
                              : '1px solid var(--border)',
                            background: selectedWallpaperCategory === cat.id 
                              ? 'var(--primary)' 
                              : 'var(--card)',
                            color: selectedWallpaperCategory === cat.id 
                              ? 'var(--primary-foreground)' 
                              : 'var(--foreground)',
                            cursor: 'pointer',
                            transition: 'all 0.2s',
                            fontSize: '0.75rem',
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            gap: '0.25rem'
                          }}
                        >
                          <div style={{ fontSize: '1.25rem' }}>{cat.icon}</div>
                          <div>{cat.name}</div>
                        </button>
                      ))}
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      {wallpaperItems.filter(wp => wp.category === selectedWallpaperCategory).map((wallpaper) => (
                        <button
                          key={wallpaper.id}
                          onClick={() => setSelectedWallpaper(wallpaper)}
                          style={{
                            padding: '0.5rem',
                            borderRadius: '0.5rem',
                            border: selectedWallpaper?.id === wallpaper.id 
                              ? '2px solid var(--primary)' 
                              : '1px solid var(--border)',
                            background: selectedWallpaper?.id === wallpaper.id 
                              ? 'var(--primary)' 
                              : 'var(--card)',
                            color: selectedWallpaper?.id === wallpaper.id 
                              ? 'var(--primary-foreground)' 
                              : 'var(--foreground)',
                            cursor: 'pointer',
                            transition: 'all 0.2s',
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            gap: '0.5rem'
                          }}
                        >
                          <div style={{
                            width: '100%',
                            height: '40px',
                            borderRadius: '0.25rem',
                            background: wallpaper.color,
                            border: '1px solid var(--border)'
                          }} />
                          <div style={{ fontSize: '0.75rem', fontWeight: 500, textAlign: 'center' }}>
                            {wallpaper.name}
                          </div>
                        </button>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader style={{ paddingBottom: '0.75rem' }}>
                    <CardTitle style={{ fontSize: '0.875rem' }}>Категории элементов</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-3 gap-2">
                      {wallCategories.map((cat) => (
                        <button
                          key={cat.id}
                          onClick={() => setSelectedWallCategory(cat.id)}
                          style={{
                            padding: '0.5rem',
                            borderRadius: '0.5rem',
                            border: selectedWallCategory === cat.id 
                              ? '2px solid var(--primary)' 
                              : '1px solid var(--border)',
                            background: selectedWallCategory === cat.id 
                              ? 'var(--primary)' 
                              : 'var(--card)',
                            color: selectedWallCategory === cat.id 
                              ? 'var(--primary-foreground)' 
                              : 'var(--foreground)',
                            cursor: 'pointer',
                            transition: 'all 0.2s',
                            fontSize: '0.75rem',
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            gap: '0.25rem'
                          }}
                        >
                          <div style={{ fontSize: '1.25rem' }}>{cat.icon}</div>
                          <div>{cat.name}</div>
                        </button>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader style={{ paddingBottom: '0.75rem' }}>
                    <CardTitle style={{ fontSize: '0.875rem' }}>Элементы стен</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {wallItems.filter(item => item.category === selectedWallCategory).map((item) => (
                        <button
                          key={item.id}
                          onClick={() => setSelectedWallItem(item)}
                          style={{
                            width: '100%',
                            padding: '0.75rem',
                            borderRadius: '0.5rem',
                            border: selectedWallItem?.id === item.id 
                              ? '2px solid var(--primary)' 
                              : '1px solid var(--border)',
                            background: selectedWallItem?.id === item.id 
                              ? 'var(--primary)' 
                              : 'var(--card)',
                            color: selectedWallItem?.id === item.id 
                              ? 'var(--primary-foreground)' 
                              : 'var(--foreground)',
                            cursor: 'pointer',
                            transition: 'all 0.2s',
                            textAlign: 'left',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.5rem'
                          }}
                        >
                          <div style={{ fontSize: '1.5rem' }}>{item.icon}</div>
                          <div style={{ flex: 1 }}>
                            <div style={{ fontSize: '0.875rem', fontWeight: 500 }}>
                              {item.name}
                            </div>
                            <div style={{ fontSize: '0.75rem', opacity: 0.7 }}>
                              {item.width} клеток
                            </div>
                          </div>
                        </button>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </>
            )}

            {/* Информация */}
            <Card>
              <CardHeader style={{ paddingBottom: '0.75rem' }}>
                <CardTitle style={{ fontSize: '0.875rem' }}>Информация</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <div className="text-sm text-muted">Размер сетки</div>
                    <div className="font-semibold">20 × 20</div>
                  </div>
                  <div>
                    <div className="text-sm text-muted">Мебели</div>
                    <div className="font-semibold">{roomData.objects.length}</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Подсказка */}
            <Card style={{ background: 'var(--muted)' }}>
              <CardContent className="py-4">
                <div className="text-sm">
                  <div className="font-semibold mb-2">💡 Подсказка</div>
                  <p className="text-muted">
                    {roomData.camera.view === '3d' && 'Режим 3D просмотра. Переключитесь на 2D для редактирования'}
                    {roomData.camera.view === '2d' && isWallEditMode && selectedWallpaper && 'Выбраны обои. Они применяются ко всем стенам'}
                    {roomData.camera.view === '2d' && isWallEditMode && !selectedWallItem && !selectedWallpaper && 'Выберите обои или элемент для размещения на стене'}
                    {roomData.camera.view === '2d' && isWallEditMode && selectedWallItem && 'Кликните на стену для размещения. Повторный клик удалит элемент'}
                    {roomData.camera.view === '2d' && !isWallEditMode && selectedTool === 'floor' && 'Кликайте или рисуйте свайпом для размещения пола'}
                    {roomData.camera.view === '2d' && !isWallEditMode && selectedTool === 'carpet' && 'Кликайте или рисуйте свайпом. Ковер можно класть только на пол'}
                    {roomData.camera.view === '2d' && !isWallEditMode && selectedTool === 'object' && selectedFurniture && 'Наведите на сетку - увидите область размещения'}
                    {roomData.camera.view === '2d' && !isWallEditMode && selectedTool === 'object' && !selectedFurniture && 'Выберите мебель из списка'}
                    {roomData.camera.view === '2d' && !isWallEditMode && selectedTool === 'wall' && 'Кликайте или рисуйте свайпом для создания стен'}
                    {roomData.camera.view === '2d' && !isWallEditMode && selectedTool === 'select' && 'Кликайте или рисуйте свайпом для удаления'}
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Main Canvas */}
        <div style={{
          flex: 1,
          padding: '1rem',
          overflowY: 'auto',
          background: 'var(--muted)'
        }}>
          <div className="card" style={{
            height: '100%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            minHeight: '600px'
          }}>
            {roomData.camera.view === '3d' ? (
              <Enhanced3DGrid />
            ) : isWallEditMode ? (
              <WallGrid
                selectedWallItem={selectedWallItem}
                selectedWallpaper={selectedWallpaper}
                onCellClick={handleCellClick}
                hoveredCell={hoveredCell}
                onMouseEnter={handleMouseEnter}
                onMouseLeave={() => setHoveredCell(null)}
                showError={showError}
              />
            ) : (
              <div style={{
                display: 'grid',
                gridTemplateColumns: `repeat(20, 28px)`,
                gap: '1px',
                background: 'var(--border)',
                padding: '1px',
                borderRadius: '0.5rem',
                overflow: 'hidden'
              }}>
              {roomData.grid.map((row, y) =>
                row.map((cell, x) => {
                  const obj = getObjectAtCell(x, y)
                  const furniture = obj ? getFurnitureById(obj.objectId) : null
                  const wallItem = roomData.wallItems.find(item => item.x === x && item.y === y)
                  const wallItemData = wallItem ? wallItems.find(w => w.id === wallItem.objectId) : null
                  
                  return (
                    <GridCell
                      key={`${x}-${y}`}
                      cell={cell}
                      x={x}
                      y={y}
                      furniture={furniture}
                      furnitureOriginX={obj?.x}
                      furnitureOriginY={obj?.y}
                      furnitureRotation={obj?.rotation}
                      wallItemIcon={wallItemData?.icon}
                      isHovered={hoveredCell?.x === x && hoveredCell?.y === y}
                      borderStyle={getCellBorder(cell, x, y)}
                      showError={showError?.x === x && showError?.y === y}
                      onClick={() => handleCellClick(x, y)}
                      onMouseDown={() => handleMouseDown(x, y)}
                      onMouseEnter={() => handleMouseEnter(x, y)}
                      onMouseLeave={() => setHoveredCell(null)}
                      onMouseUp={handleMouseUp}
                    />
                  )
                })
              )}
              </div>
            )}
          </div>
        </div>
      </div>

      <RoomShapeDialog
        open={showRoomDialog}
        onClose={() => setShowRoomDialog(false)}
        onSelect={handleCreateRoom}
        floorTypes={FLOOR_TYPES.map(f => ({ id: f.id, name: f.name, color: f.color }))}
      />

      <style jsx>{`
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-5px); }
          75% { transform: translateX(5px); }
        }
      `}</style>
    </div>
  )
}
