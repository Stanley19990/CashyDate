import { supabase } from "./supabase"
import type { User } from "./supabase"

export const profileService = {
  // Get all profiles with filters (updated to exclude blocked users)
  async getProfiles(
    filters: {
      role?: "sugar" | "seeker"
      country?: string
      minAge?: number
      maxAge?: number
      limit?: number
      offset?: number
      currentUserId?: string
    } = {},
  ) {
    try {
      // Get blocked users if currentUserId provided
      let blockedIds: string[] = []
      if (filters.currentUserId) {
        const { data } = await supabase
          .from('user_blocks')
          .select('blocked_id')
          .eq('blocker_id', filters.currentUserId)
        
        blockedIds = data?.map(item => item.blocked_id) || []
      }

      let query = supabase
        .from("users")
        .select(`
          *,
          profile_images (*)
        `)
        .eq("is_frozen", false)
        .neq("id", filters.currentUserId || "")

      if (filters.currentUserId && blockedIds.length > 0) {
        query = query.not('id', 'in', `(${blockedIds.join(',')})`)
      }

      if (filters.role) query = query.eq("role", filters.role)
      if (filters.country) query = query.eq("country", filters.country)
      if (filters.minAge) query = query.gte("age", filters.minAge)
      if (filters.maxAge) query = query.lte("age", filters.maxAge)
      if (filters.limit) query = query.limit(filters.limit)
      if (filters.offset) {
        query = query.range(filters.offset, filters.offset + (filters.limit || 10) - 1)
      }

      const { data, error } = await query.order("created_at", { ascending: false })
      if (error) throw error
      return { data, error: null }
    } catch (error: any) {
      return { data: null, error: error.message }
    }
  },

  // Get single profile
  async getProfile(userId: string, currentUserId?: string) {
    try {
      if (currentUserId) {
        const { data: isBlocked } = await supabase
          .from('user_blocks')
          .select()
          .eq('blocker_id', currentUserId)
          .eq('blocked_id', userId)
          .maybeSingle()
        
        if (isBlocked) {
          return { data: null, error: "You have blocked this user" }
        }
      }

      const { data, error } = await supabase
        .from("users")
        .select(`*, profile_images (*)`)
        .eq("id", userId)
        .single()

      if (error) throw error
      return { data, error: null }
    } catch (error: any) {
      return { data: null, error: error.message }
    }
  },

  // Update profile (unchanged)
  async updateProfile(userId: string, updates: Partial<User>) {
    try {
      const { data, error } = await supabase
        .from("users")
        .update(updates)
        .eq("id", userId)
        .select()
        .single()

      if (error) throw error
      return { data, error: null }
    } catch (error: any) {
      return { data: null, error: error.message }
    }
  },

  // Search profiles
  async searchProfiles(searchTerm: string, filters: any = {}, currentUserId?: string) {
    try {
      let blockedIds: string[] = []
      if (currentUserId) {
        const { data } = await supabase
          .from('user_blocks')
          .select('blocked_id')
          .eq('blocker_id', currentUserId)
        
        blockedIds = data?.map(item => item.blocked_id) || []
      }

      let query = supabase
        .from("users")
        .select(`*, profile_images (*)`)
        .eq("is_frozen", false)
        .ilike("name", `%${searchTerm}%`)
        .neq("id", currentUserId || "")

      if (currentUserId && blockedIds.length > 0) {
        query = query.not('id', 'in', `(${blockedIds.join(',')})`)
      }

      if (filters.role) query = query.eq("role", filters.role)
      if (filters.country) query = query.eq("country", filters.country)

      const { data, error } = await query.limit(20)
      if (error) throw error
      return { data, error: null }
    } catch (error: any) {
      return { data: null, error: error.message }
    }
  },

  // NEW: Fixed blocking function
  async toggleBlock(blockerId: string, blockedId: string, shouldBlock: boolean) {
    try {
      if (shouldBlock) {
        const { error } = await supabase
          .from('user_blocks')
          .insert({
            blocker_id: blockerId,
            blocked_id: blockedId,
            created_at: new Date().toISOString()
          })
          .select() // Correct way to get response

        if (error) throw error
      } else {
        const { error } = await supabase
          .from('user_blocks')
          .delete()
          .match({
            blocker_id: blockerId,
            blocked_id: blockedId
          })

        if (error) throw error
      }

      return { error: null }
    } catch (error: any) {
      console.error('Block error:', error)
      return { error: error.message }
    }
  }
}