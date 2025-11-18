/**
 * Glass Card Component
 * 
 * Reusable glassmorphism card component with variants.
 * 
 * @module glass-card
 */

import * as React from 'react'
import { cn } from '@/lib/utils'

export interface GlassCardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'light' | 'medium' | 'heavy'
  hover?: boolean
  glow?: boolean
}

/**
 * Glass Card with glassmorphism effect.
 * 
 * @example
 * <GlassCard variant="medium" hover>
 *   <h3>Title</h3>
 *   <p>Content</p>
 * </GlassCard>
 */
const GlassCard = React.forwardRef<HTMLDivElement, GlassCardProps>(
  ({ className, variant = 'medium', hover = false, glow = false, children, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          'rounded-xl p-6',
          {
            'glass-light': variant === 'light',
            'glass-medium': variant === 'medium',
            'glass-heavy': variant === 'heavy',
            'transition-all duration-300 hover:scale-[1.02] hover:shadow-glass-lg dark:hover:shadow-glass-lg-dark': hover,
            'shadow-glow dark:shadow-glow': glow,
          },
          className
        )}
        {...props}
      >
        {children}
      </div>
    )
  }
)
GlassCard.displayName = 'GlassCard'

export { GlassCard }
