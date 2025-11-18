/**
 * Рендерер текстур пола
 */

interface FloorRendererProps {
  floorType: 'wood' | 'tile' | 'laminate' | 'carpet'
  size: number
}

export function FloorRenderer({ floorType, size }: FloorRendererProps) {
  const scale = size / 28
  const patternId = `${floorType}-${size}`
  
  const renderFloor = () => {
    switch (floorType) {
      case 'wood':
        return (
          <svg width={size} height={size} viewBox="0 0 28 28" style={{ display: 'block' }}>
            <defs>
              <pattern id={`wood-grain-${patternId}`} x="0" y="0" width="28" height="7" patternUnits="userSpaceOnUse">
                <rect width="28" height="7" fill="#8B7355"/>
                <line x1="0" y1="3.5" x2="28" y2="3.5" stroke="#7A6245" strokeWidth="0.5" opacity="0.3"/>
                <line x1="0" y1="0" x2="28" y2="0" stroke="#6A5235" strokeWidth="1"/>
              </pattern>
            </defs>
            <rect width="28" height="28" fill={`url(#wood-grain-${patternId})`}/>
            <rect width="28" height="28" fill="#8B7355" opacity="0.1"/>
          </svg>
        )
      
      case 'tile':
        return (
          <svg width={size} height={size} viewBox="0 0 28 28" style={{ display: 'block' }}>
            <rect width="28" height="28" fill="#D4C4B4"/>
            <rect x="1" y="1" width="26" height="26" fill="#E4D4C4"/>
            <line x1="0" y1="0" x2="28" y2="0" stroke="#B4A494" strokeWidth="1"/>
            <line x1="0" y1="0" x2="0" y2="28" stroke="#B4A494" strokeWidth="1"/>
            <line x1="28" y1="0" x2="28" y2="28" stroke="#C4B4A4" strokeWidth="0.5"/>
            <line x1="0" y1="28" x2="28" y2="28" stroke="#C4B4A4" strokeWidth="0.5"/>
          </svg>
        )
      
      case 'laminate':
        return (
          <svg width={size} height={size} viewBox="0 0 28 28" style={{ display: 'block' }}>
            <defs>
              <pattern id={`laminate-plank-${patternId}`} x="0" y="0" width="28" height="9.33" patternUnits="userSpaceOnUse">
                <rect width="28" height="9.33" fill="#A68A5E"/>
                <line x1="0" y1="0" x2="28" y2="0" stroke="#8A6E4E" strokeWidth="1"/>
                <line x1="0" y1="4.66" x2="28" y2="4.66" stroke="#9A7A5A" strokeWidth="0.3" opacity="0.5"/>
              </pattern>
            </defs>
            <rect width="28" height="28" fill={`url(#laminate-plank-${patternId})`}/>
            <rect width="28" height="28" fill="#A68A5E" opacity="0.05"/>
          </svg>
        )
      
      case 'carpet':
        return (
          <svg width={size} height={size} viewBox="0 0 28 28" style={{ display: 'block' }}>
            <defs>
              <pattern id={`carpet-texture-${patternId}`} x="0" y="0" width="4" height="4" patternUnits="userSpaceOnUse">
                <rect width="4" height="4" fill="#8B4513"/>
                <circle cx="2" cy="2" r="0.5" fill="#7A3503" opacity="0.5"/>
              </pattern>
            </defs>
            <rect width="28" height="28" fill={`url(#carpet-texture-${patternId})`}/>
            <rect width="28" height="28" fill="#8B4513" opacity="0.1"/>
          </svg>
        )
      
      default:
        return null
    }
  }

  return (
    <div style={{
      position: 'absolute',
      inset: 0,
      pointerEvents: 'none'
    }}>
      {renderFloor()}
    </div>
  )
}
