import { supabase } from "./supabase"

export interface Notification {
  id: string
  user_id: string
  type: "like" | "message" | "match" | "profile_view"
  title: string
  message: string
  data?: any
  is_read: boolean
  created_at: string
}

export const notificationService = {
  // Create notification
  async createNotification(userId: string, type: Notification["type"], title: string, message: string, data?: any) {
    try {
      const { data: notification, error } = await supabase
        .from("notifications")
        .insert({
          user_id: userId,
          type,
          title,
          message,
          data,
          is_read: false,
        })
        .select()
        .single()

      if (error) throw error
      return { data: notification, error: null }
    } catch (error: any) {
      return { data: null, error: error.message }
    }
  },

  // Get user notifications
  async getUserNotifications(userId: string, limit = 20) {
    try {
      const { data, error } = await supabase
        .from("notifications")
        .select("*")
        .eq("user_id", userId)
        .order("created_at", { ascending: false })
        .limit(limit)

      if (error) throw error
      return { data, error: null }
    } catch (error: any) {
      return { data: null, error: error.message }
    }
  },

  // Mark notification as read
  async markAsRead(notificationId: string) {
    try {
      const { error } = await supabase.from("notifications").update({ is_read: true }).eq("id", notificationId)

      if (error) throw error
      return { error: null }
    } catch (error: any) {
      return { error: error.message }
    }
  },

  // Mark all notifications as read
  async markAllAsRead(userId: string) {
    try {
      const { error } = await supabase
        .from("notifications")
        .update({ is_read: true })
        .eq("user_id", userId)
        .eq("is_read", false)

      if (error) throw error
      return { error: null }
    } catch (error: any) {
      return { error: error.message }
    }
  },

  // Send browser push notification
  async sendPushNotification(title: string, message: string, icon?: string) {
    if ("Notification" in window && Notification.permission === "granted") {
      new Notification(title, {
        body: message,
        icon: icon || "/favicon.ico",
        badge: "/favicon.ico",
      })
    }
  },

  // Request notification permission
  async requestPermission() {
    if ("Notification" in window) {
      const permission = await Notification.requestPermission()
      return permission === "granted"
    }
    return false
  },
}
