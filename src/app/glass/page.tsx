import { Button } from '@/components/ui/button'
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'

export default function GlassPage() {
  return (
    <div className="min-h-screen p-8 gradient-purple">
      <div className="container max-w-6xl mx-auto space-y-8">
        <div className="text-center space-y-4 fade-in">
          <h1 className="text-4xl font-bold" style={{ color: 'white' }}>
            Glassmorphism Design System
          </h1>
          <p className="text-lg" style={{ color: 'rgba(255, 255, 255, 0.9)' }}>
            Pure CSS glassmorphism without Tailwind
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md-grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Enhanced Card</CardTitle>
              <CardDescription>
                Card with backdrop blur and smooth transitions
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted">
                This card has glassmorphism effects applied automatically.
                Hover over it to see the animation.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Interactive Form</CardTitle>
              <CardDescription>
                Try the enhanced input field
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <Input placeholder="Type something..." />
              <Button className="w-full">Submit</Button>
            </CardContent>
          </Card>
        </div>

        {/* Buttons Showcase */}
        <Card>
          <CardHeader>
            <CardTitle>Button Variants</CardTitle>
            <CardDescription>
              All buttons have smooth hover animations
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex gap-4" style={{ flexWrap: 'wrap' }}>
              <Button variant="primary">Primary</Button>
              <Button variant="secondary">Secondary</Button>
              <Button variant="outline">Outline</Button>
              <Button variant="ghost">Ghost</Button>
              <Button variant="destructive">Destructive</Button>
            </div>
          </CardContent>
        </Card>

        {/* Glass Variants */}
        <div className="grid grid-cols-1 md-grid-cols-3 gap-6">
          <div className="glass-light rounded-xl p-6">
            <div className="text-4xl mb-4">✨</div>
            <h3 className="font-bold text-lg mb-2">Light Glass</h3>
            <p className="text-sm text-muted">
              Subtle transparency with light backdrop blur
            </p>
          </div>

          <div className="glass-medium rounded-xl p-6">
            <div className="text-4xl mb-4">🎨</div>
            <h3 className="font-bold text-lg mb-2">Medium Glass</h3>
            <p className="text-sm text-muted">
              Balanced transparency with medium blur
            </p>
          </div>

          <div className="glass-heavy rounded-xl p-6">
            <div className="text-4xl mb-4">🌙</div>
            <h3 className="font-bold text-lg mb-2">Heavy Glass</h3>
            <p className="text-sm text-muted">
              Strong blur effect with minimal transparency
            </p>
          </div>
        </div>

        {/* Feature Cards */}
        <div className="grid grid-cols-1 md-grid-cols-3 gap-6">
          <Card className="text-center">
            <CardContent className="py-8">
              <div className="text-4xl mb-4">🚀</div>
              <h3 className="font-bold text-lg mb-2">No Tailwind</h3>
              <p className="text-sm text-muted">
                Pure CSS implementation without dependencies
              </p>
            </CardContent>
          </Card>

          <Card className="text-center">
            <CardContent className="py-8">
              <div className="text-4xl mb-4">⚡</div>
              <h3 className="font-bold text-lg mb-2">Lightweight</h3>
              <p className="text-sm text-muted">
                Minimal CSS for maximum performance
              </p>
            </CardContent>
          </Card>

          <Card className="text-center">
            <CardContent className="py-8">
              <div className="text-4xl mb-4">🎯</div>
              <h3 className="font-bold text-lg mb-2">Modern</h3>
              <p className="text-sm text-muted">
                Latest CSS features and best practices
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
