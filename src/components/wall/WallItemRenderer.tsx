/**
 * Рендерер SVG элементов для стен (двери, окна, декор)
 */

interface WallItemRendererProps {
  itemId: string
  width?: number
  height?: number
  color?: string
}

export function WallItemRenderer({ itemId, width = 40, height = 80, color }: WallItemRendererProps) {
  // Двери
  if (itemId.startsWith('door-')) {
    return (
      <svg width={width} height={height} viewBox="0 0 40 80" style={{ display: 'block' }}>
        {/* Дверная коробка */}
        <rect x="2" y="2" width="36" height="76" fill={color || '#8B7355'} stroke="#5D4E37" strokeWidth="2" rx="2" />
        
        {/* Панели двери */}
        <rect x="6" y="6" width="28" height="32" fill="#A0826D" stroke="#5D4E37" strokeWidth="1" rx="1" />
        <rect x="6" y="42" width="28" height="32" fill="#A0826D" stroke="#5D4E37" strokeWidth="1" rx="1" />
        
        {/* Ручка */}
        <circle cx="30" cy="40" r="3" fill="#FFD700" stroke="#B8860B" strokeWidth="1" />
        <ellipse cx="30" cy="40" rx="2" ry="1.5" fill="#FFA500" />
        
        {/* Петли */}
        <rect x="8" y="12" width="3" height="6" fill="#696969" rx="1" />
        <rect x="8" y="62" width="3" height="6" fill="#696969" rx="1" />
      </svg>
    )
  }

  // Окна
  if (itemId.startsWith('window-')) {
    const isPanoramic = itemId === 'window-panoramic'
    const isLarge = itemId === 'window-large'
    
    return (
      <svg width={width} height={height} viewBox="0 0 40 80" style={{ display: 'block' }}>
        {/* Рама окна */}
        <rect x="2" y="20" width="36" height="40" fill="#FFFFFF" stroke="#8B7355" strokeWidth="3" rx="2" />
        
        {/* Стекло с градиентом */}
        <defs>
          <linearGradient id={`glass-${itemId}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style={{ stopColor: '#E0F7FF', stopOpacity: 0.8 }} />
            <stop offset="50%" style={{ stopColor: '#B0E0E6', stopOpacity: 0.6 }} />
            <stop offset="100%" style={{ stopColor: '#87CEEB', stopOpacity: 0.8 }} />
          </linearGradient>
          <radialGradient id={`shine-${itemId}`}>
            <stop offset="0%" style={{ stopColor: '#FFFFFF', stopOpacity: 0.6 }} />
            <stop offset="100%" style={{ stopColor: '#FFFFFF', stopOpacity: 0 }} />
          </radialGradient>
        </defs>
        
        <rect x="5" y="23" width="30" height="34" fill={`url(#glass-${itemId})`} />
        
        {/* Крестовина */}
        <line x1="20" y1="23" x2="20" y2="57" stroke="#8B7355" strokeWidth="2" />
        <line x1="5" y1="40" x2="35" y2="40" stroke="#8B7355" strokeWidth="2" />
        
        {/* Блики */}
        <ellipse cx="12" cy="30" rx="6" ry="8" fill={`url(#shine-${itemId})`} />
        <ellipse cx="28" cy="35" rx="4" ry="6" fill={`url(#shine-${itemId})`} />
        
        {/* Подоконник */}
        <rect x="0" y="58" width="40" height="4" fill="#A0826D" stroke="#5D4E37" strokeWidth="1" />
      </svg>
    )
  }

  // Картины
  if (itemId.startsWith('painting-')) {
    return (
      <svg width={width} height={height} viewBox="0 0 40 80" style={{ display: 'block' }}>
        {/* Рама */}
        <rect x="4" y="25" width="32" height="30" fill="#D4AF37" stroke="#B8860B" strokeWidth="3" rx="2" />
        
        {/* Внутренняя рама */}
        <rect x="7" y="28" width="26" height="24" fill="#8B4513" stroke="#654321" strokeWidth="1" />
        
        {/* "Картина" - абстрактный узор */}
        <rect x="9" y="30" width="22" height="20" fill="#F5DEB3" />
        <path d="M 9 35 Q 20 32 31 35" stroke="#8B7355" strokeWidth="2" fill="none" />
        <path d="M 9 42 Q 20 45 31 42" stroke="#A0826D" strokeWidth="2" fill="none" />
        <circle cx="15" cy="38" r="3" fill="#D2691E" />
        <circle cx="25" cy="40" r="2" fill="#CD853F" />
        
        {/* Крепление */}
        <line x1="20" y1="20" x2="20" y2="25" stroke="#696969" strokeWidth="2" />
        <circle cx="20" cy="20" r="2" fill="#696969" />
      </svg>
    )
  }

  // Зеркало
  if (itemId === 'mirror') {
    return (
      <svg width={width} height={height} viewBox="0 0 40 80" style={{ display: 'block' }}>
        {/* Рама зеркала */}
        <rect x="6" y="10" width="28" height="60" fill="#C0C0C0" stroke="#A9A9A9" strokeWidth="3" rx="3" />
        
        {/* Зеркальная поверхность */}
        <defs>
          <linearGradient id="mirror-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style={{ stopColor: '#F0F0F0', stopOpacity: 0.9 }} />
            <stop offset="50%" style={{ stopColor: '#E0E0E0', stopOpacity: 0.7 }} />
            <stop offset="100%" style={{ stopColor: '#D0D0D0', stopOpacity: 0.9 }} />
          </linearGradient>
        </defs>
        
        <rect x="9" y="13" width="22" height="54" fill="url(#mirror-gradient)" />
        
        {/* Блики на зеркале */}
        <ellipse cx="15" cy="25" rx="4" ry="8" fill="rgba(255,255,255,0.5)" />
        <ellipse cx="25" cy="45" rx="3" ry="6" fill="rgba(255,255,255,0.3)" />
        
        {/* Декоративные углы */}
        <circle cx="9" cy="13" r="2" fill="#FFD700" />
        <circle cx="31" cy="13" r="2" fill="#FFD700" />
        <circle cx="9" cy="67" r="2" fill="#FFD700" />
        <circle cx="31" cy="67" r="2" fill="#FFD700" />
      </svg>
    )
  }

  // Часы
  if (itemId === 'clock') {
    return (
      <svg width={width} height={height} viewBox="0 0 40 80" style={{ display: 'block' }}>
        {/* Корпус часов */}
        <circle cx="20" cy="40" r="16" fill="#8B4513" stroke="#654321" strokeWidth="2" />
        
        {/* Циферблат */}
        <circle cx="20" cy="40" r="13" fill="#F5DEB3" stroke="#8B7355" strokeWidth="1" />
        
        {/* Цифры (метки) */}
        <circle cx="20" cy="29" r="1.5" fill="#000000" />
        <circle cx="31" cy="40" r="1.5" fill="#000000" />
        <circle cx="20" cy="51" r="1.5" fill="#000000" />
        <circle cx="9" cy="40" r="1.5" fill="#000000" />
        
        {/* Стрелки */}
        <line x1="20" y1="40" x2="20" y2="32" stroke="#000000" strokeWidth="2" strokeLinecap="round" />
        <line x1="20" y1="40" x2="26" y2="40" stroke="#000000" strokeWidth="1.5" strokeLinecap="round" />
        
        {/* Центр */}
        <circle cx="20" cy="40" r="2" fill="#8B4513" />
      </svg>
    )
  }

  // Полка
  if (itemId === 'shelf') {
    return (
      <svg width={width} height={height} viewBox="0 0 40 80" style={{ display: 'block' }}>
        {/* Полка */}
        <rect x="2" y="35" width="36" height="6" fill="#8B7355" stroke="#5D4E37" strokeWidth="2" rx="1" />
        
        {/* Тень под полкой */}
        <rect x="2" y="41" width="36" height="2" fill="rgba(0,0,0,0.2)" />
        
        {/* Кронштейны */}
        <path d="M 8 35 L 8 30 L 10 30 L 10 35" fill="#696969" stroke="#505050" strokeWidth="1" />
        <path d="M 32 35 L 32 30 L 30 30 L 30 35" fill="#696969" stroke="#505050" strokeWidth="1" />
        
        {/* Декоративные элементы на полке */}
        <rect x="6" y="30" width="4" height="5" fill="#CD853F" stroke="#8B4513" strokeWidth="0.5" />
        <rect x="12" y="28" width="3" height="7" fill="#A0826D" stroke="#8B4513" strokeWidth="0.5" />
        <rect x="17" y="29" width="5" height="6" fill="#D2691E" stroke="#8B4513" strokeWidth="0.5" />
        <rect x="24" y="30" width="4" height="5" fill="#CD853F" stroke="#8B4513" strokeWidth="0.5" />
        <rect x="30" y="28" width="4" height="7" fill="#A0826D" stroke="#8B4513" strokeWidth="0.5" />
      </svg>
    )
  }

  // Fallback - простой прямоугольник
  return (
    <svg width={width} height={height} viewBox="0 0 40 80" style={{ display: 'block' }}>
      <rect x="5" y="20" width="30" height="40" fill={color || '#999999'} stroke="#666666" strokeWidth="2" rx="2" />
    </svg>
  )
}
