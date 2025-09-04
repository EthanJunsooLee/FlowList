'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import AgeVerification from '@/components/AgeVerification'
import FlowListApp from '@/components/FlowListApp'
import { DeviceProvider } from '@/context/DeviceContext'

export default function Home() {
  const [isVerified, setIsVerified] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    // Check if user is already verified
    const verified = localStorage.getItem('flowlist-verified')
    if (verified === 'true') {
      setIsVerified(true)
    }
    setIsLoading(false)
  }, [])

  const handleVerification = () => {
    localStorage.setItem('flowlist-verified', 'true')
    setIsVerified(true)
  }

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-white font-bold text-2xl">F</span>
          </div>
          <div className="text-white text-xl font-semibold">Loading FlowList...</div>
        </div>
      </div>
    )
  }

  if (!isVerified) {
    return <AgeVerification onVerify={handleVerification} />
  }

  return (
    <DeviceProvider>
      <FlowListApp />
    </DeviceProvider>
  )
}
