
'use client'

import { useState } from 'react'
import { useSession, signOut } from 'next-auth/react'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { 
  User, 
  Mail, 
  Bell, 
  CreditCard, 
  Shield,
  LogOut,
  Save,
  Crown,
  Zap
} from 'lucide-react'

export default function SettingsPage() {
  const { data: session } = useSession()
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({
    name: session?.user?.name || '',
    email: session?.user?.email || '',
    notifications: {
      analysisComplete: true,
      weeklyDigest: true,
      promotions: false
    }
  })

  const handleInputChange = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  const handleNotificationChange = (field: string, value: boolean) => {
    setFormData(prev => ({
      ...prev,
      notifications: { ...prev.notifications, [field]: value }
    }))
  }

  const handleSave = async () => {
    setLoading(true)
    // Simulate save
    await new Promise(resolve => setTimeout(resolve, 1000))
    setLoading(false)
  }

  const handleSignOut = () => {
    signOut({ callbackUrl: '/' })
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h1 className="text-3xl font-display font-bold text-white mb-2">
          Account Settings
        </h1>
        <p className="text-[#8892B0]">
          Manage your account preferences and subscription
        </p>
      </motion.div>

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          {/* Profile Settings */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <User className="mr-2 h-5 w-5" />
                  Profile Information
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-[#E5E4E2] mb-2">
                    Full Name
                  </label>
                  <Input
                    value={formData.name}
                    onChange={(e) => handleInputChange('name', e.target.value)}
                    placeholder="Enter your full name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#E5E4E2] mb-2">
                    Email Address
                  </label>
                  <Input
                    type="email"
                    value={formData.email}
                    onChange={(e) => handleInputChange('email', e.target.value)}
                    placeholder="Enter your email"
                  />
                </div>
                <Button onClick={handleSave} loading={loading}>
                  <Save className="mr-2 h-4 w-4" />
                  Save Changes
                </Button>
              </CardContent>
            </Card>
          </motion.div>

          {/* Notification Settings */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Bell className="mr-2 h-5 w-5" />
                  Notifications
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="text-[#E5E4E2] font-medium">Analysis Complete</h4>
                    <p className="text-sm text-[#8892B0]">Get notified when your credit analysis is ready</p>
                  </div>
                  <Button
                    variant={formData.notifications.analysisComplete ? 'primary' : 'outline'}
                    size="sm"
                    onClick={() => handleNotificationChange('analysisComplete', !formData.notifications.analysisComplete)}
                  >
                    {formData.notifications.analysisComplete ? 'On' : 'Off'}
                  </Button>
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="text-[#E5E4E2] font-medium">Weekly Progress Digest</h4>
                    <p className="text-sm text-[#8892B0]">Weekly summary of your credit building progress</p>
                  </div>
                  <Button
                    variant={formData.notifications.weeklyDigest ? 'primary' : 'outline'}
                    size="sm"
                    onClick={() => handleNotificationChange('weeklyDigest', !formData.notifications.weeklyDigest)}
                  >
                    {formData.notifications.weeklyDigest ? 'On' : 'Off'}
                  </Button>
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="text-[#E5E4E2] font-medium">Promotions & Tips</h4>
                    <p className="text-sm text-[#8892B0]">Special offers and credit building tips</p>
                  </div>
                  <Button
                    variant={formData.notifications.promotions ? 'primary' : 'outline'}
                    size="sm"
                    onClick={() => handleNotificationChange('promotions', !formData.notifications.promotions)}
                  >
                    {formData.notifications.promotions ? 'On' : 'Off'}
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Security */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Shield className="mr-2 h-5 w-5" />
                  Security
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="text-[#E5E4E2] font-medium">Password</h4>
                    <p className="text-sm text-[#8892B0]">Last updated 30 days ago</p>
                  </div>
                  <Button variant="outline" size="sm">
                    Change Password
                  </Button>
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="text-[#E5E4E2] font-medium">Two-Factor Authentication</h4>
                    <p className="text-sm text-[#8892B0]">Add an extra layer of security</p>
                  </div>
                  <Button variant="outline" size="sm">
                    Setup 2FA
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Current Plan */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <CreditCard className="mr-2 h-5 w-5" />
                  Current Plan
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center space-y-4">
                  <div className="w-16 h-16 bg-gradient-to-r from-[#00D9FF] to-[#B47EFF] rounded-full flex items-center justify-center mx-auto">
                    {session?.user?.role === 'FREE' ? (
                      <Zap className="h-8 w-8 text-white" />
                    ) : (
                      <Crown className="h-8 w-8 text-white" />
                    )}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white">{session?.user?.role}</h3>
                    <p className="text-[#8892B0] text-sm">
                      {session?.user?.role === 'FREE' 
                        ? '1 analysis per month'
                        : 'Unlimited analyses'
                      }
                    </p>
                  </div>
                  {session?.user?.role === 'FREE' && (
                    <Button size="sm" className="w-full">
                      <Crown className="mr-2 h-4 w-4" />
                      Upgrade to Pro
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Account Actions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            <Card>
              <CardHeader>
                <CardTitle>Account Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button variant="outline" size="sm" className="w-full justify-start">
                  <Mail className="mr-2 h-4 w-4" />
                  Export Data
                </Button>
                <Button variant="outline" size="sm" className="w-full justify-start">
                  <Shield className="mr-2 h-4 w-4" />
                  Privacy Settings
                </Button>
                <Button 
                  variant="danger" 
                  size="sm" 
                  className="w-full justify-start"
                  onClick={handleSignOut}
                >
                  <LogOut className="mr-2 h-4 w-4" />
                  Sign Out
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
