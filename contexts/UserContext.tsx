"use client"
import type React from "react"
import { createContext, useContext, useState, useEffect } from "react"
import { authService } from "../lib/auth"
import type { Profile } from "../lib/supabase"

interface UserContextType {
  user: Profile | null
  isLoggedIn: boolean
  currency: string
  setUser: (user: Profile | null) => void
  logout: () => void
}

const UserContext = createContext<UserContextType | undefined>(undefined)

export function UserProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<Profile | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  // Currency mapping based on country
  const getCurrency = (country: string) => {
    const currencyMap: Record<string, string> = {
      Cameroon: "2,500 XAF",
      Nigeria: "5,000 NGN",
      Ghana: "50 GHS",
      Kenya: "1,500 KES",
      "Ivory Coast": "1,500 XOF",
      Togo: "1,500 XOF",
      Canada: "25 CAD",
      USA: "20 USD",
      UK: "15 GBP",
      France: "18 EUR",
    }
    return currencyMap[country] || "20 USD"
  }

  useEffect(() => {
    // Check for existing session
    const checkSession = async () => {
      try {
        const session = await authService.getSession()
        if (session?.user) {
          const profile = await authService.getUserProfile(session.user.id)
          setUser(profile)
        }
      } catch (error) {
        console.error("Error checking session:", error)
      } finally {
        setIsLoading(false)
      }
    }

    checkSession()
  }, [])

  const logout = async () => {
    await authService.signOut()
    setUser(null)
  }

  const value = {
    user,
    isLoggedIn: !!user,
    currency: user ? getCurrency(user.country) : "20 USD",
    setUser,
    logout,
  }

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-900 via-pink-900 to-red-900">
        <div className="text-white text-xl">Loading...</div>
      </div>
    )
  }

  return <UserContext.Provider value={value}>{children}</UserContext.Provider>
}

export function useUser() {
  const context = useContext(UserContext)
  if (context === undefined) {
    throw new Error("useUser must be used within a UserProvider")
  }
  return context
}
