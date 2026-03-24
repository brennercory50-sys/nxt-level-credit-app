
'use client'

import { useState, useEffect } from 'react'
import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Select } from '@/components/ui/select'
import { Checkbox } from '@/components/ui/checkbox'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { LoadingSpinner, PageLoading } from '@/components/ui/loading'
import { ArrowLeft, ArrowRight, User, MapPin, Building, Target } from 'lucide-react'

const CREDIT_GOALS = [
  'BUILD_BUSINESS_CREDIT',
  'IMPROVE_PERSONAL_CREDIT', 
  'SECURE_FUNDING',
  'CREDIT_REPAIR',
  'VENDOR_TRADELINES',
  'OTHER'
]

const BUSINESS_TYPES = [
  { value: 'SOLE_PROPRIETOR', label: 'Sole Proprietor' },
  { value: 'LLC', label: 'LLC' },
  { value: 'CORPORATION', label: 'Corporation' },
  { value: 'PARTNERSHIP', label: 'Partnership' },
  { value: 'OTHER', label: 'Other' }
]

export default function OnboardingPage() {
  const { data: session, status } = useSession()
  const router = useRouter()
  const [currentStep, setCurrentStep] = useState(1)
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({
    // Step 1: Personal Info
    firstName: '',
    lastName: '',
    phone: '',
    
    // Step 2: Address
    street: '',
    city: '',
    state: '',
    zipCode: '',
    
    // Step 3: Business Info
    hasBusinessEntity: false,
    businessName: '',
    businessType: '' as any,
    ein: '',
    naicsCode: '',
    
    // Step 4: Credit Goals
    creditGoals: [] as string[],
    targetFunding: '',
    estimatedCreditScore: '',
    monthlyIncome: ''
  })

  useEffect(() => {
    if (status === 'loading') return
    if (status === 'unauthenticated') {
      router.replace('/auth/signin')
      return
    }
    if (session?.user?.onboardingStatus === 'COMPLETED') {
      router.replace('/dashboard')
      return
    }
  }, [session, status, router])

  if (status === 'loading') {
    return <PageLoading />
  }

  if (!session) {
    return null
  }

  const handleInputChange = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  const handleCreditGoalToggle = (goal: string) => {
    setFormData(prev => ({
      ...prev,
      creditGoals: prev.creditGoals.includes(goal)
        ? prev.creditGoals.filter(g => g !== goal)
        : [...prev.creditGoals, goal]
    }))
  }

  const handleNext = () => {
    if (currentStep < 4) {
      setCurrentStep(prev => prev + 1)
    }
  }

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(prev => prev - 1)
    }
  }

  const handleSubmit = async () => {
    setLoading(true)
    
    try {
      const response = await fetch('/api/user/profile', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...formData,
          targetFunding: formData.targetFunding ? parseInt(formData.targetFunding) : null,
          estimatedCreditScore: formData.estimatedCreditScore ? parseInt(formData.estimatedCreditScore) : null,
          monthlyIncome: formData.monthlyIncome ? parseInt(formData.monthlyIncome) : null
        }),
      })

      if (response.ok) {
        router.replace('/dashboard')
      } else {
        console.error('Failed to save profile')
      }
    } catch (error) {
      console.error('Profile submission error:', error)
    } finally {
      setLoading(false)
    }
  }

  const getStepIcon = (step: number) => {
    const icons = [User, MapPin, Building, Target]
    const Icon = icons[step - 1]
    return <Icon className="h-6 w-6" />
  }

  const getStepTitle = (step: number) => {
    const titles = ['Personal Information', 'Address', 'Business Information', 'Credit Goals']
    return titles[step - 1]
  }

  const isStepValid = (step: number) => {
    switch (step) {
      case 1:
        return formData.firstName && formData.lastName
      case 2:
        return formData.street && formData.city && formData.state && formData.zipCode
      case 3:
        return !formData.hasBusinessEntity || (formData.businessName && formData.businessType)
      case 4:
        return formData.creditGoals.length > 0
      default:
        return false
    }
  }

  return (
    <div className="min-h-screen bg-[#0A0E27] py-12 px-4">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-display font-bold text-white mb-2">
            Let's Get You Set Up
          </h1>
          <p className="text-[#8892B0]">
            Tell us about yourself so we can provide personalized recommendations
          </p>
        </div>

        {/* Progress */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-4">
            <span className="text-sm text-[#8892B0]">Step {currentStep} of 4</span>
            <span className="text-sm text-[#8892B0]">{Math.round((currentStep / 4) * 100)}% Complete</span>
          </div>
          <Progress value={currentStep} max={4} />
        </div>

        {/* Form */}
        <Card>
          <CardHeader>
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-gradient-to-r from-[#00D9FF] to-[#B47EFF] rounded-full flex items-center justify-center text-white">
                {getStepIcon(currentStep)}
              </div>
              <CardTitle>{getStepTitle(currentStep)}</CardTitle>
            </div>
          </CardHeader>
          
          <CardContent className="space-y-6">
            {/* Step 1: Personal Info */}
            {currentStep === 1 && (
              <>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-[#E5E4E2] mb-2">
                      First Name *
                    </label>
                    <Input
                      value={formData.firstName}
                      onChange={(e) => handleInputChange('firstName', e.target.value)}
                      placeholder="Enter your first name"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-[#E5E4E2] mb-2">
                      Last Name *
                    </label>
                    <Input
                      value={formData.lastName}
                      onChange={(e) => handleInputChange('lastName', e.target.value)}
                      placeholder="Enter your last name"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#E5E4E2] mb-2">
                    Phone Number
                  </label>
                  <Input
                    value={formData.phone}
                    onChange={(e) => handleInputChange('phone', e.target.value)}
                    placeholder="Enter your phone number"
                  />
                </div>
              </>
            )}

            {/* Step 2: Address */}
            {currentStep === 2 && (
              <>
                <div>
                  <label className="block text-sm font-medium text-[#E5E4E2] mb-2">
                    Street Address *
                  </label>
                  <Input
                    value={formData.street}
                    onChange={(e) => handleInputChange('street', e.target.value)}
                    placeholder="Enter your street address"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-[#E5E4E2] mb-2">
                      City *
                    </label>
                    <Input
                      value={formData.city}
                      onChange={(e) => handleInputChange('city', e.target.value)}
                      placeholder="Enter your city"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-[#E5E4E2] mb-2">
                      State *
                    </label>
                    <Input
                      value={formData.state}
                      onChange={(e) => handleInputChange('state', e.target.value)}
                      placeholder="Enter your state"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#E5E4E2] mb-2">
                    ZIP Code *
                  </label>
                  <Input
                    value={formData.zipCode}
                    onChange={(e) => handleInputChange('zipCode', e.target.value)}
                    placeholder="Enter your ZIP code"
                  />
                </div>
              </>
            )}

            {/* Step 3: Business Info */}
            {currentStep === 3 && (
              <>
                <div>
                  <Checkbox
                    checked={formData.hasBusinessEntity}
                    onChange={(e) => handleInputChange('hasBusinessEntity', e.target.checked)}
                    label="I have a business entity (LLC, Corporation, etc.)"
                  />
                </div>
                
                {formData.hasBusinessEntity && (
                  <>
                    <div>
                      <label className="block text-sm font-medium text-[#E5E4E2] mb-2">
                        Business Name *
                      </label>
                      <Input
                        value={formData.businessName}
                        onChange={(e) => handleInputChange('businessName', e.target.value)}
                        placeholder="Enter your business name"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-[#E5E4E2] mb-2">
                        Business Type *
                      </label>
                      <Select
                        value={formData.businessType}
                        onChange={(e) => handleInputChange('businessType', e.target.value)}
                        options={[{ value: '', label: 'Select business type' }, ...BUSINESS_TYPES]}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-[#E5E4E2] mb-2">
                        EIN (Employer Identification Number)
                      </label>
                      <Input
                        value={formData.ein}
                        onChange={(e) => handleInputChange('ein', e.target.value)}
                        placeholder="XX-XXXXXXX"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-[#E5E4E2] mb-2">
                        NAICS Code
                      </label>
                      <Input
                        value={formData.naicsCode}
                        onChange={(e) => handleInputChange('naicsCode', e.target.value)}
                        placeholder="Enter your NAICS code"
                      />
                    </div>
                  </>
                )}
              </>
            )}

            {/* Step 4: Credit Goals */}
            {currentStep === 4 && (
              <>
                <div>
                  <label className="block text-sm font-medium text-[#E5E4E2] mb-4">
                    What are your credit goals? (Select all that apply) *
                  </label>
                  <div className="grid grid-cols-1 gap-3">
                    {CREDIT_GOALS.map((goal) => (
                      <Checkbox
                        key={goal}
                        checked={formData.creditGoals.includes(goal)}
                        onChange={() => handleCreditGoalToggle(goal)}
                        label={goal.replace(/_/g, ' ').toLowerCase().replace(/\b\w/g, l => l.toUpperCase())}
                      />
                    ))}
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-[#E5E4E2] mb-2">
                      Target Funding Amount
                    </label>
                    <Input
                      type="number"
                      value={formData.targetFunding}
                      onChange={(e) => handleInputChange('targetFunding', e.target.value)}
                      placeholder="50000"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-[#E5E4E2] mb-2">
                      Estimated Credit Score
                    </label>
                    <Input
                      type="number"
                      value={formData.estimatedCreditScore}
                      onChange={(e) => handleInputChange('estimatedCreditScore', e.target.value)}
                      placeholder="700"
                    />
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-[#E5E4E2] mb-2">
                    Monthly Income
                  </label>
                  <Input
                    type="number"
                    value={formData.monthlyIncome}
                    onChange={(e) => handleInputChange('monthlyIncome', e.target.value)}
                    placeholder="5000"
                  />
                </div>
              </>
            )}
          </CardContent>
        </Card>

        {/* Navigation */}
        <div className="flex justify-between mt-8">
          <Button
            variant="outline"
            onClick={handlePrevious}
            disabled={currentStep === 1}
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Previous
          </Button>
          
          {currentStep < 4 ? (
            <Button
              onClick={handleNext}
              disabled={!isStepValid(currentStep)}
            >
              Next
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          ) : (
            <Button
              onClick={handleSubmit}
              disabled={!isStepValid(currentStep)}
              loading={loading}
            >
              Complete Setup
            </Button>
          )}
        </div>
      </div>
    </div>
  )
}
