"use client"
import { useState, useEffect } from "react"
import Image from "next/image"
import {
  X,
  Heart,
  MessageCircle,
  MapPin,
  Crown,
  Calendar,
  Briefcase,
  GraduationCap,
  Shield,
  Ban,
  Flag,
  CheckCircle2
} from "lucide-react"
import { useUser } from "../contexts/UserContext"
import { supabase } from "@/lib/supabase"
import toast from "react-hot-toast"

interface Profile {
  id: string
  name: string
  age: number
  country: string
  role: "sugar" | "seeker"
  image: string
  isOnline: boolean
  bio?: string
  occupation?: string
  education?: string
  interests?: string[]
  photos?: string[]
}

interface ProfileModalProps {
  profile: Profile | null
  isOpen: boolean
  onClose: () => void
  onSendMessage: (profileId: string) => void
  onSendLike: (profileId: string) => void
}

export default function ProfileModal({ profile, isOpen, onClose, onSendMessage, onSendLike }: ProfileModalProps) {
  const { user } = useUser()
  const [currentPhotoIndex, setCurrentPhotoIndex] = useState(0)
  const [showReportModal, setShowReportModal] = useState(false)
  const [reportReason, setReportReason] = useState("")
  const [isBlocked, setIsBlocked] = useState(false)
  const [isLiked, setIsLiked] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  // In your ProfileModal.tsx, update the useEffect for checking block status:
useEffect(() => {
  const checkBlockStatus = async () => {
    if (!user?.id || !profile?.id) return;
    
    const { data, error } = await supabase
      .from('user_blocks')
      .select()
      .eq('blocker_id', user.id)
      .eq('blocked_id', profile.id) // Make sure we're checking THIS specific profile
      .maybeSingle(); // Use maybeSingle instead of single to handle null cases
    
    if (!error) {
      setIsBlocked(!!data);
    }
  };

  if (isOpen) {
    checkBlockStatus();
  }
}, [isOpen, user?.id, profile?.id]); // Add profile?.id to dependencies

  if (!isOpen || !profile) return null

  const allPhotos = [profile.image, ...(profile.photos || [])]

  const handleSendMessage = () => {
    if (isBlocked) {
      toast.error("You have blocked this user. Unblock them first to send a message.")
      return
    }
    onSendMessage(profile.id)
    onClose()
  }

  const handleSendLike = () => {
    if (isBlocked) {
      toast.error("You have blocked this user. Unblock them first to like their profile.")
      return
    }
    setIsLiked(!isLiked)
    onSendLike(profile.id)
  }
const handleBlockUser = async () => {
  if (!user?.id || !profile?.id || isLoading) return;
  setIsLoading(true);

  try {
    if (isBlocked) {
      // Unblock user
      const { error } = await supabase
        .from('user_blocks')
        .delete()
        .match({
          blocker_id: user.id,
          blocked_id: profile.id
        });

      if (error) throw error;
      toast.success(`${profile.name} has been unblocked`);
    } else {
      // Block user - using upsert with proper typing
      const { data, error } = await supabase
        .from('user_blocks')
        .upsert({
          blocker_id: user.id,
          blocked_id: profile.id,
          created_at: new Date().toISOString()
        })
        .select();

      if (error) throw error;
      toast.success(`${profile.name} has been blocked`);
    }

    setIsBlocked(!isBlocked);
    if (!isBlocked) onClose();
  } catch (error) {
    console.error('Block error:', error);
    toast.error(
      error instanceof Error 
        ? error.message.includes('duplicate') 
          ? 'User already blocked'
          : error.message
        : 'Action failed'
    );
  } finally {
    setIsLoading(false);
  }
};
  const handleReportUser = async () => {
    if (!reportReason.trim() || !user?.id || !profile.id) {
      toast.error("Please select a reason for reporting")
      return
    }

    setIsLoading(true)
    
    try {
      const { error } = await supabase
        .from('user_reports')
        .insert({
          reporter_id: user.id,
          reported_id: profile.id,
          reason: reportReason,
          status: 'pending',
          created_at: new Date().toISOString()
        })
      
      if (error) throw error
      
      toast.success('Report submitted. We\'ll review it shortly.')
      setShowReportModal(false)
      setReportReason("")
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Failed to submit report')
    } finally {
      setIsLoading(false)
    }
  }

  const reportReasons = [
    "Inappropriate photos",
    "Fake profile",
    "Harassment",
    "Spam",
    "Scam/Fraud",
    "Underage",
    "Other",
  ]

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="glass-effect rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-white/20">
          <div className="flex items-center space-x-4">
            <div className="relative">
              <div className="w-16 h-16 rounded-full overflow-hidden">
                <Image
                  src={profile.image || "/placeholder.svg?height=64&width=64&query=profile"}
                  alt={profile.name}
                  width={64}
                  height={64}
                  className="w-full h-full object-cover"
                />
              </div>
              {profile.isOnline && !isBlocked && (
                <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-green-400 rounded-full border-2 border-white"></div>
              )}
            </div>
            <div>
              <h2 className="text-2xl font-bold text-white">
                {isBlocked ? "Blocked User" : `${profile.name}, ${profile.age}`}
              </h2>
              <div className="flex items-center space-x-2 text-pink-400">
                <MapPin className="w-4 h-4" />
                <span>{isBlocked ? "Hidden" : profile.country}</span>
                {profile.role === "sugar" && !isBlocked && <Crown className="w-4 h-4 text-yellow-400" />}
              </div>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            {/* Block Button */}
            <button
              onClick={handleBlockUser}
              disabled={isLoading}
              className={`p-2 rounded-full transition-colors ${
                isBlocked
                  ? "bg-green-500/20 hover:bg-green-500/30 text-green-400"
                  : "bg-red-500/20 hover:bg-red-500/30 text-red-400"
              } ${isLoading ? 'opacity-50 cursor-not-allowed' : ''}`}
              title={isBlocked ? "Unblock User" : "Block User"}
            >
              {isBlocked ? <CheckCircle2 className="w-5 h-5" /> : <Ban className="w-5 h-5" />}
            </button>

            {/* Report Button */}
            <button
              onClick={() => setShowReportModal(true)}
              disabled={isLoading}
              className="p-2 hover:bg-white/10 rounded-full transition-colors text-orange-400 disabled:opacity-50"
              title="Report User"
            >
              <Flag className="w-5 h-5" />
            </button>

            {/* Close Button */}
            <button 
              onClick={onClose}
              disabled={isLoading}
              className="p-2 hover:bg-white/10 rounded-full transition-colors disabled:opacity-50"
            >
              <X className="w-6 h-6 text-white" />
            </button>
          </div>
        </div>

        {isBlocked ? (
          // Blocked User View
          <div className="p-8 text-center">
            <Shield className="w-16 h-16 text-red-400 mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-white mb-4">User Blocked</h3>
            <p className="text-white/70 mb-6">
              You have blocked this user. They cannot see your profile or send you messages.
            </p>
            <button
              onClick={handleBlockUser}
              disabled={isLoading}
              className="bg-green-500 hover:bg-green-600 px-6 py-3 rounded-xl text-white font-medium transition-all disabled:opacity-50"
            >
              {isLoading ? 'Processing...' : 'Unblock User'}
            </button>
          </div>
        ) : (
          <div className="grid lg:grid-cols-2 gap-8 p-6">
            {/* Photos Section */}
            <div>
              <div className="relative mb-4">
                <Image
                  src={allPhotos[currentPhotoIndex] || "/placeholder.svg?height=400&width=400&query=profile photo"}
                  alt={`${profile.name} photo ${currentPhotoIndex + 1}`}
                  width={400}
                  height={400}
                  className="w-full h-80 object-cover rounded-2xl"
                />
                {allPhotos.length > 1 && (
                  <>
                    <button
                      onClick={() => setCurrentPhotoIndex((prev) => (prev > 0 ? prev - 1 : allPhotos.length - 1))}
                      className="absolute left-3 top-1/2 transform -translate-y-1/2 bg-black/50 hover:bg-black/70 rounded-full p-2 transition-colors"
                    >
                      <span className="text-white">←</span>
                    </button>
                    <button
                      onClick={() => setCurrentPhotoIndex((prev) => (prev < allPhotos.length - 1 ? prev + 1 : 0))}
                      className="absolute right-3 top-1/2 transform -translate-y-1/2 bg-black/50 hover:bg-black/70 rounded-full p-2 transition-colors"
                    >
                      <span className="text-white">→</span>
                    </button>
                  </>
                )}
              </div>

              {/* Photo Thumbnails */}
              {allPhotos.length > 1 && (
                <div className="flex space-x-2 overflow-x-auto">
                  {allPhotos.map((photo, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentPhotoIndex(index)}
                      className={`flex-shrink-0 w-16 h-16 rounded-lg overflow-hidden border-2 ${
                        currentPhotoIndex === index ? "border-pink-400" : "border-white/20"
                      }`}
                    >
                      <Image
                        src={photo || "/placeholder.svg?height=64&width=64&query=thumbnail"}
                        alt={`Thumbnail ${index + 1}`}
                        width={64}
                        height={64}
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Profile Info */}
            <div className="space-y-6">
              {/* Bio */}
              <div>
                <h3 className="text-lg font-bold text-white mb-3">About Me</h3>
                <p className="text-white/80 leading-relaxed">
                  {profile.bio ||
                    `Hi! I'm ${profile.name}, a ${profile.role === "sugar" ? "generous" : "fun-loving"} person looking for meaningful connections. Let's get to know each other!`}
                </p>
              </div>

              {/* Details */}
              <div className="space-y-4">
                <h3 className="text-lg font-bold text-white">Details</h3>

                {profile.occupation && (
                  <div className="flex items-center space-x-3">
                    <Briefcase className="w-5 h-5 text-pink-400" />
                    <span className="text-white/80">{profile.occupation}</span>
                  </div>
                )}

                {profile.education && (
                  <div className="flex items-center space-x-3">
                    <GraduationCap className="w-5 h-5 text-pink-400" />
                    <span className="text-white/80">{profile.education}</span>
                  </div>
                )}

                <div className="flex items-center space-x-3">
                  <Calendar className="w-5 h-5 text-pink-400" />
                  <span className="text-white/80">{profile.age} years old</span>
                </div>

                <div className="flex items-center space-x-3">
                  <MapPin className="w-5 h-5 text-pink-400" />
                  <span className="text-white/80">{profile.country}</span>
                </div>
              </div>

              {/* Interests */}
              {profile.interests && profile.interests.length > 0 && (
                <div>
                  <h3 className="text-lg font-bold text-white mb-3">Interests</h3>
                  <div className="flex flex-wrap gap-2">
                    {profile.interests.map((interest, index) => (
                      <span
                        key={index}
                        className="bg-gradient-to-r from-pink-500/20 to-purple-500/20 border border-pink-400/30 px-3 py-1 rounded-full text-white/80 text-sm"
                      >
                        {interest}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Action Buttons */}
              <div className="flex space-x-4 pt-6">
                <button
                  onClick={handleSendLike}
                  disabled={isLoading}
                  className={`flex-1 py-4 rounded-xl text-white font-bold transition-all flex items-center justify-center space-x-2 ${
                    isLiked
                      ? "bg-gradient-to-r from-red-600 to-pink-600 hover:from-red-700 hover:to-pink-700"
                      : "bg-gradient-to-r from-red-500 to-pink-500 hover:from-red-600 hover:to-pink-600"
                  } ${isLoading ? 'opacity-50 cursor-not-allowed' : ''}`}
                >
                  <Heart className={`w-5 h-5 ${isLiked ? "fill-current" : ""}`} />
                  <span>{isLiked ? "Liked!" : "Send Like"}</span>
                </button>
                <button
                  onClick={handleSendMessage}
                  disabled={isLoading}
                  className={`flex-1 bg-gradient-to-r from-pink-500 to-purple-500 py-4 rounded-xl text-white font-bold hover:from-pink-600 hover:to-purple-600 transition-all flex items-center justify-center space-x-2 ${
                    isLoading ? 'opacity-50 cursor-not-allowed' : ''
                  }`}
                >
                  <MessageCircle className="w-5 h-5" />
                  <span>Send Message</span>
                </button>
              </div>

              {!user?.has_paid && (
                <div className="bg-gradient-to-r from-pink-500/20 to-purple-500/20 border border-pink-400/30 rounded-xl p-4 text-center">
                  <p className="text-white/80 text-sm">Upgrade to premium to send unlimited messages and likes!</p>
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Report Modal */}
      {showReportModal && (
        <div className="fixed inset-0 bg-black/90 backdrop-blur-sm z-60 flex items-center justify-center p-4">
          <div className="glass-effect rounded-2xl p-6 max-w-md w-full">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-bold text-white">Report User</h3>
              <button
                onClick={() => setShowReportModal(false)}
                className="p-1 hover:bg-white/10 rounded-full transition-colors"
              >
                <X className="w-5 h-5 text-white" />
              </button>
            </div>

            <p className="text-white/70 mb-4">Why are you reporting {profile.name}?</p>

            <div className="space-y-2 mb-6">
              {reportReasons.map((reason) => (
                <button
                  key={reason}
                  onClick={() => setReportReason(reason)}
                  className={`w-full text-left p-3 rounded-xl transition-all ${
                    reportReason === reason
                      ? "bg-red-500/20 border border-red-400/50 text-white"
                      : "bg-white/5 hover:bg-white/10 text-white/80"
                  }`}
                >
                  {reason}
                </button>
              ))}
            </div>

            <div className="flex space-x-3">
              <button
                onClick={() => setShowReportModal(false)}
                className="flex-1 bg-gray-500 hover:bg-gray-600 py-3 rounded-xl text-white font-medium transition-all"
              >
                Cancel
              </button>
              <button
                onClick={handleReportUser}
                disabled={!reportReason || isLoading}
                className={`flex-1 bg-red-500 hover:bg-red-600 py-3 rounded-xl text-white font-medium transition-all ${
                  isLoading ? 'opacity-50 cursor-not-allowed' : ''
                }`}
              >
                {isLoading ? 'Reporting...' : 'Report'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}