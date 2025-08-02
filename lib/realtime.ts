import { supabase } from "./supabase"
import type { RealtimeChannel } from "@supabase/supabase-js"

export class RealtimeService {
  private channels: Map<string, RealtimeChannel> = new Map()

  // Subscribe to messages for a conversation
  subscribeToMessages(userId1: string, userId2: string, onMessage: (message: any) => void) {
    const channelName = `messages:${[userId1, userId2].sort().join(":")}`

    if (this.channels.has(channelName)) {
      return this.channels.get(channelName)!
    }

    const channel = supabase
      .channel(channelName)
      .on(
        "postgres_changes",
        {
          event: "INSERT",
          schema: "public",
          table: "messages",
          filter: `or(and(sender_id.eq.${userId1},receiver_id.eq.${userId2}),and(sender_id.eq.${userId2},receiver_id.eq.${userId1}))`,
        },
        (payload) => {
          onMessage(payload.new)
        },
      )
      .subscribe()

    this.channels.set(channelName, channel)
    return channel
  }

  // Subscribe to typing indicators
  subscribeToTyping(conversationId: string, onTyping: (data: any) => void) {
    const channelName = `typing:${conversationId}`

    if (this.channels.has(channelName)) {
      return this.channels.get(channelName)!
    }

    const channel = supabase.channel(channelName).on("broadcast", { event: "typing" }, onTyping).subscribe()

    this.channels.set(channelName, channel)
    return channel
  }

  // Send typing indicator
  sendTyping(conversationId: string, userId: string, isTyping: boolean) {
    const channelName = `typing:${conversationId}`
    const channel = this.channels.get(channelName)

    if (channel) {
      channel.send({
        type: "broadcast",
        event: "typing",
        payload: { userId, isTyping, timestamp: Date.now() },
      })
    }
  }

  // Subscribe to online presence
  subscribeToPresence(userId: string, onPresenceChange: (users: any[]) => void) {
    const channelName = `presence:global`

    if (this.channels.has(channelName)) {
      return this.channels.get(channelName)!
    }

    const channel = supabase
      .channel(channelName)
      .on("presence", { event: "sync" }, () => {
        const state = channel.presenceState()
        const users = Object.values(state).flat()
        onPresenceChange(users)
      })
      .on("presence", { event: "join" }, ({ key, newPresences }) => {
        console.log("User joined:", key, newPresences)
      })
      .on("presence", { event: "leave" }, ({ key, leftPresences }) => {
        console.log("User left:", key, leftPresences)
      })
      .subscribe(async (status) => {
        if (status === "SUBSCRIBED") {
          await channel.track({
            userId,
            online_at: new Date().toISOString(),
          })
        }
      })

    this.channels.set(channelName, channel)
    return channel
  }

  // Subscribe to notifications
  subscribeToNotifications(userId: string, onNotification: (notification: any) => void) {
    const channelName = `notifications:${userId}`

    if (this.channels.has(channelName)) {
      return this.channels.get(channelName)!
    }

    const channel = supabase
      .channel(channelName)
      .on(
        "postgres_changes",
        {
          event: "INSERT",
          schema: "public",
          table: "likes",
          filter: `liked_id.eq.${userId}`,
        },
        (payload) => {
          onNotification({
            type: "like",
            data: payload.new,
            timestamp: Date.now(),
          })
        },
      )
      .on(
        "postgres_changes",
        {
          event: "INSERT",
          schema: "public",
          table: "messages",
          filter: `receiver_id.eq.${userId}`,
        },
        (payload) => {
          onNotification({
            type: "message",
            data: payload.new,
            timestamp: Date.now(),
          })
        },
      )
      .subscribe()

    this.channels.set(channelName, channel)
    return channel
  }

  // Unsubscribe from a channel
  unsubscribe(channelName: string) {
    const channel = this.channels.get(channelName)
    if (channel) {
      supabase.removeChannel(channel)
      this.channels.delete(channelName)
    }
  }

  // Unsubscribe from all channels
  unsubscribeAll() {
    this.channels.forEach((channel, name) => {
      supabase.removeChannel(channel)
    })
    this.channels.clear()
  }
}

export const realtimeService = new RealtimeService()
