"use client"
import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { useUser } from "@/contexts/UserContext"
import Navbar from "@/components/Navbar"
import ProfileCard from "@/components/ProfileCard"
import { Filter, Search, Heart } from "lucide-react"
import ProfileModal from "@/components/ProfileModal"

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

  // Auto-detect country on load
  useEffect(() => {
    const detectCountry = async () => {
      try {
        // Try GPS first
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

        // Fallback to IP detection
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

  useEffect(() => {
    if (!isLoggedIn) {
      router.push("/login")
    }
  }, [isLoggedIn, router])

  if (!isLoggedIn || !user) {
    return null
  }

  
  const mockProfiles = [
    {
      id: "1",
      name: "Sophia",
      age: 32,
      country: "Lagos, Nigeria",
      role: "sugar" as const,
      image: "/placeholder.svg?height=300&width=300",
      isOnline: true,
      bio: "Successful businesswoman looking for genuine connections. I love traveling, fine dining, and spoiling the right person. Let's create beautiful memories together! 💕",
      occupation: "CEO & Entrepreneur",
      education: "MBA from Lagos Business School",
      interests: ["Travel", "Fine Dining", "Business", "Fashion", "Art"],
      photos: ["/placeholder.svg?height=400&width=400", "/placeholder.svg?height=400&width=400"],
    },
    {
      id: "2",
      name: "Marcus",
      age: 45,
      country: "Douala, Cameroon",
      role: "sugar" as const,
      image: "/placeholder.svg?height=300&width=300",
      isOnline: false,
      bio: "Generous gentleman with a passion for life. I enjoy mentoring and supporting ambitious individuals. Looking for someone special to share life's pleasures with.",
      occupation: "Investment Banker",
      education: "Finance Degree from University of Yaoundé",
      interests: ["Investment", "Mentoring", "Golf", "Wine", "Travel"],
      photos: ["/placeholder.svg?height=400&width=400"],
    },
    {
      id: "3",
      name: "Amara",
      age: 28,
      country: "Accra, Ghana",
      role: "seeker" as const,
      image: "/placeholder.svg?height=300&width=300",
      isOnline: true,
      bio: "Ambitious and fun-loving! I'm pursuing my dreams and looking for someone who can support and guide me. I love adventures and trying new things! ✨",
      occupation: "Marketing Specialist",
      education: "University of Ghana",
      interests: ["Marketing", "Dancing", "Cooking", "Photography", "Fitness"],
      photos: ["/placeholder.svg?height=400&width=400", "/placeholder.svg?height=400&width=400"],
    },
    {
      id: "4",
      name: "David",
      age: 38,
      country: "Nairobi, Kenya",
      role: "sugar" as const,
      image: "/placeholder.svg?height=300&width=300",
      isOnline: true,
      bio: "Successful tech entrepreneur who believes in giving back. I'm looking for someone genuine to share success with and create lasting memories.",
      occupation: "Tech Entrepreneur",
      education: "Computer Science, University of Nairobi",
      interests: ["Technology", "Innovation", "Philanthropy", "Safari", "Music"],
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
      bio: "Creative soul with big dreams! I'm an artist looking for someone who appreciates creativity and wants to support my artistic journey. Let's paint the town together! 🎨",
      occupation: "Artist & Designer",
      education: "Fine Arts, École des Beaux-Arts",
      interests: ["Art", "Design", "Culture", "Music", "Fashion"],
      photos: ["/placeholder.svg?height=400&width=400", "/placeholder.svg?height=400&width=400"],
    },
    {
      id: "6",
      name: "Emmanuel",
      age: 42,
      country: "Lomé, Togo",
      role: "sugar" as const,
      image: "/placeholder.svg?height=300&width=300",
      isOnline: true,
      bio: "Established businessman with a generous heart. I enjoy the finer things in life and love sharing them with someone special. Looking for genuine connection and companionship.",
      occupation: "Business Owner",
      education: "Business Administration",
      interests: ["Business", "Luxury Travel", "Fine Wine", "Sports", "Charity"],
      photos: ["/placeholder.svg?height=400&width=400"],
    },
  ]

  // Filter profiles (no changes needed)
  const filteredProfiles = mockProfiles.filter((profile) => {
    const matchesSearch = !filters.search || 
      profile.name.toLowerCase().includes(filters.search.toLowerCase()) || 
      profile.country.toLowerCase().includes(filters.search.toLowerCase())
    
    const matchesGender = !filters.gender || 
      (filters.gender === "male" && ["Marcus", "David", "Emmanuel"].includes(profile.name)) || 
      (filters.gender === "female" && ["Sophia", "Amara", "Grace"].includes(profile.name))
    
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
    // TODO: Handle sending message request
    alert(`Message request sent to ${selectedProfile?.name}!`)
  }

  const handleSendLike = (profileId: string) => {
    if (!user?.hasPaid) {
      router.push("/payment")
      return
    }

    // Update liked profiles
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
          {/* Header (no changes) */}
          <div className="text-center mb-8">
            <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">Browse Sugar Profiles 💋</h1>
            <p className="text-white/70 text-lg">Discover amazing Sugar Mommies & Daddies in your area</p>
            <div className="flex items-center justify-center space-x-4 mt-4">
              <div className="flex items-center space-x-2 text-pink-400">
                <Heart className="w-5 h-5" />
                <span>{likedProfiles.size} profiles liked</span>
              </div>
              <div className="text-white/50">•</div>
              <div className="text-white/70">{filteredProfiles.length} profiles found</div>
            </div>
          </div>

          {/* Updated Filters Section */}
          <div className="glass-effect rounded-2xl p-6 mb-8">
            <div className="flex items-center space-x-2 mb-4">
              <Filter className="w-5 h-5 text-pink-400" />
              <span className="text-white font-medium">Filters</span>
            </div>

            <div className="grid md:grid-cols-5 gap-4">
              {/* Search (no changes) */}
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

              {/* Gender (no changes) */}
              <select
                value={filters.gender}
                onChange={(e) => setFilters({ ...filters, gender: e.target.value })}
                className="glass-effect rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-pink-400"
              >
                <option value="">All Genders</option>
                <option value="male">Male</option>
                <option value="female">Female</option>
              </select>

              {/* Updated Country Input */}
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

              {/* Role (no changes) */}
              <select
                value={filters.role}
                onChange={(e) => setFilters({ ...filters, role: e.target.value })}
                className="glass-effect rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-pink-400"
              >
                <option value="">All Roles</option>
                <option value="sugar">Sugar Daddy/Mommy</option>
                <option value="seeker">Looking for Sugar</option>
              </select>

              {/* Clear Button (no changes) */}
              <button
                onClick={() => setFilters({ gender: "", country: "", role: "", search: "" })}
                className="bg-gradient-to-r from-pink-500 to-purple-500 px-4 py-3 rounded-xl text-white font-medium hover:from-pink-600 hover:to-purple-600 transition-all"
              >
                Clear Filters
              </button>
            </div>
          </div>

          {/* 3D Profile Cards Section */}
          {filteredProfiles.length > 0 ? (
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

          {/* Load More (no changes) */}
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