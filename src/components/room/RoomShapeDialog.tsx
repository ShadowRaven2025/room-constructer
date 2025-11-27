/**
 * Диалог выбора формы комнаты
 */

import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { useState } from "react"

export type RoomShape = 'rectangle' | 'square' | 'l-shape' | 'custom'

interface RoomShapeDialogProps {
  open: boolean
  onClose: () => void
  onSelect: (shape: RoomShape, floorType: string, width: number, height: number, wallHeight: number, addWalls: boolean) => void
  floorTypes: Array<{ id: string; name: string; color: string }>
}

const ROOM_SHAPES = [
  { id: 'rectangle' as RoomShape, name: 'Прямоугольная', icon: '▭', width: 15, height: 10 },
  { id: 'square' as RoomShape, name: 'Квадратная', icon: '▢', width: 12, height: 12 },
  { id: 'l-shape' as RoomShape, name: 'Г-образная', icon: '⌐', width: 15, height: 15 },
  { id: 'custom' as RoomShape, name: 'Пустая', icon: '○', width: 0, height: 0 }
]

export function RoomShapeDialog({ open, onClose, onSelect, floorTypes }: RoomShapeDialogProps) {
  const [selectedShape, setSelectedShape] = useState<RoomShape>('rectangle')
  const [selectedFloor, setSelectedFloor] = useState(floorTypes[0]?.id || 'wood')
  const [wallHeight, setWallHeight] = useState(3)
  const [addWalls, setAddWalls] = useState(true)

  const handleCreate = () => {
    const shape = ROOM_SHAPES.find(s => s.id === selectedShape)
    if (shape) {
      onSelect(selectedShape, selectedFloor, shape.width, shape.height, wallHeight, addWalls)
      onClose()
    }
  }

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent style={{ maxWidth: '32rem' }}>
        <DialogHeader>
          <DialogTitle>Создать новую комнату</DialogTitle>
        </DialogHeader>
        
        <div className="space-y-6">
          <div>
            <h3 className="text-sm font-semibold mb-3">Форма комнаты</h3>
            <div className="grid grid-cols-2 gap-3">
              {ROOM_SHAPES.map((shape) => (
                <button
                  key={shape.id}
                  onClick={() => setSelectedShape(shape.id)}
                  style={{
                    padding: '1rem',
                    borderRadius: '0.5rem',
                    border: selectedShape === shape.id 
                      ? '2px solid var(--primary)' 
                      : '1px solid var(--border)',
                    background: selectedShape === shape.id 
                      ? 'var(--primary)' 
                      : 'var(--card)',
                    color: selectedShape === shape.id 
                      ? 'var(--primary-foreground)' 
                      : 'var(--foreground)',
                    cursor: 'pointer',
                    transition: 'all 0.2s',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: '0.5rem'
                  }}
                >
                  <div style={{ fontSize: '2rem' }}>{shape.icon}</div>
                  <div style={{ fontSize: '0.875rem', fontWeight: 500 }}>{shape.name}</div>
                  {shape.width > 0 && (
                    <div style={{ fontSize: '0.75rem', opacity: 0.7 }}>
                      {shape.width}×{shape.height}
                    </div>
                  )}
                </button>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold mb-3">Стены</h3>
            <div className="space-y-3">
              <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer' }}>
                <input
                  type="checkbox"
                  checked={addWalls}
                  onChange={(e) => setAddWalls(e.target.checked)}
                  style={{ width: '1rem', height: '1rem', cursor: 'pointer' }}
                />
                <span style={{ fontSize: '0.875rem' }}>Добавить стены по периметру</span>
              </label>
              
              {addWalls && (
                <div>
                  <label style={{ fontSize: '0.875rem', display: 'block', marginBottom: '0.5rem' }}>
                    Высота стен: {wallHeight} м
                  </label>
                  <input
                    type="range"
                    min="2"
                    max="5"
                    step="0.5"
                    value={wallHeight}
                    onChange={(e) => setWallHeight(parseFloat(e.target.value))}
                    style={{ width: '100%', cursor: 'pointer' }}
                  />
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: 'var(--muted-foreground)', marginTop: '0.25rem' }}>
                    <span>2 м</span>
                    <span>5 м</span>
                  </div>
                </div>
              )}
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold mb-3">Тип пола</h3>
            <div className="grid grid-cols-2 gap-3">
              {floorTypes.map((floor) => (
                <button
                  key={floor.id}
                  onClick={() => setSelectedFloor(floor.id)}
                  style={{
                    padding: '0.75rem',
                    borderRadius: '0.5rem',
                    border: selectedFloor === floor.id 
                      ? '2px solid var(--primary)' 
                      : '1px solid var(--border)',
                    background: selectedFloor === floor.id 
                      ? 'var(--primary)' 
                      : 'var(--card)',
                    color: selectedFloor === floor.id 
                      ? 'var(--primary-foreground)' 
                      : 'var(--foreground)',
                    cursor: 'pointer',
                    transition: 'all 0.2s',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem'
                  }}
                >
                  <div 
                    style={{ 
                      width: '2rem', 
                      height: '2rem', 
                      borderRadius: '0.25rem',
                      background: floor.color,
                      border: '1px solid var(--border)'
                    }} 
                  />
                  <span style={{ fontSize: '0.875rem', fontWeight: 500 }}>{floor.name}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="flex gap-3 justify-end">
            <Button variant="outline" onClick={onClose}>
              Отмена
            </Button>
            <Button variant="primary" onClick={handleCreate}>
              Создать
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
