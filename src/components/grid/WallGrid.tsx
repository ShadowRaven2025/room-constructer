/**
 * Альтернативная сетка для редактирования стен
 * Показывает только стены и позволяет размещать на них элементы
 */

'use client'

import { useRoomStore } from "@/store/room-store"
import { wallItems, type WallItem } from "@/data/wall-items"
import { wallpaperItems, type WallpaperItem } from "@/data/wallpaper-items"

interface WallGridProps {
  selectedWallItem: WallItem | null
  selectedWallpaper: WallpaperItem | null
  onCellClick: (x: number, y: number) => void
  hoveredCell: {x: number, y: number} | null
  onMouseEnter: (x: number, y: number) => void
  onMouseLeave: () => void
  showError: {x: number, y: number} | null
}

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

  return (
    <div style={{
      display: 'grid',
      gridTemplateColumns: `repeat(20, 28px)`,
      gap: '1px',
      background: 'var(--border)',
      padding: '1px',
      borderRadius: '0.5rem',
      overflow: 'hidden'
    }}>
      {roomData.wallGrid.map((row, y) =>
        row.map((cell, x) => {
          const isWall = cell.hasWall
          const wallItem = roomData.wallItems.find(item => item.x === x && item.y === y)
          const wallItemData = wallItem ? wallItems.find(w => w.id === wallItem.objectId) : null
          const isHovered = hoveredCell?.x === x && hoveredCell?.y === y
          const hasError = showError?.x === x && showError?.y === y

          return (
            <div
              key={`${x}-${y}`}
              onClick={() => onCellClick(x, y)}
              onMouseEnter={() => onMouseEnter(x, y)}
              onMouseLeave={onMouseLeave}
              style={{
                width: '28px',
                height: '28px',
                background: isWall 
                  ? (selectedWallpaper 
                      ? getWallpaperPattern(selectedWallpaper) 
                      : '#64748b')
                  : 'transparent',
                cursor: isWall ? 'pointer' : 'not-allowed',
                transition: 'all 0.2s',
                opacity: isHovered && isWall ? 0.9 : 1,
                border: hasError 
                  ? '2px solid #ef4444' 
                  : (isHovered && isWall 
                      ? (wallItemData 
                          ? '2px solid #ef4444' // Красная рамка если элемент уже есть
                          : '2px solid #10b981') // Зеленая рамка если можно разместить
                      : 'none'),
                position: 'relative',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '0.75rem',
                boxShadow: isWall 
                  ? (wallItemData 
                      ? `inset 0 0 0 1px ${getWallItemBorderColor(wallItemData.category)}` 
                      : 'inset 0 0 0 1px rgba(0,0,0,0.2)')
                  : 'none',
                overflow: 'visible'
              }}
            >
              {/* Элемент стены с улучшенным отображением */}
              {wallItemData && isWall && (
                <div style={{
                  position: 'absolute',
                  width: '100%',
                  height: '100%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  zIndex: 5
                }}>
                  {/* Фон элемента */}
                  <div style={{
                    position: 'absolute',
                    width: '24px',
                    height: '24px',
                    background: getWallItemBackground(wallItemData.category),
                    borderRadius: '4px',
                    border: `2px solid ${getWallItemBorderColor(wallItemData.category)}`,
                    boxShadow: '0 2px 4px rgba(0,0,0,0.2)',
                    zIndex: 1
                  }} />
                  
                  {/* Иконка элемента */}
                  <span style={{ 
                    fontSize: '1.5rem',
                    position: 'relative',
                    zIndex: 2,
                    filter: 'drop-shadow(0 1px 3px rgba(0,0,0,0.4))',
                    transform: isHovered ? 'scale(1.1)' : 'scale(1)',
                    transition: 'transform 0.2s'
                  }}>
                    {wallItemData.icon}
                  </span>
                  
                  {/* Индикатор категории (маленькая точка) */}
                  <div style={{
                    position: 'absolute',
                    bottom: '-2px',
                    right: '-2px',
                    width: '6px',
                    height: '6px',
                    borderRadius: '50%',
                    background: getWallItemBorderColor(wallItemData.category),
                    border: '1px solid white',
                    boxShadow: '0 1px 2px rgba(0,0,0,0.3)',
                    zIndex: 3
                  }} />
                </div>
              )}
              
              {/* Подсказка при наведении */}
              {isWall && isHovered && (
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
        })
      )}
    </div>
  )
}
