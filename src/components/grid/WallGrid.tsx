/**
 * Редактор стен - показывает 4 стены комнаты отдельно
 * Позволяет размещать элементы на каждой стене
 */

'use client'

import { useRoomStore } from "@/store/room-store"
import { wallItems, type WallItem } from "@/data/wall-items"
import { wallpaperItems, type WallpaperItem } from "@/data/wallpaper-items"
import { WallItemRenderer } from "@/components/wall/WallItemRenderer"
import { useState } from "react"

interface WallGridProps {
  selectedWallItem: WallItem | null
  selectedWallpaper: WallpaperItem | null
  onCellClick: (x: number, y: number) => void
  hoveredCell: {x: number, y: number} | null
  onMouseEnter: (x: number, y: number) => void
  onMouseLeave: () => void
  showError: {x: number, y: number} | null
}

type WallSide = 'top' | 'right' | 'bottom' | 'left'

export function WallGrid({
  selectedWallItem,
  selectedWallpaper,
  onCellClick,
  hoveredCell,
  onMouseEnter,
  onMouseLeave,
  showError
}: WallGridProps) {
  const { roomData } = useRoomStore()
  const [selectedWall, setSelectedWall] = useState<WallSide>('top')

  // Найти границы комнаты (где находятся стены)
  const getRoomBounds = () => {
    let minX = 20, minY = 20, maxX = 0, maxY = 0
    
    for (let y = 0; y < 20; y++) {
      for (let x = 0; x < 20; x++) {
        const cell = roomData.grid[y][x]
        if (cell.type === 'wall') {
          if (x < minX) minX = x
          if (x > maxX) maxX = x
          if (y < minY) minY = y
          if (y > maxY) maxY = y
        }
      }
    }
    
    return { minX, minY, maxX, maxY }
  }

  const bounds = getRoomBounds()
  
  // Получить клетки для выбранной стены
  const getWallCells = (side: WallSide) => {
    const cells: Array<{x: number, y: number}> = []
    
    switch (side) {
      case 'top':
        for (let x = bounds.minX; x <= bounds.maxX; x++) {
          if (roomData.grid[bounds.minY]?.[x]?.type === 'wall') {
            cells.push({x, y: bounds.minY})
          }
        }
        break
      case 'bottom':
        for (let x = bounds.minX; x <= bounds.maxX; x++) {
          if (roomData.grid[bounds.maxY]?.[x]?.type === 'wall') {
            cells.push({x, y: bounds.maxY})
          }
        }
        break
      case 'left':
        for (let y = bounds.minY; y <= bounds.maxY; y++) {
          if (roomData.grid[y]?.[bounds.minX]?.type === 'wall') {
            cells.push({x: bounds.minX, y})
          }
        }
        break
      case 'right':
        for (let y = bounds.minY; y <= bounds.maxY; y++) {
          if (roomData.grid[y]?.[bounds.maxX]?.type === 'wall') {
            cells.push({x: bounds.maxX, y})
          }
        }
        break
    }
    
    return cells
  }

  const currentWallCells = getWallCells(selectedWall)

  const getWallpaperPattern = (wallpaper: WallpaperItem) => {
    const baseColor = wallpaper.color
    
    switch (wallpaper.pattern) {
      case 'solid':
        return baseColor
      case 'stripes':
        return `repeating-linear-gradient(90deg, ${baseColor}, ${baseColor} 10px, ${adjustColor(baseColor, -20)} 10px, ${adjustColor(baseColor, -20)} 20px)`
      case 'dots':
        return `radial-gradient(circle, ${adjustColor(baseColor, -30)} 2px, ${baseColor} 2px)`
      case 'brick':
        return `
          linear-gradient(335deg, ${adjustColor(baseColor, -20)} 23px, transparent 23px),
          linear-gradient(155deg, ${adjustColor(baseColor, -20)} 23px, transparent 23px),
          linear-gradient(335deg, ${adjustColor(baseColor, -20)} 23px, transparent 23px),
          linear-gradient(155deg, ${adjustColor(baseColor, -20)} 23px, transparent 23px),
          ${baseColor}
        `
      case 'geometric':
        return `repeating-linear-gradient(45deg, ${baseColor}, ${baseColor} 10px, ${adjustColor(baseColor, -15)} 10px, ${adjustColor(baseColor, -15)} 20px)`
      case 'floral':
        return `radial-gradient(circle at 50% 50%, ${adjustColor(baseColor, 20)} 3px, ${baseColor} 3px)`
      default:
        return baseColor
    }
  }

  const adjustColor = (color: string, amount: number) => {
    const hex = color.replace('#', '')
    const r = Math.max(0, Math.min(255, parseInt(hex.substring(0, 2), 16) + amount))
    const g = Math.max(0, Math.min(255, parseInt(hex.substring(2, 4), 16) + amount))
    const b = Math.max(0, Math.min(255, parseInt(hex.substring(4, 6), 16) + amount))
    return `#${r.toString(16).padStart(2, '0')}${g.toString(16).padStart(2, '0')}${b.toString(16).padStart(2, '0')}`
  }

  // Получить цвет рамки для элемента стены
  const getWallItemBorderColor = (category: string) => {
    switch (category) {
      case 'door':
        return '#8B4513' // Коричневый для дверей
      case 'window':
        return '#4A90E2' // Синий для окон
      case 'decor':
        return '#9B59B6' // Фиолетовый для декора
      default:
        return '#64748b'
    }
  }

  // Получить фон для элемента стены
  const getWallItemBackground = (category: string) => {
    switch (category) {
      case 'door':
        return 'linear-gradient(135deg, rgba(139, 69, 19, 0.15), rgba(139, 69, 19, 0.05))'
      case 'window':
        return 'linear-gradient(135deg, rgba(74, 144, 226, 0.15), rgba(74, 144, 226, 0.05))'
      case 'decor':
        return 'linear-gradient(135deg, rgba(155, 89, 182, 0.15), rgba(155, 89, 182, 0.05))'
      default:
        return 'rgba(255, 255, 255, 0.1)'
    }
  }

  const wallNames = {
    top: 'Верхняя стена',
    right: 'Правая стена',
    bottom: 'Нижняя стена',
    left: 'Левая стена'
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      {/* Переключатель стен */}
      <div style={{
        display: 'flex',
        gap: '0.5rem',
        padding: '0.5rem',
        background: 'var(--card)',
        borderRadius: '0.5rem',
        border: '1px solid var(--border)'
      }}>
        {(['top', 'right', 'bottom', 'left'] as WallSide[]).map((side) => (
          <button
            key={side}
            onClick={() => setSelectedWall(side)}
            style={{
              flex: 1,
              padding: '0.5rem 1rem',
              borderRadius: '0.375rem',
              border: selectedWall === side ? '2px solid var(--primary)' : '1px solid var(--border)',
              background: selectedWall === side ? 'var(--primary)' : 'var(--card)',
              color: selectedWall === side ? 'var(--primary-foreground)' : 'var(--foreground)',
              cursor: 'pointer',
              transition: 'all 0.2s',
              fontSize: '0.875rem',
              fontWeight: 600
            }}
          >
            {wallNames[side]}
          </button>
        ))}
      </div>

      {/* Информация о стене */}
      <div style={{
        padding: '0.75rem',
        background: 'var(--muted)',
        borderRadius: '0.5rem',
        fontSize: '0.875rem'
      }}>
        <div style={{ fontWeight: 600, marginBottom: '0.25rem' }}>
          {wallNames[selectedWall]}
        </div>
        <div style={{ color: 'var(--muted-foreground)' }}>
          Длина: {currentWallCells.length} клеток
        </div>
      </div>

      {/* Сетка выбранной стены */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: `repeat(${Math.max(currentWallCells.length, 1)}, 40px)`,
        gap: '2px',
        background: 'var(--border)',
        padding: '1rem',
        borderRadius: '0.5rem',
        overflow: 'auto',
        maxWidth: '100%'
      }}>
        {currentWallCells.map((pos, index) => {
          const wallItem = roomData.wallItems.find(item => item.x === pos.x && item.y === pos.y)
          const wallItemData = wallItem ? wallItems.find(w => w.id === wallItem.objectId) : null
          const isHovered = hoveredCell?.x === pos.x && hoveredCell?.y === pos.y
          const hasError = showError?.x === pos.x && showError?.y === pos.y

          return (
            <div
              key={`${pos.x}-${pos.y}-${index}`}
              onClick={() => onCellClick(pos.x, pos.y)}
              onMouseEnter={() => onMouseEnter(pos.x, pos.y)}
              onMouseLeave={onMouseLeave}
              style={{
                width: '40px',
                height: '80px',
                background: selectedWallpaper 
                  ? getWallpaperPattern(selectedWallpaper) 
                  : '#64748b',
                cursor: 'pointer',
                transition: 'all 0.2s',
                opacity: isHovered ? 0.9 : 1,
                border: hasError 
                  ? '3px solid #ef4444' 
                  : (isHovered 
                      ? (wallItemData 
                          ? '3px solid #ef4444' 
                          : '3px solid #10b981')
                      : '2px solid var(--border)'),
                position: 'relative',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '0.75rem',
                boxShadow: wallItemData 
                  ? `inset 0 0 0 2px ${getWallItemBorderColor(wallItemData.category)}` 
                  : 'inset 0 0 0 1px rgba(0,0,0,0.2)',
                overflow: 'visible',
                borderRadius: '0.375rem'
              }}
            >
              {/* Номер позиции */}
              <div style={{
                position: 'absolute',
                top: '2px',
                left: '2px',
                fontSize: '0.625rem',
                color: 'rgba(255,255,255,0.6)',
                fontWeight: 600,
                background: 'rgba(0,0,0,0.3)',
                padding: '1px 4px',
                borderRadius: '2px'
              }}>
                {index + 1}
              </div>

              {/* Элемент стены с SVG рендерингом */}
              {wallItemData && (
                <div style={{
                  position: 'absolute',
                  width: '100%',
                  height: '100%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  zIndex: 5,
                  transform: isHovered ? 'scale(1.05)' : 'scale(1)',
                  transition: 'transform 0.2s'
                }}>
                  {/* SVG рендер элемента */}
                  <div style={{
                    position: 'relative',
                    width: '36px',
                    height: '72px',
                    filter: 'drop-shadow(0 2px 6px rgba(0,0,0,0.4))'
                  }}>
                    <WallItemRenderer 
                      itemId={wallItemData.id} 
                      width={36} 
                      height={72}
                      color={wallItemData.color}
                    />
                  </div>
                  
                  {/* Индикатор категории */}
                  <div style={{
                    position: 'absolute',
                    bottom: '2px',
                    right: '2px',
                    width: '8px',
                    height: '8px',
                    borderRadius: '50%',
                    background: getWallItemBorderColor(wallItemData.category),
                    border: '2px solid white',
                    boxShadow: '0 2px 4px rgba(0,0,0,0.4)',
                    zIndex: 3
                  }} />
                </div>
              )}
              
              {/* Подсказка при наведении */}
              {isHovered && (
                <div style={{
                  position: 'absolute',
                  bottom: '100%',
                  left: '50%',
                  transform: 'translateX(-50%)',
                  marginBottom: '4px',
                  padding: '4px 8px',
                  background: wallItemData ? 'rgba(239, 68, 68, 0.95)' : 'rgba(16, 185, 129, 0.95)',
                  color: 'white',
                  fontSize: '10px',
                  borderRadius: '4px',
                  whiteSpace: 'nowrap',
                  zIndex: 100,
                  pointerEvents: 'none',
                  boxShadow: '0 2px 8px rgba(0,0,0,0.3)',
                  fontWeight: 600
                }}>
                  {wallItemData ? `🗑️ Удалить: ${wallItemData.name}` : (selectedWallItem ? `➕ Добавить: ${selectedWallItem.name}` : '🧱 Стена')}
                  <div style={{
                    position: 'absolute',
                    top: '100%',
                    left: '50%',
                    transform: 'translateX(-50%)',
                    width: 0,
                    height: 0,
                    borderLeft: '4px solid transparent',
                    borderRight: '4px solid transparent',
                    borderTop: wallItemData ? '4px solid rgba(239, 68, 68, 0.95)' : '4px solid rgba(16, 185, 129, 0.95)'
                  }} />
                </div>
              )}
              
              {/* Ошибка */}
              {hasError && (
                <span style={{ 
                  fontSize: '1.2rem',
                  position: 'absolute',
                  animation: 'shake 0.5s',
                  zIndex: 10,
                  filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.5))'
                }}>
                  ❌
                </span>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
