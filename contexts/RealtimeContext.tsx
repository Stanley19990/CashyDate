"use client"
import { createContext, useContext, useEffect, useState, type ReactNode } from "react"
import { useUser } from "./UserContext"
import { realtimeService } from "../lib/realtime"
import { notificationService } from "../lib/notifications"
import { fakeInteractionService } from "../lib/fake-interactions"
import { matchingService } from "../lib/matching"
import NotificationToast from "../components/NotificationToast"
import MatchModal from "../components/MatchModal"

interface RealtimeContextType {
  onlineUsers: string[]
  notifications: any[]
  unreadCount: number
  sendTyping: (conversationId: string, isTyping: boolean) => void
  markNotificationAsRead: (notificationId: string) => void
  markAllNotificationsAsRead: () => void
}

const RealtimeContext = createContext<RealtimeContextType | undefined>(undefined)

export function RealtimeProvider({ children }: { children: ReactNode }) {
  const { user, isLoggedIn } = useUser()
  const [onlineUsers, setOnlineUsers] = useState<string[]>([])
  const [notifications, setNotifications] = useState<any[]>([])
  const [unreadCount, setUnreadCount] = useState(0)
  const [toastNotifications, setToastNotifications] = useState<any[]>([])
  const [matchModal, setMatchModal] = useState<{
    isOpen: boolean
    matchedUser: any
  }>({ isOpen: false, matchedUser: null })

  useEffect(() => {
    if (!isLoggedIn || !user) return

    // Initialize fake interactions for new users
    if (user.created_at && new Date(user.created_at) > new Date(Date.now() - 24 * 60 * 60 * 1000)) {
      // User registered in last 24 hours, start fake interactions
      fakeInteractionService.autoEngageNewUser(user.id)
    }

    // Subscribe to presence
    const presenceChannel = realtimeService.subscribeToPresence(user.id, (users) => {
      setOnlineUsers(users.map((u: any) => u.userId).filter(Boolean))
    })

    // Subscribe to notifications
    const notificationChannel = realtimeService.subscribeToNotifications(user.id, async (notification) => {
      // Add to notifications list
      setNotifications((prev) => [notification, ...prev])
      setUnreadCount((prev) => prev + 1)

      // Show toast notification
      const toastId = Date.now().toString()
      const toastData: any = {
        id: toastId,
        type: notification.type,
        title: "",
        message: "",
        data: notification.data,
      }

      if (notification.type === "like") {
        // Check if it's a match
        const { isMatch, match } = await matchingService.checkForMatch(notification.data.liker_id, user.id)

        if (isMatch && match) {
          // Show match modal instead of toast
          const matchedUser = await getMatchedUserData(notification.data.liker_id)
          setMatchModal({ isOpen: true, matchedUser })
          return
        }

        toastData.title = "New Like! 💕"
        toastData.message = fakeInteractionService.isFakeUser(notification.data.liker_id)
          ? `${fakeInteractionService.getFakeUser(notification.data.liker_id)?.name} liked your profile!`
          : "Someone liked your profile!"
      } else if (notification.type === "message") {
        toastData.title = "New Message! 💌"
        toastData.message = fakeInteractionService.isFakeUser(notification.data.sender_id)
          ? `${fakeInteractionService.getFakeUser(notification.data.sender_id)?.name} sent you a message!`
          : "You have a new message!"
      }

      setToastNotifications((prev) => [...prev, toastData])

      // Request notification permission and send push notification
      const hasPermission = await notificationService.requestPermission()
      if (hasPermission) {
        await notificationService.sendPushNotification(toastData.title, toastData.message)
      }
    })

    // Load existing notifications
    loadNotifications()

    return () => {
      realtimeService.unsubscribeAll()
    }
  }, [isLoggedIn, user])

  const loadNotifications = async () => {
    if (!user) return

    const { data } = await notificationService.getUserNotifications(user.id)
    if (data) {
      setNotifications(data)
      setUnreadCount(data.filter((n: any) => !n.is_read).length)
    }
  }

  const getMatchedUserData = async (userId: string) => {
    if (fakeInteractionService.isFakeUser(userId)) {
      return fakeInteractionService.getFakeUser(userId)
    }
    // In real app, fetch from database
    return null
  }

  const sendTyping = (conversationId: string, isTyping: boolean) => {
    if (user) {
      realtimeService.sendTyping(conversationId, user.id, isTyping)
    }
  }

  const markNotificationAsRead = async (notificationId: string) => {
    await notificationService.markAsRead(notificationId)
    setNotifications((prev) => prev.map((n) => (n.id === notificationId ? { ...n, is_read: true } : n)))
    setUnreadCount((prev) => Math.max(0, prev - 1))
  }

  const markAllNotificationsAsRead = async () => {
    if (!user) return

    await notificationService.markAllAsRead(user.id)
    setNotifications((prev) => prev.map((n) => ({ ...n, is_read: true })))
    setUnreadCount(0)
  }

  const removeToastNotification = (id: string) => {
    setToastNotifications((prev) => prev.filter((n) => n.id !== id))
  }

  const handleSendMessageToMatch = () => {
    // Navigate to inbox or open messaging modal
    // This would be implemented based on your messaging system
    console.log("Send message to match:", matchModal.matchedUser)
  }

  return (
    <RealtimeContext.Provider
      value={{
        onlineUsers,
        notifications,
        unreadCount,
        sendTyping,
        markNotificationAsRead,
        markAllNotificationsAsRead,
      }}
    >
      {children}

      {/* Toast Notifications */}
      <div className="fixed top-4 right-4 z-50 space-y-2">
        {toastNotifications.map((notification) => (
          <NotificationToast
            key={notification.id}
            notification={notification}
            onClose={() => removeToastNotification(notification.id)}
          />
        ))}
      </div>

      {/* Match Modal */}
      <MatchModal
        isOpen={matchModal.isOpen}
        onClose={() => setMatchModal({ isOpen: false, matchedUser: null })}
        currentUser={user}
        matchedUser={matchModal.matchedUser}
        onSendMessage={handleSendMessageToMatch}
      />
    </RealtimeContext.Provider>
  )
}

export function useRealtime() {
  const context = useContext(RealtimeContext)
  if (context === undefined) {
    throw new Error("useRealtime must be used within a RealtimeProvider")
  }
  return context
}
