"use client"
import { useState } from "react"
import Image from "next/image"
import { X, Heart, MessageCircle, Sparkles } from "lucide-react"

interface MatchModalProps {
  isOpen: boolean
  onClose: () => void
  currentUser: any
  matchedUser: any
  onSendMessage: () => void
}

export default function MatchModal({ isOpen, onClose, currentUser, matchedUser, onSendMessage }: MatchModalProps) {
  const [showConfetti, setShowConfetti] = useState(true)

  if (!isOpen || !matchedUser) return null

  return (
    <div className="fixed inset-0 bg-black/90 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      {/* Confetti Effect */}
      {showConfetti && (
        <div className="absolute inset-0 pointer-events-none">
          {[...Array(50)].map((_, i) => (
            <div
              key={i}
              className="absolute animate-bounce"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 2}s`,
                animationDuration: `${2 + Math.random() * 2}s`,
              }}
            >
              <Sparkles className="w-4 h-4 text-yellow-400" />
            </div>
          ))}
        </div>
      )}

      <div className="glass-effect rounded-3xl max-w-md w-full p-8 text-center relative overflow-hidden">
        {/* Background Gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-pink-500/20 via-purple-500/20 to-red-500/20 rounded-3xl"></div>

        <div className="relative z-10">
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-0 right-0 p-2 hover:bg-white/10 rounded-full transition-colors"
          >
            <X className="w-6 h-6 text-white" />
          </button>

          {/* Match Title */}
          <div className="mb-6">
            <div className="text-6xl mb-4 animate-pulse">🎉</div>
            <h2 className="text-3xl font-bold text-white mb-2">It's a Match!</h2>
            <p className="text-white/80">You and {matchedUser.name} liked each other</p>
          </div>

          {/* User Photos */}
          <div className="flex items-center justify-center space-x-4 mb-8">
            <div className="relative">
              <div className="w-20 h-20 rounded-full overflow-hidden border-4 border-pink-400">
                <Image
                  src={currentUser?.profile_images?.[0]?.image_url || "/placeholder.svg?height=80&width=80&query=user"}
                  alt={currentUser?.name || "You"}
                  width={80}
                  height={80}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="relative">
              <Heart className="w-12 h-12 text-red-400 fill-current animate-pulse" />
            </div>

            <div className="relative">
              <div className="w-20 h-20 rounded-full overflow-hidden border-4 border-purple-400">
                <Image
                  src={
                    matchedUser.profile_images?.[0]?.image_url ||
                    "/placeholder.svg?height=80&width=80&query=matched user" ||
                    "/placeholder.svg"
                  }
                  alt={matchedUser.name}
                  width={80}
                  height={80}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* User Names */}
          <div className="flex items-center justify-center space-x-4 mb-8">
            <span className="text-white font-semibold">{currentUser?.name || "You"}</span>
            <span className="text-pink-400">💕</span>
            <span className="text-white font-semibold">{matchedUser.name}</span>
          </div>

          {/* Action Buttons */}
          <div className="space-y-4">
            <button
              onClick={() => {
                if (!currentUser?.hasPaid) {
                  alert("Upgrade to premium to send messages! 💎")
                  return
                }
                onSendMessage()
                onClose()
              }}
              className="w-full bg-gradient-to-r from-pink-500 to-purple-500 py-4 rounded-xl text-white font-bold hover:from-pink-600 hover:to-purple-600 transition-all flex items-center justify-center space-x-2"
            >
              <MessageCircle className="w-5 h-5" />
              <span>Send Message 💎</span>
            </button>

            <button
              onClick={onClose}
              className="w-full bg-white/10 hover:bg-white/20 py-3 rounded-xl text-white font-medium transition-all"
            >
              Keep Browsing
            </button>
          </div>

          {/* Match Stats */}
          <div className="mt-6 text-center">
            <p className="text-white/60 text-sm">
              You're both looking for the same thing!
              <br />
              Start chatting and see where it goes ✨
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
