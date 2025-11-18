import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card'

export default function HomePage() {
  return (
    <div className="min-h-screen gradient-purple">
      {/* Header */}
      <header style={{
        position: 'sticky',
        top: 0,
        zIndex: 50,
        width: '100%',
        borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
        background: 'rgba(255, 255, 255, 0.1)',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)'
      }}>
        <div className="container flex items-center justify-between" style={{ height: '4rem' }}>
          <div className="flex items-center gap-4">
            <div style={{
              width: '2.5rem',
              height: '2.5rem',
              borderRadius: '0.75rem',
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'white',
              fontWeight: 'bold',
              fontSize: '1.25rem'
            }}>
              R
            </div>
            <h1 className="text-xl font-bold" style={{ color: 'white' }}>
              Room Constructor
            </h1>
          </div>
          <nav className="flex items-center gap-4">
            <Link href="/setup" style={{ color: 'rgba(255, 255, 255, 0.9)', fontSize: '0.875rem', fontWeight: 500 }}>
              Создать проект
            </Link>
            <Link href="/furniture" style={{ color: 'rgba(255, 255, 255, 0.9)', fontSize: '0.875rem', fontWeight: 500 }}>
              Мебель
            </Link>
            <Link href="/glass" style={{ color: 'rgba(255, 255, 255, 0.9)', fontSize: '0.875rem', fontWeight: 500 }}>
              Glass Demo
            </Link>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <main>
        <section className="py-8" style={{ paddingTop: '4rem', paddingBottom: '4rem' }}>
          <div className="container max-w-4xl text-center space-y-6 fade-in">
            <div style={{
              display: 'inline-flex',
              alignItems: 'center',
              padding: '0.5rem 1rem',
              borderRadius: '0.75rem',
              background: 'rgba(255, 255, 255, 0.2)',
              backdropFilter: 'blur(10px)',
              color: 'white',
              fontSize: '0.875rem',
              fontWeight: 500
            }}>
              ✨ Glassmorphism Design System
            </div>
            
            <h1 style={{
              fontSize: 'clamp(2rem, 5vw, 3.5rem)',
              fontWeight: 'bold',
              color: 'white',
              lineHeight: 1.2
            }}>
              Создавайте комнаты мечты в 3D
            </h1>
            
            <p style={{
              fontSize: '1.125rem',
              color: 'rgba(255, 255, 255, 0.9)',
              maxWidth: '42rem',
              margin: '0 auto'
            }}>
              Профессиональное планирование комнат с продвинутой 3D визуализацией
              и современным glassmorphism дизайном
            </p>
            
            <div className="flex gap-4 justify-center" style={{ marginTop: '2rem' }}>
              <Link href="/setup">
                <Button variant="primary" size="lg">
                  Создать проект
                </Button>
              </Link>
              <Link href="/glass">
                <Button variant="outline" size="lg">
                  Посмотреть демо
                </Button>
              </Link>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-8">
          <div className="container max-w-6xl">
            <h2 className="text-2xl font-bold text-center mb-6" style={{ color: 'white' }}>
              Как это работает
            </h2>
            <div className="grid grid-cols-1 md-grid-cols-3 gap-6 mb-8">
              <Card className="text-center">
                <CardContent className="py-6">
                  <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>1️⃣</div>
                  <h3 className="font-bold text-lg mb-2">Создайте пол</h3>
                  <p className="text-sm text-muted">
                    Выберите тип пола и положите его на сетку
                  </p>
                </CardContent>
              </Card>

              <Card className="text-center">
                <CardContent className="py-6">
                  <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>2️⃣</div>
                  <h3 className="font-bold text-lg mb-2">Добавьте ковер</h3>
                  <p className="text-sm text-muted">
                    Положите ковер на пол (опционально)
                  </p>
                </CardContent>
              </Card>

              <Card className="text-center">
                <CardContent className="py-6">
                  <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>3️⃣</div>
                  <h3 className="font-bold text-lg mb-2">Разместите мебель</h3>
                  <p className="text-sm text-muted">
                    Выберите мебель и поставьте на пол/ковер
                  </p>
                </CardContent>
              </Card>
            </div>

            <div className="grid grid-cols-1 md-grid-cols-4 gap-6">
              <Card className="text-center">
                <CardContent className="py-6">
                  <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🛋️</div>
                  <h3 className="font-bold text-lg mb-2">17 моделей</h3>
                  <p className="text-sm text-muted">
                    Диваны, столы, кровати, шкафы
                  </p>
                </CardContent>
              </Card>

              <Card className="text-center">
                <CardContent className="py-6">
                  <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🪵</div>
                  <h3 className="font-bold text-lg mb-2">4 типа пола</h3>
                  <p className="text-sm text-muted">
                    Дерево, плитка, ламинат, ковер
                  </p>
                </CardContent>
              </Card>

              <Card className="text-center">
                <CardContent className="py-6">
                  <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>⚡</div>
                  <h3 className="font-bold text-lg mb-2">Быстрый</h3>
                  <p className="text-sm text-muted">
                    Без Tailwind, чистый CSS
                  </p>
                </CardContent>
              </Card>

              <Card className="text-center">
                <CardContent className="py-6">
                  <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🌙</div>
                  <h3 className="font-bold text-lg mb-2">Темная тема</h3>
                  <p className="text-sm text-muted">
                    Glassmorphism дизайн
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-8" style={{ paddingTop: '4rem', paddingBottom: '4rem' }}>
          <div className="container max-w-4xl text-center">
            <Card>
              <CardContent className="py-8">
                <h2 className="text-3xl font-bold mb-4">
                  Готовы начать?
                </h2>
                <p className="text-muted mb-6" style={{ fontSize: '1.125rem' }}>
                  Создайте свой проект и начните проектировать комнату
                </p>
                <Link href="/setup">
                  <Button variant="primary" size="lg">
                    Создать проект
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer style={{
        borderTop: '1px solid rgba(255, 255, 255, 0.1)',
        padding: '2rem 0',
        textAlign: 'center',
        color: 'rgba(255, 255, 255, 0.7)',
        fontSize: '0.875rem'
      }}>
        <div className="container">
          © 2025 Room Constructor. Glassmorphism Design System
        </div>
      </footer>
    </div>
  )
}
