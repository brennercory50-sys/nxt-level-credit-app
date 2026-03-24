
'use client'

import { cn } from '@/lib/utils'
import { InputHTMLAttributes, forwardRef } from 'react'
import { Check } from 'lucide-react'

export interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label?: string
  onCheckedChange?: (checked: boolean) => void
}

const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(
  ({ className, label, id, ...props }, ref) => {
    const checkboxId = id || `checkbox-${Math.random().toString(36).substr(2, 9)}`
    
    return (
      <div className="flex items-center space-x-3">
        <div className="relative">
          <input
            type="checkbox"
            id={checkboxId}
            className={cn(
              'peer sr-only',
              className
            )}
            ref={ref}
            {...props}
          />
          <div className="w-5 h-5 border-2 border-[#333333] rounded bg-[#1A1A1A] peer-checked:bg-[#00D9FF] peer-checked:border-[#00D9FF] transition-all duration-200 cursor-pointer">
            <Check className="h-3 w-3 text-white absolute top-0.5 left-0.5 opacity-0 peer-checked:opacity-100 transition-opacity duration-200" />
          </div>
        </div>
        {label && (
          <label 
            htmlFor={checkboxId} 
            className="text-[#E5E4E2] cursor-pointer select-none"
          >
            {label}
          </label>
        )}
      </div>
    )
  }
)

Checkbox.displayName = 'Checkbox'

export { Checkbox }
