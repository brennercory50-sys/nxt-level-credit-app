
'use client'

import { useState, useEffect } from 'react'
import { useSession } from 'next-auth/react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { CircularProgress, Progress } from '@/components/ui/progress'
import { LoadingSpinner } from '@/components/ui/loading'
import { 
  TrendingUp, 
  CreditCard, 
  Target, 
  ArrowRight,
  BarChart3,
  Users,
  DollarSign,
  Clock,
  Sparkles,
  FileText,
  CheckCircle
} from 'lucide-react'

interface DashboardStats {
  fundabilityScore: number | null
  completedAnalyses: number
  recommendedActions: number
  completedActions: number
}

export default function DashboardPage() {
  const { data: session } = useSession()
  const [stats, setStats] = useState<DashboardStats>({
    fundabilityScore: null,
    completedAnalyses: 0,
    recommendedActions: 0,
    completedActions: 0
  })
  const [loading, setLoading] = useState(true)
  const [recentAnalyses, setRecentAnalyses] = useState([])

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        // Fetch recent analyses
        const analysesResponse = await fetch('/api/credit/analyze')
        if (analysesResponse.ok) {
          const { analyses } = await analysesResponse.json()
          setRecentAnalyses(analyses || [])
          
          // Calculate stats
          const latestAnalysis = analyses?.[0]
          setStats({
            fundabilityScore: latestAnalysis?.fundabilityScore || null,
            completedAnalyses: analyses?.length || 0,
            recommendedActions: latestAnalysis?.recommendations?.length || 0,
            completedActions: Math.floor(Math.random() * 3) // Mock data
          })
        }
      } catch (error) {
        console.error('Failed to fetch dashboard data:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchDashboardData()
  }, [])

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <LoadingSpinner size="lg" />
      </div>
    )
  }

  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-display font-bold text-white mb-2">
              Welcome back, {session?.user?.name?.split(' ')[0]}!
            </h1>
            <p className="text-[#8892B0]">
              Here's your credit fundability overview and next steps
            </p>
          </div>
          <div className="mt-4 md:mt-0">
            <Link href="/dashboard/analysis">
              <Button size="lg">
                <Sparkles className="mr-2 h-5 w-5" />
                New Analysis
              </Button>
            </Link>
          </div>
        </div>
      </motion.div>

      {/* Stats Cards */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="relative overflow-hidden">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-[#8892B0]">
                Fundability Score
              </CardTitle>
              <BarChart3 className="h-4 w-4 text-[#00D9FF]" />
            </CardHeader>
            <CardContent>
              <div className="flex items-center space-x-4">
                {stats.fundabilityScore !== null ? (
                  <>
                    <CircularProgress 
                      value={stats.fundabilityScore} 
                      size={60}
                      strokeWidth={6}
                      showValue={false}
                      color={stats.fundabilityScore >= 70 ? 'success' : stats.fundabilityScore >= 40 ? 'warning' : 'danger'}
                    />
                    <div>
                      <div className="text-2xl font-bold text-white">{stats.fundabilityScore}</div>
                      <p className="text-xs text-[#8892B0]">out of 100</p>
                    </div>
                  </>
                ) : (
                  <div className="text-[#8892B0]">No analysis yet</div>
                )}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-[#8892B0]">
                Completed Analyses
              </CardTitle>
              <FileText className="h-4 w-4 text-[#00D9FF]" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-white">{stats.completedAnalyses}</div>
              <p className="text-xs text-[#8892B0]">
                +{stats.completedAnalyses} from last month
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-[#8892B0]">
                Action Items
              </CardTitle>
              <Target className="h-4 w-4 text-[#00D9FF]" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-white">{stats.recommendedActions}</div>
              <p className="text-xs text-[#8892B0]">
                {stats.completedActions} completed
              </p>
              {stats.recommendedActions > 0 && (
                <Progress 
                  value={stats.completedActions} 
                  max={stats.recommendedActions}
                  className="mt-2"
                  color="success"
                />
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-[#8892B0]">
                Account Tier
              </CardTitle>
              <CreditCard className="h-4 w-4 text-[#00D9FF]" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-white">{session?.user?.role}</div>
              <p className="text-xs text-[#8892B0]">
                {session?.user?.role === 'FREE' ? 'Upgrade for more features' : 'All features unlocked'}
              </p>
            </CardContent>
          </Card>
        </div>
      </motion.div>

      {/* Quick Actions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
      >
        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Link href="/dashboard/analysis">
                <div className="flex items-center p-4 border border-[#333333] rounded-lg hover:bg-[#222222] transition-colors cursor-pointer">
                  <BarChart3 className="h-8 w-8 text-[#00D9FF] mr-3" />
                  <div>
                    <div className="font-semibold text-white">Credit Analysis</div>
                    <div className="text-sm text-[#8892B0]">Get your fundability score</div>
                  </div>
                  <ArrowRight className="h-5 w-5 text-[#8892B0] ml-auto" />
                </div>
              </Link>

              <Link href="/dashboard/vendors">
                <div className="flex items-center p-4 border border-[#333333] rounded-lg hover:bg-[#222222] transition-colors cursor-pointer">
                  <CreditCard className="h-8 w-8 text-[#00D9FF] mr-3" />
                  <div>
                    <div className="font-semibold text-white">Vendor Tradelines</div>
                    <div className="text-sm text-[#8892B0]">Browse credit opportunities</div>
                  </div>
                  <ArrowRight className="h-5 w-5 text-[#8892B0] ml-auto" />
                </div>
              </Link>

              <Link href="/dashboard/action-plan">
                <div className="flex items-center p-4 border border-[#333333] rounded-lg hover:bg-[#222222] transition-colors cursor-pointer">
                  <Target className="h-8 w-8 text-[#00D9FF] mr-3" />
                  <div>
                    <div className="font-semibold text-white">Action Plan</div>
                    <div className="text-sm text-[#8892B0]">View your next steps</div>
                  </div>
                  <ArrowRight className="h-5 w-5 text-[#8892B0] ml-auto" />
                </div>
              </Link>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Recent Activity */}
      {recentAnalyses?.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Recent Analysis</CardTitle>
                <Link href="/dashboard/analysis">
                  <Button variant="outline" size="sm">View All</Button>
                </Link>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentAnalyses.slice(0, 3).map((analysis: any, index) => (
                  <div key={index} className="flex items-center justify-between p-3 border border-[#333333] rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-gradient-to-r from-[#00D9FF] to-[#B47EFF] rounded-full flex items-center justify-center">
                        <BarChart3 className="h-4 w-4 text-white" />
                      </div>
                      <div>
                        <div className="font-medium text-white">
                          Fundability Score: {analysis.fundabilityScore}
                        </div>
                        <div className="text-sm text-[#8892B0]">
                          {new Date(analysis.createdAt).toLocaleDateString()}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center text-sm text-[#8892B0]">
                      <CheckCircle className="h-4 w-4 mr-1 text-[#00FF88]" />
                      Complete
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      )}
    </div>
  )
}
