"use client"
import Image from "next/image"
import { MapPin, Crown, Heart } from "lucide-react"

interface Profile {
  id: string
  name: string
  age: number
  country: string
  role: "sugar" | "seeker"
  image: string
  isOnline: boolean
}

interface ProfileCardProps {
  profile: Profile
  onClick?: () => void
  showPaywall?: boolean
}

export default function ProfileCard({ profile, onClick, showPaywall = false }: ProfileCardProps) {
  return (
    <div
      className="glass-effect rounded-2xl p-4 hover:scale-105 transition-all duration-300 cursor-pointer floating-animation"
      onClick={onClick}
    >
      <div className="relative">
        <Image
          src={profile.image || "/placeholder.svg?height=300&width=300&query=attractive person"}
          alt={profile.name}
          width={300}
          height={300}
          className="w-full h-64 object-cover rounded-xl"
        />
        {profile.isOnline && (
          <div className="absolute top-3 right-3 w-4 h-4 bg-green-400 rounded-full border-2 border-white"></div>
        )}
        {profile.role === "sugar" && (
          <div className="absolute top-3 left-3 bg-gradient-to-r from-yellow-400 to-orange-500 px-2 py-1 rounded-full flex items-center space-x-1">
            <Crown className="w-4 h-4 text-white" />
            <span className="text-xs font-bold text-white">VIP</span>
          </div>
        )}
        {showPaywall && (
          <div className="absolute inset-0 bg-black/60 rounded-xl flex items-center justify-center">
            <div className="text-center">
              <Heart className="w-12 h-12 text-pink-400 mx-auto mb-2" />
              <p className="text-white font-bold">Unlock Profile</p>
            </div>
          </div>
        )}
      </div>

      <div className="mt-4">
        <div className="flex items-center justify-between">
          <h3 className="text-xl font-bold text-white">
            {profile.name}, {profile.age}
          </h3>
          <div className="flex items-center space-x-1 text-pink-400">
            <MapPin className="w-4 h-4" />
            <span className="text-sm">{profile.country}</span>
          </div>
        </div>
        <p className="text-white/70 text-sm mt-1">
          {profile.role === "sugar" ? "Sugar Daddy/Mommy" : "Looking for Sugar"}
        </p>
      </div>
    </div>
  )
}
