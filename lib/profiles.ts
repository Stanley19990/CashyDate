import { supabase } from "./supabase"
import type { User } from "./supabase"

export const profileService = {
  // Get all profiles with filters
  async getProfiles(
    filters: {
      role?: "sugar" | "seeker"
      country?: string
      minAge?: number
      maxAge?: number
      limit?: number
      offset?: number
    } = {},
  ) {
    try {
      let query = supabase
        .from("users")
        .select(`
          *,
          profile_images (*)
        `)
        .eq("is_frozen", false)

      if (filters.role) {
        query = query.eq("role", filters.role)
      }

      if (filters.country) {
        query = query.eq("country", filters.country)
      }

      if (filters.minAge) {
        query = query.gte("age", filters.minAge)
      }

      if (filters.maxAge) {
        query = query.lte("age", filters.maxAge)
      }

      if (filters.limit) {
        query = query.limit(filters.limit)
      }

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
  async getProfile(userId: string) {
    try {
      const { data, error } = await supabase
        .from("users")
        .select(`
          *,
          profile_images (*)
        `)
        .eq("id", userId)
        .single()

      if (error) throw error

      return { data, error: null }
    } catch (error: any) {
      return { data: null, error: error.message }
    }
  },

  // Update profile
  async updateProfile(userId: string, updates: Partial<User>) {
    try {
      const { data, error } = await supabase.from("users").update(updates).eq("id", userId).select().single()

      if (error) throw error

      return { data, error: null }
    } catch (error: any) {
      return { data: null, error: error.message }
    }
  },

  // Search profiles
  async searchProfiles(searchTerm: string, filters: any = {}) {
    try {
      let query = supabase
        .from("users")
        .select(`
          *,
          profile_images (*)
        `)
        .eq("is_frozen", false)
        .ilike("name", `%${searchTerm}%`)

      if (filters.role) {
        query = query.eq("role", filters.role)
      }

      if (filters.country) {
        query = query.eq("country", filters.country)
      }

      const { data, error } = await query.limit(20)

      if (error) throw error

      return { data, error: null }
    } catch (error: any) {
      return { data: null, error: error.message }
    }
  },
}
