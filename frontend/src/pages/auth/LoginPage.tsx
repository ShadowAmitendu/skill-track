import { useEffect, useState } from 'react'

import { LoginForm } from '@/components/login-form'
import { AuthSplitLayout } from '@/features/auth/AuthSplitLayout'

export default function LoginPage() {
  const [isOtpStep, setIsOtpStep] = useState(false)

  useEffect(() => {
    void import('@/pages/auth/RegisterPage')
    void import('@/pages/student/DashboardPage')
    void import('@/pages/provider/DashboardPage')
    void import('@/pages/admin/DashboardPage')
  }, [])

  return (
    <AuthSplitLayout coverAlt="Skill-Track login cover" centered={isOtpStep}>
      <LoginForm onStepChange={(step) => setIsOtpStep(step === 'otp')} />
    </AuthSplitLayout>
  )
}
