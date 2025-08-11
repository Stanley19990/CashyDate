import { supabase } from "./supabase";
import type { User } from "./supabase";

export const authService = {
  // Sign up new user
  async signUp(
    email: string,
    password: string,
    metadata: {
      name: string;
      country: string;
      role: "sugar" | "seeker";
      bio?: string;
      age: number;
      gender: string;
    }
  ) {
    try {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            email,
            name: metadata.name,
          },
        },
      });

      if (error) throw error;
      if (!data.user) throw new Error("User creation failed");

      const { error: profileError } = await supabase
        .from("users")
        .insert({
          id: data.user.id,
          email: data.user.email,
          ...metadata,
          is_verified: false,
          has_paid: false,
          is_frozen: false,
        })
        .select();

      if (profileError) {
        console.error("Profile creation failed:", profileError);
        await supabase.auth.signOut();
        throw new Error("Failed to create user profile");
      }

      const { data: newUser } = await supabase
        .from("users")
        .select("*")
        .eq("id", data.user.id)
        .single();

      return { user: newUser, error: null };
    } catch (error: any) {
      return { user: null, error: error.message };
    }
  },

  // Sign in user
  async signIn(email: string, password: string) {
    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) throw error;

      const profile = await this.getUserProfile(data.user.id);
      if (!profile) {
        await this.signOut();
        throw new Error("User profile not found");
      }
      
      return { user: profile, error: null };
    } catch (error: any) {
      return { user: null, error: error.message };
    }
  },

  // Sign out user
  async signOut() {
    const { error } = await supabase.auth.signOut();
    return { error };
  },

  // Get user profile
  async getUserProfile(userId: string): Promise<User | null> {
    try {
      const { data, error } = await supabase
        .from("users")
        .select("*")
        .eq("id", userId)
        .maybeSingle();

      if (error) throw error;
      return data;
    } catch (error) {
      console.error("Error fetching user:", error);
      return null;
    }
  },

  // Reset password
  async resetPassword(email: string) {
    try {
      const { error } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: `${window.location.origin}/reset-password`,
      });
      return { error };
    } catch (error: any) {
      return { error: error.message };
    }
  },

  // Update password
  async updatePassword(newPassword: string) {
    try {
      const { error } = await supabase.auth.updateUser({
        password: newPassword,
      });
      return { error };
    } catch (error: any) {
      return { error: error.message };
    }
  },

  // Get current session
  async getSession() {
    const { data, error } = await supabase.auth.getSession();
    if (error) {
      console.error("Session error:", error);
      return null;
    }
    return data.session;
  },
};