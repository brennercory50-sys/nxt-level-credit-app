
'use client'

import { cn } from '@/lib/utils'
import { ButtonHTMLAttributes, forwardRef } from 'react'
import { Loader2 } from 'lucide-react'

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger'
  size?: 'sm' | 'md' | 'lg'
  loading?: boolean
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', loading, children, disabled, ...props }, ref) => {
    const baseClasses = 'inline-flex items-center justify-center rounded-lg font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#00D9FF] disabled:opacity-50 disabled:cursor-not-allowed'
    
    const variants = {
      primary: 'bg-gradient-to-r from-[#00D9FF] to-[#B47EFF] text-white hover:shadow-lg hover:shadow-[#00D9FF]/30 hover:scale-105',
      secondary: 'bg-[#1A1A1A] text-white hover:bg-[#222222] border border-[#333333]',
      outline: 'border-2 border-[#00D9FF] text-[#00D9FF] hover:bg-[#00D9FF] hover:text-white',
      ghost: 'text-[#00D9FF] hover:bg-[#00D9FF]/10',
      danger: 'bg-[#FF3366] text-white hover:bg-[#FF1A4D] hover:shadow-lg hover:shadow-[#FF3366]/30'
    }
    
    const sizes = {
      sm: 'px-3 py-2 text-sm',
      md: 'px-6 py-3 text-base',
      lg: 'px-8 py-4 text-lg'
    }

    return (
      <button
        className={cn(
          baseClasses,
          variants[variant],
          sizes[size],
          className
        )}
        disabled={disabled || loading}
        ref={ref}
        {...props}
      >
        {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
        {children}
      </button>
    )
  }
)

Button.displayName = 'Button'

const buttonVariants = {
  primary: 'bg-gradient-to-r from-[#00D9FF] to-[#B47EFF] text-white hover:shadow-lg hover:shadow-[#00D9FF]/30 hover:scale-105',
  secondary: 'bg-[#1A1A1A] text-white hover:bg-[#222222] border border-[#333333]',
  outline: 'border-2 border-[#00D9FF] text-[#00D9FF] hover:bg-[#00D9FF] hover:text-white',
  ghost: 'text-[#00D9FF] hover:bg-[#00D9FF]/10',
  danger: 'bg-[#FF3366] text-white hover:bg-[#FF1A4D] hover:shadow-lg hover:shadow-[#FF3366]/30'
}

export { Button, buttonVariants }
