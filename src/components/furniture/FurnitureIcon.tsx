/**
 * SVG иконки мебели - детальные рисунки
 */

interface FurnitureIconProps {
  type: string
  size?: number
  color?: string
}

export function FurnitureIcon({ type, size = 24, color = '#8B7355' }: FurnitureIconProps) {
  // Вычисляем цвета для теней и бликов
  const darkerColor = `color-mix(in srgb, ${color} 70%, black)`
  const lighterColor = `color-mix(in srgb, ${color} 90%, white)`
  
  const renderIcon = () => {
    switch (type) {
      // Диваны
      case 'sofa-small':
      case 'sofa-medium':
      case 'sofa-large':
        return (
          <svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
            {/* Подлокотники */}
            <rect x="2" y="12" width="3" height="14" fill={darkerColor} stroke="#000" strokeWidth="0.5"/>
            <rect x="27" y="12" width="3" height="14" fill={darkerColor} stroke="#000" strokeWidth="0.5"/>
            {/* Спинка */}
            <rect x="5" y="8" width="22" height="6" fill={color} stroke="#000" strokeWidth="0.5"/>
            {/* Сиденье */}
            <rect x="5" y="14" width="22" height="8" fill={lighterColor} stroke="#000" strokeWidth="0.5"/>
            {/* Подушки */}
            <rect x="7" y="15" width="6" height="6" fill={color} stroke="#000" strokeWidth="0.3" opacity="0.7"/>
            <rect x="14" y="15" width="6" height="6" fill={color} stroke="#000" strokeWidth="0.3" opacity="0.7"/>
            <rect x="21" y="15" width="6" height="6" fill={color} stroke="#000" strokeWidth="0.3" opacity="0.7"/>
            {/* Ножки */}
            <rect x="6" y="22" width="2" height="4" fill={darkerColor}/>
            <rect x="24" y="22" width="2" height="4" fill={darkerColor}/>
          </svg>
        )
      
      case 'armchair':
        return (
          <svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
            {/* Подлокотники */}
            <rect x="4" y="12" width="4" height="12" fill={darkerColor} stroke="#000" strokeWidth="0.5"/>
            <rect x="24" y="12" width="4" height="12" fill={darkerColor} stroke="#000" strokeWidth="0.5"/>
            {/* Спинка */}
            <rect x="8" y="8" width="16" height="6" fill={color} stroke="#000" strokeWidth="0.5"/>
            {/* Сиденье */}
            <rect x="8" y="14" width="16" height="8" fill={lighterColor} stroke="#000" strokeWidth="0.5"/>
            {/* Подушка */}
            <rect x="10" y="15" width="12" height="6" fill={color} stroke="#000" strokeWidth="0.3" opacity="0.7"/>
            {/* Ножки */}
            <rect x="9" y="22" width="2" height="4" fill={darkerColor}/>
            <rect x="21" y="22" width="2" height="4" fill={darkerColor}/>
          </svg>
        )

      // Столы
      case 'table-small':
      case 'table-coffee':
        return (
          <svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
            {/* Столешница */}
            <rect x="4" y="12" width="24" height="3" fill={color} stroke="#000" strokeWidth="0.5"/>
            <rect x="4" y="12" width="24" height="1" fill={lighterColor} opacity="0.5"/>
            {/* Ножки */}
            <rect x="6" y="15" width="2" height="12" fill={darkerColor} stroke="#000" strokeWidth="0.3"/>
            <rect x="24" y="15" width="2" height="12" fill={darkerColor} stroke="#000" strokeWidth="0.3"/>
          </svg>
        )

      case 'table-dining':
      case 'desk':
        return (
          <svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
            {/* Столешница */}
            <rect x="3" y="10" width="26" height="4" fill={color} stroke="#000" strokeWidth="0.5"/>
            <rect x="3" y="10" width="26" height="1.5" fill={lighterColor} opacity="0.5"/>
            {/* Ножки */}
            <rect x="5" y="14" width="2" height="14" fill={darkerColor} stroke="#000" strokeWidth="0.3"/>
            <rect x="25" y="14" width="2" height="14" fill={darkerColor} stroke="#000" strokeWidth="0.3"/>
            {/* Перекладина */}
            <rect x="5" y="24" width="22" height="1.5" fill={darkerColor} opacity="0.5"/>
          </svg>
        )

      // Кровати
      case 'bed-single':
      case 'bed-double':
      case 'bed-king':
        return (
          <svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
            {/* Изголовье */}
            <rect x="3" y="6" width="26" height="8" fill={color} stroke="#000" strokeWidth="0.5"/>
            <rect x="3" y="6" width="26" height="2" fill={lighterColor} opacity="0.5"/>
            {/* Матрас */}
            <rect x="3" y="14" width="26" height="10" fill={lighterColor} stroke="#000" strokeWidth="0.5"/>
            {/* Одеяло */}
            <rect x="4" y="16" width="24" height="7" fill={color} stroke="#000" strokeWidth="0.3" opacity="0.6"/>
            {/* Подушки */}
            <rect x="6" y="10" width="8" height="4" fill={lighterColor} stroke="#000" strokeWidth="0.3"/>
            <rect x="18" y="10" width="8" height="4" fill={lighterColor} stroke="#000" strokeWidth="0.3"/>
            {/* Ножки */}
            <rect x="4" y="24" width="2" height="5" fill={darkerColor}/>
            <rect x="26" y="24" width="2" height="5" fill={darkerColor}/>
          </svg>
        )

      // Хранение
      case 'wardrobe':
        return (
          <svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
            {/* Корпус */}
            <rect x="4" y="4" width="24" height="24" fill={color} stroke="#000" strokeWidth="0.5"/>
            {/* Двери */}
            <line x1="16" y1="4" x2="16" y2="28" stroke="#000" strokeWidth="0.5"/>
            {/* Ручки */}
            <circle cx="13" cy="16" r="1.2" fill="#000"/>
            <circle cx="19" cy="16" r="1.2" fill="#000"/>
            {/* Блики */}
            <rect x="5" y="5" width="10" height="22" fill={lighterColor} opacity="0.2"/>
          </svg>
        )

      case 'dresser':
        return (
          <svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
            {/* Корпус */}
            <rect x="4" y="8" width="24" height="18" fill={color} stroke="#000" strokeWidth="0.5"/>
            {/* Ящики */}
            <line x1="4" y1="14" x2="28" y2="14" stroke="#000" strokeWidth="0.5"/>
            <line x1="4" y1="20" x2="28" y2="20" stroke="#000" strokeWidth="0.5"/>
            {/* Ручки */}
            <rect x="14" y="10" width="4" height="1" fill="#000"/>
            <rect x="14" y="16" width="4" height="1" fill="#000"/>
            <rect x="14" y="22" width="4" height="1" fill="#000"/>
            {/* Блики */}
            <rect x="5" y="9" width="10" height="16" fill={lighterColor} opacity="0.2"/>
          </svg>
        )

      case 'bookshelf':
        return (
          <svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
            {/* Корпус */}
            <rect x="4" y="4" width="24" height="24" fill={color} stroke="#000" strokeWidth="0.5"/>
            {/* Полки */}
            <line x1="4" y1="11" x2="28" y2="11" stroke="#000" strokeWidth="0.5"/>
            <line x1="4" y1="18" x2="28" y2="18" stroke="#000" strokeWidth="0.5"/>
            {/* Книги */}
            <rect x="6" y="6" width="3" height="4" fill={darkerColor}/>
            <rect x="10" y="6" width="2" height="4" fill={lighterColor}/>
            <rect x="13" y="6" width="4" height="4" fill={darkerColor}/>
            <rect x="6" y="13" width="4" height="4" fill={lighterColor}/>
            <rect x="11" y="13" width="3" height="4" fill={darkerColor}/>
            <rect x="6" y="20" width="2" height="4" fill={darkerColor}/>
            <rect x="9" y="20" width="5" height="4" fill={lighterColor}/>
          </svg>
        )

      case 'nightstand':
        return (
          <svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
            {/* Корпус */}
            <rect x="8" y="10" width="16" height="16" fill={color} stroke="#000" strokeWidth="0.5"/>
            {/* Ящик */}
            <rect x="10" y="16" width="12" height="6" fill={lighterColor} stroke="#000" strokeWidth="0.4"/>
            {/* Ручка */}
            <circle cx="16" cy="19" r="1" fill="#000"/>
            {/* Блики */}
            <rect x="9" y="11" width="6" height="14" fill={lighterColor} opacity="0.2"/>
            {/* Ножки */}
            <rect x="9" y="26" width="2" height="3" fill={darkerColor}/>
            <rect x="21" y="26" width="2" height="3" fill={darkerColor}/>
          </svg>
        )

      default:
        return (
          <svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="6" y="6" width="20" height="20" fill={color} stroke="#000" strokeWidth="0.5"/>
            <rect x="7" y="7" width="9" height="18" fill={lighterColor} opacity="0.3"/>
          </svg>
        )
    }
  }

  return (
    <div style={{ width: size, height: size, display: 'inline-block' }}>
      {renderIcon()}
    </div>
  )
}
