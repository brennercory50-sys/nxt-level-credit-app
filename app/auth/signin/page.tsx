
'use client'

import { useState } from 'react'
import { signIn, getSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import Image from 'next/image'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { LoadingSpinner } from '@/components/ui/loading'
import { CreditCard, ArrowLeft } from 'lucide-react'

export default function SignInPage() {
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    try {
      const result = await signIn('credentials', {
        email,
        password,
        redirect: false
      })

      if (result?.error) {
        setError('Invalid email or password')
      } else {
        // Get the updated session to check onboarding status
        const session = await getSession()
        
        if (session?.user?.onboardingStatus === 'COMPLETED') {
          router.replace('/dashboard')
        } else {
          router.replace('/onboarding')
        }
      }
    } catch (error) {
      console.error('Sign in error:', error)
      setError('An error occurred. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-[#0A0E27] flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <Link href="/" className="flex items-center justify-center mb-8">
          <Image
            src="https://static.abacusaicdn.net/images/fff4fed2-3a39-4a6e-990b-558be4286faa.png"
            alt="NXT LVL CREDIT"
            width={200}
            height={50}
            className="h-12 w-auto"
          />
        </Link>
        
        <Card className="mx-4">
          <CardHeader>
            <CardTitle className="text-center text-2xl font-display">
              Welcome Back
            </CardTitle>
            <p className="text-center text-[#8892B0] mt-2">
              Sign in to your account to continue building fundable credit
            </p>
          </CardHeader>
          
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              {error && (
                <div className="bg-[#FF3366]/10 border border-[#FF3366] rounded-lg p-3 text-[#FF3366] text-sm">
                  {error}
                </div>
              )}
              
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-[#E5E4E2] mb-2">
                  Email Address
                </label>
                <Input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  required
                  disabled={loading}
                />
              </div>
              
              <div>
                <label htmlFor="password" className="block text-sm font-medium text-[#E5E4E2] mb-2">
                  Password
                </label>
                <Input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  required
                  disabled={loading}
                />
              </div>
              
              <Button type="submit" size="lg" className="w-full" loading={loading}>
                <CreditCard className="mr-2 h-5 w-5" />
                Sign In
              </Button>
            </form>
            
            <div className="mt-6 text-center">
              <p className="text-[#8892B0]">
                Don't have an account?{' '}
                <Link href="/auth/signup" className="text-[#00D9FF] hover:text-[#33E3FF] font-medium">
                  Sign up for free
                </Link>
              </p>
            </div>
          </CardContent>
        </Card>
        
        <div className="mt-8 text-center">
          <Link 
            href="/" 
            className="inline-flex items-center text-[#8892B0] hover:text-[#00D9FF] transition-colors"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to home
          </Link>
        </div>
      </div>
    </div>
  )
}
