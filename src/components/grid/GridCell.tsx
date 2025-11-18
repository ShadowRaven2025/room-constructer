/**
 * Компонент клетки сетки с визуальными текстурами
 */

import { FloorRenderer } from '@/components/floor/FloorRenderer'
import { FurnitureRenderer } from '@/components/furniture/FurnitureRenderer'
import type { GridCell as GridCellType } from '@/types'
import type { FurnitureItem } from '@/data/furniture-items'

interface GridCellProps {
  cell: GridCellType
  x: number
  y: number
  furniture: FurnitureItem | null | undefined
  furnitureOriginX?: number
  furnitureOriginY?: number
  furnitureRotation?: 0 | 90 | 180 | 270
  isHovered: boolean
  borderStyle: string
  showError: boolean
  onClick: () => void
  onMouseDown: () => void
  onMouseEnter: () => void
  onMouseLeave: () => void
  onMouseUp: () => void
}

export function GridCell({
  cell,
  x,
  y,
  furniture,
  furnitureOriginX,
  furnitureOriginY,
  furnitureRotation,
  isHovered,
  borderStyle,
  showError,
  onClick,
  onMouseDown,
  onMouseEnter,
  onMouseLeave,
  onMouseUp
}: GridCellProps) {
  
  const getCellBackground = () => {
    if (furniture) return furniture.color
    if (cell.type === 'wall') return '#64748b'
    if (cell.type === 'empty') return 'transparent'
    return 'transparent'
  }

  return (
    <div
      onClick={onClick}
      onMouseDown={onMouseDown}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      onMouseUp={onMouseUp}
      style={{
        width: '28px',
        height: '28px',
        background: getCellBackground(),
        cursor: 'pointer',
        transition: 'all 0.2s',
        opacity: isHovered ? 0.8 : 1,
        border: borderStyle,
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: '0.75rem',
        boxShadow: furniture ? 'inset 0 0 0 1px rgba(0,0,0,0.3)' : 'none',
        overflow: 'hidden'
      }}
    >
      {/* Текстура пола */}
      {!furniture && cell.type === 'floor' && cell.floorType && (
        <FloorRenderer floorType={cell.floorType} size={28} />
      )}
      
      {/* Текстура ковра */}
      {!furniture && cell.type === 'carpet' && (
        <FloorRenderer floorType="carpet" size={28} />
      )}
      
      {/* Рисунок мебели */}
      {furniture && furnitureOriginX !== undefined && furnitureOriginY !== undefined && furnitureRotation !== undefined && (
        <FurnitureRenderer
          furniture={furniture}
          cellX={x}
          cellY={y}
          originX={furnitureOriginX}
          originY={furnitureOriginY}
          rotation={furnitureRotation}
          cellSize={28}
        />
      )}
      
      {/* Ошибка */}
      {showError && (
        <span style={{ 
          fontSize: '1rem',
          position: 'absolute',
          animation: 'shake 0.5s',
          zIndex: 10
        }}>
          ❌
        </span>
      )}
    </div>
  )
}
