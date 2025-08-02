"use client"
import Navbar from "../../components/Navbar"
import { Briefcase, Heart, Users, Code, Shield, Headphones, MapPin, Clock, DollarSign } from "lucide-react"

export default function CareersPage() {
  const positions = [
    {
      title: "Senior Full Stack Developer",
      department: "Engineering",
      location: "Remote / Cameroon",
      type: "Full-time",
      icon: Code,
      description: "Build and maintain our platform using React, Node.js, and modern technologies.",
      requirements: ["5+ years experience", "React/Node.js expertise", "Database design", "API development"],
    },
    {
      title: "Community Manager",
      department: "Community",
      location: "Nigeria / Remote",
      type: "Full-time",
      icon: Users,
      description: "Manage our growing community and ensure positive user experiences.",
      requirements: ["Social media expertise", "Community building", "Content creation", "Multilingual (EN/FR)"],
    },
    {
      title: "Customer Support Specialist",
      department: "Support",
      location: "Ghana / Remote",
      type: "Full-time",
      icon: Headphones,
      description: "Provide exceptional support to our members across multiple channels.",
      requirements: ["Customer service experience", "Problem-solving skills", "Empathy", "Multiple languages"],
    },
    {
      title: "Safety & Trust Specialist",
      department: "Safety",
      location: "Kenya / Remote",
      type: "Full-time",
      icon: Shield,
      description: "Ensure platform safety and implement trust & safety policies.",
      requirements: ["Safety experience", "Policy development", "Investigation skills", "Risk assessment"],
    },
  ]

  const benefits = [
    {
      icon: DollarSign,
      title: "Competitive Salary",
      description: "Market-competitive salaries with performance bonuses",
    },
    {
      icon: Clock,
      title: "Flexible Hours",
      description: "Work-life balance with flexible scheduling",
    },
    {
      icon: MapPin,
      title: "Remote Work",
      description: "Work from anywhere in Africa or globally",
    },
    {
      icon: Heart,
      title: "Health Benefits",
      description: "Comprehensive health coverage for you and family",
    },
  ]

  const values = [
    "Innovation in connecting hearts",
    "Respect for all community members",
    "Commitment to safety and privacy",
    "Excellence in everything we do",
    "Diversity and inclusion",
    "Continuous learning and growth",
  ]

  return (
    <div className="min-h-screen">
      <Navbar />

      <div className="px-4 py-12">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <Briefcase className="w-20 h-20 text-pink-400 mx-auto mb-6 floating-animation" />
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">Join Our Team</h1>
            <p className="text-xl text-white/80 max-w-3xl mx-auto">
              Help us build the future of romantic connections. Join a passionate team dedicated to bringing hearts
              together across Africa and beyond.
            </p>
          </div>

          {/* Why Work With Us */}
          <div className="glass-effect rounded-3xl p-12 mb-16">
            <h2 className="text-3xl font-bold text-white text-center mb-8">Why Work at CashyDate?</h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-xl font-bold text-pink-400 mb-4">Our Mission</h3>
                <p className="text-white/80 mb-6">
                  We're revolutionizing how people connect romantically, with a focus on meaningful relationships that
                  provide mutual support and genuine connection.
                </p>
                <h3 className="text-xl font-bold text-pink-400 mb-4">Our Values</h3>
                <ul className="space-y-2">
                  {values.map((value, index) => (
                    <li key={index} className="text-white/80 flex items-center space-x-2">
                      <Heart className="w-4 h-4 text-pink-400" />
                      <span>{value}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="text-xl font-bold text-pink-400 mb-4">What We Offer</h3>
                <div className="grid grid-cols-2 gap-4">
                  {benefits.map((benefit, index) => (
                    <div key={index} className="bg-white/5 rounded-xl p-4 text-center">
                      <benefit.icon className="w-8 h-8 text-pink-400 mx-auto mb-2" />
                      <h4 className="text-white font-medium mb-1">{benefit.title}</h4>
                      <p className="text-white/60 text-xs">{benefit.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Open Positions */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-center text-white mb-12">Open Positions</h2>
            <div className="grid gap-8">
              {positions.map((position, index) => (
                <div key={index} className="glass-effect rounded-2xl p-8">
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-6">
                    <div className="flex items-start space-x-4 mb-4 md:mb-0">
                      <div className="bg-gradient-to-r from-pink-500 to-purple-500 p-3 rounded-xl">
                        <position.icon className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <h3 className="text-2xl font-bold text-white mb-2">{position.title}</h3>
                        <div className="flex flex-wrap gap-4 text-sm">
                          <span className="text-pink-400 font-medium">{position.department}</span>
                          <span className="text-white/60">{position.location}</span>
                          <span className="text-white/60">{position.type}</span>
                        </div>
                      </div>
                    </div>
                    <button className="bg-gradient-to-r from-pink-500 to-purple-500 px-6 py-3 rounded-xl text-white font-medium hover:from-pink-600 hover:to-purple-600 transition-all">
                      Apply Now
                    </button>
                  </div>

                  <p className="text-white/80 mb-6">{position.description}</p>

                  <div>
                    <h4 className="text-white font-bold mb-3">Requirements:</h4>
                    <ul className="grid md:grid-cols-2 gap-2">
                      {position.requirements.map((req, reqIndex) => (
                        <li key={reqIndex} className="text-white/70 flex items-center space-x-2">
                          <div className="w-2 h-2 bg-pink-400 rounded-full"></div>
                          <span>{req}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Application Process */}
          <div className="glass-effect rounded-3xl p-12 mb-16">
            <h2 className="text-3xl font-bold text-white text-center mb-8">Application Process</h2>
            <div className="grid md:grid-cols-4 gap-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-gradient-to-r from-pink-500 to-purple-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-white font-bold text-xl">1</span>
                </div>
                <h3 className="text-white font-bold mb-2">Apply</h3>
                <p className="text-white/70 text-sm">Submit your application and resume</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-gradient-to-r from-pink-500 to-purple-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-white font-bold text-xl">2</span>
                </div>
                <h3 className="text-white font-bold mb-2">Review</h3>
                <p className="text-white/70 text-sm">We review your application carefully</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-gradient-to-r from-pink-500 to-purple-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-white font-bold text-xl">3</span>
                </div>
                <h3 className="text-white font-bold mb-2">Interview</h3>
                <p className="text-white/70 text-sm">Virtual or in-person interview</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-gradient-to-r from-pink-500 to-purple-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-white font-bold text-xl">4</span>
                </div>
                <h3 className="text-white font-bold mb-2">Welcome</h3>
                <p className="text-white/70 text-sm">Join the CashyDate family!</p>
              </div>
            </div>
          </div>

          {/* Contact for Careers */}
          <div className="glass-effect rounded-3xl p-12 text-center">
            <h2 className="text-3xl font-bold text-white mb-6">Ready to Join Us?</h2>
            <p className="text-white/80 mb-8">
              Don't see a position that fits? We're always looking for talented individuals. Send us your resume!
            </p>
            <div className="bg-gradient-to-r from-pink-500/20 to-purple-500/20 border border-pink-400/30 rounded-2xl p-6">
              <p className="text-white/80 mb-2">Send your resume to:</p>
              <p className="text-pink-400 font-bold text-xl">chiastanley3@gmail.com</p>
              <p className="text-white/60 text-sm mt-2">Include "Career Application" in the subject line</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
