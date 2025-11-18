/**
 * Glass Panel Component
 * 
 * Panel component with glassmorphism effect for sidebars and containers.
 * 
 * @module glass-panel
 */

import * as React from 'react'
import { cn } from '@/lib/utils'

export interface GlassPanelProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'light' | 'medium' | 'heavy'
  border?: boolean
  shadow?: boolean
}

/**
 * Glass Panel with glassmorphism effect.
 * Perfect for sidebars, modals, and floating panels.
 * 
 * @example
 * <GlassPanel variant="medium" border shadow>
 *   <nav>Navigation items</nav>
 * </GlassPanel>
 */
const GlassPanel = React.forwardRef<HTMLDivElement, GlassPanelProps>(
  ({ className, variant = 'medium', border = true, shadow = true, children, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          'rounded-xl',
          {
            'glass-light': variant === 'light',
            'glass-medium': variant === 'medium',
            'glass-heavy': variant === 'heavy',
            'border border-white/20 dark:border-white/10': border,
            'shadow-glass dark:shadow-glass-dark': shadow,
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
GlassPanel.displayName = 'GlassPanel'

export { GlassPanel }
