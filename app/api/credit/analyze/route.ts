
export const dynamic = "force-dynamic";

import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/db'
import { generateCreditAnalysis } from '@/lib/credit-engine'
import { uploadFile } from '@/lib/s3'

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const formData = await request.formData()
    const file = formData.get('file') as File | null

    // Get user profile
    const profile = await prisma.userProfile.findUnique({
      where: { userId: session.user.id }
    })

    if (!profile) {
      return NextResponse.json(
        { error: 'Please complete your profile first' },
        { status: 400 }
      )
    }

    // Handle file upload if present
    let reportUrl: string | null = null
    if (file) {
      const buffer = Buffer.from(await file.arrayBuffer())
      const cloud_storage_path = await uploadFile(buffer, file.name)
      reportUrl = cloud_storage_path
    }

    // Generate credit analysis
    const analysisResult = generateCreditAnalysis(profile)

    // Get AI guidance if API key is available
    let aiGuidance: string | null = null
    if (process.env.ABACUSAI_API_KEY) {
      try {
        const aiResponse = await fetch('https://apps.abacus.ai/v1/chat/completions', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${process.env.ABACUSAI_API_KEY}`
          },
          body: JSON.stringify({
            model: 'gpt-4.1-mini',
            messages: [{
              role: 'user',
              content: `You are a credit analysis expert. Based on the following credit profile, provide a concise summary and top 3 action items:

Profile:
- Has LLC: ${analysisResult.hasLlc}
- Has EIN: ${analysisResult.hasEin}  
- Has NAICS: ${analysisResult.hasNaics}
- Personal Credit Score: ${analysisResult.personalCreditScore || 'Not provided'}
- Fundability Score: ${analysisResult.fundabilityScore}/100
- Credit Goals: ${profile.creditGoals?.join(', ') || 'Not specified'}
- Target Funding: $${profile.targetFunding?.toLocaleString() || 'Not specified'}

Provide a brief summary and exactly 3 actionable recommendations.`
            }],
            max_tokens: 500,
            temperature: 0.7
          })
        })

        if (aiResponse.ok) {
          const aiData = await aiResponse.json()
          aiGuidance = aiData.choices?.[0]?.message?.content || null
        }
      } catch (error) {
        console.error('AI guidance error:', error)
        // Continue without AI guidance
      }
    }

    // Save analysis to database
    const analysis = await prisma.creditAnalysis.create({
      data: {
        userId: session.user.id,
        ...analysisResult,
        aiGuidance,
        reportUrl
      }
    })

    // Log activity
    await prisma.activityLog.create({
      data: {
        userId: session.user.id,
        action: 'CREDIT_ANALYSIS',
        description: 'Completed credit analysis',
        metadata: { analysisId: analysis.id, fundabilityScore: analysis.fundabilityScore }
      }
    })

    return NextResponse.json({ analysis })
  } catch (error) {
    console.error('Credit analysis error:', error)
    return NextResponse.json(
      { error: 'Failed to generate credit analysis' },
      { status: 500 }
    )
  }
}

export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const analyses = await prisma.creditAnalysis.findMany({
      where: { userId: session.user.id },
      orderBy: { createdAt: 'desc' },
      take: 10
    })

    return NextResponse.json({ analyses })
  } catch (error) {
    console.error('Fetch analyses error:', error)
    return NextResponse.json(
      { error: 'Failed to fetch analyses' },
      { status: 500 }
    )
  }
}
