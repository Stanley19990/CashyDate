"use client"
import { useEffect, useState, useMemo } from "react"
import { useRouter } from "next/navigation"
import { useUser } from "@/contexts/UserContext"
import { useLanguage } from "@/contexts/LanguageContext"
import Navbar from "@/components/Navbar"
import ProfileCard from "@/components/ProfileCard"
import { Heart, MessageCircle, Lock, Users, TrendingUp, Bell } from "lucide-react"
import ProfileModal from "@/components/ProfileModal"
import { supabase } from "@/lib/supabase"

interface Profile {
  id: string;
  name: string;
  age: number;
  country: string;
  role: 'sugar' | 'seeker';
  image: string;
  isOnline: boolean;
  lastActive: string;
  bio: string;
  occupation: string;
  education: string;
  gender: string;
  isPremium: boolean;
  photos: string[];
  interests: string[];
  distance?: string;
}

export default function DashboardPage() {
  const router = useRouter()
  const { user, isLoggedIn } = useUser()
  const { t } = useLanguage()

  const [selectedProfile, setSelectedProfile] = useState<Profile | null>(null)
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false)
  const [likedProfiles, setLikedProfiles] = useState<Set<string>>(new Set())
  const [userLocation, setUserLocation] = useState<{lat: number, lng: number} | null>(null)
  const [realProfiles, setRealProfiles] = useState<Profile[]>([])
  const [loading, setLoading] = useState(true)
  const [filters, setFilters] = useState({
    gender: "",
    country: "",
    role: "",
    search: "",
  })

  // Auto-detect country on load
  useEffect(() => {
    const detectCountry = async () => {
      try {
        if (navigator.geolocation) {
          navigator.geolocation.getCurrentPosition(
            async (position) => {
              setUserLocation({
                lat: position.coords.latitude,
                lng: position.coords.longitude
              })
              const res = await fetch(
                `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${position.coords.latitude}&longitude=${position.coords.longitude}&localityLanguage=en`
              )
              const data = await res.json()
              if (data.countryName) {
                setFilters(prev => ({ ...prev, country: data.countryName }))
              }
            },
            (error) => console.log("GPS Error:", error)
          )
          return
        }

        const ipRes = await fetch("https://ipapi.co/json/")
        const ipData = await ipRes.json()
        if (ipData.country_name) {
          setFilters(prev => ({ ...prev, country: ipData.country_name }))
        }
      } catch (error) {
        console.log("Country detection failed:", error)
      }
    }

    detectCountry()
  }, [])

  // Fetch real profiles from database (updated to match your schema)
  useEffect(() => {
   const fetchRealProfiles = async () => {
  if (!user?.id) return;
  
  try {
    const { data, error } = await supabase
      .from('users')
      .select(`
        id,
        name,
        age,
        country,
        role,
        profile_pictures,
        bio,
        gender,
        is_premium,
        created_at
      `)
      .neq('id', user.id)
      .eq('is_blocked', false)
      .eq('deleted', false)
      .order('created_at', { ascending: false });

    if (error) throw error;

    const formatted: Profile[] = data.map(p => ({
      id: p.id,
      name: p.name,
      age: p.age,
      country: p.country,
      role: p.role,
      image: p.profile_pictures?.[0] || "/placeholder.svg",
      isOnline: false,
      lastActive: "Recently", // Required field
      bio: p.bio || "No bio yet",
      occupation: "Not specified",
      education: "Not specified",
      gender: p.gender || "Not specified",
      isPremium: p.is_premium || false,
      photos: p.profile_pictures || ["/placeholder.svg"],
      interests: []
    }));

    setRealProfiles(formatted);
  } catch (error) {
    console.error("Error fetching profiles:", error);
  } finally {
    setLoading(false);
  }
}
    fetchRealProfiles()
  }, [user?.id, userLocation])

  useEffect(() => {
    if (!isLoggedIn) {
      router.push("/login")
    }
  }, [isLoggedIn, router])

  // Helper functions
  const formatLastActive = (timestamp: string) => {
    if (!timestamp) return "Recently"
    const now = new Date()
    const lastActive = new Date(timestamp)
    const diffMinutes = Math.floor((now.getTime() - lastActive.getTime()) / 60000)
    
    if (diffMinutes < 1) return "Just now"
    if (diffMinutes < 60) return `${diffMinutes} mins ago`
    if (diffMinutes < 1440) return `${Math.floor(diffMinutes/60)} hours ago`
    return `${Math.floor(diffMinutes/1440)} days ago`
  }

  const calculateDistance = (location: {lat: number, lng: number}) => {
    if (!userLocation) return "Nearby"
    // Simple random distance for demo - replace with real calculation
    const distances = ["1 km", "3 km", "5 km", "8 km", "10 km"]
    return distances[Math.floor(Math.random() * distances.length)]
  }

   // Mock profiles data (unchanged)
  const mockProfiles = [
    {
      id: "1",
      name: "Sophia",
      age: 32,
      country: "Lagos, Nigeria",
      role: "sugar" as const,
      image: "/placeholder.svg?height=300&width=300",
      isOnline: true,
      lastActive: "2 mins ago",
      distance: userLocation ? "3 km" : "Nearby",
      bio: "Successful businesswoman looking for genuine connections. I love traveling, fine dining, and spoiling the right person.",
      occupation: "CEO & Entrepreneur",
      education: "MBA from Lagos Business School",
      interests: ["Travel", "Fine Dining", "Business", "Fashion"],
      photos: ["/placeholder.svg?height=400&width=400"],
    },
 {
      id: "2",
      name: "Marcus",
      age: 45,
      country: "Douala, Cameroon",
      role: "sugar" as const,
      image: "/placeholder.svg?height=300&width=300",
      isOnline: false,
      lastActive: "1 hour ago",
      distance: userLocation ? "15 km" : "Same city",
      bio: "Generous gentleman with a passion for life. Looking for someone special to share life's pleasures with.",
      occupation: "Investment Banker",
      education: "Finance Degree",
      interests: ["Investment", "Golf", "Wine", "Travel"],
      photos: [],
    },
    {
      id: "3",
      name: "Amara",
      age: 28,
      country: "Accra, Ghana",
      role: "seeker" as const,
      image: "/placeholder.svg?height=300&width=300",
      isOnline: true,
      lastActive: "Just now",
      distance: userLocation ? "25 km" : "Same region",
      bio: "Ambitious and fun-loving! Looking for someone who can support and guide me.",
      occupation: "Marketing Specialist",
      education: "University of Ghana",
      interests: ["Marketing", "Dancing", "Photography"],
      photos: ["/placeholder.svg?height=400&width=400"],
    },
    {
      id: "4",
      name: "David",
      age: 38,
      country: "Nairobi, Kenya",
      role: "sugar" as const,
      image: "/placeholder.svg?height=300&width=300",
      isOnline: true,
      lastActive: "5 mins ago",
      distance: userLocation ? "8 km" : "Nearby",
      bio: "Tech entrepreneur who enjoys mentoring young talents. Let's build something amazing together.",
      occupation: "Tech CEO",
      education: "MIT",
      interests: ["Technology", "Startups", "Travel"],
      photos: ["/placeholder.svg?height=400&width=400"],
    },
    {
      id: "5",
      name: "Grace",
      age: 29,
      country: "Abidjan, Ivory Coast",
      role: "seeker" as const,
      image: "/placeholder.svg?height=300&width=300",
      isOnline: false,
      lastActive: "3 hours ago",
      distance: userLocation ? "12 km" : "Same city",
      bio: "Creative soul looking for a patron who appreciates art and culture.",
      occupation: "Artist",
      education: "Paris School of Art",
      interests: ["Painting", "Music", "Dance"],
      photos: ["/placeholder.svg?height=400&width=400"],
    },
    {
      id: "6",
      name: "Emmanuel",
      age: 42,
      country: "Lomé, Togo",
      role: "sugar" as const,
      image: "/placeholder.svg?height=300&width=300",
      isOnline: true,
      lastActive: "10 mins ago",
      distance: userLocation ? "5 km" : "Very close",
      bio: "Philanthropist looking for meaningful connections and companionship.",
      occupation: "Business Owner",
      education: "Harvard Business School",
      interests: ["Charity", "Golf", "Fine Dining"],
      photos: ["/placeholder.svg?height=400&width=400"],
    },
    {
      id: "7",
      name: "Fatima",
      age: 31,
      country: "Dakar, Senegal",
      role: "sugar" as const,
      image: "/placeholder.svg?height=300&width=300",
      isOnline: true,
      lastActive: "1 min ago",
      distance: userLocation ? "20 km" : "Same region",
      bio: "Successful lawyer seeking someone to share my success with.",
      occupation: "Corporate Lawyer",
      education: "Sorbonne University",
      interests: ["Law", "Politics", "Travel"],
      photos: ["/placeholder.svg?height=400&width=400"],
    },
    {
      id: "8",
      name: "Kwame",
      age: 35,
      country: "Kumasi, Ghana",
      role: "seeker" as const,
      image: "/placeholder.svg?height=300&width=300",
      isOnline: false,
      lastActive: "2 days ago",
      distance: userLocation ? "50 km" : "Same country",
      bio: "Athlete looking for sponsorship and mentorship opportunities.",
      occupation: "Professional Athlete",
      education: "University of Sports",
      interests: ["Football", "Fitness", "Nutrition"],
      photos: ["/placeholder.svg?height=400&width=400"],
    },
    {
      id: "9",
      name: "Amina",
      age: 27,
      country: "Dar es Salaam, Tanzania",
      role: "seeker" as const,
      image: "/placeholder.svg?height=300&width=300",
      isOnline: true,
      lastActive: "Just now",
      distance: userLocation ? "30 km" : "Same region",
      bio: "Fashion designer seeking a benefactor to help grow my brand.",
      occupation: "Fashion Designer",
      education: "London College of Fashion",
      interests: ["Fashion", "Art", "Shopping"],
      photos: ["/placeholder.svg?height=400&width=400"],
    },
    {
      id: "10",
      name: "Olivier",
      age: 40,
      country: "Kigali, Rwanda",
      role: "sugar" as const,
      image: "/placeholder.svg?height=300&width=300",
      isOnline: true,
      lastActive: "15 mins ago",
      distance: userLocation ? "7 km" : "Very close",
      bio: "Hotel chain owner looking for a special companion.",
      occupation: "Hotelier",
      education: "Swiss Hospitality School",
      interests: ["Travel", "Wine", "Luxury"],
      photos: ["/placeholder.svg?height=400&width=400"],
    }
  ]

  // Combine mock and real profiles
  const allProfiles = useMemo(() => [
    ...realProfiles,
    ...mockProfiles.filter(mock => !realProfiles.some(real => real.id === mock.id))
  ].slice(0, 10), [realProfiles, mockProfiles])

  // Filter profiles
  const filteredProfiles = useMemo(() => {
    return allProfiles.filter((profile) => {
      const searchTerm = filters.search.toLowerCase();
      return (
        (!filters.search || 
         profile.name.toLowerCase().includes(searchTerm) || 
         profile.country.toLowerCase().includes(searchTerm)) &&
  (!filters.gender || 
 (profile as Profile).gender.toLowerCase() === filters.gender.toLowerCase()) &&
        (!filters.country || profile.country.toLowerCase().includes(filters.country.toLowerCase())) &&
        (!filters.role || profile.role === filters.role)
      );
    });
  }, [allProfiles, filters])

  const sortedProfiles = useMemo(() => {
    return [...filteredProfiles].sort((a, b) => {
      if (a.isOnline && !b.isOnline) return -1
      if (!a.isOnline && b.isOnline) return 1
      if (userLocation && a.distance && b.distance) {
        return parseInt(a.distance) - parseInt(b.distance)
      }
      return 0
    })
  }, [filteredProfiles, userLocation])

  const stats = [
    { icon: Users, label: "Profile Views", value: "127", color: "text-pink-400" },
    { icon: Heart, label: "Likes Received", value: "43", color: "text-red-400" },
    { icon: MessageCircle, label: "Messages", value: user?.hasPaid ? "12" : "🔒", color: "text-blue-400" },
    { icon: TrendingUp, label: "Match Rate", value: "89%", color: "text-green-400" },
  ]

  const handleProfileClick = (profile: Profile) => {
    setSelectedProfile(profile)
    setIsProfileModalOpen(true)
  }

  const handleSendMessage = (profileId: string) => {
    if (!user?.hasPaid) {
      router.push("/payment")
      return
    }
    alert(`Message request sent to ${selectedProfile?.name}!`)
  }

  const handleSendLike = (profileId: string) => {
    if (!user?.hasPaid) {
      router.push("/payment")
      return
    }

    const newLikedProfiles = new Set(likedProfiles)
    if (newLikedProfiles.has(profileId)) {
      newLikedProfiles.delete(profileId)
    } else {
      newLikedProfiles.add(profileId)
    }
    setLikedProfiles(newLikedProfiles)
    alert(`Like sent to ${selectedProfile?.name}!`)
  }

  if (!isLoggedIn || !user) {
    return null
  }

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="animate-spin rounded-full h-32 w-32 border-t-2 border-b-2 border-purple-500"></div>
      </div>
    )
  }

  return (
    <div className="min-h-screen">
      <Navbar />

      <div className="px-4 py-8">
        <div className="max-w-7xl mx-auto">
          {/* Welcome Section */}
          <div className="glass-effect rounded-3xl p-8 mb-8">
            <div className="text-center">
              <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">{t("welcome.message")}</h1>
              <p className="text-white/70 text-lg mb-6">Hello {user.name}! Ready to make some sweet connections?</p>

              {!user.hasPaid && (
                <div className="bg-gradient-to-r from-pink-500/20 to-purple-500/20 border border-pink-400/30 rounded-2xl p-6 mb-6">
                  <div className="flex items-center justify-center space-x-2 mb-4">
                    <Lock className="w-6 h-6 text-pink-400" />
                    <span className="text-pink-400 font-bold text-lg">Premium Features Locked</span>
                  </div>
                  <p className="text-white/80 mb-4">Unlock unlimited messaging and full profile access</p>
                  <button
                    onClick={() => router.push("/payment")}
                    className="bg-gradient-to-r from-pink-500 to-purple-500 px-8 py-3 rounded-full text-white font-bold hover:from-pink-600 hover:to-purple-600 transition-all pulse-glow"
                  >
                    Upgrade Now 💎
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="glass-effect rounded-2xl p-6 text-center hover:scale-105 transition-transform"
              >
                <stat.icon className={`w-8 h-8 mx-auto mb-3 ${stat.color}`} />
                <div className="text-2xl font-bold text-white mb-1">{stat.value}</div>
                <div className="text-white/60 text-sm">{stat.label}</div>
              </div>
            ))}
          </div>

          {/* Featured Profiles */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-white">Featured Profiles</h2>
              <button 
                onClick={() => router.push("/browse")} 
                className="text-pink-400 hover:text-pink-300 font-medium"
              >
                View All →
              </button>
            </div>

            {sortedProfiles.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-96">
                <h3 className="text-xl font-semibold">No profiles found</h3>
                <p className="text-gray-500">Try adjusting your filters</p>
                <button 
                  onClick={() => setFilters({
                    gender: "",
                    country: "",
                    role: "",
                    search: ""
                  })}
                  className="mt-4 px-4 py-2 bg-purple-600 text-white rounded-lg"
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-6">
                {sortedProfiles.map((profile) => (
                  <div 
                    key={profile.id} 
                    className="relative transition-all duration-500 hover:scale-105 hover:z-10"
                    style={{
                      transformStyle: 'preserve-3d',
                      perspective: '1000px'
                    }}
                  >
                    <div className="relative w-full h-full transition-transform duration-500 hover:rotate-y-12">
                      <ProfileCard
                        profile={profile}
                        showPaywall={!user.hasPaid}
                       onClick={() => handleProfileClick(profile as Profile)}
                      />
                      {likedProfiles.has(profile.id) && (
                        <div className="absolute top-4 right-4 bg-red-500 rounded-full p-2">
                          <Heart className="w-4 h-4 text-white fill-current" />
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          
          {/* Notifications */}
          <div className="glass-effect rounded-2xl p-6 mb-8">
            <div className="flex items-center space-x-2 mb-4">
              <Bell className="w-5 h-5 text-pink-400" />
              <h3 className="text-xl font-bold text-white">Recent Activity</h3>
            </div>

            <div className="space-y-3">
              <div className="flex items-center space-x-3 p-3 bg-white/5 rounded-xl">
                <div className="w-10 h-10 bg-gradient-to-r from-pink-400 to-purple-500 rounded-full flex items-center justify-center">
                  <Heart className="w-5 h-5 text-white" />
                </div>
                <div className="flex-1">
                  <p className="text-white">Someone liked your profile!</p>
                  <p className="text-white/60 text-sm">2 hours ago</p>
                </div>
              </div>

              <div className="flex items-center space-x-3 p-3 bg-white/5 rounded-xl">
                <div className="w-10 h-10 bg-gradient-to-r from-blue-400 to-cyan-500 rounded-full flex items-center justify-center">
                  <MessageCircle className="w-5 h-5 text-white" />
                </div>
                <div className="flex-1">
                  <p className="text-white">New message request from Sophia</p>
                  <p className="text-white/60 text-sm">5 hours ago</p>
                </div>
                {!user.hasPaid && <Lock className="w-4 h-4 text-pink-400" />}
              </div>

              <div className="flex items-center space-x-3 p-3 bg-white/5 rounded-xl">
                <div className="w-10 h-10 bg-gradient-to-r from-green-400 to-emerald-500 rounded-full flex items-center justify-center">
                  <Users className="w-5 h-5 text-white" />
                </div>
                <div className="flex-1">
                  <p className="text-white">Your profile was viewed 15 times today</p>
                  <p className="text-white/60 text-sm">1 day ago</p>
                </div>
              </div>
            </div>
          </div>

          {/* Fake Chat Notification */}
          <div className="fixed bottom-6 right-6 z-50">
            <div
              className="glass-effect rounded-2xl p-4 cursor-pointer hover:scale-105 transition-all max-w-sm animate-bounce"
              onClick={() => router.push("/inbox")}
            >
              <div className="flex items-start space-x-3">
                <div className="w-12 h-12 bg-gradient-to-r from-pink-400 to-purple-500 rounded-full flex items-center justify-center">
                  <span className="text-white font-bold">S</span>
                </div>
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-1">
                    <span className="font-semibold text-white">Sophia</span>
                    <span className="text-xs text-white/50">2m ago</span>
                  </div>
                  <p className="text-white/90 text-sm">
                    {user.hasPaid ? "Hey baby, are you free tonight? 💋" : "🔒 Message locked"}
                  </p>
                </div>
                {!user.hasPaid && <Lock className="w-5 h-5 text-pink-400" />}
              </div>
            </div>
          </div>
        </div>
      </div>

      <ProfileModal
        profile={selectedProfile}
        isOpen={isProfileModalOpen}
        onClose={() => setIsProfileModalOpen(false)}
        onSendMessage={handleSendMessage}
        onSendLike={handleSendLike}
      />
    </div>
  )
}