import { createClient } from "@supabase/supabase-js"

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

export interface User {
  id: string
  email: string
  name: string
  country: string
  role: "sugar" | "seeker"
  bio?: string
  age?: number
  gender?: string
  is_premium: boolean
  is_frozen: boolean
  created_at: string
  has_paid: boolean;  // Add this line
  profile_pictures?: string[]; // Add this line
}

export interface ProfileImage {
  id: string
  user_id: string
  image_url: string
  is_primary: boolean
  created_at: string
}

export interface Like {
  id: string
  liker_id: string
  liked_id: string
  created_at: string
}

export interface Message {
  id: string
  sender_id: string
  receiver_id: string
  content: string
  is_read: boolean
  created_at: string
}

export interface MessageRequest {
  id: string
  sender_id: string
  receiver_id: string
  status: "pending" | "accepted" | "rejected"
  created_at: string
}

export interface Block {
  id: string
  blocker_id: string
  blocked_id: string
  created_at: string
}

export interface Report {
  id: string
  reporter_id: string
  reported_id: string
  reason: string
  description?: string
  status: "pending" | "reviewed" | "resolved"
  created_at: string
}
