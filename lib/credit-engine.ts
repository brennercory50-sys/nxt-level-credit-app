
interface UserProfile {
  hasBusinessEntity: boolean
  ein: string | null
  naicsCode: string | null
  estimatedCreditScore: number | null
}

interface CreditAnalysisResult {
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
}

export function calculateFundabilityScore(profile: UserProfile): number {
  let score = 0

  // Entity Formation (35 points max)
  if (profile.hasBusinessEntity) {
    score += 20 // LLC/Corporation: 20 points
  }
  if (profile.ein) {
    score += 15 // EIN: 15 points
  }

  // Banking & Tradelines (30 points max)
  // For MVP, we'll assume bank account exists if they have business entity
  if (profile.hasBusinessEntity) {
    score += 10 // Bank Account: 10 points
    score += 20 // Tradelines: 20 points (estimated)
  }

  // Personal Credit (30 points max)
  if (profile.estimatedCreditScore) {
    const creditContribution = ((profile.estimatedCreditScore - 300) / 550) * 30
    score += Math.max(0, Math.min(30, creditContribution))
  }

  // NAICS Code (5 points bonus)
  if (profile.naicsCode) {
    score += 5
  }

  return Math.round(Math.max(0, Math.min(100, score)))
}

export function simulateBusinessCreditScore(fundabilityScore: number, hasEntity: boolean): number | null {
  if (!hasEntity) return null
  
  // Business credit simulation based on fundability
  // Paydex-style score (0-100)
  const baseScore = Math.floor(fundabilityScore * 0.8)
  const randomVariation = Math.floor(Math.random() * 10) - 5
  return Math.max(0, Math.min(100, baseScore + randomVariation))
}

export function generateCreditAnalysis(profile: UserProfile): CreditAnalysisResult {
  const fundabilityScore = calculateFundabilityScore(profile)
  const businessCreditScore = simulateBusinessCreditScore(fundabilityScore, profile.hasBusinessEntity)
  
  const hasLlc = profile.hasBusinessEntity
  const hasEin = !!profile.ein
  const hasNaics = !!profile.naicsCode
  const hasBankAccount = hasLlc // Simplified assumption
  const hasTradeLines = hasLlc // Simplified assumption

  const strengths: string[] = []
  const weaknesses: string[] = []
  const recommendations: string[] = []

  // Analyze strengths
  if (hasLlc) strengths.push('Business entity established')
  if (hasEin) strengths.push('EIN obtained')
  if (hasNaics) strengths.push('NAICS code registered')
  if (profile.estimatedCreditScore && profile.estimatedCreditScore > 700) {
    strengths.push('Strong personal credit score')
  }

  // Analyze weaknesses
  if (!hasLlc) weaknesses.push('No business entity formed')
  if (!hasEin) weaknesses.push('No EIN registered')
  if (!hasNaics) weaknesses.push('No NAICS code assigned')
  if (profile.estimatedCreditScore && profile.estimatedCreditScore < 650) {
    weaknesses.push('Personal credit needs improvement')
  }

  // Generate recommendations
  if (!hasLlc) {
    recommendations.push('Form an LLC or Corporation to establish business credit')
  }
  if (!hasEin) {
    recommendations.push('Apply for an EIN with the IRS')
  }
  if (!hasNaics) {
    recommendations.push('Register a NAICS code for your business')
  }
  if (!hasTradeLines) {
    recommendations.push('Establish vendor tradelines with net payment terms')
  }
  if (profile.estimatedCreditScore && profile.estimatedCreditScore < 700) {
    recommendations.push('Improve personal credit score to increase fundability')
  }

  return {
    fundabilityScore,
    personalCreditScore: profile.estimatedCreditScore,
    businessCreditScore,
    hasLlc,
    hasEin,
    hasNaics,
    hasBankAccount,
    hasTradeLines,
    strengths,
    weaknesses,
    recommendations
  }
}

export const VENDOR_TRADELINES = [
  {
    id: 1,
    name: 'Staples',
    category: 'Office Supplies',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/fe/Staples%2C_Inc._logo.svg/2560px-Staples%2C_Inc._logo.svg.png',
    requirements: {
      llc: true,
      ein: true,
      minCreditScore: 650
    },
    initialLimit: 500,
    reporting: ['DNB', 'Experian'],
    description: 'Office supplies and business equipment',
    applicationUrl: 'https://www.staples.com/business-credit',
    difficulty: 2,
    estimatedApprovalTime: '3-5 business days'
  },
  {
    id: 2,
    name: 'Uline',
    category: 'Shipping & Packaging',
    logo: 'https://pbs.twimg.com/media/G2LhSmCXsAE-3yJ.jpg',
    requirements: {
      llc: true,
      ein: true,
      minCreditScore: 600
    },
    initialLimit: 1000,
    reporting: ['DNB', 'Experian', 'Equifax'],
    description: 'Shipping, packaging and warehouse supplies',
    applicationUrl: 'https://www.uline.com/Account/Apply',
    difficulty: 1,
    estimatedApprovalTime: '1-3 business days'
  },
  {
    id: 3,
    name: 'Quill',
    category: 'Office Supplies',
    logo: 'https://upload.wikimedia.org/wikipedia/en/thumb/1/10/Quill_Corporation_logo.png/250px-Quill_Corporation_logo.png',
    requirements: {
      llc: false,
      ein: true,
      minCreditScore: 600
    },
    initialLimit: 300,
    reporting: ['DNB'],
    description: 'Office supplies and business products',
    applicationUrl: 'https://www.quill.com/business-credit',
    difficulty: 1,
    estimatedApprovalTime: '1-2 business days'
  },
  {
    id: 4,
    name: 'Grainger',
    category: 'Industrial Supplies',
    logo: 'https://pbs.twimg.com/profile_images/1214663152970993665/NU8z6mx9_400x400.jpg',
    requirements: {
      llc: true,
      ein: true,
      minCreditScore: 700
    },
    initialLimit: 2000,
    reporting: ['DNB', 'Experian', 'Equifax'],
    description: 'Industrial and maintenance supplies',
    applicationUrl: 'https://www.grainger.com/content/business-account-application',
    difficulty: 3,
    estimatedApprovalTime: '5-7 business days'
  },
  {
    id: 5,
    name: 'WEX Fleet Cards',
    category: 'Fleet Management',
    logo: 'https://pbs.twimg.com/profile_images/1491816920596815879/SCPctTXD_400x400.png',
    requirements: {
      llc: true,
      ein: true,
      minCreditScore: 680
    },
    initialLimit: 5000,
    reporting: ['DNB', 'Experian'],
    description: 'Fleet fuel cards and expense management',
    applicationUrl: 'https://www.wexinc.com/solutions/fleet-cards',
    difficulty: 2,
    estimatedApprovalTime: '3-7 business days'
  }
]

export function matchVendorsToProfile(profile: UserProfile): Array<any> {
  return VENDOR_TRADELINES.map(vendor => {
    let score = 100
    let qualified = true

    // Check LLC requirement
    if (vendor.requirements.llc && !profile.hasBusinessEntity) {
      score -= 50
      qualified = false
    }

    // Check EIN requirement
    if (vendor.requirements.ein && !profile.ein) {
      score -= 50
      qualified = false
    }

    // Check credit score requirement
    if (profile.estimatedCreditScore && profile.estimatedCreditScore < vendor.requirements.minCreditScore) {
      score -= 40
      qualified = false
    }

    // Adjust for difficulty
    score -= vendor.difficulty * 10

    return {
      ...vendor,
      qualified,
      score: Math.max(0, score)
    }
  }).sort((a, b) => b.score - a.score)
}
