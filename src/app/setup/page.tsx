'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Home, ArrowRight } from 'lucide-react'
import { FloorRenderer } from '@/components/floor/FloorRenderer'

const FLOOR_TYPES = [
  { id: 'wood', name: 'Дерево', color: '#8B7355' },
  { id: 'tile', name: 'Плитка', color: '#D4C4B4' },
  { id: 'laminate', name: 'Ламинат', color: '#A68A5E' },
  { id: 'carpet', name: 'Ковер', color: '#8B4513' }
] as const

const ROOM_SHAPES = [
  { id: 'rectangle', name: 'Прямоугольная', icon: '▭', width: 15, height: 10 },
  { id: 'square', name: 'Квадратная', icon: '▢', width: 12, height: 12 },
  { id: 'l-shape', name: 'Г-образная', icon: '⌐', width: 15, height: 15 },
  { id: 'custom', name: 'Пустая', icon: '○', width: 0, height: 0 }
] as const

export default function SetupPage() {
  const router = useRouter()
  const [gridSize, setGridSize] = useState({ width: 20, height: 20 })
  const [selectedShape, setSelectedShape] = useState<'rectangle' | 'square' | 'l-shape' | 'custom'>('rectangle')
  const [selectedFloor, setSelectedFloor] = useState('wood')
  const [projectName, setProjectName] = useState('Моя комната')
  const [wallHeight, setWallHeight] = useState(3)
  const [addWalls, setAddWalls] = useState(true)

  const handleStart = () => {
    const params = new URLSearchParams({
      shape: selectedShape,
      floor: selectedFloor,
      width: gridSize.width.toString(),
      height: gridSize.height.toString(),
      name: projectName,
      wallHeight: wallHeight.toString(),
      addWalls: addWalls.toString()
    })
    router.push(`/editor?${params.toString()}`)
  }

  return (
    <div style={{ minHeight: '100vh', background: 'var(--background)' }}>
      {/* Header */}
      <header className="glass-light" style={{
        borderBottom: '1px solid var(--border)',
        padding: '0.75rem 1rem'
      }}>
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <Home style={{ width: '1.5rem', height: '1.5rem', color: 'var(--primary)' }} />
            <span className="font-semibold">Room Constructor</span>
          </Link>
        </div>
      </header>

      {/* Main Content */}
      <main className="container max-w-4xl" style={{ padding: '2rem 1rem' }}>
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold mb-2">Настройка проекта</h1>
          <p className="text-muted">Настройте параметры вашей комнаты перед началом работы</p>
        </div>

        <div className="space-y-6">
          {/* Название проекта */}
          <Card>
            <CardHeader>
              <CardTitle style={{ fontSize: '1.125rem' }}>Название проекта</CardTitle>
            </CardHeader>
            <CardContent>
              <div>
                <Label htmlFor="projectName">Название</Label>
                <Input
                  id="projectName"
                  value={projectName}
                  onChange={(e) => setProjectName(e.target.value)}
                  placeholder="Введите название проекта"
                  style={{ marginTop: '0.5rem' }}
                />
              </div>
            </CardContent>
          </Card>

          {/* Размер сетки */}
          <Card>
            <CardHeader>
              <CardTitle style={{ fontSize: '1.125rem' }}>Размер сетки</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="gridWidth">Ширина (клеток)</Label>
                  <Input
                    id="gridWidth"
                    type="number"
                    min="10"
                    max="30"
                    value={gridSize.width}
                    onChange={(e) => setGridSize({ ...gridSize, width: parseInt(e.target.value) || 20 })}
                    style={{ marginTop: '0.5rem' }}
                  />
                </div>
                <div>
                  <Label htmlFor="gridHeight">Высота (клеток)</Label>
                  <Input
                    id="gridHeight"
                    type="number"
                    min="10"
                    max="30"
                    value={gridSize.height}
                    onChange={(e) => setGridSize({ ...gridSize, height: parseInt(e.target.value) || 20 })}
                    style={{ marginTop: '0.5rem' }}
                  />
                </div>
              </div>
              <p className="text-sm text-muted" style={{ marginTop: '0.75rem' }}>
                Рекомендуемый размер: 20×20 клеток (1 клетка = 50 см)
              </p>
            </CardContent>
          </Card>

          {/* Форма комнаты */}
          <Card>
            <CardHeader>
              <CardTitle style={{ fontSize: '1.125rem' }}>Форма комнаты</CardTitle>
            </CardHeader>
            <CardContent>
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
            </CardContent>
          </Card>

          {/* Настройки стен */}
          <Card>
            <CardHeader>
              <CardTitle style={{ fontSize: '1.125rem' }}>Стены</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <label style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', cursor: 'pointer' }}>
                  <input
                    type="checkbox"
                    checked={addWalls}
                    onChange={(e) => setAddWalls(e.target.checked)}
                    style={{ width: '1.25rem', height: '1.25rem', cursor: 'pointer' }}
                  />
                  <span style={{ fontSize: '0.875rem', fontWeight: 500 }}>Добавить стены по периметру</span>
                </label>
                
                {addWalls && (
                  <div>
                    <label style={{ fontSize: '0.875rem', fontWeight: 500, display: 'block', marginBottom: '0.75rem' }}>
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
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: 'var(--muted-foreground)', marginTop: '0.5rem' }}>
                      <span>2 м (низкие)</span>
                      <span>3.5 м (стандарт)</span>
                      <span>5 м (высокие)</span>
                    </div>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Тип пола */}
          <Card>
            <CardHeader>
              <CardTitle style={{ fontSize: '1.125rem' }}>Тип пола</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-3">
                {FLOOR_TYPES.map((floor) => (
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
                      gap: '0.75rem'
                    }}
                  >
                    <div style={{
                      width: '3rem',
                      height: '3rem',
                      borderRadius: '0.25rem',
                      overflow: 'hidden',
                      border: '1px solid var(--border)',
                      position: 'relative',
                      flexShrink: 0
                    }}>
                      <FloorRenderer floorType={floor.id as any} size={48} />
                    </div>
                    <span style={{ fontSize: '0.875rem', fontWeight: 500 }}>{floor.name}</span>
                  </button>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Кнопки действий */}
          <div className="flex gap-3 justify-end">
            <Link href="/">
              <Button variant="outline">
                Отмена
              </Button>
            </Link>
            <Button variant="primary" onClick={handleStart}>
              Начать работу
              <ArrowRight style={{ width: '1rem', height: '1rem', marginLeft: '0.5rem' }} />
            </Button>
          </div>
        </div>
      </main>
    </div>
  )
}
