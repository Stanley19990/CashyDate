"use client"
import Image from "next/image"
import { MapPin, Crown, Heart, Ban, Flag, CheckCircle2 } from "lucide-react"
import { useState, useEffect } from "react"
import toast from "react-hot-toast"
import { supabase } from "@/lib/supabase"

interface Profile {
  id: string
  name: string
  age: number
  country: string
  role: "sugar" | "seeker"
  image: string
  isOnline: boolean
  isBlocked?: boolean
}

interface ProfileCardProps {
  profile: Profile 
  onClick?: () => void
  showPaywall?: boolean
  currentUserId?: string
  onBlock?: (userId: string, isBlocked: boolean) => void
  onReport?: (userId: string) => void
}

export default function ProfileCard({ 
  profile, 
  onClick, 
  showPaywall = false,
  currentUserId,
  onBlock,
  onReport
}: ProfileCardProps) {
  const [localBlocked, setLocalBlocked] = useState(profile.isBlocked || false)

  // In ProfileCard.tsx, update the useEffect:
useEffect(() => {
  const checkBlockStatus = async () => {
    if (!currentUserId || !profile.id) return;
    
    const { data } = await supabase
      .from('user_blocks')
      .select()
      .eq('blocker_id', currentUserId)
      .eq('blocked_id', profile.id) // Specific to this profile
      .maybeSingle();
    
    setLocalBlocked(!!data);
  };

  checkBlockStatus();
}, [currentUserId, profile.id]); // Add profile.id to dependencies

  const handleBlock = async (e: React.MouseEvent) => {
    e.stopPropagation()
    if (!currentUserId) return
    
    try {
      const newBlockedState = !localBlocked
      setLocalBlocked(newBlockedState)
      
      if (onBlock) {
        await onBlock(profile.id, newBlockedState)
      }
      
      toast.success(newBlockedState ? 'User blocked' : 'User unblocked')
    } catch (error) {
      setLocalBlocked(prev => !prev)
      toast.error('Action failed. Please try again.')
    }
  }

  const handleReport = (e: React.MouseEvent) => {
    e.stopPropagation()
    if (onReport) {
      onReport(profile.id)
    }
  }
  return (
    <div
      className={`glass-effect rounded-2xl p-4 hover:scale-105 transition-all duration-300 cursor-pointer floating-animation ${
        localBlocked ? 'opacity-60' : ''
      }`}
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

        {/* Action buttons */}
        {currentUserId && !showPaywall && (
          <div className="absolute bottom-3 right-3 flex gap-2">
            <button 
              onClick={handleBlock}
              className="p-2 bg-white/20 backdrop-blur-sm rounded-full hover:bg-red-500/80 transition-colors"
              title={localBlocked ? "Unblock" : "Block"}
            >
              {localBlocked ? (
                <CheckCircle2 className="w-4 h-4 text-green-400" />
              ) : (
                <Ban className="w-4 h-4 text-red-400" />
              )}
            </button>
            
            <button
              onClick={handleReport}
              className="p-2 bg-white/20 backdrop-blur-sm rounded-full hover:bg-yellow-500/80 transition-colors"
              title="Report"
            >
              <Flag className="w-4 h-4 text-yellow-400" />
            </button>
          </div>
        )}
      </div>

      <div className="mt-4">
        <div className="flex items-center justify-between">
          <h3 className="text-xl font-bold text-white">
            {profile.name}, {profile.age}
            {localBlocked && (
              <span className="ml-2 text-xs bg-red-500 px-2 py-0.5 rounded-full">Blocked</span>
            )}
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