/**
 * Рендерер мебели на сетке - рисует мебель на всех занимаемых клетках
 */

import { type FurnitureItem } from "@/data/furniture-items"

interface FurnitureRendererProps {
  furniture: FurnitureItem
  cellX: number
  cellY: number
  originX: number
  originY: number
  rotation: 0 | 90 | 180 | 270
  cellSize: number
}

export function FurnitureRenderer({
  furniture,
  cellX,
  cellY,
  originX,
  originY,
  rotation,
  cellSize
}: FurnitureRendererProps) {
  // Вычисляем размеры с учетом поворота
  const width = rotation === 90 || rotation === 270 ? furniture.height : furniture.width
  const height = rotation === 90 || rotation === 270 ? furniture.width : furniture.height
  
  // Вычисляем относительную позицию клетки внутри мебели
  const relX = cellX - originX
  const relY = cellY - originY
  
  // Проверяем, что клетка внутри мебели
  if (relX < 0 || relX >= width || relY < 0 || relY >= height) {
    return null
  }
  
  // Вычисляем цвета
  const baseColor = furniture.color
  
  const hexToRgb = (hex: string) => {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex)
    return result ? {
      r: parseInt(result[1], 16),
      g: parseInt(result[2], 16),
      b: parseInt(result[3], 16)
    } : { r: 139, g: 115, b: 85 }
  }
  
  const rgb = hexToRgb(baseColor)
  const darkerColor = `rgb(${Math.floor(rgb.r * 0.7)}, ${Math.floor(rgb.g * 0.7)}, ${Math.floor(rgb.b * 0.7)})`
  const lighterColor = `rgb(${Math.floor(rgb.r + (255 - rgb.r) * 0.3)}, ${Math.floor(rgb.g + (255 - rgb.g) * 0.3)}, ${Math.floor(rgb.b + (255 - rgb.b) * 0.3)})`
  
  // Общий размер мебели в пикселях
  const totalWidth = width * cellSize
  const totalHeight = height * cellSize
  
  // Смещение для текущей клетки
  const offsetX = -relX * cellSize
  const offsetY = -relY * cellSize
  
  const renderFurniture = () => {
    switch (furniture.category) {
      case 'sofa':
        return (
          <svg 
            viewBox={`0 0 ${totalWidth} ${totalHeight}`} 
            style={{
              position: 'absolute',
              left: offsetX,
              top: offsetY,
              width: totalWidth,
              height: totalHeight
            }}
          >
            {/* Подлокотники */}
            <rect x="0" y={totalHeight * 0.3} width={totalWidth * 0.1} height={totalHeight * 0.6} fill={darkerColor} stroke="#000" strokeWidth="1"/>
            <rect x={totalWidth * 0.9} y={totalHeight * 0.3} width={totalWidth * 0.1} height={totalHeight * 0.6} fill={darkerColor} stroke="#000" strokeWidth="1"/>
            {/* Спинка */}
            <rect x={totalWidth * 0.1} y={totalHeight * 0.1} width={totalWidth * 0.8} height={totalHeight * 0.25} fill={baseColor} stroke="#000" strokeWidth="1"/>
            {/* Сиденье */}
            <rect x={totalWidth * 0.1} y={totalHeight * 0.35} width={totalWidth * 0.8} height={totalHeight * 0.4} fill={lighterColor} stroke="#000" strokeWidth="1"/>
            {/* Подушки */}
            {Array.from({ length: width }).map((_, i) => (
              <rect 
                key={i}
                x={totalWidth * 0.15 + (i * totalWidth * 0.7 / width)} 
                y={totalHeight * 0.4} 
                width={totalWidth * 0.6 / width} 
                height={totalHeight * 0.3} 
                fill={baseColor} 
                stroke="#000" 
                strokeWidth="0.5" 
                opacity="0.7"
              />
            ))}
          </svg>
        )
      
      case 'table':
        return (
          <svg 
            viewBox={`0 0 ${totalWidth} ${totalHeight}`}
            style={{
              position: 'absolute',
              left: offsetX,
              top: offsetY,
              width: totalWidth,
              height: totalHeight
            }}
          >
            {/* Столешница */}
            <rect x={totalWidth * 0.05} y={totalHeight * 0.3} width={totalWidth * 0.9} height={totalHeight * 0.15} fill={baseColor} stroke="#000" strokeWidth="1"/>
            <rect x={totalWidth * 0.05} y={totalHeight * 0.3} width={totalWidth * 0.9} height={totalHeight * 0.05} fill={lighterColor} opacity="0.5"/>
            {/* Ножки */}
            <rect x={totalWidth * 0.1} y={totalHeight * 0.45} width={totalWidth * 0.08} height={totalHeight * 0.5} fill={darkerColor} stroke="#000" strokeWidth="0.5"/>
            <rect x={totalWidth * 0.82} y={totalHeight * 0.45} width={totalWidth * 0.08} height={totalHeight * 0.5} fill={darkerColor} stroke="#000" strokeWidth="0.5"/>
            {height > 1 && (
              <>
                <rect x={totalWidth * 0.1} y={totalHeight * 0.1} width={totalWidth * 0.08} height={totalHeight * 0.35} fill={darkerColor} stroke="#000" strokeWidth="0.5"/>
                <rect x={totalWidth * 0.82} y={totalHeight * 0.1} width={totalWidth * 0.08} height={totalHeight * 0.35} fill={darkerColor} stroke="#000" strokeWidth="0.5"/>
              </>
            )}
          </svg>
        )
      
      case 'bed':
        return (
          <svg 
            viewBox={`0 0 ${totalWidth} ${totalHeight}`}
            style={{
              position: 'absolute',
              left: offsetX,
              top: offsetY,
              width: totalWidth,
              height: totalHeight
            }}
          >
            {/* Изголовье */}
            <rect x={totalWidth * 0.05} y={totalHeight * 0.05} width={totalWidth * 0.9} height={totalHeight * 0.2} fill={baseColor} stroke="#000" strokeWidth="1"/>
            <rect x={totalWidth * 0.05} y={totalHeight * 0.05} width={totalWidth * 0.9} height={totalHeight * 0.05} fill={lighterColor} opacity="0.5"/>
            {/* Матрас */}
            <rect x={totalWidth * 0.05} y={totalHeight * 0.25} width={totalWidth * 0.9} height={totalHeight * 0.65} fill={lighterColor} stroke="#000" strokeWidth="1"/>
            {/* Одеяло */}
            <rect x={totalWidth * 0.08} y={totalHeight * 0.35} width={totalWidth * 0.84} height={totalHeight * 0.5} fill={baseColor} stroke="#000" strokeWidth="0.5" opacity="0.6"/>
            {/* Подушки */}
            <rect x={totalWidth * 0.15} y={totalHeight * 0.15} width={totalWidth * 0.3} height={totalHeight * 0.12} fill={lighterColor} stroke="#000" strokeWidth="0.5"/>
            <rect x={totalWidth * 0.55} y={totalHeight * 0.15} width={totalWidth * 0.3} height={totalHeight * 0.12} fill={lighterColor} stroke="#000" strokeWidth="0.5"/>
          </svg>
        )
      
      case 'storage':
        return (
          <svg 
            viewBox={`0 0 ${totalWidth} ${totalHeight}`}
            style={{
              position: 'absolute',
              left: offsetX,
              top: offsetY,
              width: totalWidth,
              height: totalHeight
            }}
          >
            {/* Корпус */}
            <rect x={totalWidth * 0.05} y={totalHeight * 0.05} width={totalWidth * 0.9} height={totalHeight * 0.9} fill={baseColor} stroke="#000" strokeWidth="1"/>
            {/* Блики */}
            <rect x={totalWidth * 0.08} y={totalHeight * 0.08} width={totalWidth * 0.4} height={totalHeight * 0.84} fill={lighterColor} opacity="0.2"/>
            
            {furniture.id === 'wardrobe' && (
              <>
                {/* Двери */}
                <line x1={totalWidth * 0.5} y1={totalHeight * 0.05} x2={totalWidth * 0.5} y2={totalHeight * 0.95} stroke="#000" strokeWidth="1"/>
                {/* Ручки */}
                <circle cx={totalWidth * 0.35} cy={totalHeight * 0.5} r={totalWidth * 0.03} fill="#000"/>
                <circle cx={totalWidth * 0.65} cy={totalHeight * 0.5} r={totalWidth * 0.03} fill="#000"/>
              </>
            )}
            
            {furniture.id === 'dresser' && (
              <>
                {/* Ящики */}
                <line x1={totalWidth * 0.05} y1={totalHeight * 0.35} x2={totalWidth * 0.95} y2={totalHeight * 0.35} stroke="#000" strokeWidth="1"/>
                <line x1={totalWidth * 0.05} y1={totalHeight * 0.65} x2={totalWidth * 0.95} y2={totalHeight * 0.65} stroke="#000" strokeWidth="1"/>
                {/* Ручки */}
                <rect x={totalWidth * 0.45} y={totalHeight * 0.18} width={totalWidth * 0.1} height={totalHeight * 0.03} fill="#000"/>
                <rect x={totalWidth * 0.45} y={totalHeight * 0.48} width={totalWidth * 0.1} height={totalHeight * 0.03} fill="#000"/>
                <rect x={totalWidth * 0.45} y={totalHeight * 0.78} width={totalWidth * 0.1} height={totalHeight * 0.03} fill="#000"/>
              </>
            )}
            
            {furniture.id === 'bookshelf' && (
              <>
                {/* Полки */}
                <line x1={totalWidth * 0.05} y1={totalHeight * 0.35} x2={totalWidth * 0.95} y2={totalHeight * 0.35} stroke="#000" strokeWidth="1"/>
                <line x1={totalWidth * 0.05} y1={totalHeight * 0.65} x2={totalWidth * 0.95} y2={totalHeight * 0.65} stroke="#000" strokeWidth="1"/>
                {/* Книги */}
                {Array.from({ length: 5 }).map((_, i) => (
                  <rect 
                    key={i}
                    x={totalWidth * 0.1 + (i * totalWidth * 0.15)} 
                    y={totalHeight * 0.15} 
                    width={totalWidth * 0.12} 
                    height={totalHeight * 0.18} 
                    fill={i % 2 === 0 ? darkerColor : lighterColor}
                    stroke="#000"
                    strokeWidth="0.3"
                  />
                ))}
              </>
            )}
            
            {furniture.id === 'nightstand' && (
              <>
                {/* Ящик */}
                <rect x={totalWidth * 0.15} y={totalHeight * 0.4} width={totalWidth * 0.7} height={totalHeight * 0.3} fill={lighterColor} stroke="#000" strokeWidth="0.5"/>
                {/* Ручка */}
                <circle cx={totalWidth * 0.5} cy={totalHeight * 0.55} r={totalWidth * 0.04} fill="#000"/>
              </>
            )}
          </svg>
        )
      
      case 'rug':
        return (
          <svg 
            viewBox={`0 0 ${totalWidth} ${totalHeight}`}
            style={{
              position: 'absolute',
              left: offsetX,
              top: offsetY,
              width: totalWidth,
              height: totalHeight
            }}
          >
            <defs>
              {/* Градиент для объема */}
              <radialGradient id={`rugGradient-${furniture.id}`} cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor={lighterColor} stopOpacity="0.8"/>
                <stop offset="100%" stopColor={darkerColor} stopOpacity="1"/>
              </radialGradient>
              
              {/* Паттерн для текстуры */}
              <pattern id={`rugPattern-${furniture.id}`} x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
                <rect width="20" height="20" fill={baseColor}/>
                <circle cx="10" cy="10" r="2" fill={lighterColor} opacity="0.4"/>
              </pattern>
            </defs>
            
            {/* Тень ковра */}
            <rect 
              x={totalWidth * 0.03} 
              y={totalHeight * 0.03} 
              width={totalWidth * 0.94} 
              height={totalHeight * 0.94} 
              fill="#000" 
              opacity="0.15"
              rx={totalWidth * 0.02}
            />
            
            {/* Основа ковра */}
            <rect 
              x={totalWidth * 0.02} 
              y={totalHeight * 0.02} 
              width={totalWidth * 0.96} 
              height={totalHeight * 0.96} 
              fill={`url(#rugPattern-${furniture.id})`}
              stroke={darkerColor}
              strokeWidth="2"
              rx={totalWidth * 0.02}
            />
            
            {/* Бахрома по краям */}
            {Array.from({ length: Math.floor(width * 3) }).map((_, i) => (
              <line 
                key={`fringe-top-${i}`}
                x1={totalWidth * 0.05 + (i * totalWidth * 0.9 / (width * 3))} 
                y1={totalHeight * 0.02} 
                x2={totalWidth * 0.05 + (i * totalWidth * 0.9 / (width * 3))} 
                y2={totalHeight * 0.06} 
                stroke={darkerColor} 
                strokeWidth="1"
                opacity="0.6"
              />
            ))}
            {Array.from({ length: Math.floor(width * 3) }).map((_, i) => (
              <line 
                key={`fringe-bottom-${i}`}
                x1={totalWidth * 0.05 + (i * totalWidth * 0.9 / (width * 3))} 
                y1={totalHeight * 0.94} 
                x2={totalWidth * 0.05 + (i * totalWidth * 0.9 / (width * 3))} 
                y2={totalHeight * 0.98} 
                stroke={darkerColor} 
                strokeWidth="1"
                opacity="0.6"
              />
            ))}
            
            {/* Декоративная рамка */}
            <rect 
              x={totalWidth * 0.08} 
              y={totalHeight * 0.08} 
              width={totalWidth * 0.84} 
              height={totalHeight * 0.84} 
              fill="none"
              stroke={lighterColor}
              strokeWidth="1.5"
              strokeDasharray="4,4"
              opacity="0.5"
            />
            
            {/* Центральный узор */}
            <g opacity="0.6">
              {/* Ромбы */}
              {Array.from({ length: Math.max(1, Math.floor(width / 2)) }).map((_, x) =>
                Array.from({ length: Math.max(1, Math.floor(height / 2)) }).map((_, y) => (
                  <g key={`diamond-${x}-${y}`}>
                    <path
                      d={`M ${totalWidth * (0.2 + x * 0.3)},${totalHeight * (0.25 + y * 0.3)} 
                          L ${totalWidth * (0.25 + x * 0.3)},${totalHeight * (0.3 + y * 0.3)} 
                          L ${totalWidth * (0.2 + x * 0.3)},${totalHeight * (0.35 + y * 0.3)} 
                          L ${totalWidth * (0.15 + x * 0.3)},${totalHeight * (0.3 + y * 0.3)} Z`}
                      fill={lighterColor}
                      stroke={darkerColor}
                      strokeWidth="0.5"
                    />
                  </g>
                ))
              )}
            </g>
            
            {/* Угловые орнаменты */}
            <circle cx={totalWidth * 0.12} cy={totalHeight * 0.12} r={totalWidth * 0.03} fill={lighterColor} opacity="0.7"/>
            <circle cx={totalWidth * 0.88} cy={totalHeight * 0.12} r={totalWidth * 0.03} fill={lighterColor} opacity="0.7"/>
            <circle cx={totalWidth * 0.12} cy={totalHeight * 0.88} r={totalWidth * 0.03} fill={lighterColor} opacity="0.7"/>
            <circle cx={totalWidth * 0.88} cy={totalHeight * 0.88} r={totalWidth * 0.03} fill={lighterColor} opacity="0.7"/>
          </svg>
        )
      
      default:
        return (
          <svg 
            viewBox={`0 0 ${totalWidth} ${totalHeight}`}
            style={{
              position: 'absolute',
              left: offsetX,
              top: offsetY,
              width: totalWidth,
              height: totalHeight
            }}
          >
            <rect x={totalWidth * 0.1} y={totalHeight * 0.1} width={totalWidth * 0.8} height={totalHeight * 0.8} fill={baseColor} stroke="#000" strokeWidth="1"/>
          </svg>
        )
    }
  }
  
  return (
    <div style={{ 
      position: 'absolute', 
      inset: 0, 
      overflow: 'hidden',
      pointerEvents: 'none'
    }}>
      {renderFurniture()}
    </div>
  )
}
