import { cn } from '@/lib/utils'
import { HTMLAttributes } from 'react'

interface BadgeProps extends HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'premium' | 'success'
}

export function Badge({ className, variant = 'default', ...props }: BadgeProps) {
  return (
    <div
      className={cn(
        'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold transition-colors',
        {
          'bg-saffron-100 text-saffron-700': variant === 'default',
          'bg-gradient-to-r from-gold-500 to-saffron-500 text-white': variant === 'premium',
          'bg-green-100 text-green-700': variant === 'success',
        },
        className
      )}
      {...props}
    />
  )
}
