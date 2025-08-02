"use client"
import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Heart, Home } from "lucide-react"

export default function NotFound() {
  const router = useRouter()
  const [countdown, setCountdown] = useState(3)

  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          router.push("/dashboard")
          return 0
        }
        return prev - 1
      })
    }, 1000)

    return () => clearInterval(timer)
  }, [router])

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="text-center">
        <div className="glass-effect rounded-3xl p-12 max-w-2xl mx-auto">
          <Heart className="w-24 h-24 text-pink-400 mx-auto mb-8 floating-animation" />

          <h1 className="text-6xl font-bold text-white mb-4">404</h1>

          <h2 className="text-3xl font-bold gradient-text mb-6">Oops! You're lost in the Sugar world 💋</h2>

          <p className="text-white/70 text-lg mb-8">
            The page you're looking for doesn't exist, but don't worry - there are plenty of sweet connections waiting
            for you!
          </p>

          <div className="bg-gradient-to-r from-pink-500/20 to-purple-500/20 border border-pink-400/30 rounded-2xl p-6 mb-8">
            <p className="text-white/80 mb-2">Redirecting you to your dashboard in:</p>
            <div className="text-4xl font-bold text-pink-400">{countdown}</div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => router.push("/dashboard")}
              className="bg-gradient-to-r from-pink-500 to-purple-500 px-8 py-4 rounded-full text-white font-bold text-lg hover:from-pink-600 hover:to-purple-600 transition-all pulse-glow flex items-center justify-center space-x-2"
            >
              <Home className="w-6 h-6" />
              <span>Go to Dashboard</span>
            </button>

            <button
              onClick={() => router.push("/")}
              className="glass-effect px-8 py-4 rounded-full text-white font-bold text-lg hover:bg-white/20 transition-all flex items-center justify-center space-x-2"
            >
              <Heart className="w-6 h-6" />
              <span>Back to Home</span>
            </button>
          </div>

          <div className="mt-8 text-white/50 text-sm">
            <p>Lost? Contact our support team for help!</p>
          </div>
        </div>
      </div>
    </div>
  )
}
