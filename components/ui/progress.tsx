
'use client'

import { cn } from '@/lib/utils'

interface ProgressProps {
  value: number
  max?: number
  className?: string
  showValue?: boolean
  color?: 'primary' | 'success' | 'warning' | 'danger'
}

export function Progress({ 
  value, 
  max = 100, 
  className, 
  showValue = false,
  color = 'primary' 
}: ProgressProps) {
  const percentage = Math.min(100, Math.max(0, (value / max) * 100))
  
  const colors = {
    primary: 'bg-gradient-to-r from-[#00D9FF] to-[#B47EFF]',
    success: 'bg-[#00FF88]',
    warning: 'bg-[#FFB800]', 
    danger: 'bg-[#FF3366]'
  }

  return (
    <div className={cn('w-full', className)}>
      <div className="w-full bg-[#333333] rounded-full h-3 overflow-hidden">
        <div 
          className={cn('h-3 transition-all duration-500 ease-out rounded-full', colors[color])}
          style={{ width: `${percentage}%` }}
        />
      </div>
      {showValue && (
        <div className="flex justify-between mt-1 text-sm text-[#8892B0]">
          <span>{value}</span>
          <span>{max}</span>
        </div>
      )}
    </div>
  )
}

interface CircularProgressProps {
  value: number
  max?: number
  size?: number
  strokeWidth?: number
  className?: string
  color?: 'primary' | 'success' | 'warning' | 'danger'
  showValue?: boolean
}

export function CircularProgress({
  value,
  max = 100,
  size = 120,
  strokeWidth = 8,
  className,
  color = 'primary',
  showValue = true
}: CircularProgressProps) {
  const radius = (size - strokeWidth) / 2
  const circumference = radius * 2 * Math.PI
  const percentage = Math.min(100, Math.max(0, (value / max) * 100))
  const strokeDasharray = `${circumference} ${circumference}`
  const strokeDashoffset = circumference - (percentage / 100) * circumference

  const colors = {
    primary: '#00D9FF',
    success: '#00FF88',
    warning: '#FFB800',
    danger: '#FF3366'
  }

  return (
    <div className={cn('relative inline-flex items-center justify-center', className)}>
      <svg
        width={size}
        height={size}
        className="transform -rotate-90"
      >
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="#333333"
          strokeWidth={strokeWidth}
          fill="none"
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke={colors[color]}
          strokeWidth={strokeWidth}
          fill="none"
          strokeLinecap="round"
          style={{
            strokeDasharray,
            strokeDashoffset,
            transition: 'stroke-dashoffset 1s ease-in-out'
          }}
        />
      </svg>
      {showValue && (
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-2xl font-bold text-white">{value}</span>
        </div>
      )}
    </div>
  )
}
