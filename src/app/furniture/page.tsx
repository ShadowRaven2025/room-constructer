'use client'

import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { Home, Sofa, Table, Bed, Archive } from 'lucide-react'

const furnitureCategories = [
  {
    id: 'soft-furniture',
    name: 'Мягкая мебель',
    icon: '🛋️',
    items: ['Диван', 'Кресло', 'Пуфик', 'Шезлонг']
  },
  {
    id: 'tables',
    name: 'Столы',
    icon: '🪑',
    items: ['Обеденный стол', 'Журнальный столик', 'Рабочий стол', 'Консоль']
  },
  {
    id: 'storage',
    name: 'Хранение',
    icon: '🗄️',
    items: ['Шкаф', 'Комод', 'Книжная полка', 'Тумба']
  },
  {
    id: 'beds',
    name: 'Кровати',
    icon: '🛏️',
    items: ['Односпальная', 'Двуспальная', 'Queen', 'King']
  }
]

export default function FurniturePage() {
  return (
    <div className="min-h-screen gradient-blue" style={{
      background: 'linear-gradient(135deg, #667eea 0%, #4299e1 100%)'
    }}>
      {/* Header */}
      <header className="glass-light" style={{
        borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
        padding: '1rem'
      }}>
        <div className="container flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <Home style={{ width: '1.5rem', height: '1.5rem', color: 'white' }} />
            <span className="font-bold" style={{ color: 'white' }}>Room Constructor</span>
          </Link>
          <Link href="/editor">
            <Button variant="primary">
              Открыть редактор
            </Button>
          </Link>
        </div>
      </header>

      <main className="container max-w-6xl py-8">
        <div className="text-center space-y-4 mb-8 fade-in">
          <h1 className="text-4xl font-bold" style={{ color: 'white' }}>
            Каталог мебели
          </h1>
          <p className="text-lg" style={{ color: 'rgba(255, 255, 255, 0.9)' }}>
            78 моделей мебели в 7 категориях
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md-grid-cols-2 gap-6 mb-8">
          {furnitureCategories.map((category) => (
            <Card key={category.id}>
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div style={{
                    fontSize: '2.5rem',
                    width: '3.5rem',
                    height: '3.5rem',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    borderRadius: '0.75rem',
                    background: 'var(--muted)'
                  }}>
                    {category.icon}
                  </div>
                  <div>
                    <CardTitle>{category.name}</CardTitle>
                    <CardDescription>
                      {category.items.length} моделей
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-2">
                  {category.items.map((item, idx) => (
                    <div
                      key={idx}
                      className="glass-light rounded p-3 text-sm"
                      style={{ textAlign: 'center' }}
                    >
                      {item}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Features */}
        <div className="grid grid-cols-1 md-grid-cols-3 gap-6">
          <Card className="text-center">
            <CardContent className="py-6">
              <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🎨</div>
              <h3 className="font-bold text-lg mb-2">Изометрический рендеринг</h3>
              <p className="text-sm text-muted">
                2D и 3D виды для каждой модели
              </p>
            </CardContent>
          </Card>

          <Card className="text-center">
            <CardContent className="py-6">
              <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>⚡</div>
              <h3 className="font-bold text-lg mb-2">Кэширование спрайтов</h3>
              <p className="text-sm text-muted">
                LRU кэш для быстрой загрузки
              </p>
            </CardContent>
          </Card>

          <Card className="text-center">
            <CardContent className="py-6">
              <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🎯</div>
              <h3 className="font-bold text-lg mb-2">Размеры и вращение</h3>
              <p className="text-sm text-muted">
                Множество размеров и поворот на 90°
              </p>
            </CardContent>
          </Card>
        </div>

        {/* CTA */}
        <div className="mt-8 text-center">
          <Card>
            <CardContent className="py-8">
              <h2 className="text-2xl font-bold mb-4">
                Готовы создать свою комнату?
              </h2>
              <p className="text-muted mb-6">
                Используйте редактор для размещения мебели и создания планировки
              </p>
              <Link href="/editor">
                <Button variant="primary" size="lg">
                  Открыть редактор
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  )
}
