"use client"
import { useState, useEffect } from "react"
import { X, Heart, MessageCircle, Users, Eye } from "lucide-react"

interface NotificationToastProps {
  notification: {
    id: string
    type: "like" | "message" | "match" | "profile_view"
    title: string
    message: string
    data?: any
  }
  onClose: () => void
  duration?: number
}

export default function NotificationToast({ notification, onClose, duration = 5000 }: NotificationToastProps) {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    // Slide in animation
    setTimeout(() => setIsVisible(true), 100)

    // Auto close
    const timer = setTimeout(() => {
      setIsVisible(false)
      setTimeout(onClose, 300) // Wait for slide out animation
    }, duration)

    return () => clearTimeout(timer)
  }, [duration, onClose])

  const getIcon = () => {
    switch (notification.type) {
      case "like":
        return <Heart className="w-6 h-6 text-red-400 fill-current" />
      case "message":
        return <MessageCircle className="w-6 h-6 text-blue-400" />
      case "match":
        return <Users className="w-6 h-6 text-green-400" />
      case "profile_view":
        return <Eye className="w-6 h-6 text-purple-400" />
      default:
        return <Heart className="w-6 h-6 text-pink-400" />
    }
  }

  const getBackgroundColor = () => {
    switch (notification.type) {
      case "like":
        return "from-red-500/20 to-pink-500/20 border-red-400/30"
      case "message":
        return "from-blue-500/20 to-cyan-500/20 border-blue-400/30"
      case "match":
        return "from-green-500/20 to-emerald-500/20 border-green-400/30"
      case "profile_view":
        return "from-purple-500/20 to-violet-500/20 border-purple-400/30"
      default:
        return "from-pink-500/20 to-purple-500/20 border-pink-400/30"
    }
  }

  return (
    <div
      className={`fixed top-4 right-4 z-50 transform transition-all duration-300 ${
        isVisible ? "translate-x-0 opacity-100" : "translate-x-full opacity-0"
      }`}
    >
      <div
        className={`glass-effect bg-gradient-to-r ${getBackgroundColor()} border rounded-2xl p-4 max-w-sm shadow-2xl`}
      >
        <div className="flex items-start space-x-3">
          <div className="flex-shrink-0 mt-1">{getIcon()}</div>

          <div className="flex-1 min-w-0">
            <h4 className="text-white font-semibold text-sm">{notification.title}</h4>
            <p className="text-white/80 text-sm mt-1 line-clamp-2">{notification.message}</p>

            {notification.data?.fromUser && (
              <div className="flex items-center space-x-2 mt-2">
                <div className="w-8 h-8 bg-gradient-to-r from-pink-400 to-purple-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-xs font-bold">{notification.data.fromUser.name.charAt(0)}</span>
                </div>
                <span className="text-white/70 text-xs">{notification.data.fromUser.name}</span>
              </div>
            )}
          </div>

          <button
            onClick={() => {
              setIsVisible(false)
              setTimeout(onClose, 300)
            }}
            className="flex-shrink-0 p-1 hover:bg-white/10 rounded-full transition-colors"
          >
            <X className="w-4 h-4 text-white/60" />
          </button>
        </div>
      </div>
    </div>
  )
}
