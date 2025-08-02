"use client"
import { Lock } from "lucide-react"

interface MessageBubbleProps {
  message: string
  sender: string
  time: string
  isLocked?: boolean
}

export default function MessageBubble({ message, sender, time, isLocked = false }: MessageBubbleProps) {
  return (
    <div className="glass-effect rounded-2xl p-4 mb-4">
      <div className="flex items-start space-x-3">
        <div className="w-10 h-10 bg-gradient-to-r from-pink-400 to-purple-500 rounded-full flex items-center justify-center">
          <span className="text-white font-bold text-sm">{sender[0]}</span>
        </div>
        <div className="flex-1">
          <div className="flex items-center space-x-2 mb-1">
            <span className="font-semibold text-white">{sender}</span>
            <span className="text-white/50 text-xs">{time}</span>
          </div>
          <div className="relative">
            <p className={`text-white/90 ${isLocked ? "blur-sm" : ""}`}>{message}</p>
            {isLocked && (
              <div className="absolute inset-0 flex items-center justify-center">
                <Lock className="w-6 h-6 text-pink-400" />
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
