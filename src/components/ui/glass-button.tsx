/**
 * Glass Button Component
 * 
 * Button component with glassmorphism effect.
 * 
 * @module glass-button
 */

import * as React from 'react'
import { Slot } from '@radix-ui/react-slot'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

const glassButtonVariants = cva(
  'inline-flex items-center justify-center whitespace-nowrap rounded-lg text-sm font-medium transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50',
  {
    variants: {
      variant: {
        default: 'glass-button hover:shadow-glass dark:hover:shadow-glass-dark',
        primary: 'glass-button bg-primary/80 text-primary-foreground hover:bg-primary/90 hover:shadow-glow',
        secondary: 'glass-light hover:shadow-glass dark:hover:shadow-glass-dark',
        ghost: 'hover:bg-accent/50 hover:text-accent-foreground backdrop-blur-sm',
        outline: 'border-2 border-primary/50 bg-transparent backdrop-blur-sm hover:bg-primary/10',
      },
      size: {
        default: 'h-10 px-4 py-2',
        sm: 'h-9 rounded-md px-3',
        lg: 'h-11 rounded-lg px-8',
        icon: 'h-10 w-10',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  }
)

export interface GlassButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof glassButtonVariants> {
  asChild?: boolean
}

/**
 * Glass Button with glassmorphism effect.
 * 
 * @example
 * <GlassButton variant="primary" size="lg">
 *   Click me
 * </GlassButton>
 */
const GlassButton = React.forwardRef<HTMLButtonElement, GlassButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : 'button'
    return (
      <Comp
        className={cn(glassButtonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    )
  }
)
GlassButton.displayName = 'GlassButton'

export { GlassButton, glassButtonVariants }
