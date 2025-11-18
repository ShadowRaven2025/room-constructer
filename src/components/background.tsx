'use client'

import { useTheme } from 'next-themes'
import { useEffect, useState } from 'react'

export function Background() {
  const { theme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return null
  }

  return (
    <div className="fixed inset-0 -z-10">
      {/* Классический анимированный фон */}
      <div className="absolute inset-0">
        {/* Улучшенный градиент для тёмной темы */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50/50 via-white to-purple-50/50 dark:from-slate-900 dark:via-slate-800/90 dark:to-indigo-900/70" />
        
        {/* Дополнительные слои для тёмной темы */}
        {theme === 'dark' && (
          <>
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/50 via-transparent to-slate-800/30" />
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-blue-900/20 via-transparent to-transparent" />
          </>
        )}
        
        {/* Движущиеся геометрические фигуры */}
        <div className="absolute top-10 left-10 w-4 h-4 bg-blue-500/20 dark:bg-blue-400/40 rounded-full animate-bounce" style={{ animationDelay: '0s', animationDuration: '3s' }} />
        <div className="absolute top-20 right-20 w-6 h-6 bg-purple-500/20 dark:bg-purple-400/40 rounded-full animate-bounce" style={{ animationDelay: '1s', animationDuration: '4s' }} />
        <div className="absolute bottom-20 left-20 w-5 h-5 bg-pink-500/20 dark:bg-pink-400/40 rounded-full animate-bounce" style={{ animationDelay: '2s', animationDuration: '3.5s' }} />
        <div className="absolute bottom-10 right-10 w-3 h-3 bg-cyan-500/20 dark:bg-cyan-400/40 rounded-full animate-bounce" style={{ animationDelay: '0.5s', animationDuration: '2.5s' }} />
        
        {/* Мерцающие звёзды для тёмной темы */}
        {theme === 'dark' && (
          <div className="absolute inset-0">
            {Array.from({ length: 50 }).map((_, i) => (
              <div
                key={i}
                className="absolute w-1 h-1 bg-white rounded-full animate-pulse"
                style={{
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                  animationDelay: `${Math.random() * 5}s`,
                  animationDuration: `${2 + Math.random() * 3}s`,
                  opacity: Math.random() * 0.8 + 0.2
                }}
              />
            ))}
          </div>
        )}
        
        {/* Анимированная сетка */}
        <div className="grid-pattern opacity-50 dark:opacity-20 animated-bg" />
      </div>
    </div>
  )
}