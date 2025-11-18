import { Button } from '@/components/ui/button'
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'

export default function SimpleGlassPage() {
  return (
    <div className="min-h-screen p-8" style={{
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
    }}>
      <div className="max-w-4xl mx-auto space-y-8">
        <h1 className="text-4xl font-bold text-white text-center mb-12">
          Glassmorphism Components
        </h1>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Enhanced Card</CardTitle>
              <CardDescription>
                Card with backdrop blur and smooth transitions
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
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
            <div className="flex flex-wrap gap-4">
              <Button variant="default">Default</Button>
              <Button variant="secondary">Secondary</Button>
              <Button variant="outline">Outline</Button>
              <Button variant="ghost">Ghost</Button>
              <Button variant="destructive">Destructive</Button>
            </div>
          </CardContent>
        </Card>

        {/* Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="text-center">
            <CardContent className="pt-6">
              <div className="text-4xl mb-4">✨</div>
              <h3 className="font-bold text-lg mb-2">Backdrop Blur</h3>
              <p className="text-sm text-muted-foreground">
                Advanced CSS backdrop-filter for smooth glass effect
              </p>
            </CardContent>
          </Card>

          <Card className="text-center">
            <CardContent className="pt-6">
              <div className="text-4xl mb-4">🎨</div>
              <h3 className="font-bold text-lg mb-2">Smooth Transitions</h3>
              <p className="text-sm text-muted-foreground">
                All components feature fluid animations
              </p>
            </CardContent>
          </Card>

          <Card className="text-center">
            <CardContent className="pt-6">
              <div className="text-4xl mb-4">🌙</div>
              <h3 className="font-bold text-lg mb-2">Dark Mode Ready</h3>
              <p className="text-sm text-muted-foreground">
                Optimized for both light and dark themes
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
