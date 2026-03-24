
'use client'

import { cn } from '@/lib/utils'
import { SelectHTMLAttributes, forwardRef } from 'react'
import { ChevronDown } from 'lucide-react'

export interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  error?: string
  options: Array<{ value: string; label: string }>
}

const Select = forwardRef<HTMLSelectElement, SelectProps>(
  ({ className, error, options, ...props }, ref) => {
    return (
      <div className="w-full relative">
        <select
          className={cn(
            'flex h-12 w-full rounded-lg border border-[#333333] bg-[#1A1A1A] px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-[#00D9FF] focus:border-transparent disabled:cursor-not-allowed disabled:opacity-50 appearance-none',
            error && 'border-[#FF3366] focus:ring-[#FF3366]',
            className
          )}
          ref={ref}
          {...props}
        >
          {options?.map((option) => (
            <option key={option.value} value={option.value} className="bg-[#1A1A1A] text-white">
              {option.label}
            </option>
          ))}
        </select>
        <ChevronDown className="absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8892B0] pointer-events-none" />
        {error && (
          <p className="mt-1 text-sm text-[#FF3366]">{error}</p>
        )}
      </div>
    )
  }
)

Select.displayName = 'Select'

export { Select }
