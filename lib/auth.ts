import { supabase } from "./supabase"
import type { Profile } from "./supabase"

export const authService = {
  // Sign up new user
  async signUp(
    email: string,
    password: string,
    metadata: {
      name: string
      country: string
      role: "sugar" | "seeker"
      bio?: string
      age: number
      gender: string
    },
  ) {
    try {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: metadata,
        },
      })

      if (error) throw error

      // Create profile in database using 'users' table instead of 'profiles'
      if (data.user) {
        const { error: profileError } = await supabase.from("users").insert({
          id: data.user.id,
          email: data.user.email,
          name: metadata.name,
          age: metadata.age,
          gender: metadata.gender,
          country: metadata.country,
          role: metadata.role,
          bio: metadata.bio || "",
          is_verified: false,
          has_paid: false,
          is_frozen: false,
        })

        if (profileError) throw profileError
      }

      return { user: data.user, error: null }
    } catch (error: any) {
      return { user: null, error: error.message }
    }
  },

  // Sign in user
  async signIn(email: string, password: string) {
    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      })

      if (error) throw error

      // Get user profile
      const profile = await this.getUserProfile(data.user.id)
      return { user: profile, error: null }
    } catch (error: any) {
      return { user: null, error: error.message }
    }
  },

  // Sign out user
  async signOut() {
    const { error } = await supabase.auth.signOut()
    return { error }
  },

  // Get user profile
  async getUserProfile(userId: string): Promise<Profile | null> {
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
      return data
    } catch (error) {
      console.error("Error fetching user profile:", error)
      return null
    }
  },

  // Reset password
  async resetPassword(email: string) {
    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${process.env.NEXT_PUBLIC_APP_URL}/reset-password`,
    })
    return { error }
  },

  // Get current session
  async getSession() {
    const {
      data: { session },
    } = await supabase.auth.getSession()
    return session
  },
}
