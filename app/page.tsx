
'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { 
  CreditCard, 
  TrendingUp, 
  Shield, 
  Zap, 
  Users, 
  Star,
  CheckCircle,
  ArrowRight,
  BarChart3,
  Target,
  Sparkles
} from 'lucide-react'

function AnimatedCounter({ end, duration = 2000 }: { end: number; duration?: number }) {
  const [count, setCount] = useState(0)
  const [ref, inView] = useInView({ threshold: 0.3, triggerOnce: true })

  useEffect(() => {
    if (!inView) return

    let start = 0
    const increment = end / (duration / 16)
    const timer = setInterval(() => {
      start += increment
      if (start >= end) {
        setCount(end)
        clearInterval(timer)
      } else {
        setCount(Math.floor(start))
      }
    }, 16)

    return () => clearInterval(timer)
  }, [inView, end, duration])

  return <span ref={ref}>{count.toLocaleString()}</span>
}

export default function LandingPage() {
  const [heroRef, heroInView] = useInView({ threshold: 0.3, triggerOnce: true })
  const [featuresRef, featuresInView] = useInView({ threshold: 0.3, triggerOnce: true })
  const [statsRef, statsInView] = useInView({ threshold: 0.3, triggerOnce: true })

  return (
    <div className="min-h-screen bg-[#0A0E27] text-white overflow-hidden">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-[#0A0E27]/80 backdrop-blur-md border-b border-[#333333]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-3">
              <Image
                src="https://static.abacusaicdn.net/images/01845892-3a66-4cfe-b514-3a33dc9e3397.png"
                alt="NXT LVL CREDIT Icon"
                width={32}
                height={32}
                className="w-8 h-8"
              />
              <Image
                src="https://static.abacusaicdn.net/images/e2e91a25-0a2d-48d3-8b3c-508bad887b4a.png"
                alt="NXT LVL CREDIT"
                width={150}
                height={32}
                className="h-8 w-auto"
              />
            </div>
            <nav className="hidden md:flex items-center space-x-8">
              <a href="#features" className="text-[#8892B0] hover:text-[#00D9FF] transition-colors">
                Features
              </a>
              <a href="#how-it-works" className="text-[#8892B0] hover:text-[#00D9FF] transition-colors">
                How It Works
              </a>
              <a href="#pricing" className="text-[#8892B0] hover:text-[#00D9FF] transition-colors">
                Pricing
              </a>
              <Link href="/auth/signin">
                <Button variant="outline" size="sm">Sign In</Button>
              </Link>
              <Link href="/auth/signup">
                <Button size="sm">Get Started</Button>
              </Link>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative py-20 lg:py-32 overflow-hidden" ref={heroRef}>
        <div className="absolute inset-0 bg-gradient-to-r from-[#00D9FF]/10 to-[#B47EFF]/10" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={heroInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8 }}
            >
              <h1 className="text-4xl lg:text-6xl font-display font-bold leading-tight mb-6">
                Transform Your Credit Into{' '}
                <span className="gradient-text">Fundable Capital</span>
              </h1>
              <p className="text-xl text-[#8892B0] mb-8 max-w-lg">
                AI-powered credit analysis and personalized action plans to unlock business funding opportunities
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/auth/signup">
                  <Button size="lg" className="w-full sm:w-auto">
                    <Sparkles className="mr-2 h-5 w-5" />
                    Get Your Free Analysis
                  </Button>
                </Link>
                <Button 
                  variant="outline" 
                  size="lg" 
                  className="w-full sm:w-auto"
                  onClick={() => document.getElementById('how-it-works')?.scrollIntoView({ behavior: 'smooth' })}
                >
                  <TrendingUp className="mr-2 h-5 w-5" />
                  See How It Works
                </Button>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={heroInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              <div className="relative aspect-video rounded-2xl overflow-hidden bg-gradient-to-br from-[#1A1A1A] to-[#0A0E27] border border-[#333333]">
                <Image
                  src="https://static.abacusaicdn.net/images/10bd7b92-ea24-4a4b-9875-4a7220ddfa08.png"
                  alt="NXT LVL CREDIT Dashboard"
                  fill
                  className="object-cover rounded-2xl"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A0E27]/60 to-transparent" />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Social Proof Bar */}
      <section className="py-12 border-y border-[#333333]" ref={statsRef}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={statsInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6 }}
            >
              <div className="text-3xl font-bold text-[#00D9FF] mb-2">
                <AnimatedCounter end={10000} />+
              </div>
              <div className="text-[#8892B0]">Businesses Funded</div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={statsInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div className="text-3xl font-bold text-[#00D9FF] mb-2">4.9/5</div>
              <div className="text-[#8892B0]">User Rating</div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={statsInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <div className="text-3xl font-bold text-[#00D9FF] mb-2">
                $<AnimatedCounter end={50} />K+
              </div>
              <div className="text-[#8892B0]">Average Funding Increase</div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20" ref={featuresRef}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-display font-bold mb-4">
              Building Fundable Credit Made <span className="gradient-text">Simple</span>
            </h2>
            <p className="text-xl text-[#8892B0] max-w-2xl mx-auto">
              Our AI-powered platform analyzes your credit profile and provides actionable insights to maximize your fundability
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: <BarChart3 className="h-8 w-8" />,
                title: 'AI Credit Scoring',
                description: 'Get your fundability score with detailed breakdowns and improvement recommendations'
              },
              {
                icon: <Target className="h-8 w-8" />,
                title: 'Fundability Analysis',
                description: 'Understand exactly what lenders look for and how to position yourself for approval'
              },
              {
                icon: <CheckCircle className="h-8 w-8" />,
                title: 'Personalized Action Plans',
                description: 'Step-by-step guidance tailored to your specific credit profile and goals'
              }
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={featuresInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.2 }}
              >
                <Card hover className="h-full text-center">
                  <CardHeader>
                    <div className="mx-auto w-16 h-16 bg-gradient-to-r from-[#00D9FF] to-[#B47EFF] rounded-full flex items-center justify-center text-white mb-4">
                      {feature.icon}
                    </div>
                    <CardTitle>{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-[#8892B0]">{feature.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-20 bg-[#121212]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-display font-bold mb-4">
              How It Works
            </h2>
            <p className="text-xl text-[#8892B0] max-w-2xl mx-auto">
              Three simple steps to transform your credit into fundable capital
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                step: '01',
                title: 'Connect Your Profile',
                description: 'Tell us about your business and credit goals',
                image: 'https://static.abacusaicdn.net/images/3cd8a9e0-caf3-4686-9a50-e4f15ce6cbf3.png'
              },
              {
                step: '02',
                title: 'Get AI Analysis',
                description: 'Our AI analyzes your fundability and identifies opportunities',
                image: 'https://static.abacusaicdn.net/images/3cd8a9e0-caf3-4686-9a50-e4f15ce6cbf3.png'
              },
              {
                step: '03',
                title: 'Execute Your Plan',
                description: 'Follow personalized recommendations to build fundable credit',
                image: 'https://static.abacusaicdn.net/images/adcf435f-e737-4d9c-9160-57ca1f143a05.png'
              }
            ].map((step, index) => (
              <div key={index} className="text-center">
                <div className="relative aspect-video rounded-xl overflow-hidden mb-6 bg-gradient-to-br from-[#1A1A1A] to-[#0A0E27] border border-[#333333]">
                  <Image
                    src={step.image}
                    alt={step.title}
                    fill
                    className="object-cover rounded-xl"
                  />
                </div>
                <div className="text-4xl font-display font-bold text-[#00D9FF] mb-4">{step.step}</div>
                <h3 className="text-xl font-semibold mb-2">{step.title}</h3>
                <p className="text-[#8892B0]">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Preview */}
      <section id="pricing" className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-display font-bold mb-4">
              Start Free, Scale As You <span className="gradient-text">Grow</span>
            </h2>
            <p className="text-xl text-[#8892B0] max-w-2xl mx-auto">
              Choose the plan that fits your credit building journey
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: 'Free',
                price: '$0',
                period: '/month',
                features: ['1 credit analysis per month', 'Basic fundability score', 'Limited vendor recommendations'],
                cta: 'Get Started Free',
                popular: false
              },
              {
                name: 'Pro',
                price: '$29',
                period: '/month',
                features: ['Unlimited credit analyses', 'Full vendor tradeline library', 'AI-powered action plans'],
                cta: 'Start Pro Trial',
                popular: true
              },
              {
                name: 'Elite',
                price: '$99',
                period: '/month',
                features: ['Everything in Pro', 'Soft-pull credit verification', 'Dedicated account manager'],
                cta: 'Go Elite',
                popular: false
              }
            ].map((plan, index) => (
              <Card key={index} className={`relative ${plan.popular ? 'ring-2 ring-[#00D9FF]' : ''}`}>
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                    <div className="bg-[#00D9FF] text-[#0A0E27] px-4 py-1 rounded-full text-sm font-semibold">
                      Most Popular
                    </div>
                  </div>
                )}
                <CardHeader>
                  <CardTitle className="text-center">{plan.name}</CardTitle>
                  <div className="text-center">
                    <span className="text-4xl font-bold">{plan.price}</span>
                    <span className="text-[#8892B0]">{plan.period}</span>
                  </div>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3 mb-8">
                    {plan.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center">
                        <CheckCircle className="h-5 w-5 text-[#00FF88] mr-3 flex-shrink-0" />
                        <span className="text-[#8892B0]">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Link href="/auth/signup">
                    <Button 
                      variant={plan.popular ? 'primary' : 'outline'} 
                      size="lg" 
                      className="w-full"
                    >
                      {plan.cta}
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 bg-gradient-to-r from-[#00D9FF]/10 to-[#B47EFF]/10">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl lg:text-4xl font-display font-bold mb-4">
            Ready to Build <span className="gradient-text">Fundable Credit</span>?
          </h2>
          <p className="text-xl text-[#8892B0] mb-8">
            Join thousands of entrepreneurs who have transformed their credit into capital
          </p>
          <Link href="/auth/signup">
            <Button size="lg" className="inline-flex items-center">
              Get Your Free Analysis
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
          <div className="flex items-center justify-center mt-6 text-sm text-[#8892B0]">
            <Shield className="h-4 w-4 mr-2" />
            SSL Secured • Privacy Protected • No Credit Check Required
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#121212] border-t border-[#333333] py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center space-x-3 mb-4 md:mb-0">
              <Image
                src="https://static.abacusaicdn.net/images/01845892-3a66-4cfe-b514-3a33dc9e3397.png"
                alt="NXT LVL CREDIT Icon"
                width={24}
                height={24}
                className="w-6 h-6"
              />
              <span className="text-[#8892B0]">© 2024 NXT LVL CREDIT. All rights reserved.</span>
            </div>
            <div className="flex space-x-6">
              <a href="#" className="text-[#8892B0] hover:text-[#00D9FF] transition-colors">Privacy</a>
              <a href="#" className="text-[#8892B0] hover:text-[#00D9FF] transition-colors">Terms</a>
              <a href="#" className="text-[#8892B0] hover:text-[#00D9FF] transition-colors">Contact</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
