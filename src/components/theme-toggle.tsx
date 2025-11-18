'use client'

import * as React from 'react'
import { Moon, Sun } from 'lucide-react'
import { useTheme } from 'next-themes'
import { Button } from '@/components/ui/button'

export function ThemeToggle() {
  const { setTheme, theme } = useTheme()

  return (
    <Button
      variant="ghost"
      size="sm"
      onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
      style={{
        width: '2.5rem',
        height: '2.5rem',
        padding: 0,
        position: 'relative'
      }}
    >
      <Sun 
        style={{
          width: '1.2rem',
          height: '1.2rem',
          transition: 'all 0.3s',
          transform: theme === 'dark' ? 'rotate(-90deg) scale(0)' : 'rotate(0) scale(1)',
          position: 'absolute'
        }}
      />
      <Moon 
        style={{
          width: '1.2rem',
          height: '1.2rem',
          transition: 'all 0.3s',
          transform: theme === 'dark' ? 'rotate(0) scale(1)' : 'rotate(90deg) scale(0)',
          position: 'absolute'
        }}
      />
      <span style={{ 
        position: 'absolute',
        width: '1px',
        height: '1px',
        padding: 0,
        margin: '-1px',
        overflow: 'hidden',
        clip: 'rect(0, 0, 0, 0)',
        whiteSpace: 'nowrap',
        borderWidth: 0
      }}>
        Переключить тему
      </span>
    </Button>
  )
}
