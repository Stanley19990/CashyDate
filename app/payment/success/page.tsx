"use client"
import { useEffect, useState } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { useUser } from "../../../contexts/UserContext"
import Navbar from "../../../components/Navbar"
import { CheckCircle, Crown, Loader2 } from "lucide-react"

export default function PaymentSuccessPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const { user, setUser } = useUser()
  const [isVerifying, setIsVerifying] = useState(true)
  const [verificationStatus, setVerificationStatus] = useState<"success" | "failed" | "pending">("pending")

  useEffect(() => {
    const verifyPayment = async () => {
      const transactionId = searchParams.get("transaction_id") || searchParams.get("reference")
      const method = searchParams.get("method") as "monetbil" | "coolpay"

      if (transactionId && method) {
        try {
          const response = await fetch("/api/payment/verify", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ transactionId, method }),
          })

          const data = await response.json()

          if (data.success) {
            setVerificationStatus("success")
            // Update user context
            if (user) {
              setUser({ ...user, has_paid: true, is_premium: true })
            }
          } else {
            setVerificationStatus("failed")
          }
        } catch (error) {
          console.error("Payment verification error:", error)
          setVerificationStatus("failed")
        }
      } else {
        setVerificationStatus("success") // Assume success if no verification needed
      }

      setIsVerifying(false)
    }

    verifyPayment()
  }, [searchParams, user, setUser])

  if (isVerifying) {
    return (
      <div className="min-h-screen">
        <Navbar />
        <div className="flex items-center justify-center min-h-[80vh]">
          <div className="text-center">
            <Loader2 className="w-16 h-16 text-pink-400 animate-spin mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-white mb-2">Verifying Payment...</h2>
            <p className="text-white/70">Please wait while we confirm your payment</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen">
      <Navbar />
      <div className="px-4 py-12">
        <div className="max-w-2xl mx-auto text-center">
          <div className="glass-effect rounded-3xl p-12">
            {verificationStatus === "success" ? (
              <>
                <CheckCircle className="w-24 h-24 text-green-400 mx-auto mb-6" />
                <Crown className="w-16 h-16 text-yellow-400 mx-auto mb-6" />
                <h1 className="text-4xl font-bold text-white mb-4">Payment Successful! 🎉</h1>
                <p className="text-xl text-white/70 mb-8">
                  Welcome to CashyDate Premium! You now have unlimited access to all features.
                </p>
                <div className="space-y-4 mb-8">
                  <div className="flex items-center justify-center space-x-2 text-white">
                    <CheckCircle className="w-5 h-5 text-green-400" />
                    <span>Unlimited messaging unlocked</span>
                  </div>
                  <div className="flex items-center justify-center space-x-2 text-white">
                    <CheckCircle className="w-5 h-5 text-green-400" />
                    <span>Full profile access enabled</span>
                  </div>
                  <div className="flex items-center justify-center space-x-2 text-white">
                    <CheckCircle className="w-5 h-5 text-green-400" />
                    <span>VIP badge activated</span>
                  </div>
                </div>
                <button
                  onClick={() => router.push("/dashboard")}
                  className="bg-gradient-to-r from-pink-500 to-purple-500 px-8 py-4 rounded-full text-white font-bold text-lg hover:from-pink-600 hover:to-purple-600 transition-all pulse-glow"
                >
                  Start Exploring Premium Features
                </button>
              </>
            ) : (
              <>
                <div className="w-24 h-24 bg-red-500 rounded-full flex items-center justify-center mx-auto mb-6">
                  <span className="text-white text-4xl">✕</span>
                </div>
                <h1 className="text-4xl font-bold text-white mb-4">Payment Failed</h1>
                <p className="text-xl text-white/70 mb-8">
                  There was an issue processing your payment. Please try again.
                </p>
                <div className="space-x-4">
                  <button
                    onClick={() => router.push("/payment")}
                    className="bg-gradient-to-r from-pink-500 to-purple-500 px-6 py-3 rounded-full text-white font-bold hover:from-pink-600 hover:to-purple-600 transition-all"
                  >
                    Try Again
                  </button>
                  <button
                    onClick={() => router.push("/dashboard")}
                    className="border border-white/20 px-6 py-3 rounded-full text-white font-bold hover:bg-white/10 transition-all"
                  >
                    Go to Dashboard
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
