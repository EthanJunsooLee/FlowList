'use client'

import { useState } from 'react'
import { CheckCircle, AlertTriangle, Shield, Users, Eye, Lock } from 'lucide-react'

interface AgeVerificationProps {
  onVerify: () => void
}

export default function AgeVerification({ onVerify }: AgeVerificationProps) {
  const [ageConfirmed, setAgeConfirmed] = useState(false)
  const [agreementAccepted, setAgreementAccepted] = useState(false)
  const [showAgreement, setShowAgreement] = useState(false)

  const handleVerify = () => {
    if (ageConfirmed && agreementAccepted) {
      onVerify()
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="max-w-md w-full">
        <div className="text-center mb-8">
          <div className="w-20 h-20 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-white font-bold text-3xl">F</span>
          </div>
          <h1 className="text-white text-3xl font-bold mb-2">FlowList</h1>
          <p className="text-gray-400 text-lg">Anonymous Club & Bar Reviews</p>
        </div>

        <div className="card mb-6">
          <div className="flex items-center gap-3 mb-4">
            <AlertTriangle className="w-6 h-6 text-yellow-400" />
            <h2 className="text-white text-xl font-semibold">Age Verification Required</h2>
          </div>
          
          <p className="text-gray-300 mb-6">
            This app contains content related to alcohol and nightlife venues. 
            You must be 21 or older to use FlowList.
          </p>

          <div className="space-y-4">
            <label className="flex items-center gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={ageConfirmed}
                onChange={(e) => setAgeConfirmed(e.target.checked)}
                className="w-5 h-5 text-purple-600 bg-gray-800 border-gray-600 rounded focus:ring-purple-500 focus:ring-2"
              />
              <span className="text-white">
                I confirm that I am 21 years of age or older
              </span>
            </label>

            <label className="flex items-center gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={agreementAccepted}
                onChange={(e) => setAgreementAccepted(e.target.checked)}
                className="w-5 h-5 text-purple-600 bg-gray-800 border-gray-600 rounded focus:ring-purple-500 focus:ring-2"
              />
              <span className="text-white">
                I agree to the{' '}
                <button
                  onClick={() => setShowAgreement(true)}
                  className="text-purple-400 hover:text-purple-300 underline"
                >
                  Terms of Service and Privacy Policy
                </button>
              </span>
            </label>
          </div>
        </div>

        <div className="card mb-6">
          <h3 className="text-white font-semibold mb-4 flex items-center gap-2">
            <Shield className="w-5 h-5 text-green-400" />
            Your Privacy is Protected
          </h3>
          
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <Eye className="w-4 h-4 text-green-400" />
              <span className="text-gray-300 text-sm">No personal information required</span>
            </div>
            <div className="flex items-center gap-3">
              <Lock className="w-4 h-4 text-green-400" />
              <span className="text-gray-300 text-sm">Anonymous device ID only</span>
            </div>
            <div className="flex items-center gap-3">
              <Users className="w-4 h-4 text-green-400" />
              <span className="text-gray-300 text-sm">No accounts or sign-ups</span>
            </div>
          </div>
        </div>

        <button
          onClick={handleVerify}
          disabled={!ageConfirmed || !agreementAccepted}
          className="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <CheckCircle className="w-5 h-5 inline mr-2" />
          Enter FlowList
        </button>

        {showAgreement && (
          <div className="fixed inset-0 bg-black/80 backdrop-blur z-50 flex items-center justify-center p-4">
            <div className="bg-gray-900 rounded-2xl p-6 max-w-2xl max-h-[80vh] overflow-y-auto">
              <h2 className="text-white text-2xl font-bold mb-4">Terms of Service & Privacy Policy</h2>
              
              <div className="space-y-6 text-gray-300">
                <div>
                  <h3 className="text-white font-semibold mb-2">Age Requirement</h3>
                  <p>You must be 21 years or older to use FlowList. By using this app, you confirm you meet this age requirement.</p>
                </div>

                <div>
                  <h3 className="text-white font-semibold mb-2">Anonymous Usage</h3>
                  <p>FlowList is designed for anonymous use. We only collect a device ID to track your contributions. No personal information is required or stored.</p>
                </div>

                <div>
                  <h3 className="text-white font-semibold mb-2">Content Guidelines</h3>
                  <p>All reviews and ratings must be honest and respectful. No spam, harassment, or inappropriate content is allowed.</p>
                </div>

                <div>
                  <h3 className="text-white font-semibold mb-2">Responsible Use</h3>
                  <p>Please drink responsibly and follow all local laws and regulations. FlowList is not responsible for any actions taken based on reviews.</p>
                </div>

                <div>
                  <h3 className="text-white font-semibold mb-2">Data Privacy</h3>
                  <p>Your device ID and contributions are stored securely. We do not share personal information with third parties.</p>
                </div>

                <div>
                  <h3 className="text-white font-semibold mb-2">Moderation</h3>
                  <p>We reserve the right to remove inappropriate content and ban devices that violate our guidelines.</p>
                </div>
              </div>

              <div className="flex gap-3 mt-6">
                <button
                  onClick={() => setShowAgreement(false)}
                  className="flex-1 btn-secondary"
                >
                  Close
                </button>
                <button
                  onClick={() => {
                    setAgreementAccepted(true)
                    setShowAgreement(false)
                  }}
                  className="flex-1 btn-primary"
                >
                  I Accept
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
