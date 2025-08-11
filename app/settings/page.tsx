"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { supabase } from "@/lib/supabase"
import { useUser } from "@/contexts/UserContext"
import { useLanguage } from "@/contexts/LanguageContext"
import Navbar from "@/components/Navbar"
import CountrySelect from "@/components/CountrySelect"
import LanguageSwitcher from "@/components/LanguageSwitcher"
import toast from "react-hot-toast"
import {
  Settings,
  User,
  Mail,
  Lock,
  Globe,
  Camera,
  Save,
  Trash2,
  UserX,
  Pause,
  Play,
  X,
  Plus,
} from "lucide-react"

export default function SettingsPage() {
  const router = useRouter()
  const { user, isLoggedIn, setUser } = useUser()
  const { language } = useLanguage()

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    country: "",
    bio: "",
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  })

  const [profilePics, setProfilePics] = useState<File[]>([])
  const [existingPics, setExistingPics] = useState<string[]>([])
  const [isSaving, setIsSaving] = useState(false)
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false)
  const [isFreezing, setIsFreezing] = useState(false)

  useEffect(() => {
    if (!isLoggedIn) {
      router.push("/login")
    } else if (user) {
      setFormData({
        name: user.name || "",
        email: user.email || "",
        country: user.country || "",
        bio: user.bio || "",
        currentPassword: "",
        newPassword: "",
        confirmPassword: "",
      })
      setExistingPics(user.profile_pictures || [])
    }
  }, [isLoggedIn, user, router])

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);

    try {
      if (!user) throw new Error("User not found");

      setUser((prev: typeof user) => prev ? {
  ...prev,
  profile_pictures: uploadedUrls,
  name: formData.name,
  country: formData.country,
  bio: formData.bio
} : null);

      const uploadedUrls = [...existingPics];
      
      for (const file of profilePics) {
        const fileExt = file.name.split('.').pop();
        const fileName = `${user.id}-${Date.now()}.${fileExt}`;
        const filePath = `${user.id}/${fileName}`;

        const { error: uploadError } = await supabase.storage
          .from('profile-images')
          .upload(filePath, file);

        if (uploadError) throw uploadError;

        const { data: { publicUrl } } = supabase.storage
          .from('profile-images')
          .getPublicUrl(filePath);

        uploadedUrls.push(publicUrl);
      }

      const { error: updateError } = await supabase
        .from('users')
        .update({ 
          profile_pictures: uploadedUrls,
          name: formData.name,
          country: formData.country,
          bio: formData.bio,
          updated_at: new Date().toISOString()
        })
        .eq('id', user.id);

      if (updateError) throw updateError;

      setUser(prev => prev ? {
        ...prev,
        profile_pictures: uploadedUrls,
        name: formData.name,
        country: formData.country,
        bio: formData.bio
      } : null);

      setExistingPics(uploadedUrls);
      setProfilePics([]);
      
      toast.success('Changes saved successfully!', {
        position: 'bottom-center',
        duration: 3000
      });

    } catch (error) {
      console.error("Save error:", error);
      toast.error(error instanceof Error ? error.message : "Unknown error", {
        position: 'bottom-center'
      });
      if (user) setUser(user);
    } finally {
      setIsSaving(false);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const newFiles = Array.from(e.target.files)
      const totalFiles = existingPics.length + profilePics.length + newFiles.length
      if (totalFiles > 5) {
        toast.error("Maximum 5 photos allowed", {
          position: 'bottom-center'
        });
        return
      }
      setProfilePics([...profilePics, ...newFiles])
    }
  }

  const removeNewImage = (index: number) => {
    const newPics = profilePics.filter((_, i) => i !== index)
    setProfilePics(newPics)
  }

  const removeExistingImage = (index: number) => {
    const newExisting = existingPics.filter((_, i) => i !== index)
    setExistingPics(newExisting)
  }

  const handleFreezeProfile = async () => {
    if (!user || isFreezing) return;
    setIsFreezing(true);

    try {
      const newStatus = !user.is_frozen;
      
setUser((prev: typeof user) => prev ? { 
  ...prev, 
  is_frozen: newStatus 
} : null);
      const { error } = await supabase
        .from('users')
        .update({ 
          is_frozen: newStatus,
          updated_at: new Date().toISOString()
        })
        .eq('id', user.id);

      if (error) throw error;

      toast.success(`Profile ${newStatus ? 'frozen' : 'unfrozen'} successfully!`, {
        position: 'bottom-center',
        duration: 3000
      });

    } catch (error) {
      console.error('Toggle freeze error:', error);
      toast.error(`Error: ${error instanceof Error ? error.message : 'Operation failed'}`, {
        position: 'bottom-center'
      });
      setUser(user);
    } finally {
      setIsFreezing(false);
    }
  };

  const handleDeleteAccount = async () => {
    try {
      if (!user) throw new Error("No user found");

      const res = await fetch('/api/delete-account', {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({ userId: user.id })
      })

      const contentType = res.headers.get('content-type')
      if (!contentType?.includes('application/json')) {
        const text = await res.text()
        throw new Error(`Server returned: ${text.slice(0, 100)}...`)
      }

      const data = await res.json()
      
      if (!res.ok) {
        throw new Error(data.error || 'Account deletion failed')
      }

      await supabase.auth.signOut();
      setUser(null);
      router.push('/');

    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : String(error);
      console.error('Complete deletion error:', errorMessage);
      toast.error(`Deletion failed: ${errorMessage}`, {
        position: 'bottom-center'
      });
    }
  }

  const handleLogout = async () => {
    const { error } = await supabase.auth.signOut();
    if (error) {
      console.error('Logout error:', error);
      toast.error('Logout failed', {
        position: 'bottom-center'
      });
    } else {
      setUser(null);
      router.push('/login');
    }
  };
  return (
    <div className="min-h-screen">
      <Navbar />

      <div className="px-4 py-8">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-8">
            <Settings className="w-16 h-16 text-pink-400 mx-auto mb-4" />
            <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">Account Settings</h1>
            <p className="text-white/70 text-lg">Manage your CashyDate profile and preferences</p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Profile Pictures */}
            <div className="glass-effect rounded-2xl p-6">
              <h2 className="text-xl font-bold text-white mb-6 flex items-center space-x-2">
                <Camera className="w-5 h-5" />
                <span>Profile Pictures</span>
              </h2>

              {/* Existing Pictures */}
              <div className="grid grid-cols-2 gap-3 mb-4">
                {existingPics.map((pic, index) => (
                  <div key={index} className="relative">
                    <img
                      src={pic || "/placeholder.svg"}
                      alt={`Profile ${index + 1}`}
                      className="w-full h-24 object-cover rounded-lg"
                    />
                    <button
                      onClick={() => removeExistingImage(index)}
                      className="absolute -top-2 -right-2 bg-red-500 hover:bg-red-600 rounded-full p-1 transition-colors"
                    >
                      <X className="w-3 h-3 text-white" />
                    </button>
                    {index === 0 && (
                      <div className="absolute bottom-1 left-1 bg-pink-500 text-white text-xs px-2 py-1 rounded">
                        Main
                      </div>
                    )}
                  </div>
                ))}

                {/* New Pictures Preview */}
                {profilePics.map((file, index) => (
                  <div key={`new-${index}`} className="relative">
                    <img
                      src={URL.createObjectURL(file) || "/placeholder.svg"}
                      alt={`New ${index + 1}`}
                      className="w-full h-24 object-cover rounded-lg"
                    />
                    <button
                      onClick={() => removeNewImage(index)}
                      className="absolute -top-2 -right-2 bg-red-500 hover:bg-red-600 rounded-full p-1 transition-colors"
                    >
                      <X className="w-3 h-3 text-white" />
                    </button>
                    <div className="absolute bottom-1 left-1 bg-green-500 text-white text-xs px-2 py-1 rounded">
                      New
                    </div>
                  </div>
                ))}
              </div>

              {/* Add Photos Button */}
              {existingPics.length + profilePics.length < 5 && (
                <div className="relative mb-4">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleFileChange}
                    className="hidden"
                    id="profile-pics-settings"
                    multiple
                  />
                  <label
                    htmlFor="profile-pics-settings"
                    className="w-full glass-effect rounded-xl p-3 text-white cursor-pointer hover:bg-white/20 transition-all flex items-center justify-center space-x-2 border-2 border-dashed border-white/30"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Add Photos ({existingPics.length + profilePics.length}/5)</span>
                  </label>
                </div>
              )}

              {/* Profile Controls */}
              <div className="space-y-3">
                <button
                  onClick={handleFreezeProfile}
                  disabled={isFreezing}
                  className={`w-full flex items-center justify-center space-x-2 px-4 py-3 rounded-xl font-medium transition-all ${
                    user?.is_frozen
                      ? "bg-green-500 hover:bg-green-600 text-white"
                      : "bg-orange-500 hover:bg-orange-600 text-white"
                  } ${isFreezing ? "opacity-70 cursor-not-allowed" : ""}`}
                >
                  {isFreezing ? (
                    <span>Processing...</span>
                  ) : user?.is_frozen ? (
                    <>
                      <Play className="w-4 h-4" />
                      <span>Unfreeze Profile</span>
                    </>
                  ) : (
                    <>
                      <Pause className="w-4 h-4" />
                      <span>Freeze Profile</span>
                    </>
                  )}
                </button>

                <p className="text-white/60 text-sm text-center">
                  {user?.is_frozen
                    ? "Your profile is frozen. You won't receive likes or messages."
                    : "Your profile is active and visible to others."}
                </p>
              </div>
            </div>

            {/* Account Information */}
            <div className="lg:col-span-2 glass-effect rounded-2xl p-6">
              <h2 className="text-xl font-bold text-white mb-6 flex items-center space-x-2">
                <User className="w-5 h-5" />
                <span>Account Information</span>
              </h2>

              <form onSubmit={handleSave} className="space-y-6">
                {/* Name */}
                <div>
                  <label className="block text-white font-medium mb-2">Full Name</label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-white/50" />
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full glass-effect rounded-xl pl-12 pr-4 py-3 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-pink-400"
                    />
                  </div>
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
                    />
                  </div>
                </div>

                {/* Bio */}
                <div>
                  <label className="block text-white font-medium mb-2">Bio</label>
                  <textarea
                    value={formData.bio}
                    onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                    className="w-full glass-effect rounded-xl px-4 py-3 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-pink-400 h-32 resize-none"
                    placeholder="Tell us about yourself..."
                    maxLength={500}
                  />
                  <p className="text-white/50 text-sm mt-1">{formData.bio.length}/500 characters</p>
                </div>

                {/* Country */}
                <div>
                  <label className="block text-white font-medium mb-2">Country</label>
                  <CountrySelect
                    value={formData.country}
                    onChange={(country) => setFormData({ ...formData, country })}
                  />
                </div>

                {/* Language */}
                <div>
                  <label className="block text-white font-medium mb-2 flex items-center space-x-2">
                    <Globe className="w-5 h-5" />
                    <span>Language</span>
                  </label>
                  <div className="flex items-center space-x-4">
                    <LanguageSwitcher />
                    <span className="text-white/70 text-sm">Current: {language === "en" ? "English" : "Français"}</span>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isSaving}
                  className="w-full bg-gradient-to-r from-pink-500 to-purple-500 py-3 rounded-xl text-white font-bold hover:from-pink-600 hover:to-purple-600 transition-all disabled:opacity-50 flex items-center justify-center space-x-2"
                >
                  <Save className="w-5 h-5" />
                  <span>{isSaving ? "Saving..." : "Save Changes"}</span>
                </button>
              </form>
            </div>
          </div>

          {/* Password Change */}
          <div className="mt-8 glass-effect rounded-2xl p-6">
            <h2 className="text-xl font-bold text-white mb-6 flex items-center space-x-2">
              <Lock className="w-5 h-5" />
              <span>Change Password</span>
            </h2>

            <div className="grid md:grid-cols-3 gap-4">
              <div>
                <label className="block text-white font-medium mb-2">Current Password</label>
                <input
                  type="password"
                  value={formData.currentPassword}
                  onChange={(e) => setFormData({ ...formData, currentPassword: e.target.value })}
                  className="w-full glass-effect rounded-xl px-4 py-3 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-pink-400"
                  placeholder="Enter current password"
                />
              </div>

              <div>
                <label className="block text-white font-medium mb-2">New Password</label>
                <input
                  type="password"
                  value={formData.newPassword}
                  onChange={(e) => setFormData({ ...formData, newPassword: e.target.value })}
                  className="w-full glass-effect rounded-xl px-4 py-3 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-pink-400"
                  placeholder="Enter new password"
                />
              </div>

              <div>
                <label className="block text-white font-medium mb-2">Confirm Password</label>
                <input
                  type="password"
                  value={formData.confirmPassword}
                  onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                  className="w-full glass-effect rounded-xl px-4 py-3 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-pink-400"
                  placeholder="Confirm new password"
                />
              </div>
            </div>

            <button className="mt-4 bg-gradient-to-r from-pink-500 to-purple-500 px-6 py-3 rounded-xl text-white font-medium hover:from-pink-600 hover:to-purple-600 transition-all">
              Update Password
            </button>
          </div>

          {/* Danger Zone */}
          <div className="mt-8 glass-effect rounded-2xl p-6 border border-red-500/30">
            <h2 className="text-xl font-bold text-red-400 mb-6">Danger Zone</h2>
            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={handleLogout}
                className="bg-orange-500 hover:bg-orange-600 px-6 py-3 rounded-xl text-white font-medium transition-all flex items-center space-x-2"
              >
                <UserX className="w-5 h-5" />
                <span>Logout</span>
              </button>

              <button
                onClick={() => setShowDeleteConfirm(true)}
                className="bg-red-600 hover:bg-red-700 px-6 py-3 rounded-xl text-white font-medium transition-all flex items-center space-x-2"
              >
                <Trash2 className="w-5 h-5" />
                <span>Delete Account</span>
              </button>
            </div>
          </div>

          {/* Delete Confirmation Modal */}
          {showDeleteConfirm && (
            <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
              <div className="glass-effect rounded-2xl p-8 max-w-md w-full">
                <h3 className="text-2xl font-bold text-white mb-4">Delete Account</h3>
                <p className="text-white/80 mb-6">
                  Are you sure you want to delete your account? This action cannot be undone and all your data will be
                  permanently removed.
                </p>
                <div className="flex space-x-4">
                  <button
                    onClick={() => setShowDeleteConfirm(false)}
                    className="flex-1 bg-gray-500 hover:bg-gray-600 py-3 rounded-xl text-white font-medium transition-all"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleDeleteAccount}
                    className="flex-1 bg-red-600 hover:bg-red-700 py-3 rounded-xl text-white font-medium transition-all"
                  >
                    Delete Forever
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}