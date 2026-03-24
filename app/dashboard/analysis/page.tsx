
'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { CircularProgress, Progress } from '@/components/ui/progress'
import { LoadingSpinner } from '@/components/ui/loading'
import { 
  Upload, 
  FileText, 
  BarChart3, 
  TrendingUp, 
  TrendingDown,
  CheckCircle,
  XCircle,
  AlertCircle,
  Download,
  Sparkles,
  Brain
} from 'lucide-react'

interface CreditAnalysis {
  id: string
  fundabilityScore: number
  personalCreditScore: number | null
  businessCreditScore: number | null
  hasLlc: boolean
  hasEin: boolean
  hasNaics: boolean
  hasBankAccount: boolean
  hasTradeLines: boolean
  strengths: string[]
  weaknesses: string[]
  recommendations: string[]
  aiGuidance: string | null
  createdAt: string
}

export default function CreditAnalysisPage() {
  const [analysis, setAnalysis] = useState<CreditAnalysis | null>(null)
  const [loading, setLoading] = useState(false)
  const [analyzing, setAnalyzing] = useState(false)
  const [uploadedFile, setUploadedFile] = useState<File | null>(null)
  const [dragActive, setDragActive] = useState(false)

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true)
    } else if (e.type === 'dragleave') {
      setDragActive(false)
    }
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(false)
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0]
      if (file.type === 'application/pdf') {
        setUploadedFile(file)
      }
    }
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0]
      if (file.type === 'application/pdf') {
        setUploadedFile(file)
      }
    }
  }

  const startAnalysis = async () => {
    setAnalyzing(true)
    
    try {
      const formData = new FormData()
      if (uploadedFile) {
        formData.append('file', uploadedFile)
      }

      const response = await fetch('/api/credit/analyze', {
        method: 'POST',
        body: formData
      })

      if (response.ok) {
        const { analysis } = await response.json()
        setAnalysis(analysis)
      } else {
        console.error('Analysis failed')
      }
    } catch (error) {
      console.error('Analysis error:', error)
    } finally {
      setAnalyzing(false)
    }
  }

  const loadLatestAnalysis = async () => {
    setLoading(true)
    try {
      const response = await fetch('/api/credit/analyze')
      if (response.ok) {
        const { analyses } = await response.json()
        if (analyses?.[0]) {
          setAnalysis(analyses[0])
        }
      }
    } catch (error) {
      console.error('Failed to load analysis:', error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadLatestAnalysis()
  }, [])

  const getScoreColor = (score: number) => {
    if (score >= 70) return 'success'
    if (score >= 40) return 'warning'
    return 'danger'
  }

  const getScoreStatus = (score: number) => {
    if (score >= 70) return { text: 'Excellent', color: 'text-[#00FF88]' }
    if (score >= 40) return { text: 'Good', color: 'text-[#FFB800]' }
    return { text: 'Needs Work', color: 'text-[#FF3366]' }
  }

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
              Credit Analysis
            </h1>
            <p className="text-[#8892B0]">
              Upload your credit report or get instant analysis based on your profile
            </p>
          </div>
        </div>
      </motion.div>

      {!analysis && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <Card>
            <CardHeader>
              <CardTitle>Start Your Credit Analysis</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* File Upload Area */}
              <div
                className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
                  dragActive 
                    ? 'border-[#00D9FF] bg-[#00D9FF]/5' 
                    : uploadedFile
                    ? 'border-[#00FF88] bg-[#00FF88]/5'
                    : 'border-[#333333] hover:border-[#555555]'
                }`}
                onDragEnter={handleDrag}
                onDragLeave={handleDrag}
                onDragOver={handleDrag}
                onDrop={handleDrop}
              >
                {uploadedFile ? (
                  <div className="space-y-4">
                    <CheckCircle className="h-12 w-12 text-[#00FF88] mx-auto" />
                    <div>
                      <p className="text-white font-medium">File Ready for Analysis</p>
                      <p className="text-[#8892B0] text-sm mt-1">{uploadedFile.name}</p>
                    </div>
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={() => setUploadedFile(null)}
                    >
                      Remove File
                    </Button>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <Upload className="h-12 w-12 text-[#8892B0] mx-auto" />
                    <div>
                      <p className="text-white font-medium">Upload Your Credit Report</p>
                      <p className="text-[#8892B0] text-sm mt-1">
                        Drag and drop your PDF credit report here, or click to browse
                      </p>
                    </div>
                    <input
                      type="file"
                      accept=".pdf"
                      onChange={handleFileChange}
                      className="hidden"
                      id="file-upload"
                    />
                    <label htmlFor="file-upload">
                      <Button variant="outline" size="sm" className="cursor-pointer">
                        Browse Files
                      </Button>
                    </label>
                  </div>
                )}
              </div>

              <div className="text-center">
                <div className="relative">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-[#333333]" />
                  </div>
                  <div className="relative flex justify-center text-sm">
                    <span className="px-2 bg-[#1A1A1A] text-[#8892B0]">OR</span>
                  </div>
                </div>
              </div>

              <div className="text-center space-y-4">
                <p className="text-[#8892B0]">
                  Get instant analysis based on your current profile
                </p>
                <Button 
                  size="lg" 
                  onClick={startAnalysis}
                  loading={analyzing}
                  className="w-full md:w-auto"
                >
                  <Sparkles className="mr-2 h-5 w-5" />
                  {analyzing ? 'Analyzing...' : 'Start Analysis'}
                </Button>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      )}

      {analyzing && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <Card>
            <CardContent className="py-12">
              <div className="text-center space-y-4">
                <div className="animate-pulse">
                  <Brain className="h-16 w-16 text-[#00D9FF] mx-auto" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-white mb-2">
                    Analyzing Your Credit Profile
                  </h3>
                  <p className="text-[#8892B0]">
                    Our AI is calculating your fundability score and generating personalized recommendations...
                  </p>
                </div>
                <div className="max-w-md mx-auto">
                  <Progress value={75} className="mb-2" />
                  <p className="text-sm text-[#8892B0]">Processing data...</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      )}

      {analysis && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="space-y-6"
        >
          {/* Fundability Score */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Your Fundability Score</CardTitle>
                <Button variant="outline" size="sm">
                  <Download className="mr-2 h-4 w-4" />
                  Export Report
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col md:flex-row items-center md:items-start space-y-6 md:space-y-0 md:space-x-8">
                <div className="text-center md:text-left">
                  <CircularProgress 
                    value={analysis.fundabilityScore} 
                    size={140}
                    strokeWidth={10}
                    color={getScoreColor(analysis.fundabilityScore)}
                  />
                </div>
                <div className="flex-1 space-y-4">
                  <div>
                    <div className="flex items-center space-x-2 mb-2">
                      <span className="text-2xl font-bold text-white">
                        {analysis.fundabilityScore}/100
                      </span>
                      <span className={`font-medium ${getScoreStatus(analysis.fundabilityScore).color}`}>
                        {getScoreStatus(analysis.fundabilityScore).text}
                      </span>
                    </div>
                    <p className="text-[#8892B0]">
                      Your current fundability based on business structure, credit profile, and tradeline potential.
                    </p>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    {analysis.personalCreditScore && (
                      <div>
                        <p className="text-sm text-[#8892B0] mb-1">Personal Credit</p>
                        <p className="text-xl font-semibold text-white">{analysis.personalCreditScore}</p>
                      </div>
                    )}
                    {analysis.businessCreditScore && (
                      <div>
                        <p className="text-sm text-[#8892B0] mb-1">Business Credit</p>
                        <p className="text-xl font-semibold text-white">{analysis.businessCreditScore}</p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Credit Factors */}
          <div className="grid md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <CheckCircle className="mr-2 h-5 w-5 text-[#00FF88]" />
                  Strengths
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {analysis.strengths.map((strength, index) => (
                    <div key={index} className="flex items-center space-x-3">
                      <CheckCircle className="h-4 w-4 text-[#00FF88] flex-shrink-0" />
                      <span className="text-[#E5E4E2]">{strength}</span>
                    </div>
                  ))}
                  {analysis.strengths.length === 0 && (
                    <p className="text-[#8892B0] text-sm">No strengths identified yet. Complete your analysis to see your strong points.</p>
                  )}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <AlertCircle className="mr-2 h-5 w-5 text-[#FFB800]" />
                  Areas for Improvement
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {analysis.weaknesses.map((weakness, index) => (
                    <div key={index} className="flex items-center space-x-3">
                      <AlertCircle className="h-4 w-4 text-[#FFB800] flex-shrink-0" />
                      <span className="text-[#E5E4E2]">{weakness}</span>
                    </div>
                  ))}
                  {analysis.weaknesses.length === 0 && (
                    <p className="text-[#8892B0] text-sm">Great! No major weaknesses identified.</p>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Factor Checklist */}
          <Card>
            <CardHeader>
              <CardTitle>Fundability Factors</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-[#E5E4E2]">Business Entity (LLC/Corp)</span>
                    {analysis.hasLlc ? (
                      <CheckCircle className="h-5 w-5 text-[#00FF88]" />
                    ) : (
                      <XCircle className="h-5 w-5 text-[#FF3366]" />
                    )}
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[#E5E4E2]">EIN Number</span>
                    {analysis.hasEin ? (
                      <CheckCircle className="h-5 w-5 text-[#00FF88]" />
                    ) : (
                      <XCircle className="h-5 w-5 text-[#FF3366]" />
                    )}
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[#E5E4E2]">NAICS Code</span>
                    {analysis.hasNaics ? (
                      <CheckCircle className="h-5 w-5 text-[#00FF88]" />
                    ) : (
                      <XCircle className="h-5 w-5 text-[#FF3366]" />
                    )}
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-[#E5E4E2]">Business Bank Account</span>
                    {analysis.hasBankAccount ? (
                      <CheckCircle className="h-5 w-5 text-[#00FF88]" />
                    ) : (
                      <XCircle className="h-5 w-5 text-[#FF3366]" />
                    )}
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[#E5E4E2]">Vendor Tradelines</span>
                    {analysis.hasTradeLines ? (
                      <CheckCircle className="h-5 w-5 text-[#00FF88]" />
                    ) : (
                      <XCircle className="h-5 w-5 text-[#FF3366]" />
                    )}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Recommendations */}
          <Card>
            <CardHeader>
              <CardTitle>Recommended Actions</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {analysis.recommendations.map((recommendation, index) => (
                  <div key={index} className="flex items-start space-x-3 p-4 bg-[#0A0E27] rounded-lg border border-[#333333]">
                    <div className="w-6 h-6 bg-[#00D9FF] rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-[#0A0E27] text-sm font-bold">{index + 1}</span>
                    </div>
                    <span className="text-[#E5E4E2]">{recommendation}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* AI Guidance */}
          {analysis.aiGuidance && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Brain className="mr-2 h-5 w-5 text-[#B47EFF]" />
                  AI Guidance
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="bg-gradient-to-r from-[#B47EFF]/10 to-[#00D9FF]/10 p-4 rounded-lg border border-[#B47EFF]/20">
                  <div className="whitespace-pre-wrap text-[#E5E4E2]">
                    {analysis.aiGuidance}
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 pt-6">
            <Button size="lg" onClick={startAnalysis} loading={analyzing}>
              <Sparkles className="mr-2 h-5 w-5" />
              Run New Analysis
            </Button>
            <Button variant="outline" size="lg">
              <FileText className="mr-2 h-5 w-5" />
              View Action Plan
            </Button>
          </div>
        </motion.div>
      )}
    </div>
  )
}
