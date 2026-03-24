
'use client'

import { cn } from '@/lib/utils'
import { InputHTMLAttributes, forwardRef } from 'react'

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  error?: string
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, type, error, ...props }, ref) => {
    return (
      <div className="w-full">
        <input
          type={type}
          className={cn(
            'flex h-12 w-full rounded-lg border border-[#333333] bg-[#1A1A1A] px-4 py-2 text-white placeholder:text-[#8892B0] focus:outline-none focus:ring-2 focus:ring-[#00D9FF] focus:border-transparent disabled:cursor-not-allowed disabled:opacity-50',
            error && 'border-[#FF3366] focus:ring-[#FF3366]',
            className
          )}
          ref={ref}
          {...props}
        />
        {error && (
          <p className="mt-1 text-sm text-[#FF3366]">{error}</p>
        )}
      </div>
    )
  }
)

Input.displayName = 'Input'

export { Input }
