"use client"
import { useEffect, useState } from "react"
import Navbar from "../../components/Navbar"
import { Heart, Users, Shield, Globe, Star, TrendingUp, Clock } from "lucide-react"

export default function AboutPage() {
  const [userCount, setUserCount] = useState(1000000)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Simulate fetching real user count from database
    const fetchUserCount = async () => {
      try {
        // TODO: Replace with actual API call to get user count
        // const response = await fetch('/api/users/count')
        // const data = await response.json()
        // setUserCount(data.count)

        // For now, simulate dynamic count
        const baseCount = 1000000
        const additionalUsers = Math.floor(Math.random() * 50000) + 25000 // Random between 25k-75k
        setUserCount(baseCount + additionalUsers)
      } catch (error) {
        console.error("Failed to fetch user count:", error)
        setUserCount(1000000) // Fallback
      } finally {
        setIsLoading(false)
      }
    }

    fetchUserCount()

    // Update count every 30 seconds to simulate real-time growth
    const interval = setInterval(() => {
      setUserCount((prev) => prev + Math.floor(Math.random() * 5) + 1)
    }, 30000)

    return () => clearInterval(interval)
  }, [])

  const formatUserCount = (count: number) => {
    if (count >= 1000000) {
      return `${(count / 1000000).toFixed(1)}M+`
    }
    return count.toLocaleString()
  }

  const stats = [
    {
      icon: Users,
      label: "Active Users",
      value: isLoading ? "Loading..." : formatUserCount(userCount),
      color: "text-pink-400",
      description: "Verified members worldwide",
    },
    {
      icon: Heart,
      label: "Successful Matches",
      value: "500K+",
      color: "text-red-400",
      description: "Happy couples connected",
    },
    {
      icon: Globe,
      label: "Countries",
      value: "195+",
      color: "text-blue-400",
      description: "Global presence",
    },
    {
      icon: Star,
      label: "App Rating",
      value: "4.8/5",
      color: "text-yellow-400",
      description: "User satisfaction",
    },
  ]

  const features = [
    {
      icon: Shield,
      title: "Safe & Secure",
      description: "Advanced verification and privacy protection for all members",
    },
    {
      icon: Users,
      title: "Quality Profiles",
      description: "Verified sugar daddies, mommies, and seekers from around the world",
    },
    {
      icon: TrendingUp,
      title: "Success Stories",
      description: "Thousands of successful relationships and arrangements",
    },
    {
      icon: Clock,
      title: "24/7 Support",
      description: "Round-the-clock customer support and safety monitoring",
    },
  ]

  const testimonials = [
    {
      name: "Sarah M.",
      role: "Sugar Baby",
      country: "USA",
      text: "CashyDate changed my life! I found an amazing mentor who supports my dreams and treats me like a queen. 💕",
      rating: 5,
    },
    {
      name: "Michael R.",
      role: "Sugar Daddy",
      country: "UK",
      text: "Finally, a platform where I can find genuine connections. The quality of members here is exceptional.",
      rating: 5,
    },
    {
      name: "Amara K.",
      role: "Sugar Baby",
      country: "Nigeria",
      text: "I love how safe and secure this platform is. Found my perfect match within a week!",
      rating: 5,
    },
  ]

  return (
    <div className="min-h-screen">
      <Navbar />

      <div className="px-4 py-12">
        <div className="max-w-6xl mx-auto">
          {/* Hero Section */}
          <div className="text-center mb-16">
            <Heart className="w-20 h-20 text-pink-400 mx-auto mb-6" />
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">About CashyDate</h1>
            <p className="text-xl text-white/80 max-w-3xl mx-auto leading-relaxed">
              The world's premier sugar dating platform, connecting generous benefactors with ambitious individuals
              seeking mutually beneficial relationships. Join millions who have found their perfect match.
            </p>
          </div>

          {/* Stats Section */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="glass-effect rounded-2xl p-6 text-center hover:scale-105 transition-transform"
              >
                <stat.icon className={`w-12 h-12 mx-auto mb-4 ${stat.color}`} />
                <div className="text-3xl font-bold text-white mb-2">{stat.value}</div>
                <div className="text-white/60 text-sm font-medium mb-1">{stat.label}</div>
                <div className="text-white/40 text-xs">{stat.description}</div>
              </div>
            ))}
          </div>

          {/* Mission Section */}
          <div className="glass-effect rounded-3xl p-8 md:p-12 mb-16">
            <div className="text-center mb-8">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Our Mission</h2>
              <div className="w-20 h-1 bg-gradient-to-r from-pink-400 to-purple-500 mx-auto mb-6"></div>
            </div>

            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <p className="text-white/80 text-lg leading-relaxed mb-6">
                  At CashyDate, we believe that meaningful relationships come in many forms. Our platform is designed to
                  facilitate genuine connections between successful individuals who want to share their prosperity and
                  ambitious people seeking support to achieve their dreams.
                </p>
                <p className="text-white/80 text-lg leading-relaxed">
                  We've created a safe, secure, and judgment-free environment where sugar relationships can flourish
                  naturally, built on mutual respect, clear communication, and shared goals.
                </p>
              </div>

              <div className="relative">
                <div className="w-full h-64 bg-gradient-to-r from-pink-500/20 to-purple-500/20 rounded-2xl flex items-center justify-center">
                  <div className="text-center">
                    <Heart className="w-16 h-16 text-pink-400 mx-auto mb-4" />
                    <p className="text-white font-bold text-xl">Connecting Hearts</p>
                    <p className="text-white/60">& Changing Lives</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Features Section */}
          <div className="mb-16">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Why Choose CashyDate?</h2>
              <div className="w-20 h-1 bg-gradient-to-r from-pink-400 to-purple-500 mx-auto"></div>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {features.map((feature, index) => (
                <div
                  key={index}
                  className="glass-effect rounded-2xl p-6 text-center hover:scale-105 transition-transform"
                >
                  <feature.icon className="w-12 h-12 text-pink-400 mx-auto mb-4" />
                  <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
                  <p className="text-white/70 text-sm leading-relaxed">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Testimonials Section */}
          <div className="mb-16">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Success Stories</h2>
              <div className="w-20 h-1 bg-gradient-to-r from-pink-400 to-purple-500 mx-auto mb-6"></div>
              <p className="text-white/70 text-lg">Real stories from our amazing community</p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {testimonials.map((testimonial, index) => (
                <div key={index} className="glass-effect rounded-2xl p-6">
                  <div className="flex items-center mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                    ))}
                  </div>

                  <p className="text-white/80 mb-4 italic">"{testimonial.text}"</p>

                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-gradient-to-r from-pink-400 to-purple-500 rounded-full flex items-center justify-center">
                      <span className="text-white font-bold">{testimonial.name[0]}</span>
                    </div>
                    <div>
                      <p className="text-white font-medium">{testimonial.name}</p>
                      <p className="text-white/60 text-sm">
                        {testimonial.role} • {testimonial.country}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* CTA Section */}
          <div className="glass-effect rounded-3xl p-8 md:p-12 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Ready to Find Your Perfect Match?</h2>
            <p className="text-white/70 text-lg mb-8 max-w-2xl mx-auto">
              Join {formatUserCount(userCount)} members who have already discovered the CashyDate difference. Your
              perfect arrangement is just a click away.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => (window.location.href = "/register")}
                className="bg-gradient-to-r from-pink-500 to-purple-500 px-8 py-4 rounded-full text-white font-bold text-lg hover:from-pink-600 hover:to-purple-600 transition-all pulse-glow"
              >
                Join Now - It's Free! 💋
              </button>

              <button
                onClick={() => (window.location.href = "/browse")}
                className="border-2 border-pink-400 px-8 py-4 rounded-full text-pink-400 font-bold text-lg hover:bg-pink-400 hover:text-white transition-all"
              >
                Browse Profiles
              </button>
            </div>
          </div>

          {/* Live User Counter */}
          <div className="mt-8 text-center">
            <div className="inline-flex items-center space-x-2 glass-effect rounded-full px-6 py-3">
              <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
              <span className="text-white/80 text-sm">
                {isLoading ? "Loading..." : `${formatUserCount(userCount)} active members and growing!`}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
