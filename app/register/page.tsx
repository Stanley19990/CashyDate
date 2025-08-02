"use client"
import { useState } from "react"
import Link from "next/link"

import type React from "react"
import { useRouter } from "next/navigation"
import { useUser } from "../../contexts/UserContext"
import { useLanguage } from "../../contexts/LanguageContext"
import { authService } from "../../lib/auth"
import { storageService } from "../../lib/storage"
import Navbar from "../../components/Navbar"
import CountrySelect from "../../components/CountrySelect"
import { Heart, User, Mail, Lock, Users, X, Upload } from "lucide-react"
import toast from "react-hot-toast"

export default function RegisterPage() {
  const router = useRouter()
  const { setUser } = useUser()
  const { t } = useLanguage()

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
    gender: "",
    age: "",
    country: "USA",
    role: "",
    bio: "",
  })

  const [profilePics, setProfilePics] = useState<File[]>([])
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    // Basic validation
    const newErrors: Record<string, string> = {}

    if (!formData.fullName) newErrors.fullName = "Full name is required"
    if (!formData.email) newErrors.email = "Email is required"
    if (!formData.password) newErrors.password = "Password is required"
    if (formData.password.length < 6) newErrors.password = "Password must be at least 6 characters"
    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match"
    }
    if (!formData.gender) newErrors.gender = "Gender is required"
    if (!formData.age) newErrors.age = "Age is required"
    if (Number.parseInt(formData.age) < 18) newErrors.age = "Must be 18 or older"
    if (!formData.role) newErrors.role = "Role is required"
    if (profilePics.length === 0) newErrors.profilePics = "At least one profile picture is required"

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      setIsLoading(false)
      return
    }

    try {
      // Create user account
      const { user: authUser, error: authError } = await authService.signUp(formData.email, formData.password, {
        name: formData.fullName,
        country: formData.country,
        role: formData.role as "sugar" | "seeker",
        bio: formData.bio,
        age: Number.parseInt(formData.age),
        gender: formData.gender,
      })

      if (authError || !authUser) {
        throw new Error(authError || "Failed to create account")
      }

      // Upload profile images
      for (let i = 0; i < profilePics.length; i++) {
        const isPrimary = i === 0 // First image is primary
        await storageService.uploadProfileImage(authUser.id, profilePics[i], isPrimary)
      }

      // Get updated user profile
      const updatedUser = await authService.getUserProfile(authUser.id)
      setUser(updatedUser)

      toast.success("Account created successfully!")
      router.push("/dashboard")
    } catch (error: any) {
      toast.error(error.message || "Failed to create account")
    } finally {
      setIsLoading(false)
    }
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const newFiles = Array.from(e.target.files)
      const totalFiles = profilePics.length + newFiles.length

      if (totalFiles > 5) {
        setErrors({ ...errors, profilePics: "Maximum 5 photos allowed" })
        return
      }

      setProfilePics([...profilePics, ...newFiles])
      setErrors({ ...errors, profilePics: "" })
    }
  }

  const removeImage = (index: number) => {
    const newPics = profilePics.filter((_, i) => i !== index)
    setProfilePics(newPics)
  }

  return (
    <div className="min-h-screen">
      <Navbar />

      <div className="px-4 py-12">
        <div className="max-w-2xl mx-auto">
          <div className="glass-effect rounded-3xl p-8">
            <div className="text-center mb-8">
              <Heart className="w-16 h-16 text-pink-400 mx-auto mb-4" />
              <h1 className="text-3xl font-bold text-white mb-2">Join CashyDate</h1>
              <p className="text-white/70">Create your account and start connecting</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Role Selection */}
              <div>
                <label className="block text-white font-medium mb-3">I am:</label>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <button
                    type="button"
                    onClick={() => setFormData({ ...formData, role: "sugar" })}
                    className={`p-4 rounded-xl border-2 transition-all ${
                      formData.role === "sugar"
                        ? "border-pink-400 bg-pink-400/20"
                        : "border-white/20 hover:border-white/40"
                    }`}
                  >
                    <Users className="w-8 h-8 text-pink-400 mx-auto mb-2" />
                    <p className="text-white font-medium">Sugar Mommy/Daddy</p>
                    <p className="text-white/60 text-sm">I want to spoil someone</p>
                  </button>
                  <button
                    type="button"
                    onClick={() => setFormData({ ...formData, role: "seeker" })}
                    className={`p-4 rounded-xl border-2 transition-all ${
                      formData.role === "seeker"
                        ? "border-pink-400 bg-pink-400/20"
                        : "border-white/20 hover:border-white/40"
                    }`}
                  >
                    <Heart className="w-8 h-8 text-pink-400 mx-auto mb-2" />
                    <p className="text-white font-medium">Looking for Sugar</p>
                    <p className="text-white/60 text-sm">I want to be spoiled</p>
                  </button>
                </div>
                {errors.role && <p className="text-red-400 text-sm mt-1">{errors.role}</p>}
              </div>

              {/* Full Name */}
              <div>
                <label className="block text-white font-medium mb-2">Full Name</label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-white/50" />
                  <input
                    type="text"
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    className="w-full glass-effect rounded-xl pl-12 pr-4 py-3 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-pink-400"
                    placeholder="Enter your full name"
                  />
                </div>
                {errors.fullName && <p className="text-red-400 text-sm mt-1">{errors.fullName}</p>}
              </div>

              {/* Email */}
              <div>
                <label className="block text-white font-medium mb-2">Email</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-white/50" />
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full glass-effect rounded-xl pl-12 pr-4 py-3 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-pink-400"
                    placeholder="Enter your email"
                  />
                </div>
                {errors.email && <p className="text-red-400 text-sm mt-1">{errors.email}</p>}
              </div>

              {/* Password */}
              <div>
                <label className="block text-white font-medium mb-2">Password</label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-white/50" />
                  <input
                    type="password"
                    value={formData.password}
                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                    className="w-full glass-effect rounded-xl pl-12 pr-4 py-3 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-pink-400"
                    placeholder="Create a password (min 6 characters)"
                  />
                </div>
                {errors.password && <p className="text-red-400 text-sm mt-1">{errors.password}</p>}
              </div>

              {/* Confirm Password */}
              <div>
                <label className="block text-white font-medium mb-2">Confirm Password</label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-white/50" />
                  <input
                    type="password"
                    value={formData.confirmPassword}
                    onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                    className="w-full glass-effect rounded-xl pl-12 pr-4 py-3 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-pink-400"
                    placeholder="Confirm your password"
                  />
                </div>
                {errors.confirmPassword && <p className="text-red-400 text-sm mt-1">{errors.confirmPassword}</p>}
              </div>

              {/* Gender and Age */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-white font-medium mb-2">Gender</label>
                  <select
                    value={formData.gender}
                    onChange={(e) => setFormData({ ...formData, gender: e.target.value })}
                    className="w-full glass-effect rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-pink-400"
                  >
                    <option value="">Select Gender</option>
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                    <option value="other">Other</option>
                  </select>
                  {errors.gender && <p className="text-red-400 text-sm mt-1">{errors.gender}</p>}
                </div>

                <div>
                  <label className="block text-white font-medium mb-2">Age</label>
                  <input
                    type="number"
                    min="18"
                    max="100"
                    value={formData.age}
                    onChange={(e) => setFormData({ ...formData, age: e.target.value })}
                    className="w-full glass-effect rounded-xl px-4 py-3 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-pink-400"
                    placeholder="Age"
                  />
                  {errors.age && <p className="text-red-400 text-sm mt-1">{errors.age}</p>}
                </div>
              </div>

              {/* Bio */}
              <div>
                <label className="block text-white font-medium mb-2">Bio</label>
                <textarea
                  value={formData.bio}
                  onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                  className="w-full glass-effect rounded-xl px-4 py-3 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-pink-400 h-32 resize-none"
                  placeholder="Tell us about yourself, your interests, and what you're looking for..."
                  maxLength={500}
                />
                <p className="text-white/50 text-sm mt-1">{formData.bio.length}/500 characters</p>
              </div>

              {/* Country */}
              <div>
                <label className="block text-white font-medium mb-2">Country</label>
                <CountrySelect value={formData.country} onChange={(country) => setFormData({ ...formData, country })} />
              </div>

              {/* Profile Pictures */}
              <div>
                <label className="block text-white font-medium mb-2">Profile Pictures (1-5 photos required)</label>

                {/* Image Preview Grid */}
                {profilePics.length > 0 && (
                  <div className="grid grid-cols-3 gap-4 mb-4">
                    {profilePics.map((file, index) => (
                      <div key={index} className="relative">
                        <img
                          src={URL.createObjectURL(file) || "/placeholder.svg"}
                          alt={`Preview ${index + 1}`}
                          className="w-full h-24 object-cover rounded-lg"
                        />
                        <button
                          type="button"
                          onClick={() => removeImage(index)}
                          className="absolute -top-2 -right-2 bg-red-500 hover:bg-red-600 rounded-full p-1 transition-colors"
                        >
                          <X className="w-4 h-4 text-white" />
                        </button>
                        {index === 0 && (
                          <div className="absolute bottom-1 left-1 bg-pink-500 text-white text-xs px-2 py-1 rounded">
                            Main
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}

                {/* Upload Button */}
                {profilePics.length < 5 && (
                  <div className="relative">
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleFileChange}
                      className="hidden"
                      id="profile-pics"
                      multiple
                    />
                    <label
                      htmlFor="profile-pics"
                      className="w-full glass-effect rounded-xl p-4 text-white cursor-pointer hover:bg-white/20 transition-all flex items-center justify-center space-x-2 border-2 border-dashed border-white/30"
                    >
                      <Upload className="w-5 h-5" />
                      <span>Add Photos ({profilePics.length}/5)</span>
                    </label>
                  </div>
                )}

                {errors.profilePics && <p className="text-red-400 text-sm mt-1">{errors.profilePics}</p>}
                <p className="text-white/50 text-sm mt-1">First photo will be your main profile picture</p>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full bg-gradient-to-r from-pink-500 to-purple-500 py-4 rounded-xl text-white font-bold text-lg hover:from-pink-600 hover:to-purple-600 transition-all pulse-glow disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLoading ? "Creating Account..." : "Create Account 💋"}
              </button>
            </form>

            <div className="text-center mt-6">
              <p className="text-white/70">
                Already have an account?{" "}
                <Link href="/login" className="text-pink-400 hover:text-pink-300 font-medium">
                  Login here
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
