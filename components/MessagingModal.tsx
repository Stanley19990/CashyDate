"use client"
import { useState, useEffect, useRef } from "react"
import { X, Send, Smile } from "lucide-react"
import { useUser } from "../contexts/UserContext"
import { realtimeService, type RealtimeMessage, type TypingStatus } from "../lib/realtime"
import { interactionService } from "../lib/interactions"
import type { RealtimeChannel } from "@supabase/supabase-js"

interface MessagingModalProps {
  isOpen: boolean
  onClose: () => void
  recipientId: string
  recipientName: string
  recipientImage: string
}

export default function MessagingModal({
  isOpen,
  onClose,
  recipientId,
  recipientName,
  recipientImage,
}: MessagingModalProps) {
  const { user } = useUser()
  const [messages, setMessages] = useState<RealtimeMessage[]>([])
  const [newMessage, setNewMessage] = useState("")
  const [isTyping, setIsTyping] = useState(false)
  const [recipientTyping, setRecipientTyping] = useState(false)
  const [isOnline, setIsOnline] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const messageChannelRef = useRef<RealtimeChannel | null>(null)
  const typingChannelRef = useRef<RealtimeChannel | null>(null)
  const typingTimeoutRef = useRef<NodeJS.Timeout | null>(null)

  const conversationId = [user?.id, recipientId].sort().join("-")

  useEffect(() => {
    if (isOpen && user) {
      loadMessages()
      setupRealtimeSubscriptions()
    }

    return () => {
      cleanupSubscriptions()
    }
  }, [isOpen, user, recipientId])

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const loadMessages = async () => {
    if (!user) return

    const { data } = await interactionService.getMessages(user.id, recipientId)
    if (data) {
      setMessages(data as RealtimeMessage[])
    }
  }

  const setupRealtimeSubscriptions = () => {
    if (!user) return

    // Subscribe to new messages
    messageChannelRef.current = realtimeService.subscribeToMessages(
      user.id,
      recipientId,
      (message: RealtimeMessage) => {
        setMessages((prev) => [...prev, message])
      },
    )

    // Subscribe to typing indicators
    typingChannelRef.current = realtimeService.subscribeToTyping(conversationId, (typing: TypingStatus) => {
      if (typing.user_id !== user.id) {
        setRecipientTyping(typing.is_typing)
      }
    })
  }

  const cleanupSubscriptions = () => {
    if (messageChannelRef.current) {
      realtimeService.unsubscribe(messageChannelRef.current)
      messageChannelRef.current = null
    }
    if (typingChannelRef.current) {
      realtimeService.unsubscribe(typingChannelRef.current)
      typingChannelRef.current = null
    }
    if (typingTimeoutRef.current) {
      clearTimeout(typingTimeoutRef.current)
    }
  }

  const handleSendMessage = async () => {
    if (!newMessage.trim() || !user) return

    // Send typing indicator off
    if (typingChannelRef.current) {
      realtimeService.sendTypingIndicator(typingChannelRef.current, user.id, conversationId, false)
    }

    // Send message to database
    await interactionService.sendMessage(user.id, recipientId, newMessage)
    setNewMessage("")
    setIsTyping(false)
  }

  const handleTyping = (value: string) => {
    setNewMessage(value)

    if (!user || !typingChannelRef.current) return

    // Send typing indicator
    if (value.trim() && !isTyping) {
      setIsTyping(true)
      realtimeService.sendTypingIndicator(typingChannelRef.current, user.id, conversationId, true)
    }

    // Clear previous timeout
    if (typingTimeoutRef.current) {
      clearTimeout(typingTimeoutRef.current)
    }

    // Set timeout to stop typing indicator
    typingTimeoutRef.current = setTimeout(() => {
      if (typingChannelRef.current && user) {
        realtimeService.sendTypingIndicator(typingChannelRef.current, user.id, conversationId, false)
        setIsTyping(false)
      }
    }, 1000)
  }

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  const formatTime = (date: string) => {
    return new Date(date).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
  }

  if (!isOpen || !user) return null

  // Add this right after the user check
  if (!user.hasPaid) {
    return (
      <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
        <div className="glass-effect rounded-3xl w-full max-w-md p-8 text-center">
          <div className="text-6xl mb-4">💎</div>
          <h2 className="text-2xl font-bold text-white mb-4">Premium Feature</h2>
          <p className="text-white/80 mb-6">Upgrade to premium to send and receive messages</p>
          <button
            onClick={onClose}
            className="w-full bg-gradient-to-r from-pink-500 to-purple-500 py-3 rounded-xl text-white font-bold hover:from-pink-600 hover:to-purple-600 transition-all"
          >
            Upgrade Now
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="glass-effect rounded-3xl w-full max-w-2xl h-[600px] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-white/20">
          <div className="flex items-center space-x-4">
            <div className="relative">
              <div className="w-12 h-12 bg-gradient-to-r from-pink-400 to-purple-500 rounded-full flex items-center justify-center">
                <span className="text-white font-bold">{recipientName[0]}</span>
              </div>
              {isOnline && (
                <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-400 border-2 border-white rounded-full"></div>
              )}
            </div>
            <div>
              <h2 className="text-xl font-bold text-white">{recipientName}</h2>
              <p className="text-white/60 text-sm">{isOnline ? "Online now" : "Last seen recently"}</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-full transition-colors">
            <X className="w-6 h-6 text-white" />
          </button>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {messages.map((message) => (
            <div key={message.id} className={`flex ${message.sender_id === user.id ? "justify-end" : "justify-start"}`}>
              <div
                className={`max-w-xs lg:max-w-md px-4 py-3 rounded-2xl ${
                  message.sender_id === user.id
                    ? "bg-gradient-to-r from-pink-500 to-purple-500 text-white"
                    : "glass-effect text-white"
                }`}
              >
                <p className="text-sm">{message.content}</p>
                <p className={`text-xs mt-1 ${message.sender_id === user.id ? "text-white/70" : "text-white/50"}`}>
                  {formatTime(message.created_at)}
                </p>
              </div>
            </div>
          ))}

          {recipientTyping && (
            <div className="flex justify-start">
              <div className="glass-effect px-4 py-3 rounded-2xl">
                <div className="flex space-x-1">
                  <div className="w-2 h-2 bg-pink-400 rounded-full animate-bounce"></div>
                  <div
                    className="w-2 h-2 bg-pink-400 rounded-full animate-bounce"
                    style={{ animationDelay: "0.1s" }}
                  ></div>
                  <div
                    className="w-2 h-2 bg-pink-400 rounded-full animate-bounce"
                    style={{ animationDelay: "0.2s" }}
                  ></div>
                </div>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Message Input */}
        <div className="p-6 border-t border-white/20">
          <div className="flex items-center space-x-4">
            <button className="p-2 hover:bg-white/10 rounded-full transition-colors">
              <Smile className="w-6 h-6 text-white/60" />
            </button>
            <div className="flex-1 relative">
              <input
                type="text"
                value={newMessage}
                onChange={(e) => handleTyping(e.target.value)}
                onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
                className="w-full glass-effect rounded-xl px-4 py-3 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-pink-400"
                placeholder="Type your message..."
              />
            </div>
            <button
              onClick={handleSendMessage}
              disabled={!newMessage.trim()}
              className="bg-gradient-to-r from-pink-500 to-purple-500 p-3 rounded-xl hover:from-pink-600 hover:to-purple-600 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Send className="w-5 h-5 text-white" />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
