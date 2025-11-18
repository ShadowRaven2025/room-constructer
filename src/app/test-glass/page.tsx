'use client'

export default function TestGlassPage() {
  return (
    <div className="min-h-screen p-8 bg-gradient-to-br from-blue-100 via-purple-100 to-pink-100 dark:from-gray-900 dark:via-blue-900 dark:to-purple-900">
      <div className="max-w-4xl mx-auto space-y-8">
        <h1 className="text-4xl font-bold text-center mb-8">
          Glassmorphism Test
        </h1>

        {/* Test 1: Inline styles */}
        <div 
          className="p-6 rounded-xl"
          style={{
            background: 'rgba(255, 255, 255, 0.7)',
            backdropFilter: 'blur(16px)',
            WebkitBackdropFilter: 'blur(16px)',
            border: '1px solid rgba(255, 255, 255, 0.18)',
            boxShadow: '0 8px 32px 0 rgba(31, 38, 135, 0.15)'
          }}
        >
          <h2 className="text-2xl font-bold mb-2">Test 1: Inline Styles</h2>
          <p className="text-gray-700 dark:text-gray-300">
            This card uses inline styles for glassmorphism effect.
          </p>
        </div>

        {/* Test 2: Tailwind utilities */}
        <div className="p-6 rounded-xl bg-white/70 backdrop-blur-xl border border-white/20 shadow-lg">
          <h2 className="text-2xl font-bold mb-2">Test 2: Tailwind Utilities</h2>
          <p className="text-gray-700 dark:text-gray-300">
            This card uses Tailwind's built-in backdrop-blur and opacity utilities.
          </p>
        </div>

        {/* Test 3: Custom glass class */}
        <div className="glass p-6 rounded-xl">
          <h2 className="text-2xl font-bold mb-2">Test 3: Custom Glass Class</h2>
          <p className="text-gray-700 dark:text-gray-300">
            This card uses the custom .glass class from globals.css.
          </p>
        </div>

        {/* Test 4: Glass variants */}
        <div className="grid grid-cols-3 gap-4">
          <div className="glass-light p-4 rounded-xl">
            <h3 className="font-bold mb-2">Light</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">Light glass variant</p>
          </div>
          <div className="glass-medium p-4 rounded-xl">
            <h3 className="font-bold mb-2">Medium</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">Medium glass variant</p>
          </div>
          <div className="glass-heavy p-4 rounded-xl">
            <h3 className="font-bold mb-2">Heavy</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">Heavy glass variant</p>
          </div>
        </div>

        {/* Test 5: Buttons */}
        <div className="flex gap-4">
          <button className="glass-button">
            Glass Button
          </button>
          <button className="px-6 py-3 rounded-lg bg-primary/80 backdrop-blur-sm text-white hover:bg-primary/90 transition-all hover:scale-105">
            Tailwind Button
          </button>
        </div>
      </div>
    </div>
  )
}
