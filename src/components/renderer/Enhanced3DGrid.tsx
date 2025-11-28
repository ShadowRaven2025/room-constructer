/**
 * Улучшенный 3D изометрический рендерер с освещением
 */

'use client'

import { useRoomStore } from "@/store/room-store"
import { furnitureItems } from "@/data/furniture-items"
import { wallItems } from "@/data/wall-items"
import { WallItemRenderer } from "@/components/wall/WallItemRenderer"
import { useState } from "react"
import { Sun, Moon, RotateCcw, RotateCw } from "lucide-react"
import { Button } from "@/components/ui/button"

const FLOOR_TYPES = [
  { id: 'wood', name: 'Дерево', color: '#8B7355' },
  { id: 'tile', name: 'Плитка', color: '#D4C4B4' },
  { id: 'laminate', name: 'Ламинат', color: '#A68A5E' },
  { id: 'carpet', name: 'Ковер', color: '#8B4513' }
] as const

type TimeOfDay = 'day' | 'night'

export function Enhanced3DGrid() {
  const { roomData } = useRoomStore()
  const [timeOfDay, setTimeOfDay] = useState<TimeOfDay>('day')
  const [showFrontWalls, setShowFrontWalls] = useState(false)
  const [rotation, setRotation] = useState(0) // Угол поворота в градусах (0, 90, 180, 270)
  const [isDragging, setIsDragging] = useState(false)
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 })
  
  // Изометрические константы
  const TILE_WIDTH = 40
  const TILE_HEIGHT = 20
  const TILE_DEPTH = 10
  const WALL_HEIGHT = TILE_DEPTH * 8
  const WALL_THICKNESS = 4
  
  // Размер canvas
  const canvasWidth = 1000
  const canvasHeight = 700
  
  // Смещение для центрирования
  const offsetX = canvasWidth / 2
  const offsetY = 150

  // Поворот координат на основе угла rotation
  const rotateCoords = (x: number, y: number) => {
    const centerX = 10
    const centerY = 10
    
    // Смещаем к центру
    const dx = x - centerX
    const dy = y - centerY
    
    // Поворачиваем
    let newX = dx
    let newY = dy
    
    switch (rotation) {
      case 90:
        newX = -dy
        newY = dx
        break
      case 180:
        newX = -dx
        newY = -dy
        break
      case 270:
        newX = dy
        newY = -dx
        break
    }
    
    // Возвращаем обратно
    return {
      x: newX + centerX,
      y: newY + centerY
    }
  }

  // Конвертация координат в изометрические с учетом поворота
  const toIso = (x: number, y: number, z: number = 0) => {
    const rotated = rotateCoords(x, y)
    return {
      x: (rotated.x - rotated.y) * (TILE_WIDTH / 2) + offsetX,
      y: (rotated.x + rotated.y) * (TILE_HEIGHT / 2) - z + offsetY
    }
  }

  // Обработчики вращения
  const handleRotateLeft = () => {
    setRotation((prev) => (prev - 90 + 360) % 360)
  }

  const handleRotateRight = () => {
    setRotation((prev) => (prev + 90) % 360)
  }

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true)
    setDragStart({ x: e.clientX, y: e.clientY })
  }

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return
    
    const deltaX = e.clientX - dragStart.x
    
    // Поворот на 90 градусов при перетаскивании на 100px
    if (Math.abs(deltaX) > 100) {
      if (deltaX > 0) {
        handleRotateRight()
      } else {
        handleRotateLeft()
      }
      setDragStart({ x: e.clientX, y: e.clientY })
    }
  }

  const handleMouseUp = () => {
    setIsDragging(false)
  }

  // Определить границы комнаты для выявления передних стен
  const getRoomBounds = () => {
    let minX = 20, minY = 20, maxX = 0, maxY = 0
    
    for (let cy = 0; cy < 20; cy++) {
      for (let cx = 0; cx < 20; cx++) {
        const cell = roomData.grid[cy][cx]
        if (cell.type === 'wall') {
          if (cx < minX) minX = cx
          if (cx > maxX) maxX = cx
          if (cy < minY) minY = cy
          if (cy > maxY) maxY = cy
        }
      }
    }
    
    return { minX, minY, maxX, maxY }
  }

  // Проверить, является ли стена передней (нижняя или правая граница)
  const isFrontWall = (x: number, y: number) => {
    const bounds = getRoomBounds()
    // Передние стены - это нижняя и правая границы комнаты
    return y === bounds.maxY || x === bounds.maxX
  }

  // Определить на какой стене находится элемент
  const getWallSide = (x: number, y: number): 'top' | 'right' | 'bottom' | 'left' | null => {
    const bounds = getRoomBounds()
    
    if (y === bounds.minY) return 'top'
    if (y === bounds.maxY) return 'bottom'
    if (x === bounds.minX) return 'left'
    if (x === bounds.maxX) return 'right'
    
    return null
  }

  // Цветовые схемы для дня и ночи
  const getLightingColor = (baseColor: string, surface: 'top' | 'left' | 'right') => {
    const isDark = timeOfDay === 'night'
    const hex = baseColor.replace('#', '')
    const r = parseInt(hex.substring(0, 2), 16)
    const g = parseInt(hex.substring(2, 4), 16)
    const b = parseInt(hex.substring(4, 6), 16)
    
    let factor = 1
    if (isDark) {
      factor = surface === 'top' ? 0.3 : surface === 'left' ? 0.2 : 0.15
    } else {
      factor = surface === 'top' ? 1 : surface === 'left' ? 0.75 : 0.6
    }
    
    const nr = Math.floor(r * factor)
    const ng = Math.floor(g * factor)
    const nb = Math.floor(b * factor)
    
    return `rgb(${nr}, ${ng}, ${nb})`
  }

  const getSkyGradient = () => {
    if (timeOfDay === 'day') {
      return (
        <linearGradient id="skyGradient" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" style={{ stopColor: '#87CEEB', stopOpacity: 1 }} />
          <stop offset="50%" style={{ stopColor: '#B0E0E6', stopOpacity: 1 }} />
          <stop offset="100%" style={{ stopColor: '#E0F6FF', stopOpacity: 1 }} />
        </linearGradient>
      )
    } else {
      return (
        <linearGradient id="skyGradient" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" style={{ stopColor: '#0A1128', stopOpacity: 1 }} />
          <stop offset="50%" style={{ stopColor: '#1A2332', stopOpacity: 1 }} />
          <stop offset="100%" style={{ stopColor: '#2A3542', stopOpacity: 1 }} />
        </linearGradient>
      )
    }
  }

  const getAmbientLight = () => {
    return timeOfDay === 'day' ? 'rgba(255, 255, 200, 0.1)' : 'rgba(100, 150, 255, 0.05)'
  }

  // Получить цвет клетки пола
  const getCellColor = (cell: any) => {
    if (cell.type === 'floor') {
      const floorType = FLOOR_TYPES.find(f => f.id === cell.floorType)
      return floorType?.color || '#10b981'
    }
    if (cell.type === 'carpet') return '#8B4513'
    return '#e5e7eb'
  }

  // Получить цвет стены
  const getWallColor = () => {
    return '#64748b'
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

  // Создать текстуру дерева
  const createWoodTexture = (id: string, baseColor: string) => {
    const darkerColor = getLightingColor(baseColor, 'left')
    return (
      <pattern id={id} x="0" y="0" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(0)">
        <rect width="8" height="8" fill={baseColor} />
        {/* Древесные волокна */}
        <path d="M 0 2 Q 4 1.5 8 2" stroke={darkerColor} strokeWidth="0.3" fill="none" opacity="0.4" />
        <path d="M 0 4 Q 4 3.5 8 4" stroke={darkerColor} strokeWidth="0.3" fill="none" opacity="0.3" />
        <path d="M 0 6 Q 4 5.5 8 6" stroke={darkerColor} strokeWidth="0.3" fill="none" opacity="0.4" />
        {/* Вертикальные линии досок */}
        <line x1="2" y1="0" x2="2" y2="8" stroke={darkerColor} strokeWidth="0.2" opacity="0.25" />
        <line x1="6" y1="0" x2="6" y2="8" stroke={darkerColor} strokeWidth="0.2" opacity="0.25" />
        {/* Сучки */}
        <circle cx="4" cy="4" r="0.4" fill={darkerColor} opacity="0.2" />
      </pattern>
    )
  }

  // Создать текстуру ткани
  const createFabricTexture = (id: string, baseColor: string) => {
    const lighterColor = getLightingColor(baseColor, 'top')
    const darkerColor = getLightingColor(baseColor, 'left')
    return (
      <pattern id={id} x="0" y="0" width="6" height="6" patternUnits="userSpaceOnUse">
        <rect width="6" height="6" fill={baseColor} />
        {/* Переплетение нитей */}
        <circle cx="1" cy="1" r="0.4" fill={lighterColor} opacity="0.3" />
        <circle cx="4" cy="4" r="0.4" fill={lighterColor} opacity="0.3" />
        <circle cx="3" cy="2" r="0.3" fill={darkerColor} opacity="0.2" />
        <circle cx="2" cy="5" r="0.3" fill={darkerColor} opacity="0.2" />
        {/* Текстура ткани */}
        <line x1="0" y1="3" x2="6" y2="3" stroke={darkerColor} strokeWidth="0.2" opacity="0.15" />
        <line x1="3" y1="0" x2="3" y2="6" stroke={darkerColor} strokeWidth="0.2" opacity="0.15" />
      </pattern>
    )
  }

  // Создать текстуру металла
  const createMetalTexture = (id: string, baseColor: string) => {
    return (
      <pattern id={id} x="0" y="0" width="10" height="10" patternUnits="userSpaceOnUse">
        <rect width="10" height="10" fill={baseColor} />
        <line x1="0" y1="3" x2="10" y2="3" stroke="rgba(255,255,255,0.3)" strokeWidth="0.4" />
        <line x1="0" y1="7" x2="10" y2="7" stroke="rgba(0,0,0,0.3)" strokeWidth="0.4" />
        <rect x="0" y="0" width="10" height="10" fill="url(#metalGradient)" opacity="0.2" />
      </pattern>
    )
  }

  // Рисовать красивую модель мебели с текстурами и деталями
  const renderFurniture = (x: number, y: number, furniture: any, width: number, height: number) => {
    const isoOrigin = toIso(x, y, 0)
    const furnitureColor = furniture.color
    const furnitureWidth = width * TILE_WIDTH
    const furnitureHeight = height * TILE_HEIGHT
    
    // Разная высота и стиль для разных типов мебели
    let furnitureDepth = TILE_DEPTH * 4
    let hasLegs = false
    let hasDrawers = false
    let hasCushion = false
    let textureType: 'wood' | 'fabric' | 'metal' = 'wood'
    
    if (furniture.category === 'sofa') {
      furnitureDepth = TILE_DEPTH * 3.5
      hasCushion = true
      textureType = 'fabric'
    } else if (furniture.category === 'table') {
      furnitureDepth = TILE_DEPTH * 3
      hasLegs = true
      textureType = 'wood'
    } else if (furniture.category === 'bed') {
      furnitureDepth = TILE_DEPTH * 2.5
      hasCushion = true
      textureType = 'fabric'
    } else if (furniture.category === 'storage') {
      furnitureDepth = TILE_DEPTH * 6
      hasDrawers = true
      textureType = 'wood'
    } else if (furniture.category === 'rug') {
      furnitureDepth = TILE_DEPTH * 0.3
      textureType = 'fabric'
    } else {
      // По умолчанию дерево
      textureType = 'wood'
    }
    
    // ID для текстур
    const textureId = `texture-${furniture.id}-${x}-${y}`
    const textureIdLeft = `${textureId}-left`
    const textureIdRight = `${textureId}-right`
    const textureIdTop = `${textureId}-top`
    
    // Цвета для текстур
    const leftColor = getLightingColor(furnitureColor, 'left')
    const rightColor = getLightingColor(furnitureColor, 'right')
    const topColor = getLightingColor(furnitureColor, 'top')
    
    return (
      <g>
        {/* Определения градиентов */}
        <defs>
          {/* Тень */}
          <radialGradient id={`shadow-${x}-${y}`}>
            <stop offset="0%" stopColor="rgba(0,0,0,0.4)" />
            <stop offset="70%" stopColor="rgba(0,0,0,0.2)" />
            <stop offset="100%" stopColor="rgba(0,0,0,0)" />
          </radialGradient>
        </defs>
        
        {/* Мягкая тень */}
        <ellipse
          cx={isoOrigin.x}
          cy={isoOrigin.y + furnitureHeight + furnitureDepth + 5}
          rx={furnitureWidth / 2}
          ry={furnitureHeight / 2.2}
          fill={`url(#shadow-${x}-${y})`}
          opacity={timeOfDay === 'day' ? 0.5 : 0.7}
        />
        
        {/* Ножки для столов и стульев */}
        {hasLegs && (
          <>
            {/* Передняя левая ножка */}
            <rect
              x={isoOrigin.x - furnitureWidth / 2.5}
              y={isoOrigin.y + furnitureHeight * 0.7 + furnitureDepth}
              width="3"
              height={furnitureDepth * 1.5}
              fill={getLightingColor(furnitureColor, 'left')}
              stroke="rgba(0,0,0,0.3)"
              strokeWidth="0.5"
            />
            {/* Передняя правая ножка */}
            <rect
              x={isoOrigin.x + furnitureWidth / 2.5}
              y={isoOrigin.y + furnitureHeight * 0.7 + furnitureDepth}
              width="3"
              height={furnitureDepth * 1.5}
              fill={getLightingColor(furnitureColor, 'right')}
              stroke="rgba(0,0,0,0.3)"
              strokeWidth="0.5"
            />
          </>
        )}
        
        {/* Левая грань */}
        <path
          d={`
            M ${isoOrigin.x - furnitureWidth / 2} ${isoOrigin.y + furnitureHeight / 2 + furnitureDepth}
            L ${isoOrigin.x} ${isoOrigin.y + furnitureHeight + furnitureDepth}
            L ${isoOrigin.x} ${isoOrigin.y + furnitureHeight}
            L ${isoOrigin.x - furnitureWidth / 2} ${isoOrigin.y + furnitureHeight / 2}
            Z
          `}
          fill={leftColor}
          stroke="rgba(0,0,0,0.5)"
          strokeWidth="1"
        />
        
        {/* Детали на левой грани */}
        {hasDrawers && (
          <>
            {/* Ручки ящиков */}
            {[...Array(3)].map((_, i) => (
              <g key={`drawer-left-${i}`}>
                <line
                  x1={isoOrigin.x - furnitureWidth / 2}
                  y1={isoOrigin.y + furnitureHeight / 2 + (furnitureDepth / 4) * (i + 0.5)}
                  x2={isoOrigin.x}
                  y2={isoOrigin.y + furnitureHeight + (furnitureDepth / 4) * (i + 0.5)}
                  stroke="rgba(0,0,0,0.25)"
                  strokeWidth="1"
                />
                <circle
                  cx={isoOrigin.x - furnitureWidth / 4}
                  cy={isoOrigin.y + furnitureHeight * 0.75 + (furnitureDepth / 4) * (i + 0.5)}
                  r="2"
                  fill="rgba(0,0,0,0.4)"
                />
              </g>
            ))}
          </>
        )}
        
        {hasCushion && (
          <>
            {/* Текстура обивки */}
            {[...Array(3)].map((_, i) => (
              <line
                key={`cushion-left-${i}`}
                x1={isoOrigin.x - furnitureWidth / 2 + i * 5}
                y1={isoOrigin.y + furnitureHeight / 2 + i * 2.5}
                x2={isoOrigin.x - furnitureWidth / 2 + i * 5}
                y2={isoOrigin.y + furnitureHeight / 2 + furnitureDepth + i * 2.5}
                stroke="rgba(0,0,0,0.1)"
                strokeWidth="0.5"
              />
            ))}
          </>
        )}
        
        {/* Правая грань */}
        <path
          d={`
            M ${isoOrigin.x} ${isoOrigin.y + furnitureHeight + furnitureDepth}
            L ${isoOrigin.x + furnitureWidth / 2} ${isoOrigin.y + furnitureHeight / 2 + furnitureDepth}
            L ${isoOrigin.x + furnitureWidth / 2} ${isoOrigin.y + furnitureHeight / 2}
            L ${isoOrigin.x} ${isoOrigin.y + furnitureHeight}
            Z
          `}
          fill={rightColor}
          stroke="rgba(0,0,0,0.5)"
          strokeWidth="1"
        />
        
        {/* Детали на правой грани */}
        {hasDrawers && (
          <>
            {[...Array(3)].map((_, i) => (
              <g key={`drawer-right-${i}`}>
                <line
                  x1={isoOrigin.x}
                  y1={isoOrigin.y + furnitureHeight + (furnitureDepth / 4) * (i + 0.5)}
                  x2={isoOrigin.x + furnitureWidth / 2}
                  y2={isoOrigin.y + furnitureHeight / 2 + (furnitureDepth / 4) * (i + 0.5)}
                  stroke="rgba(0,0,0,0.2)"
                  strokeWidth="1"
                />
                <circle
                  cx={isoOrigin.x + furnitureWidth / 4}
                  cy={isoOrigin.y + furnitureHeight * 0.75 + (furnitureDepth / 4) * (i + 0.5)}
                  r="2"
                  fill="rgba(0,0,0,0.3)"
                />
              </g>
            ))}
          </>
        )}
        
        {hasCushion && (
          <>
            {[...Array(3)].map((_, i) => (
              <line
                key={`cushion-right-${i}`}
                x1={isoOrigin.x + i * 5}
                y1={isoOrigin.y + furnitureHeight - i * 2.5}
                x2={isoOrigin.x + i * 5}
                y2={isoOrigin.y + furnitureHeight + furnitureDepth - i * 2.5}
                stroke="rgba(0,0,0,0.08)"
                strokeWidth="0.5"
              />
            ))}
          </>
        )}
        
        {/* Верхняя грань */}
        <path
          d={`
            M ${isoOrigin.x} ${isoOrigin.y + furnitureHeight}
            L ${isoOrigin.x + furnitureWidth / 2} ${isoOrigin.y + furnitureHeight / 2}
            L ${isoOrigin.x} ${isoOrigin.y}
            L ${isoOrigin.x - furnitureWidth / 2} ${isoOrigin.y + furnitureHeight / 2}
            Z
          `}
          fill={topColor}
          stroke="rgba(0,0,0,0.5)"
          strokeWidth="1"
        />
        
        {/* Декоративная рамка на верхней грани */}
        <path
          d={`
            M ${isoOrigin.x} ${isoOrigin.y + 3}
            L ${isoOrigin.x + furnitureWidth / 2 - 3} ${isoOrigin.y + furnitureHeight / 2}
            L ${isoOrigin.x} ${isoOrigin.y + furnitureHeight - 3}
            L ${isoOrigin.x - furnitureWidth / 2 + 3} ${isoOrigin.y + furnitureHeight / 2}
            Z
          `}
          fill="none"
          stroke="rgba(0,0,0,0.2)"
          strokeWidth="1"
        />
        
        {/* Дополнительные детали текстуры на верхней грани */}
        {textureType === 'wood' && (
          <>
            <line 
              x1={isoOrigin.x - furnitureWidth / 4} 
              y1={isoOrigin.y + furnitureHeight / 2 - furnitureHeight / 8}
              x2={isoOrigin.x + furnitureWidth / 4}
              y2={isoOrigin.y + furnitureHeight / 2 + furnitureHeight / 8}
              stroke="rgba(0,0,0,0.1)"
              strokeWidth="0.5"
            />
          </>
        )}
        
        {/* Блики и отражения */}
        {timeOfDay === 'day' && (
          <>
            {/* Основной блик */}
            <ellipse
              cx={isoOrigin.x - furnitureWidth / 6}
              cy={isoOrigin.y + furnitureHeight / 3}
              rx={furnitureWidth / 5}
              ry={furnitureHeight / 5}
              fill="rgba(255,255,255,0.25)"
              style={{ filter: 'blur(2px)' }}
            />
            {/* Дополнительный блик */}
            <ellipse
              cx={isoOrigin.x + furnitureWidth / 8}
              cy={isoOrigin.y + furnitureHeight * 0.6}
              rx={furnitureWidth / 8}
              ry={furnitureHeight / 8}
              fill="rgba(255,255,255,0.15)"
              style={{ filter: 'blur(1px)' }}
            />
          </>
        )}
        
        {/* Иконка с фоном на верхней грани */}
        <g>
          {/* Круглый фон для иконки */}
          <circle
            cx={isoOrigin.x}
            cy={isoOrigin.y + furnitureHeight / 2}
            r={Math.min(furnitureWidth, furnitureHeight) / 3.5}
            fill="rgba(255,255,255,0.2)"
            stroke="rgba(0,0,0,0.3)"
            strokeWidth="1.5"
          />
          
          {/* Иконка */}
          <text
            x={isoOrigin.x}
            y={isoOrigin.y + furnitureHeight / 2}
            textAnchor="middle"
            dominantBaseline="middle"
            fontSize={Math.min(furnitureWidth, furnitureHeight) / 2.5}
            style={{ 
              userSelect: 'none',
              filter: timeOfDay === 'day' 
                ? 'drop-shadow(0 2px 4px rgba(0,0,0,0.6))' 
                : 'drop-shadow(0 2px 4px rgba(0,0,0,0.9))'
            }}
          >
            {furniture.icon}
          </text>
        </g>
      </g>
    )
  }

  // Рисовать улучшенную стену с полным 3D объемом
  const renderWall = (x: number, y: number, color: string, wallItemData: any, isFront: boolean = false) => {
    const iso = toIso(x, y, 0)
    const wallBase = iso.y + TILE_HEIGHT
    // Если showFrontWalls включен, показываем передние стены полностью
    const opacity = (isFront && !showFrontWalls) ? 0.2 : 1
    const strokeOpacity = (isFront && !showFrontWalls) ? 0.3 : 1
    
    return (
      <g opacity={opacity}>
        {/* Тень от стены на полу */}
        <ellipse
          cx={iso.x}
          cy={wallBase + 5}
          rx={TILE_WIDTH / 2.2}
          ry={TILE_HEIGHT / 2.5}
          fill="rgba(0,0,0,0.25)"
          opacity={timeOfDay === 'day' ? 0.4 : 0.6}
        />
        
        {/* Левая боковая грань стены */}
        <path
          d={`
            M ${iso.x - TILE_WIDTH / 2} ${iso.y + TILE_HEIGHT / 2}
            L ${iso.x} ${wallBase}
            L ${iso.x} ${wallBase - WALL_HEIGHT}
            L ${iso.x - TILE_WIDTH / 2} ${iso.y + TILE_HEIGHT / 2 - WALL_HEIGHT}
            Z
          `}
          fill={getLightingColor(color, 'left')}
          stroke={`rgba(0,0,0,${0.5 * strokeOpacity})`}
          strokeWidth="1"
        />
        
        {/* Горизонтальные линии кирпичей на левой грани */}
        {[...Array(6)].map((_, i) => (
          <line
            key={`left-h-${i}`}
            x1={iso.x - TILE_WIDTH / 2}
            y1={iso.y + TILE_HEIGHT / 2 - (WALL_HEIGHT / 6) * i}
            x2={iso.x}
            y2={wallBase - (WALL_HEIGHT / 6) * i}
            stroke="rgba(0,0,0,0.15)"
            strokeWidth="0.5"
          />
        ))}
        
        {/* Вертикальные линии кирпичей на левой грани */}
        {[...Array(3)].map((_, i) => (
          <line
            key={`left-v-${i}`}
            x1={iso.x - (TILE_WIDTH / 6) * i}
            y1={iso.y + TILE_HEIGHT / 2 + (TILE_HEIGHT / 6) * i - WALL_HEIGHT}
            x2={iso.x - (TILE_WIDTH / 6) * i}
            y2={wallBase + (TILE_HEIGHT / 6) * i}
            stroke="rgba(0,0,0,0.1)"
            strokeWidth="0.5"
          />
        ))}
        
        {/* Правая боковая грань стены */}
        <path
          d={`
            M ${iso.x} ${wallBase}
            L ${iso.x + TILE_WIDTH / 2} ${iso.y + TILE_HEIGHT / 2}
            L ${iso.x + TILE_WIDTH / 2} ${iso.y + TILE_HEIGHT / 2 - WALL_HEIGHT}
            L ${iso.x} ${wallBase - WALL_HEIGHT}
            Z
          `}
          fill={getLightingColor(color, 'right')}
          stroke={`rgba(0,0,0,${0.5 * strokeOpacity})`}
          strokeWidth="1"
        />
        
        {/* Горизонтальные линии кирпичей на правой грани */}
        {[...Array(6)].map((_, i) => (
          <line
            key={`right-h-${i}`}
            x1={iso.x}
            y1={wallBase - (WALL_HEIGHT / 6) * i}
            x2={iso.x + TILE_WIDTH / 2}
            y2={iso.y + TILE_HEIGHT / 2 - (WALL_HEIGHT / 6) * i}
            stroke="rgba(0,0,0,0.12)"
            strokeWidth="0.5"
          />
        ))}
        
        {/* Вертикальные линии кирпичей на правой грани */}
        {[...Array(3)].map((_, i) => (
          <line
            key={`right-v-${i}`}
            x1={iso.x + (TILE_WIDTH / 6) * i}
            y1={wallBase + (TILE_HEIGHT / 6) * i - WALL_HEIGHT}
            x2={iso.x + (TILE_WIDTH / 6) * i}
            y2={wallBase + (TILE_HEIGHT / 6) * i}
            stroke="rgba(0,0,0,0.08)"
            strokeWidth="0.5"
          />
        ))}
        
        {/* Верхняя грань стены (крыша стены) */}
        <path
          d={`
            M ${iso.x} ${iso.y - WALL_HEIGHT + TILE_HEIGHT}
            L ${iso.x + TILE_WIDTH / 2} ${iso.y + TILE_HEIGHT / 2 - WALL_HEIGHT}
            L ${iso.x} ${iso.y - WALL_HEIGHT}
            L ${iso.x - TILE_WIDTH / 2} ${iso.y + TILE_HEIGHT / 2 - WALL_HEIGHT}
            Z
          `}
          fill={getLightingColor(color, 'top')}
          stroke={`rgba(0,0,0,${0.5 * strokeOpacity})`}
          strokeWidth="1"
        />
        
        {/* Блик на верхней грани */}
        {timeOfDay === 'day' && (
          <ellipse
            cx={iso.x - TILE_WIDTH / 8}
            cy={iso.y + TILE_HEIGHT / 2 - WALL_HEIGHT + 5}
            rx={TILE_WIDTH / 5}
            ry={TILE_HEIGHT / 5}
            fill="rgba(255,255,255,0.15)"
          />
        )}
        
        {/* Элемент на стене (дверь, окно и т.д.) */}
        {wallItemData && (() => {
          const wallSide = getWallSide(x, y)
          
          // Определяем трансформацию в зависимости от стороны стены
          let transform = ''
          let itemWidth = 40
          let itemHeight = 80
          
          switch (wallSide) {
            case 'left':
              // Левая стена - элемент наклонен влево
              transform = `skewY(-26.5deg) scaleX(0.85)`
              itemWidth = 35
              break
            case 'right':
              // Правая стена - элемент наклонен вправо
              transform = `skewY(26.5deg) scaleX(0.85)`
              itemWidth = 35
              break
            case 'top':
              // Верхняя стена - элемент виден прямо (дальняя стена)
              transform = `scaleX(0.7) scaleY(0.9)`
              itemWidth = 30
              itemHeight = 70
              break
            case 'bottom':
              // Нижняя стена - элемент виден прямо (ближняя стена)
              transform = `scaleX(0.7) scaleY(0.9)`
              itemWidth = 30
              itemHeight = 70
              break
            default:
              transform = ''
          }
          
          return (
            <g opacity={isFront ? 0.4 : 1}>
              {/* Фон для элемента с перспективой */}
              <g transform={`translate(${iso.x}, ${wallBase - WALL_HEIGHT / 2})`}>
                <rect
                  x={-itemWidth / 2 - 2}
                  y={-itemHeight / 2 - 4}
                  width={itemWidth + 4}
                  height={itemHeight + 8}
                  fill="rgba(255,255,255,0.1)"
                  stroke={`rgba(0,0,0,${0.4 * strokeOpacity})`}
                  strokeWidth="2"
                  rx="4"
                  transform={transform}
                />
                
                {/* SVG элемент через foreignObject с перспективой */}
                <foreignObject
                  x={-itemWidth / 2}
                  y={-itemHeight / 2}
                  width={itemWidth}
                  height={itemHeight}
                  transform={transform}
                  style={{
                    filter: timeOfDay === 'day' 
                      ? 'drop-shadow(0 3px 6px rgba(0,0,0,0.5))' 
                      : 'drop-shadow(0 3px 6px rgba(0,0,0,0.9))'
                  }}
                >
                  <div style={{ 
                    width: '100%', 
                    height: '100%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}>
                    <WallItemRenderer 
                      itemId={wallItemData.id}
                      width={itemWidth}
                      height={itemHeight}
                      color={wallItemData.color}
                    />
                  </div>
                </foreignObject>
              </g>
            </g>
          )
        })()}
      </g>
    )
  }

  return (
    <div style={{ position: 'relative' }}>
      {/* Панель управления */}
      <div style={{
        position: 'absolute',
        top: '1rem',
        right: '1rem',
        zIndex: 10,
        display: 'flex',
        flexDirection: 'column',
        gap: '0.5rem'
      }}>
        {/* Переключатель день/ночь */}
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <Button
            variant={timeOfDay === 'day' ? 'primary' : 'outline'}
            size="sm"
            onClick={() => setTimeOfDay('day')}
          >
            <Sun style={{ width: '1rem', height: '1rem', marginRight: '0.5rem' }} />
            День
          </Button>
          <Button
            variant={timeOfDay === 'night' ? 'primary' : 'outline'}
            size="sm"
            onClick={() => setTimeOfDay('night')}
          >
            <Moon style={{ width: '1rem', height: '1rem', marginRight: '0.5rem' }} />
            Ночь
          </Button>
        </div>
        
        {/* Переключатель передних стен */}
        <Button
          variant={showFrontWalls ? 'primary' : 'outline'}
          size="sm"
          onClick={() => setShowFrontWalls(!showFrontWalls)}
          style={{ width: '100%' }}
        >
          {showFrontWalls ? '🧱 Скрыть передние стены' : '👁️ Показать передние стены'}
        </Button>
      </div>

      {/* Панель вращения */}
      <div style={{
        position: 'absolute',
        bottom: '1rem',
        left: '50%',
        transform: 'translateX(-50%)',
        zIndex: 10,
        display: 'flex',
        gap: '0.5rem',
        alignItems: 'center',
        background: 'var(--card)',
        padding: '0.5rem',
        borderRadius: '0.5rem',
        border: '1px solid var(--border)',
        boxShadow: '0 4px 12px rgba(0,0,0,0.15)'
      }}>
        <Button
          variant="outline"
          size="sm"
          onClick={handleRotateLeft}
          title="Повернуть влево (90°)"
        >
          <RotateCcw style={{ width: '1.25rem', height: '1.25rem' }} />
        </Button>
        <div style={{
          padding: '0.5rem 1rem',
          background: 'var(--primary)',
          color: 'var(--primary-foreground)',
          borderRadius: '0.375rem',
          fontSize: '0.875rem',
          fontWeight: 700,
          minWidth: '70px',
          textAlign: 'center',
          boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
        }}>
          {rotation}°
        </div>
        <Button
          variant="outline"
          size="sm"
          onClick={handleRotateRight}
          title="Повернуть вправо (90°)"
        >
          <RotateCw style={{ width: '1.25rem', height: '1.25rem' }} />
        </Button>
        <div style={{
          marginLeft: '0.5rem',
          fontSize: '0.75rem',
          color: 'var(--muted-foreground)',
          whiteSpace: 'nowrap'
        }}>
          Перетащите для вращения
        </div>
      </div>

      <svg 
        width={canvasWidth} 
        height={canvasHeight}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        style={{ 
          borderRadius: '0.5rem',
          display: 'block',
          cursor: isDragging ? 'grabbing' : 'grab'
        }}
      >
        <defs>
          {getSkyGradient()}
          
          {/* Паттерны для текстур пола */}
          <pattern id="wood-pattern" x="0" y="0" width="8" height="8" patternUnits="userSpaceOnUse">
            <rect width="8" height="8" fill="#8B7355"/>
            <line x1="0" y1="4" x2="8" y2="4" stroke="#7A6245" strokeWidth="0.5" opacity="0.5"/>
          </pattern>
          
          <pattern id="tile-pattern" x="0" y="0" width="8" height="8" patternUnits="userSpaceOnUse">
            <rect width="8" height="8" fill="#D4C4B4"/>
            <rect x="0.5" y="0.5" width="7" height="7" fill="#E4D4C4"/>
            <rect x="0" y="0" width="8" height="8" fill="none" stroke="#B4A494" strokeWidth="0.5"/>
          </pattern>
        </defs>
        
        {/* Фон неба */}
        <rect width={canvasWidth} height={canvasHeight} fill="url(#skyGradient)" />
        
        {/* Солнце или луна */}
        {timeOfDay === 'day' ? (
          <circle cx={canvasWidth - 100} cy={80} r={40} fill="#FFD700" opacity="0.8">
            <animate attributeName="opacity" values="0.6;0.9;0.6" dur="3s" repeatCount="indefinite" />
          </circle>
        ) : (
          <>
            <circle cx={canvasWidth - 100} cy={80} r={35} fill="#F0F0F0" opacity="0.9" />
            <circle cx={canvasWidth - 90} cy={75} r={30} fill="url(#skyGradient)" opacity="0.3" />
          </>
        )}
        
        {/* Рисуем сетку снизу вверх, справа налево для правильного z-ordering */}
        {Array.from({ length: 20 }, (_, y) => 19 - y).map(y =>
          Array.from({ length: 20 }, (_, x) => x).map(x => {
            const cell = roomData.grid[y][x]
            const iso = toIso(x, y, 0)
            const color = getCellColor(cell)
            const wallColor = getWallColor()
            const objectData = getObjectAtCell(x, y)
            const wallItem = roomData.wallItems.find(item => item.x === x && item.y === y)
            const wallItemData = wallItem ? wallItems.find(w => w.id === wallItem.objectId) : null
            
            const elements = []
            
            // 1. Сначала рисуем пол (самый нижний слой)
            if (cell.type === 'floor' || cell.type === 'carpet') {
              elements.push(
                <g key={`floor-${x}-${y}`}>
                  <path
                    d={`
                      M ${iso.x} ${iso.y}
                      L ${iso.x + TILE_WIDTH / 2} ${iso.y + TILE_HEIGHT / 2}
                      L ${iso.x} ${iso.y + TILE_HEIGHT}
                      L ${iso.x - TILE_WIDTH / 2} ${iso.y + TILE_HEIGHT / 2}
                      Z
                    `}
                    fill={getLightingColor(color, 'top')}
                    stroke="rgba(0,0,0,0.2)"
                    strokeWidth="0.5"
                  />
                  <path
                    d={`
                      M ${iso.x} ${iso.y}
                      L ${iso.x + TILE_WIDTH / 2} ${iso.y + TILE_HEIGHT / 2}
                      L ${iso.x} ${iso.y + TILE_HEIGHT}
                      L ${iso.x - TILE_WIDTH / 2} ${iso.y + TILE_HEIGHT / 2}
                      Z
                    `}
                    fill={getAmbientLight()}
                    pointerEvents="none"
                  />
                </g>
              )
            }
            
            // 2. Затем рисуем стены (средний слой)
            if (cell.type === 'wall') {
              const isWallFront = isFrontWall(x, y)
              elements.push(
                <g key={`wall-${x}-${y}`}>
                  {renderWall(x, y, wallColor, wallItemData, isWallFront)}
                </g>
              )
            }
            
            // 3. В конце рисуем мебель (верхний слой)
            if (objectData && objectData.obj.x === x && objectData.obj.y === y) {
              elements.push(
                <g key={`furniture-${x}-${y}`}>
                  {renderFurniture(x, y, objectData.furniture, objectData.width, objectData.height)}
                </g>
              )
            }
            
            return elements.length > 0 ? <g key={`cell-${x}-${y}`}>{elements}</g> : null
          })
        )}
      </svg>
    </div>
  )
}
