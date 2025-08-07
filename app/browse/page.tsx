"use client"
import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { useUser } from "@/contexts/UserContext"
import Navbar from "@/components/Navbar"
import ProfileCard from "@/components/ProfileCard"
import { Filter, Search, Heart } from "lucide-react"
import ProfileModal from "@/components/ProfileModal"
import { supabase } from "@/lib/supabase"

export default function BrowsePage() {
  const router = useRouter()
  const { user, isLoggedIn } = useUser()
  const [filters, setFilters] = useState({
    gender: "",
    country: "",
    role: "",
    search: "",
  })

  const [selectedProfile, setSelectedProfile] = useState<any>(null)
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false)
  const [likedProfiles, setLikedProfiles] = useState<Set<string>>(new Set())
  const [realProfiles, setRealProfiles] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  // Auto-detect country on load
  useEffect(() => {
    const detectCountry = async () => {
      try {
        if (navigator.geolocation) {
          navigator.geolocation.getCurrentPosition(
            async (position) => {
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
      if (!user?.id) return
      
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
          .order('created_at', { ascending: false })

        if (error) throw error

        const formatted = data.map(p => ({
          id: p.id,
          name: p.name,
          age: p.age,
          country: p.country,
          role: p.role,
          image: p.profile_pictures?.[0] || "/placeholder.svg?height=300&width=300",
          isOnline: true,
          lastActive: "Recently active",
          bio: p.bio || "No bio yet",
          occupation: "Not specified", // Default since column doesn't exist
          education: "Not specified",  // Default since column doesn't exist
          gender: p.gender || "Not specified",
          isPremium: p.is_premium || false,
          photos: p.profile_pictures || ["/placeholder.svg?height=400&width=400"],
          interests: []
        }))

        setRealProfiles(formatted)
      } catch (error) {
        console.error("Error fetching profiles:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchRealProfiles()
  }, [user?.id])

  useEffect(() => {
    if (!isLoggedIn) {
      router.push("/login")
    }
  }, [isLoggedIn, router])

  if (!isLoggedIn || !user) {
    return null
  }

  // Complete mock profiles (all 10)
  const mockProfiles = [
    {
      id: "1",
      name: "Sophia",
      age: 32,
      country: "Lagos, Nigeria",
      role: "sugar",
      image: "/placeholder.svg?height=300&width=300",
      isOnline: true,
      lastActive: "2 mins ago",
      bio: "Successful businesswoman looking for genuine connections.",
      occupation: "CEO & Entrepreneur",
      education: "MBA from Lagos Business School",
      gender: "female",
      isPremium: true,
      photos: ["/placeholder.svg?height=400&width=400"],
      interests: ["Travel", "Fine Dining"]
    },
    {
      id: "2",
      name: "Marcus",
      age: 45,
      country: "Douala, Cameroon",
      role: "sugar",
      image: "/placeholder.svg?height=300&width=300",
      isOnline: false,
      lastActive: "1 hour ago",
      bio: "Generous gentleman with a passion for life.",
      occupation: "Investment Banker",
      education: "Finance Degree",
      gender: "male",
      isPremium: false,
      photos: ["/placeholder.svg?height=400&width=400"],
      interests: ["Investment", "Golf"]
    },
    {
      id: "3",
      name: "Amara",
      age: 28,
      country: "Accra, Ghana",
      role: "seeker",
      image: "/placeholder.svg?height=300&width=300",
      isOnline: true,
      lastActive: "Just now",
      bio: "Ambitious and fun-loving! Looking for support.",
      occupation: "Marketing Specialist",
      education: "University of Ghana",
      gender: "female",
      isPremium: true,
      photos: ["/placeholder.svg?height=400&width=400"],
      interests: ["Marketing", "Dancing"]
    },
    {
      id: "4",
      name: "David",
      age: 38,
      country: "Nairobi, Kenya",
      role: "sugar",
      image: "/placeholder.svg?height=300&width=300",
      isOnline: true,
      lastActive: "5 mins ago",
      bio: "Tech entrepreneur who enjoys mentoring.",
      occupation: "Tech CEO",
      education: "MIT",
      gender: "male",
      isPremium: true,
      photos: ["/placeholder.svg?height=400&width=400"],
      interests: ["Technology", "Startups"]
    },
    {
      id: "5",
      name: "Grace",
      age: 29,
      country: "Abidjan, Ivory Coast",
      role: "seeker",
      image: "/placeholder.svg?height=300&width=300",
      isOnline: false,
      lastActive: "3 hours ago",
      bio: "Creative soul looking for a patron.",
      occupation: "Artist",
      education: "Paris School of Art",
      gender: "female",
      isPremium: false,
      photos: ["/placeholder.svg?height=400&width=400"],
      interests: ["Painting", "Music"]
    },
    {
      id: "6",
      name: "Emmanuel",
      age: 42,
      country: "Lomé, Togo",
      role: "sugar",
      image: "/placeholder.svg?height=300&width=300",
      isOnline: true,
      lastActive: "10 mins ago",
      bio: "Philanthropist looking for companionship.",
      occupation: "Business Owner",
      education: "Harvard Business School",
      gender: "male",
      isPremium: true,
      photos: ["/placeholder.svg?height=400&width=400"],
      interests: ["Charity", "Golf"]
    },
    {
      id: "7",
      name: "Fatima",
      age: 31,
      country: "Dakar, Senegal",
      role: "sugar",
      image: "/placeholder.svg?height=300&width=300",
      isOnline: true,
      lastActive: "1 min ago",
      bio: "Successful lawyer seeking someone special.",
      occupation: "Corporate Lawyer",
      education: "Sorbonne University",
      gender: "female",
      isPremium: true,
      photos: ["/placeholder.svg?height=400&width=400"],
      interests: ["Law", "Politics"]
    },
    {
      id: "8",
      name: "Kwame",
      age: 35,
      country: "Kumasi, Ghana",
      role: "seeker",
      image: "/placeholder.svg?height=300&width=300",
      isOnline: false,
      lastActive: "2 days ago",
      bio: "Athlete looking for sponsorship.",
      occupation: "Professional Athlete",
      education: "University of Sports",
      gender: "male",
      isPremium: false,
      photos: ["/placeholder.svg?height=400&width=400"],
      interests: ["Football", "Fitness"]
    },
    {
      id: "9",
      name: "Amina",
      age: 27,
      country: "Dar es Salaam, Tanzania",
      role: "seeker",
      image: "/placeholder.svg?height=300&width=300",
      isOnline: true,
      lastActive: "Just now",
      bio: "Fashion designer seeking a benefactor.",
      occupation: "Fashion Designer",
      education: "London College of Fashion",
      gender: "female",
      isPremium: false,
      photos: ["/placeholder.svg?height=400&width=400"],
      interests: ["Fashion", "Art"]
    },
    {
      id: "10",
      name: "Olivier",
      age: 40,
      country: "Kigali, Rwanda",
      role: "sugar",
      image: "/placeholder.svg?height=300&width=300",
      isOnline: true,
      lastActive: "15 mins ago",
      bio: "Hotel chain owner looking for companion.",
      occupation: "Hotelier",
      education: "Swiss Hospitality School",
      gender: "male",
      isPremium: true,
      photos: ["/placeholder.svg?height=400&width=400"],
      interests: ["Travel", "Wine"]
    }
  ]

  // Combine mock and real profiles
  const allProfiles = [
    ...realProfiles,
    ...mockProfiles.filter(mock => !realProfiles.some(real => real.id === mock.id))
  ]

  // Filter profiles
  const filteredProfiles = allProfiles.filter((profile) => {
    const matchesSearch = !filters.search || 
      profile.name.toLowerCase().includes(filters.search.toLowerCase()) || 
      profile.country.toLowerCase().includes(filters.search.toLowerCase())
    
    const matchesGender = !filters.gender || 
      profile.gender?.toLowerCase() === filters.gender.toLowerCase()
    
    const matchesCountry = !filters.country || 
      profile.country.toLowerCase().includes(filters.country.toLowerCase())
    
    const matchesRole = !filters.role || profile.role === filters.role
    
    return matchesSearch && matchesGender && matchesCountry && matchesRole
  })

  const handleProfileClick = (profile: any) => {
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
      alert(`Like removed from ${selectedProfile?.name}`)
    } else {
      newLikedProfiles.add(profileId)
      alert(`Like sent to ${selectedProfile?.name}!`)
    }
    setLikedProfiles(newLikedProfiles)
  }

  return (
    <div className="min-h-screen">
      <Navbar />

      <div className="px-4 py-8">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">Browse Profiles</h1>
            <p className="text-white/70 text-lg">Discover amazing people in your area</p>
            <div className="flex items-center justify-center space-x-4 mt-4">
              <div className="flex items-center space-x-2 text-pink-400">
                <Heart className="w-5 h-5" />
                <span>{likedProfiles.size} profiles liked</span>
              </div>
              <div className="text-white/50">•</div>
              <div className="text-white/70">{filteredProfiles.length} profiles found</div>
            </div>
          </div>

          {/* Filters Section */}
          <div className="glass-effect rounded-2xl p-6 mb-8">
            <div className="flex items-center space-x-2 mb-4">
              <Filter className="w-5 h-5 text-pink-400" />
              <span className="text-white font-medium">Filters</span>
            </div>

            <div className="grid md:grid-cols-5 gap-4">
              {/* Search */}
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-white/50" />
                <input
                  type="text"
                  placeholder="Search by name or location..."
                  value={filters.search}
                  onChange={(e) => setFilters({ ...filters, search: e.target.value })}
                  className="w-full glass-effect rounded-xl pl-12 pr-4 py-3 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-pink-400"
                />
              </div>

              {/* Gender */}
              <select
                value={filters.gender}
                onChange={(e) => setFilters({ ...filters, gender: e.target.value })}
                className="glass-effect rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-pink-400"
              >
                <option value="">All Genders</option>
                <option value="male">Male</option>
                <option value="female">Female</option>
              </select>

              {/* Country Input */}
              <div className="relative">
                <input
                  type="text"
                  value={filters.country}
                  onChange={(e) => setFilters({ ...filters, country: e.target.value })}
                  placeholder="Type country..."
                  className="glass-effect rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-pink-400 w-full"
                />
                {filters.country && (
                  <button
                    onClick={() => setFilters({ ...filters, country: "" })}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-white/50 hover:text-white"
                  >
                    ✕
                  </button>
                )}
              </div>

              {/* Role */}
              <select
                value={filters.role}
                onChange={(e) => setFilters({ ...filters, role: e.target.value })}
                className="glass-effect rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-pink-400"
              >
                <option value="">All Roles</option>
                <option value="sugar">Sugar Daddy/Mommy</option>
                <option value="seeker">Looking for Sugar</option>
              </select>

              {/* Clear Button */}
              <button
                onClick={() => setFilters({ gender: "", country: "", role: "", search: "" })}
                className="bg-gradient-to-r from-pink-500 to-purple-500 px-4 py-3 rounded-xl text-white font-medium hover:from-pink-600 hover:to-purple-600 transition-all"
              >
                Clear Filters
              </button>
            </div>
          </div>

          {/* Profile Cards Section */}
          {loading ? (
            <div className="text-center py-12">Loading profiles...</div>
          ) : filteredProfiles.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProfiles.map((profile) => (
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
                      onClick={() => handleProfileClick(profile)}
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
          ) : (
            <div className="text-center py-12">
              <div className="text-6xl mb-4">😔</div>
              <h3 className="text-2xl font-bold text-white mb-2">No profiles found</h3>
              <p className="text-white/70 mb-6">Try adjusting your filters to see more profiles</p>
              <button
                onClick={() => setFilters({ gender: "", country: "", role: "", search: "" })}
                className="bg-gradient-to-r from-pink-500 to-purple-500 px-6 py-3 rounded-xl text-white font-medium hover:from-pink-600 hover:to-purple-600 transition-all"
              >
                Clear All Filters
              </button>
            </div>
          )}

          {/* Load More */}
          {filteredProfiles.length > 0 && (
            <div className="text-center mt-12">
              <button
                onClick={() => {
                  if (!user.hasPaid) {
                    router.push("/payment")
                  }
                }}
                className="bg-gradient-to-r from-pink-500 to-purple-500 px-8 py-4 rounded-full text-white font-bold text-lg hover:from-pink-600 hover:to-purple-600 transition-all pulse-glow"
              >
                {user.hasPaid ? "Load More Profiles" : "Unlock All Profiles 💎"}
              </button>
            </div>
          )}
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