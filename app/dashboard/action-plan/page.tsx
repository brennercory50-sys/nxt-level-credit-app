
'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { LoadingSpinner } from '@/components/ui/loading'
import { 
  Target, 
  CheckCircle, 
  Clock, 
  TrendingUp,
  Building,
  CreditCard,
  FileText,
  DollarSign,
  Brain,
  ArrowRight
} from 'lucide-react'

interface ActionPlan {
  id: string
  title: string
  description: string
  priority: 'HIGH' | 'MEDIUM' | 'LOW'
  category: 'ENTITY' | 'CREDIT' | 'TRADELINES' | 'FUNDING'
  steps: string[]
  estimatedTime: string
  estimatedImpact: number
  completed: boolean
}

export default function ActionPlanPage() {
  const [actionPlans, setActionPlans] = useState<ActionPlan[]>([])
  const [loading, setLoading] = useState(true)
  const [completedCount, setCompletedCount] = useState(0)

  useEffect(() => {
    // Mock data - in a real app, this would come from the latest credit analysis
    const mockPlans: ActionPlan[] = [
      {
        id: '1',
        title: 'Form Business Entity',
        description: 'Establish an LLC or Corporation to separate business and personal credit',
        priority: 'HIGH',
        category: 'ENTITY',
        steps: [
          'Choose business entity type (LLC recommended for most)',
          'Select and register business name with state',
          'File Articles of Incorporation/Organization',
          'Obtain certified copies of formation documents'
        ],
        estimatedTime: '1-2 weeks',
        estimatedImpact: 9,
        completed: false
      },
      {
        id: '2',
        title: 'Apply for EIN',
        description: 'Get an Employer Identification Number from the IRS',
        priority: 'HIGH',
        category: 'ENTITY',
        steps: [
          'Gather required business information',
          'Apply online at IRS.gov (recommended)',
          'Receive EIN confirmation letter',
          'Keep EIN documents safe for future use'
        ],
        estimatedTime: '1-3 days',
        estimatedImpact: 8,
        completed: false
      },
      {
        id: '3',
        title: 'Open Business Bank Account',
        description: 'Establish business banking to separate business and personal finances',
        priority: 'HIGH',
        category: 'CREDIT',
        steps: [
          'Research business banks and account options',
          'Gather required documents (EIN, formation papers)',
          'Schedule appointment with business banker',
          'Open checking account and consider credit products'
        ],
        estimatedTime: '1 week',
        estimatedImpact: 7,
        completed: false
      },
      {
        id: '4',
        title: 'Apply for Vendor Tradelines',
        description: 'Start building business credit with vendor accounts',
        priority: 'MEDIUM',
        category: 'TRADELINES',
        steps: [
          'Start with easier vendors (Quill, Uline)',
          'Apply for net payment terms',
          'Make purchases and pay on time',
          'Request credit limit increases after 3-6 months'
        ],
        estimatedTime: '2-4 weeks',
        estimatedImpact: 8,
        completed: false
      },
      {
        id: '5',
        title: 'Register NAICS Code',
        description: 'Get an industry classification code for your business',
        priority: 'LOW',
        category: 'ENTITY',
        steps: [
          'Research NAICS codes for your industry',
          'Select most appropriate code',
          'Update business registration if needed',
          'Use NAICS code on all credit applications'
        ],
        estimatedTime: '1-2 days',
        estimatedImpact: 5,
        completed: false
      }
    ]

    setActionPlans(mockPlans)
    setCompletedCount(mockPlans.filter(plan => plan.completed).length)
    setLoading(false)
  }, [])

  const togglePlanCompletion = (id: string) => {
    setActionPlans(prev => 
      prev.map(plan => 
        plan.id === id 
          ? { ...plan, completed: !plan.completed }
          : plan
      )
    )
    
    // Update completed count
    const updatedPlans = actionPlans.map(plan => 
      plan.id === id ? { ...plan, completed: !plan.completed } : plan
    )
    setCompletedCount(updatedPlans.filter(plan => plan.completed).length)
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'HIGH': return 'text-[#FF3366] border-[#FF3366]'
      case 'MEDIUM': return 'text-[#FFB800] border-[#FFB800]'
      case 'LOW': return 'text-[#00FF88] border-[#00FF88]'
      default: return 'text-[#8892B0] border-[#8892B0]'
    }
  }

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'ENTITY': return <Building className="h-5 w-5" />
      case 'CREDIT': return <CreditCard className="h-5 w-5" />
      case 'TRADELINES': return <TrendingUp className="h-5 w-5" />
      case 'FUNDING': return <DollarSign className="h-5 w-5" />
      default: return <Target className="h-5 w-5" />
    }
  }

  const totalPlans = actionPlans.length
  const progressPercentage = totalPlans > 0 ? (completedCount / totalPlans) * 100 : 0

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <LoadingSpinner size="lg" />
      </div>
    )
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="flex flex-col md:flex-row md:items-center justify-between">
          <div>
            <h1 className="text-3xl font-display font-bold text-white mb-2">
              Your Action Plan
            </h1>
            <p className="text-[#8892B0]">
              Follow these personalized steps to build fundable business credit
            </p>
          </div>
        </div>
      </motion.div>

      {/* Progress Overview */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        <Card>
          <CardHeader>
            <CardTitle>Progress Overview</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-[#E5E4E2]">Action Items Completed</span>
                <span className="text-2xl font-bold text-[#00D9FF]">
                  {completedCount}/{totalPlans}
                </span>
              </div>
              <Progress 
                value={completedCount} 
                max={totalPlans}
                className="h-3"
                color="success"
              />
              <div className="text-sm text-[#8892B0]">
                {Math.round(progressPercentage)}% complete • Keep going to improve your fundability score!
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Action Plans */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
        className="space-y-4"
      >
        {actionPlans.map((plan, index) => (
          <motion.div
            key={plan.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
          >
            <Card className={`transition-all duration-200 ${plan.completed ? 'opacity-75' : ''}`}>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex items-start space-x-3">
                    <button
                      onClick={() => togglePlanCompletion(plan.id)}
                      className={`mt-1 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${
                        plan.completed
                          ? 'bg-[#00FF88] border-[#00FF88]'
                          : 'border-[#333333] hover:border-[#00D9FF]'
                      }`}
                    >
                      {plan.completed && (
                        <CheckCircle className="h-4 w-4 text-[#0A0E27]" />
                      )}
                    </button>
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-2">
                        <CardTitle className={plan.completed ? 'line-through text-[#8892B0]' : ''}>
                          {plan.title}
                        </CardTitle>
                        <div className={`px-2 py-1 rounded text-xs font-medium border ${getPriorityColor(plan.priority)}`}>
                          {plan.priority}
                        </div>
                      </div>
                      <p className="text-[#8892B0] text-sm mb-3">{plan.description}</p>
                      
                      <div className="flex items-center space-x-6 text-sm text-[#8892B0] mb-4">
                        <div className="flex items-center">
                          {getCategoryIcon(plan.category)}
                          <span className="ml-1">{plan.category}</span>
                        </div>
                        <div className="flex items-center">
                          <Clock className="h-4 w-4 mr-1" />
                          {plan.estimatedTime}
                        </div>
                        <div className="flex items-center">
                          <TrendingUp className="h-4 w-4 mr-1" />
                          Impact: {plan.estimatedImpact}/10
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </CardHeader>
              
              <CardContent className="pt-0">
                <div className="space-y-3">
                  <h4 className="font-medium text-[#E5E4E2] mb-2">Steps to Complete:</h4>
                  <ul className="space-y-2">
                    {plan.steps.map((step, stepIndex) => (
                      <li key={stepIndex} className="flex items-start space-x-2">
                        <div className="w-5 h-5 bg-[#333333] rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                          <span className="text-[#8892B0] text-xs">{stepIndex + 1}</span>
                        </div>
                        <span className="text-[#E5E4E2] text-sm">{step}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </motion.div>

      {/* AI Insight */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.6 }}
      >
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Brain className="mr-2 h-5 w-5 text-[#B47EFF]" />
              AI Insight
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="bg-gradient-to-r from-[#B47EFF]/10 to-[#00D9FF]/10 p-4 rounded-lg border border-[#B47EFF]/20">
              <p className="text-[#E5E4E2]">
                Based on your current progress, completing the first 3 high-priority items will increase your fundability score by approximately 25-30 points. 
                Focus on entity formation first, as it unlocks many other opportunities and is required for most business credit products.
              </p>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Call to Action */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.8 }}
      >
        <Card>
          <CardContent className="pt-6">
            <div className="text-center space-y-4">
              <h3 className="text-xl font-semibold text-white">
                Ready to Take Action?
              </h3>
              <p className="text-[#8892B0]">
                Need help with any of these steps? Upgrade to Pro for detailed guides and expert support.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/dashboard/settings">
                  <Button size="lg">
                    Get Expert Help
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
                <Button 
                  variant="outline" 
                  size="lg"
                  onClick={() => window.print()}
                >
                  <FileText className="mr-2 h-4 w-4" />
                  Download PDF Guide
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  )
}
