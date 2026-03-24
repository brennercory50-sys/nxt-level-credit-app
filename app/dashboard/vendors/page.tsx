
'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { LoadingSpinner } from '@/components/ui/loading'
import { 
  CreditCard, 
  ExternalLink, 
  CheckCircle, 
  Lock,
  Filter,
  Star,
  Clock,
  DollarSign,
  TrendingUp
} from 'lucide-react'

interface Vendor {
  id: number
  name: string
  category: string
  logo: string
  requirements: {
    llc: boolean
    ein: boolean
    minCreditScore: number
  }
  initialLimit: number
  reporting: string[]
  description: string
  applicationUrl: string
  difficulty: number
  estimatedApprovalTime: string
  qualified: boolean
  score: number
}

const CATEGORY_FILTERS = [
  'All Categories',
  'Office Supplies',
  'Shipping & Packaging',
  'Industrial Supplies',
  'Fleet Management'
]

export default function VendorsPage() {
  const [vendors, setVendors] = useState<Vendor[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedCategory, setSelectedCategory] = useState('All Categories')
  const [showQualifiedOnly, setShowQualifiedOnly] = useState(false)

  useEffect(() => {
    const fetchVendors = async () => {
      try {
        const response = await fetch('/api/vendors')
        if (response.ok) {
          const { vendors } = await response.json()
          setVendors(vendors || [])
        }
      } catch (error) {
        console.error('Failed to fetch vendors:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchVendors()
  }, [])

  const filteredVendors = vendors?.filter(vendor => {
    const categoryMatch = selectedCategory === 'All Categories' || vendor.category === selectedCategory
    const qualificationMatch = !showQualifiedOnly || vendor.qualified
    return categoryMatch && qualificationMatch
  })

  const qualifiedCount = vendors?.filter(v => v.qualified).length || 0
  const totalCount = vendors?.length || 0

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
              Vendor Tradelines
            </h1>
            <p className="text-[#8892B0]">
              Build business credit with vendor accounts that report to credit bureaus
            </p>
          </div>
          <div className="mt-4 md:mt-0 flex items-center space-x-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-[#00D9FF]">{qualifiedCount}</div>
              <div className="text-sm text-[#8892B0]">Qualified</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-white">{totalCount}</div>
              <div className="text-sm text-[#8892B0]">Total</div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Filters */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        <Card>
          <CardContent className="pt-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between space-y-4 md:space-y-0">
              <div className="flex flex-wrap gap-2">
                {CATEGORY_FILTERS.map((category) => (
                  <Button
                    key={category}
                    variant={selectedCategory === category ? 'primary' : 'outline'}
                    size="sm"
                    onClick={() => setSelectedCategory(category)}
                  >
                    {category}
                  </Button>
                ))}
              </div>
              <div className="flex items-center space-x-4">
                <Button
                  variant={showQualifiedOnly ? 'primary' : 'outline'}
                  size="sm"
                  onClick={() => setShowQualifiedOnly(!showQualifiedOnly)}
                >
                  <Filter className="mr-2 h-4 w-4" />
                  Qualified Only
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Vendor Grid */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
      >
        {filteredVendors?.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredVendors.map((vendor, index) => (
              <motion.div
                key={vendor.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className={`relative overflow-hidden ${vendor.qualified ? 'ring-2 ring-[#00D9FF]/50' : ''}`}>
                  {/* Qualification Badge */}
                  <div className="absolute top-4 right-4">
                    {vendor.qualified ? (
                      <div className="bg-[#00FF88] text-[#0A0E27] px-2 py-1 rounded-full text-xs font-semibold flex items-center">
                        <CheckCircle className="h-3 w-3 mr-1" />
                        Qualified
                      </div>
                    ) : (
                      <div className="bg-[#333333] text-[#8892B0] px-2 py-1 rounded-full text-xs font-semibold flex items-center">
                        <Lock className="h-3 w-3 mr-1" />
                        Locked
                      </div>
                    )}
                  </div>

                  <CardHeader>
                    <div className="flex items-center space-x-3">
                      <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center">
                        <span className="text-[#0A0E27] font-bold text-sm">
                          {vendor.name.substring(0, 2)}
                        </span>
                      </div>
                      <div>
                        <CardTitle className="text-lg">{vendor.name}</CardTitle>
                        <p className="text-sm text-[#8892B0]">{vendor.category}</p>
                      </div>
                    </div>
                  </CardHeader>

                  <CardContent className="space-y-4">
                    <p className="text-[#E5E4E2] text-sm">{vendor.description}</p>

                    {/* Key Metrics */}
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <div className="flex items-center text-sm text-[#8892B0] mb-1">
                          <DollarSign className="h-4 w-4 mr-1" />
                          Initial Limit
                        </div>
                        <div className="font-semibold text-white">
                          ${vendor.initialLimit.toLocaleString()}
                        </div>
                      </div>
                      <div>
                        <div className="flex items-center text-sm text-[#8892B0] mb-1">
                          <Clock className="h-4 w-4 mr-1" />
                          Approval Time
                        </div>
                        <div className="font-semibold text-white text-sm">
                          {vendor.estimatedApprovalTime}
                        </div>
                      </div>
                    </div>

                    {/* Requirements */}
                    <div>
                      <h4 className="text-sm font-medium text-[#E5E4E2] mb-2">Requirements</h4>
                      <div className="space-y-1">
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-[#8892B0]">LLC Required</span>
                          {vendor.requirements.llc ? (
                            <CheckCircle className="h-4 w-4 text-[#00FF88]" />
                          ) : (
                            <span className="text-[#8892B0]">No</span>
                          )}
                        </div>
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-[#8892B0]">EIN Required</span>
                          {vendor.requirements.ein ? (
                            <CheckCircle className="h-4 w-4 text-[#00FF88]" />
                          ) : (
                            <span className="text-[#8892B0]">No</span>
                          )}
                        </div>
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-[#8892B0]">Min Credit Score</span>
                          <span className="text-white font-medium">
                            {vendor.requirements.minCreditScore}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Reporting */}
                    <div>
                      <h4 className="text-sm font-medium text-[#E5E4E2] mb-2">Reports To</h4>
                      <div className="flex flex-wrap gap-1">
                        {vendor.reporting.map((bureau) => (
                          <span 
                            key={bureau}
                            className="px-2 py-1 bg-[#00D9FF]/20 text-[#00D9FF] rounded text-xs"
                          >
                            {bureau}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Difficulty */}
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-[#8892B0]">Difficulty</span>
                      <div className="flex">
                        {[1, 2, 3].map((star) => (
                          <Star
                            key={star}
                            className={`h-4 w-4 ${
                              star <= vendor.difficulty 
                                ? 'text-[#FFB800] fill-current' 
                                : 'text-[#333333]'
                            }`}
                          />
                        ))}
                      </div>
                    </div>

                    {/* Action Button */}
                    <div className="pt-2">
                      {vendor.qualified ? (
                        <Button 
                          size="sm" 
                          className="w-full"
                          onClick={() => window.open(vendor.applicationUrl, '_blank')}
                        >
                          <ExternalLink className="mr-2 h-4 w-4" />
                          Apply Now
                        </Button>
                      ) : (
                        <Button variant="outline" size="sm" className="w-full" disabled>
                          <Lock className="mr-2 h-4 w-4" />
                          Complete Requirements
                        </Button>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        ) : (
          <Card>
            <CardContent className="py-12 text-center">
              <CreditCard className="h-16 w-16 text-[#333333] mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-white mb-2">
                No vendors found
              </h3>
              <p className="text-[#8892B0] mb-4">
                Try adjusting your filters or complete your profile to see more options
              </p>
            </CardContent>
          </Card>
        )}
      </motion.div>
    </div>
  )
}
