
'use client'

import { Loader2 } from 'lucide-react'
import { cn } from '@/lib/utils'

interface LoadingSpinnerProps {
  size?: 'sm' | 'md' | 'lg'
  className?: string
}

export function LoadingSpinner({ size = 'md', className }: LoadingSpinnerProps) {
  const sizes = {
    sm: 'h-4 w-4',
    md: 'h-6 w-6', 
    lg: 'h-8 w-8'
  }

  return (
    <Loader2 className={cn('animate-spin text-[#00D9FF]', sizes[size], className)} />
  )
}

export function CardSkeleton() {
  return (
    <div className="rounded-xl bg-[#1A1A1A] border border-[#333333] p-6 animate-pulse">
      <div className="space-y-4">
        <div className="h-4 bg-[#333333] rounded w-3/4"></div>
        <div className="h-3 bg-[#333333] rounded w-1/2"></div>
        <div className="h-3 bg-[#333333] rounded w-2/3"></div>
      </div>
    </div>
  )
}

export function PageLoading() {
  return (
    <div className="min-h-screen bg-[#0A0E27] flex items-center justify-center">
      <div className="text-center">
        <LoadingSpinner size="lg" />
        <p className="mt-4 text-[#8892B0]">Loading...</p>
      </div>
    </div>
  )
}
