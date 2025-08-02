import { supabase } from "./supabase"
import { notificationService } from "./notifications"

export interface Match {
  id: string
  user1_id: string
  user2_id: string
  created_at: string
  user1?: any
  user2?: any
}

export const matchingService = {
  // Check if two users have mutual likes (match)
  async checkForMatch(userId1: string, userId2: string) {
    try {
      // Check if both users liked each other
      const { data: like1, error: error1 } = await supabase
        .from("likes")
        .select("id")
        .eq("liker_id", userId1)
        .eq("liked_id", userId2)
        .single()

      const { data: like2, error: error2 } = await supabase
        .from("likes")
        .select("id")
        .eq("liker_id", userId2)
        .eq("liked_id", userId1)
        .single()

      // If both likes exist, it's a match
      if (like1 && like2) {
        return await this.createMatch(userId1, userId2)
      }

      return { isMatch: false, match: null, error: null }
    } catch (error: any) {
      return { isMatch: false, match: null, error: error.message }
    }
  },

  // Create a match between two users
  async createMatch(userId1: string, userId2: string) {
    try {
      // Check if match already exists
      const { data: existingMatch } = await supabase
        .from("matches")
        .select("id")
        .or(`and(user1_id.eq.${userId1},user2_id.eq.${userId2}),and(user1_id.eq.${userId2},user2_id.eq.${userId1})`)
        .single()

      if (existingMatch) {
        return { isMatch: true, match: existingMatch, error: null }
      }

      // Create new match
      const { data: match, error } = await supabase
        .from("matches")
        .insert({
          user1_id: userId1,
          user2_id: userId2,
        })
        .select(`
          *,
          user1:users!matches_user1_id_fkey (*),
          user2:users!matches_user2_id_fkey (*)
        `)
        .single()

      if (error) throw error

      // Send notifications to both users
      await this.notifyMatch(userId1, userId2, match)

      return { isMatch: true, match, error: null }
    } catch (error: any) {
      return { isMatch: false, match: null, error: error.message }
    }
  },

  // Send match notifications
  async notifyMatch(userId1: string, userId2: string, match: Match) {
    try {
      // Get user details
      const { data: user1 } = await supabase.from("users").select("name").eq("id", userId1).single()
      const { data: user2 } = await supabase.from("users").select("name").eq("id", userId2).single()

      if (user1 && user2) {
        // Notify user1
        await notificationService.createNotification(
          userId1,
          "match",
          "It's a Match! 🎉",
          `You and ${user2.name} liked each other!`,
          { matchId: match.id, otherUser: user2 },
        )

        // Notify user2
        await notificationService.createNotification(
          userId2,
          "match",
          "It's a Match! 🎉",
          `You and ${user1.name} liked each other!`,
          { matchId: match.id, otherUser: user1 },
        )

        // Send push notifications
        await notificationService.sendPushNotification("It's a Match! 🎉", `You and ${user2.name} liked each other!`)
      }
    } catch (error) {
      console.error("Error sending match notifications:", error)
    }
  },

  // Get user's matches
  async getUserMatches(userId: string) {
    try {
      const { data, error } = await supabase
        .from("matches")
        .select(`
          *,
          user1:users!matches_user1_id_fkey (*),
          user2:users!matches_user2_id_fkey (*)
        `)
        .or(`user1_id.eq.${userId},user2_id.eq.${userId}`)
        .order("created_at", { ascending: false })

      if (error) throw error

      // Format matches to always show the other user
      const formattedMatches = data?.map((match) => ({
        ...match,
        otherUser: match.user1_id === userId ? match.user2 : match.user1,
      }))

      return { data: formattedMatches, error: null }
    } catch (error: any) {
      return { data: null, error: error.message }
    }
  },

  // Get match suggestions based on preferences
  async getMatchSuggestions(userId: string, limit = 10) {
    try {
      // Get current user details
      const { data: currentUser } = await supabase.from("users").select("*").eq("id", userId).single()

      if (!currentUser) throw new Error("User not found")

      // Get users that haven't been liked or blocked
      const { data: suggestions, error } = await supabase
        .from("users")
        .select(`
          *,
          profile_images (*)
        `)
        .neq("id", userId)
        .eq("is_frozen", false)
        .not(
          "id",
          "in",
          `(
          SELECT liked_id FROM likes WHERE liker_id = '${userId}'
          UNION
          SELECT blocked_id FROM blocks WHERE blocker_id = '${userId}'
        )`,
        )
        .limit(limit)

      if (error) throw error

      return { data: suggestions, error: null }
    } catch (error: any) {
      return { data: null, error: error.message }
    }
  },
}
