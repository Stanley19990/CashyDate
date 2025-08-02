import { supabase } from "./supabase"

export const interactionService = {
  // Like a user
  async likeUser(likerId: string, likedId: string) {
    try {
      const { data, error } = await supabase
        .from("likes")
        .insert({
          liker_id: likerId,
          liked_id: likedId,
        })
        .select()
        .single()

      if (error) throw error

      return { data, error: null }
    } catch (error: any) {
      return { data: null, error: error.message }
    }
  },

  // Unlike a user
  async unlikeUser(likerId: string, likedId: string) {
    try {
      const { error } = await supabase.from("likes").delete().eq("liker_id", likerId).eq("liked_id", likedId)

      if (error) throw error

      return { error: null }
    } catch (error: any) {
      return { error: error.message }
    }
  },

  // Check if user is liked
  async isUserLiked(likerId: string, likedId: string) {
    try {
      const { data, error } = await supabase
        .from("likes")
        .select("id")
        .eq("liker_id", likerId)
        .eq("liked_id", likedId)
        .single()

      if (error && error.code !== "PGRST116") throw error

      return { isLiked: !!data, error: null }
    } catch (error: any) {
      return { isLiked: false, error: error.message }
    }
  },

  // Get user's likes
  async getUserLikes(userId: string) {
    try {
      const { data, error } = await supabase
        .from("likes")
        .select(`
          *,
          liked:users!likes_liked_id_fkey (
            *,
            profile_images (*)
          )
        `)
        .eq("liker_id", userId)

      if (error) throw error

      return { data, error: null }
    } catch (error: any) {
      return { data: null, error: error.message }
    }
  },

  // Send message request
  async sendMessageRequest(senderId: string, receiverId: string) {
    try {
      const { data, error } = await supabase
        .from("message_requests")
        .insert({
          sender_id: senderId,
          receiver_id: receiverId,
        })
        .select()
        .single()

      if (error) throw error

      return { data, error: null }
    } catch (error: any) {
      return { data: null, error: error.message }
    }
  },

  // Accept/reject message request
  async updateMessageRequest(requestId: string, status: "accepted" | "rejected") {
    try {
      const { data, error } = await supabase
        .from("message_requests")
        .update({ status })
        .eq("id", requestId)
        .select()
        .single()

      if (error) throw error

      return { data, error: null }
    } catch (error: any) {
      return { data: null, error: error.message }
    }
  },

  // Send message
  async sendMessage(senderId: string, receiverId: string, content: string) {
    try {
      const { data, error } = await supabase
        .from("messages")
        .insert({
          sender_id: senderId,
          receiver_id: receiverId,
          content,
        })
        .select()
        .single()

      if (error) throw error

      return { data, error: null }
    } catch (error: any) {
      return { data: null, error: error.message }
    }
  },

  // Get messages between users
  async getMessages(userId1: string, userId2: string) {
    try {
      const { data, error } = await supabase
        .from("messages")
        .select(`
          *,
          sender:users!messages_sender_id_fkey (name, profile_images (*)),
          receiver:users!messages_receiver_id_fkey (name, profile_images (*))
        `)
        .or(
          `and(sender_id.eq.${userId1},receiver_id.eq.${userId2}),and(sender_id.eq.${userId2},receiver_id.eq.${userId1})`,
        )
        .order("created_at", { ascending: true })

      if (error) throw error

      return { data, error: null }
    } catch (error: any) {
      return { data: null, error: error.message }
    }
  },

  // Block user
  async blockUser(blockerId: string, blockedId: string) {
    try {
      const { data, error } = await supabase
        .from("blocks")
        .insert({
          blocker_id: blockerId,
          blocked_id: blockedId,
        })
        .select()
        .single()

      if (error) throw error

      return { data, error: null }
    } catch (error: any) {
      return { data: null, error: error.message }
    }
  },

  // Report user
  async reportUser(reporterId: string, reportedId: string, reason: string, description?: string) {
    try {
      const { data, error } = await supabase
        .from("reports")
        .insert({
          reporter_id: reporterId,
          reported_id: reportedId,
          reason,
          description,
        })
        .select()
        .single()

      if (error) throw error

      return { data, error: null }
    } catch (error: any) {
      return { data: null, error: error.message }
    }
  },
}
