'use client'

/**
 * Glassmorphism Demo Page
 * 
 * Demonstrates all glassmorphism components and styles.
 */

import { GlassCard } from '@/components/ui/glass-card'
import { GlassButton } from '@/components/ui/glass-button'
import { GlassPanel } from '@/components/ui/glass-panel'
import { Button } from '@/components/ui/button'
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'

export default function GlassDemoPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 dark:from-gray-900 dark:via-blue-900 dark:to-purple-900 p-8">
      {/* Background pattern */}
      <div className="fixed inset-0 grid-pattern opacity-30 pointer-events-none" />
      
      <div className="relative max-w-7xl mx-auto space-y-12">
        {/* Header */}
        <div className="text-center space-y-4">
          <h1 className="text-5xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Glassmorphism UI
          </h1>
          <p className="text-lg text-muted-foreground">
            Modern UI components with glass effect and backdrop blur
          </p>
        </div>

        {/* Glass Cards Section */}
        <section className="space-y-6">
          <h2 className="text-3xl font-bold">Glass Cards</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <GlassCard variant="light" hover>
              <h3 className="text-xl font-semibold mb-2">Light Glass</h3>
              <p className="text-muted-foreground">
                Subtle transparency with light backdrop blur. Perfect for overlays.
              </p>
            </GlassCard>

            <GlassCard variant="medium" hover glow>
              <h3 className="text-xl font-semibold mb-2">Medium Glass</h3>
              <p className="text-muted-foreground">
                Balanced transparency with medium blur. Great for cards and panels.
              </p>
            </GlassCard>

            <GlassCard variant="heavy" hover>
              <h3 className="text-xl font-semibold mb-2">Heavy Glass</h3>
              <p className="text-muted-foreground">
                Strong blur effect with minimal transparency. Ideal for modals.
              </p>
            </GlassCard>
          </div>
        </section>

        {/* Glass Buttons Section */}
        <section className="space-y-6">
          <h2 className="text-3xl font-bold">Glass Buttons</h2>
          <div className="flex flex-wrap gap-4">
            <GlassButton variant="default">Default Glass</GlassButton>
            <GlassButton variant="primary">Primary Glass</GlassButton>
            <GlassButton variant="secondary">Secondary Glass</GlassButton>
            <GlassButton variant="ghost">Ghost Glass</GlassButton>
            <GlassButton variant="outline">Outline Glass</GlassButton>
          </div>
        </section>

        {/* Standard Buttons with Glass Effect */}
        <section className="space-y-6">
          <h2 className="text-3xl font-bold">Enhanced Buttons</h2>
          <div className="flex flex-wrap gap-4">
            <Button variant="default">Default</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="outline">Outline</Button>
            <Button variant="ghost">Ghost</Button>
            <Button variant="glass">Glass Variant</Button>
          </div>
        </section>

        {/* Glass Panel Section */}
        <section className="space-y-6">
          <h2 className="text-3xl font-bold">Glass Panel</h2>
          <GlassPanel variant="medium" className="p-8">
            <h3 className="text-2xl font-semibold mb-4">Navigation Panel</h3>
            <nav className="space-y-2">
              <a href="#" className="block px-4 py-2 rounded-lg hover:bg-white/20 dark:hover:bg-white/10 transition-colors">
                Dashboard
              </a>
              <a href="#" className="block px-4 py-2 rounded-lg hover:bg-white/20 dark:hover:bg-white/10 transition-colors">
                Projects
              </a>
              <a href="#" className="block px-4 py-2 rounded-lg hover:bg-white/20 dark:hover:bg-white/10 transition-colors">
                Settings
              </a>
            </nav>
          </GlassPanel>
        </section>

        {/* Enhanced Cards */}
        <section className="space-y-6">
          <h2 className="text-3xl font-bold">Enhanced Cards</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Modern Card</CardTitle>
                <CardDescription>
                  Cards now have backdrop blur and smooth transitions
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  The card component has been enhanced with glassmorphism effects,
                  including backdrop blur, subtle transparency, and smooth hover animations.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Interactive Elements</CardTitle>
                <CardDescription>
                  Hover to see the glass effect in action
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <Input placeholder="Try the enhanced input..." />
                <Button className="w-full">Submit</Button>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Feature Showcase */}
        <section className="space-y-6">
          <h2 className="text-3xl font-bold">Feature Showcase</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                title: 'Backdrop Blur',
                description: 'Advanced CSS backdrop-filter for smooth glass effect',
                icon: '🌫️'
              },
              {
                title: 'Smooth Transitions',
                description: 'All components feature fluid animations and transitions',
                icon: '✨'
              },
              {
                title: 'Dark Mode Ready',
                description: 'Optimized glassmorphism for both light and dark themes',
                icon: '🌙'
              }
            ].map((feature, i) => (
              <GlassCard key={i} hover className="text-center">
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-sm text-muted-foreground">{feature.description}</p>
              </GlassCard>
            ))}
          </div>
        </section>

        {/* Floating Elements Demo */}
        <section className="space-y-6">
          <h2 className="text-3xl font-bold">Floating Elements</h2>
          <div className="relative h-64 rounded-xl overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-400/20 to-purple-400/20" />
            <GlassCard 
              variant="medium" 
              className="absolute top-8 left-8 w-48 floating"
            >
              <p className="text-sm">Floating Card 1</p>
            </GlassCard>
            <GlassCard 
              variant="medium" 
              className="absolute top-16 right-16 w-48 floating-delayed"
            >
              <p className="text-sm">Floating Card 2</p>
            </GlassCard>
            <GlassCard 
              variant="medium" 
              className="absolute bottom-12 left-1/3 w-48 floating"
            >
              <p className="text-sm">Floating Card 3</p>
            </GlassCard>
          </div>
        </section>
      </div>
    </div>
  )
}
