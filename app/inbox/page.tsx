"use client"
import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { useUser } from "@/contexts/UserContext"
import Navbar from "@/components/Navbar"
import { MessageCircle, Lock, Crown } from "lucide-react"
import MessagingModal from "@/components/MessagingModal"

export default function InboxPage() {
  const router = useRouter()
  const { user, isLoggedIn, currency } = useUser()

  useEffect(() => {
    if (!isLoggedIn) {
      router.push("/login")
    }
  }, [isLoggedIn, router])

  const [selectedConversation, setSelectedConversation] = useState<any>(null)
  const [isMessagingModalOpen, setIsMessagingModalOpen] = useState(false)

  if (!isLoggedIn || !user) {
    return null
  }

  const mockConversations = [
    {
      id: "1",
      recipientId: "user1",
      recipientName: "Sophia",
      recipientImage: "/placeholder.svg?height=50&width=50",
      lastMessage: "Hey daddy, I'm free tonight in Lagos 💋 Want to meet up for dinner?",
      time: "2 min ago",
      isLocked: !user.hasPaid,
      hasAcceptedRequest: user.hasPaid,
    },
    {
      id: "2",
      recipientId: "user2",
      recipientName: "Marcus",
      recipientImage: "/placeholder.svg?height=50&width=50",
      lastMessage: "Beautiful, I would love to spoil you this weekend. Are you available?",
      time: "1 hour ago",
      isLocked: !user.hasPaid,
      hasAcceptedRequest: user.hasPaid,
    },
    {
      id: "3",
      recipientId: "user3",
      recipientName: "Amara",
      recipientImage: "/placeholder.svg?height=50&width=50",
      lastMessage: "Thank you for the lovely gift! You're so generous 😘",
      time: "3 hours ago",
      isLocked: !user.hasPaid,
      hasAcceptedRequest: user.hasPaid,
    },
  ]

  const handleConversationClick = (conversation: any) => {
    if (!user?.hasPaid) {
      router.push("/payment")
      return
    }
    if (conversation.hasAcceptedRequest) {
      setSelectedConversation(conversation)
      setIsMessagingModalOpen(true)
    }
  }

  return (
    <div className="min-h-screen">
      <Navbar />

      <div className="px-4 py-8">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-8">
            <MessageCircle className="w-16 h-16 text-pink-400 mx-auto mb-4" />
            <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">Your Messages 💌</h1>
            <p className="text-white/70 text-lg">Connect with your Sugar matches</p>
          </div>

          {!user.hasPaid && (
            <div className="glass-effect rounded-3xl p-8 mb-8 text-center">
              <Lock className="w-16 h-16 text-pink-400 mx-auto mb-4" />
              <h2 className="text-2xl font-bold text-white mb-4">Unlock All Messages 💸</h2>
              <p className="text-white/70 mb-6">Get unlimited access to all messages and full profiles</p>
              <div className="bg-gradient-to-r from-pink-500/20 to-purple-500/20 border border-pink-400/30 rounded-2xl p-6 mb-6">
                <div className="text-3xl font-bold text-pink-400 mb-2">{currency}</div>
                <p className="text-white/80">One-time payment for lifetime access</p>
              </div>
              <button
                onClick={() => router.push("/payment")}
                className="bg-gradient-to-r from-pink-500 to-purple-500 px-8 py-4 rounded-full text-white font-bold text-lg hover:from-pink-600 hover:to-purple-600 transition-all pulse-glow"
              >
                Unlock Now 🔓
              </button>
            </div>
          )}

          {/* Messages */}
          <div className="space-y-4">
            {mockConversations.map((conversation) => (
              <div
                key={conversation.id}
                className="glass-effect rounded-2xl p-4 hover:scale-105 transition-all duration-300 cursor-pointer"
                onClick={() => handleConversationClick(conversation)}
              >
                <div className="flex items-start space-x-3">
                  <div className="w-12 h-12 bg-gradient-to-r from-pink-400 to-purple-500 rounded-full flex items-center justify-center">
                    <span className="text-white font-bold text-sm">{conversation.recipientName[0]}</span>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-1">
                      <span className="font-semibold text-white">{conversation.recipientName}</span>
                      <span className="text-white/50 text-xs">{conversation.time}</span>
                    </div>
                    <div className="relative">
                      <p className={`text-white/90 ${conversation.isLocked ? "blur-sm" : ""}`}>
                        {conversation.lastMessage}
                      </p>
                      {conversation.isLocked && (
                        <div className="absolute inset-0 flex items-center justify-center">
                          <Lock className="w-6 h-6 text-pink-400" />
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {user.hasPaid && (
            <div className="mt-8">
              <div className="glass-effect rounded-2xl p-6">
                <div className="flex items-center space-x-3 mb-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-pink-400 to-purple-500 rounded-full flex items-center justify-center">
                    <span className="text-white font-bold">You</span>
                  </div>
                  <input
                    type="text"
                    placeholder="Type your message..."
                    className="flex-1 glass-effect rounded-xl px-4 py-3 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-pink-400"
                  />
                  <button className="bg-gradient-to-r from-pink-500 to-purple-500 px-6 py-3 rounded-xl text-white font-medium hover:from-pink-600 hover:to-purple-600 transition-all">
                    Send
                  </button>
                </div>
              </div>
            </div>
          )}

                    {/* Premium Features */}
          {user.hasPaid && (
            <div className="mt-8 glass-effect rounded-2xl p-6">
              <div className="flex items-center space-x-2 mb-4">
                <Crown className="w-6 h-6 text-yellow-400" />
                <span className="text-white font-bold">Premium Features Unlocked</span>
              </div>
              <div className="grid md:grid-cols-3 gap-4 text-center">
                <div className="bg-white/5 rounded-xl p-4">
                  <MessageCircle className="w-8 h-8 text-pink-400 mx-auto mb-2" />
                  <p className="text-white font-medium">Unlimited Messages</p>
                </div>
                <div className="bg-white/5 rounded-xl p-4">
                  <Crown className="w-8 h-8 text-yellow-400 mx-auto mb-2" />
                  <p className="text-white font-medium">Full Profile Access</p>
                </div>
                <div className="bg-white/5 rounded-xl p-4">
                  <Lock className="w-8 h-8 text-green-400 mx-auto mb-2" />
                  <p className="text-white font-medium">Private Photos</p>
                </div>
              </div>
            </div>
          )}

          {/* ✅ Move the MessagingModal here, inside the return block */}
          <MessagingModal
            isOpen={isMessagingModalOpen}
            onClose={() => setIsMessagingModalOpen(false)}
            recipientId={selectedConversation?.recipientId || ""}
            recipientName={selectedConversation?.recipientName || ""}
            recipientImage={selectedConversation?.recipientImage || ""}
          />
        </div> {/* closes max-w-4xl */}
      </div>
    </div>
  )
}
