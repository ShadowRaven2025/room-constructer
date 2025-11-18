/**
 * Изометрический 3D рендерер сетки
 */

'use client'

import { useRoomStore } from "@/store/room-store"
import { furnitureItems } from "@/data/furniture-items"
import { useState } from "react"

const FLOOR_TYPES = [
  { id: 'wood', name: 'Дерево', color: '#8B7355' },
  { id: 'tile', name: 'Плитка', color: '#D4C4B4' },
  { id: 'laminate', name: 'Ламинат', color: '#A68A5E' },
  { id: 'carpet', name: 'Ковер', color: '#8B4513' }
] as const

export function IsometricGrid() {
  const { roomData } = useRoomStore()
  const [hoveredCell, setHoveredCell] = useState<{x: number, y: number} | null>(null)
  
  // Изометрические константы
  const TILE_WIDTH = 32
  const TILE_HEIGHT = 16
  const TILE_DEPTH = 8
  const WALL_HEIGHT = TILE_DEPTH * 6
  
  // Размер canvas
  const canvasWidth = 800
  const canvasHeight = 600
  
  // Смещение для центрирования
  const offsetX = canvasWidth / 2 - (20 * TILE_WIDTH / 2)
  const offsetY = 100

  // Конвертация координат в изометрические
  const toIso = (x: number, y: number) => {
    return {
      x: (x - y) * (TILE_WIDTH / 2) + offsetX,
      y: (x + y) * (TILE_HEIGHT / 2) + offsetY
    }
  }

  // Получить цвет клетки
  const getCellColor = (cell: any) => {
    if (cell.type === 'wall') return '#64748b'
    if (cell.type === 'floor') {
      const floorType = FLOOR_TYPES.find(f => f.id === cell.floorType)
      return floorType?.color || '#10b981'
    }
    if (cell.type === 'carpet') return '#8B4513'
    return '#e5e7eb'
  }
  
  // Получить паттерн для текстуры пола
  const getFloorPattern = (cell: any) => {
    if (cell.type === 'floor' && cell.floorType) {
      return `floor-${cell.floorType}`
    }
    if (cell.type === 'carpet') {
      return 'floor-carpet'
    }
    return null
  }

  // Затемнить цвет
  const darkenColor = (color: string, factor: number = 0.7) => {
    const hex = color.replace('#', '')
    const r = parseInt(hex.substr(0, 2), 16)
    const g = parseInt(hex.substr(2, 2), 16)
    const b = parseInt(hex.substr(4, 2), 16)
    return `rgb(${Math.floor(r * factor)}, ${Math.floor(g * factor)}, ${Math.floor(b * factor)})`
  }

  // Осветлить цвет
  const lightenColor = (color: string, factor: number = 0.3) => {
    const hex = color.replace('#', '')
    const r = parseInt(hex.substr(0, 2), 16)
    const g = parseInt(hex.substr(2, 2), 16)
    const b = parseInt(hex.substr(4, 2), 16)
    return `rgb(${Math.floor(r + (255 - r) * factor)}, ${Math.floor(g + (255 - g) * factor)}, ${Math.floor(b + (255 - b) * factor)})`
  }

  // Найти объект на клетке
  const getObjectAtCell = (x: number, y: number) => {
    for (const obj of roomData.objects) {
      const furniture = furnitureItems.find(f => f.id === obj.objectId)
      if (!furniture) continue
      
      const width = obj.rotation === 90 || obj.rotation === 270 ? furniture.height : furniture.width
      const height = obj.rotation === 90 || obj.rotation === 270 ? furniture.width : furniture.height
      
      if (x >= obj.x && x < obj.x + width && y >= obj.y && y < obj.y + height) {
        return { obj, furniture, width, height }
      }
    }
    return null
  }

  return (
    <svg 
      width={canvasWidth} 
      height={canvasHeight}
      style={{ 
        borderRadius: '0.5rem'
      }}
    >
      <defs>
        {/* Градиент фона */}
        <linearGradient id="skyGradient" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" style={{ stopColor: '#e0e7ff', stopOpacity: 1 }} />
          <stop offset="50%" style={{ stopColor: '#c7d2fe', stopOpacity: 1 }} />
          <stop offset="100%" style={{ stopColor: '#a5b4fc', stopOpacity: 1 }} />
        </linearGradient>
        {/* Паттерн для дерева */}
        <pattern id="floor-wood" x="0" y="0" width="8" height="8" patternUnits="userSpaceOnUse">
          <rect width="8" height="8" fill="#8B7355"/>
          <line x1="0" y1="4" x2="8" y2="4" stroke="#7A6245" strokeWidth="0.5" opacity="0.5"/>
        </pattern>
        
        {/* Паттерн для плитки */}
        <pattern id="floor-tile" x="0" y="0" width="8" height="8" patternUnits="userSpaceOnUse">
          <rect width="8" height="8" fill="#D4C4B4"/>
          <rect x="0.5" y="0.5" width="7" height="7" fill="#E4D4C4"/>
          <rect x="0" y="0" width="8" height="8" fill="none" stroke="#B4A494" strokeWidth="0.5"/>
        </pattern>
        
        {/* Паттерн для ламината */}
        <pattern id="floor-laminate" x="0" y="0" width="8" height="8" patternUnits="userSpaceOnUse">
          <rect width="8" height="8" fill="#A68A5E"/>
          <line x1="0" y1="0" x2="8" y2="0" stroke="#8A6E4E" strokeWidth="0.5"/>
          <line x1="0" y1="4" x2="8" y2="4" stroke="#9A7A5A" strokeWidth="0.3" opacity="0.5"/>
        </pattern>
        
        {/* Паттерн для ковра */}
        <pattern id="floor-carpet" x="0" y="0" width="4" height="4" patternUnits="userSpaceOnUse">
          <rect width="4" height="4" fill="#8B4513"/>
          <circle cx="2" cy="2" r="0.5" fill="#7A3503" opacity="0.5"/>
        </pattern>
      </defs>
      
      {/* Фон */}
      <rect width={canvasWidth} height={canvasHeight} fill="url(#skyGradient)" />
      
      {/* Рисуем сетку снизу вверх, справа налево для правильного перекрытия */}
      {Array.from({ length: 20 }, (_, y) => 19 - y).map(y =>
        Array.from({ length: 20 }, (_, x) => x).map(x => {
          const cell = roomData.grid[y][x]
          const iso = toIso(x, y)
          const color = getCellColor(cell)
          const objectData = getObjectAtCell(x, y)
          
          // Если на клетке мебель, рисуем её
          if (objectData && objectData.obj.x === x && objectData.obj.y === y) {
            const { furniture, width, height } = objectData
            const isoOrigin = toIso(x, y)
            const furnitureColor = furniture.color
            
            // Рисуем мебель как изометрический блок
            const furnitureWidth = width * TILE_WIDTH
            const furnitureHeight = height * TILE_HEIGHT
            const furnitureDepth = TILE_DEPTH * 3 // Высота мебели
            
            return (
              <g key={`${x}-${y}`}>
                {/* Тень */}
                <ellipse
                  cx={isoOrigin.x}
                  cy={isoOrigin.y + furnitureHeight + furnitureDepth + 2}
                  rx={furnitureWidth / 2.5}
                  ry={furnitureHeight / 4}
                  fill="rgba(0,0,0,0.2)"
                />
                
                {/* Левая грань */}
                <path
                  d={`
                    M ${isoOrigin.x - furnitureWidth / 2} ${isoOrigin.y + furnitureHeight / 2}
                    L ${isoOrigin.x} ${isoOrigin.y + furnitureHeight}
                    L ${isoOrigin.x} ${isoOrigin.y + furnitureHeight + furnitureDepth}
                    L ${isoOrigin.x - furnitureWidth / 2} ${isoOrigin.y + furnitureHeight / 2 + furnitureDepth}
                    Z
                  `}
                  fill={furnitureColor}
                  stroke="rgba(0,0,0,0.3)"
                  strokeWidth="1"
                />
                
                {/* Правая грань */}
                <path
                  d={`
                    M ${isoOrigin.x} ${isoOrigin.y + furnitureHeight}
                    L ${isoOrigin.x + furnitureWidth / 2} ${isoOrigin.y + furnitureHeight / 2}
                    L ${isoOrigin.x + furnitureWidth / 2} ${isoOrigin.y + furnitureHeight / 2 + furnitureDepth}
                    L ${isoOrigin.x} ${isoOrigin.y + furnitureHeight + furnitureDepth}
                    Z
                  `}
                  fill={darkenColor(furnitureColor, 0.8)}
                  stroke="rgba(0,0,0,0.3)"
                  strokeWidth="1"
                />
                
                {/* Верхняя грань */}
                <path
                  d={`
                    M ${isoOrigin.x} ${isoOrigin.y}
                    L ${isoOrigin.x + furnitureWidth / 2} ${isoOrigin.y + furnitureHeight / 2}
                    L ${isoOrigin.x} ${isoOrigin.y + furnitureHeight}
                    L ${isoOrigin.x - furnitureWidth / 2} ${isoOrigin.y + furnitureHeight / 2}
                    Z
                  `}
                  fill={lightenColor(furnitureColor, 0.4)}
                  stroke="rgba(0,0,0,0.3)"
                  strokeWidth="1"
                />
                
                {/* Иконка на верхней грани */}
                <text
                  x={isoOrigin.x}
                  y={isoOrigin.y + furnitureHeight / 2 - 2}
                  textAnchor="middle"
                  dominantBaseline="middle"
                  fontSize="20"
                  style={{ userSelect: 'none', filter: 'drop-shadow(0 1px 2px rgba(0,0,0,0.3))' }}
                >
                  {furniture.icon}
                </text>
              </g>
            )
          }
          
          // Рисуем обычную клетку
          if (cell.type !== 'empty') {
            const pattern = getFloorPattern(cell)
            return (
              <g key={`${x}-${y}`}>
                {/* Верхняя грань */}
                <path
                  d={`
                    M ${iso.x} ${iso.y}
                    L ${iso.x + TILE_WIDTH / 2} ${iso.y + TILE_HEIGHT / 2}
                    L ${iso.x} ${iso.y + TILE_HEIGHT}
                    L ${iso.x - TILE_WIDTH / 2} ${iso.y + TILE_HEIGHT / 2}
                    Z
                  `}
                  fill={pattern ? `url(#${pattern})` : (cell.type === 'wall' ? lightenColor(color, 0.3) : color)}
                  stroke="#000"
                  strokeWidth="0.5"
                  opacity={hoveredCell?.x === x && hoveredCell?.y === y ? 0.8 : 1}
                />
                
                {/* Боковые грани для стен */}
                {cell.type === 'wall' && (
                  <>
                    {/* Тень от стены */}
                    <ellipse
                      cx={iso.x}
                      cy={iso.y + TILE_HEIGHT + WALL_HEIGHT + 2}
                      rx={TILE_WIDTH / 3}
                      ry={TILE_HEIGHT / 3}
                      fill="rgba(0,0,0,0.15)"
                    />
                    
                    {/* Левая грань */}
                    <path
                      d={`
                        M ${iso.x - TILE_WIDTH / 2} ${iso.y + TILE_HEIGHT / 2}
                        L ${iso.x} ${iso.y + TILE_HEIGHT}
                        L ${iso.x} ${iso.y + TILE_HEIGHT + WALL_HEIGHT}
                        L ${iso.x - TILE_WIDTH / 2} ${iso.y + TILE_HEIGHT / 2 + WALL_HEIGHT}
                        Z
                      `}
                      fill={color}
                      stroke="rgba(0,0,0,0.4)"
                      strokeWidth="1"
                    />
                    
                    {/* Правая грань */}
                    <path
                      d={`
                        M ${iso.x} ${iso.y + TILE_HEIGHT}
                        L ${iso.x + TILE_WIDTH / 2} ${iso.y + TILE_HEIGHT / 2}
                        L ${iso.x + TILE_WIDTH / 2} ${iso.y + TILE_HEIGHT / 2 + WALL_HEIGHT}
                        L ${iso.x} ${iso.y + TILE_HEIGHT + WALL_HEIGHT}
                        Z
                      `}
                      fill={darkenColor(color, 0.7)}
                      stroke="rgba(0,0,0,0.4)"
                      strokeWidth="1"
                    />
                    
                    {/* Верхняя грань стены */}
                    <path
                      d={`
                        M ${iso.x} ${iso.y}
                        L ${iso.x + TILE_WIDTH / 2} ${iso.y + TILE_HEIGHT / 2}
                        L ${iso.x} ${iso.y + TILE_HEIGHT}
                        L ${iso.x - TILE_WIDTH / 2} ${iso.y + TILE_HEIGHT / 2}
                        Z
                      `}
                      fill={lightenColor(color, 0.2)}
                      stroke="rgba(0,0,0,0.4)"
                      strokeWidth="1"
                    />
                  </>
                )}
              </g>
            )
          }
          
          return null
        })
      )}
    </svg>
  )
}
