/**
 * Улучшенный 3D изометрический рендерер с освещением
 */

'use client'

import { useRoomStore } from "@/store/room-store"
import { furnitureItems } from "@/data/furniture-items"
import { wallItems } from "@/data/wall-items"
import { useState } from "react"
import { Sun, Moon } from "lucide-react"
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

  // Конвертация координат в изометрические
  const toIso = (x: number, y: number, z: number = 0) => {
    return {
      x: (x - y) * (TILE_WIDTH / 2) + offsetX,
      y: (x + y) * (TILE_HEIGHT / 2) - z + offsetY
    }
  }

  // Определить границы комнаты для выявления передних стен
  const getRoomBounds = () => {
    let minX = 20, minY = 20, maxX = 0, maxY = 0
    
    for (let cy = 0; cy < 20; cy++) {
      for (let cx = 0; cx < 20; cx++) {
        const wallCell = roomData.wallGrid[cy][cx]
        if (wallCell.hasWall) {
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

  // Рисовать красивую модель мебели с улучшенными деталями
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
    
    if (furniture.category === 'sofa') {
      furnitureDepth = TILE_DEPTH * 3.5
      hasCushion = true
    } else if (furniture.category === 'table') {
      furnitureDepth = TILE_DEPTH * 3
      hasLegs = true
    } else if (furniture.category === 'bed') {
      furnitureDepth = TILE_DEPTH * 2.5
      hasCushion = true
    } else if (furniture.category === 'storage') {
      furnitureDepth = TILE_DEPTH * 6
      hasDrawers = true
    } else if (furniture.category === 'rug') {
      furnitureDepth = TILE_DEPTH * 0.3
    }
    
    return (
      <g>
        {/* Мягкая тень с градиентом */}
        <defs>
          <radialGradient id={`shadow-${x}-${y}`}>
            <stop offset="0%" stopColor="rgba(0,0,0,0.4)" />
            <stop offset="70%" stopColor="rgba(0,0,0,0.2)" />
            <stop offset="100%" stopColor="rgba(0,0,0,0)" />
          </radialGradient>
        </defs>
        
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
        
        {/* Левая грань с улучшенными деталями */}
        <path
          d={`
            M ${isoOrigin.x - furnitureWidth / 2} ${isoOrigin.y + furnitureHeight / 2}
            L ${isoOrigin.x} ${isoOrigin.y + furnitureHeight}
            L ${isoOrigin.x} ${isoOrigin.y + furnitureHeight + furnitureDepth}
            L ${isoOrigin.x - furnitureWidth / 2} ${isoOrigin.y + furnitureHeight / 2 + furnitureDepth}
            Z
          `}
          fill={getLightingColor(furnitureColor, 'left')}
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
        
        {/* Правая грань с улучшенными деталями */}
        <path
          d={`
            M ${isoOrigin.x} ${isoOrigin.y + furnitureHeight}
            L ${isoOrigin.x + furnitureWidth / 2} ${isoOrigin.y + furnitureHeight / 2}
            L ${isoOrigin.x + furnitureWidth / 2} ${isoOrigin.y + furnitureHeight / 2 + furnitureDepth}
            L ${isoOrigin.x} ${isoOrigin.y + furnitureHeight + furnitureDepth}
            Z
          `}
          fill={getLightingColor(furnitureColor, 'right')}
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
        
        {/* Верхняя грань с улучшенной текстурой */}
        <path
          d={`
            M ${isoOrigin.x} ${isoOrigin.y}
            L ${isoOrigin.x + furnitureWidth / 2} ${isoOrigin.y + furnitureHeight / 2}
            L ${isoOrigin.x} ${isoOrigin.y + furnitureHeight}
            L ${isoOrigin.x - furnitureWidth / 2} ${isoOrigin.y + furnitureHeight / 2}
            Z
          `}
          fill={getLightingColor(furnitureColor, 'top')}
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
          stroke="rgba(0,0,0,0.15)"
          strokeWidth="0.5"
        />
        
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
        
        {/* Иконка с фоном */}
        <g>
          {/* Круглый фон для иконки */}
          <circle
            cx={isoOrigin.x}
            cy={isoOrigin.y + furnitureHeight / 2}
            r={Math.min(furnitureWidth, furnitureHeight) / 3}
            fill="rgba(255,255,255,0.15)"
            stroke="rgba(0,0,0,0.2)"
            strokeWidth="1"
          />
          
          {/* Иконка */}
          <text
            x={isoOrigin.x}
            y={isoOrigin.y + furnitureHeight / 2}
            textAnchor="middle"
            dominantBaseline="middle"
            fontSize={Math.min(furnitureWidth, furnitureHeight) / 2.2}
            style={{ 
              userSelect: 'none',
              filter: timeOfDay === 'day' 
                ? 'drop-shadow(0 3px 6px rgba(0,0,0,0.5))' 
                : 'drop-shadow(0 3px 6px rgba(0,0,0,0.9))'
            }}
          >
            {furniture.icon}
          </text>
        </g>
        
        {/* Название мебели (опционально, для крупных объектов) */}
        {(furnitureWidth > 60 || furnitureHeight > 60) && (
          <text
            x={isoOrigin.x}
            y={isoOrigin.y + furnitureHeight / 2 + Math.min(furnitureWidth, furnitureHeight) / 2.5}
            textAnchor="middle"
            dominantBaseline="middle"
            fontSize="8"
            fill="rgba(0,0,0,0.6)"
            style={{ 
              userSelect: 'none',
              fontWeight: 600,
              filter: 'drop-shadow(0 1px 2px rgba(255,255,255,0.5))'
            }}
          >
            {furniture.name}
          </text>
        )}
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
        {wallItemData && (
          <g opacity={isFront ? 0.4 : 1}>
            {/* Фон для элемента с рамкой */}
            <rect
              x={iso.x - 18}
              y={wallBase - WALL_HEIGHT / 2 - 18}
              width="36"
              height="36"
              fill="rgba(255,255,255,0.08)"
              stroke={`rgba(0,0,0,${0.3 * strokeOpacity})`}
              strokeWidth="1"
              rx="4"
            />
            {/* Иконка элемента */}
            <text
              x={iso.x}
              y={wallBase - WALL_HEIGHT / 2}
              textAnchor="middle"
              dominantBaseline="middle"
              fontSize="28"
              style={{ 
                userSelect: 'none',
                filter: timeOfDay === 'day' 
                  ? 'drop-shadow(0 2px 4px rgba(0,0,0,0.5))' 
                  : 'drop-shadow(0 2px 4px rgba(0,0,0,0.9))'
              }}
            >
              {wallItemData.icon}
            </text>
          </g>
        )}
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

      <svg 
        width={canvasWidth} 
        height={canvasHeight}
        style={{ 
          borderRadius: '0.5rem',
          display: 'block'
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
            const wallCell = roomData.wallGrid[y][x]
            const iso = toIso(x, y, 0)
            const color = getCellColor(cell)
            const wallColor = getWallColor()
            const objectData = getObjectAtCell(x, y)
            const wallItem = roomData.wallItems.find(item => item.x === x && item.y === y)
            const wallItemData = wallItem ? wallItems.find(w => w.id === wallItem.objectId) : null
            
            const elements = []
            
            // 1. Сначала рисуем пол (самый нижний слой)
            if (cell.type !== 'empty') {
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
            if (wallCell.hasWall) {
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
