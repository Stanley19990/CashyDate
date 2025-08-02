"use client"
import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { useUser } from "@/contexts/UserContext"
import Navbar from "@/components/Navbar"

import { Shield, Users, MessageSquare, Ban, Trash2, Send } from "lucide-react"

export default function AdminPage() {
  const router = useRouter()
  const { user, isLoggedIn } = useUser()
  const [users, setUsers] = useState([
    {
      id: "1",
      email: "sophia@example.com",
      name: "Sophia Johnson",
      country: "Nigeria",
      role: "sugar",
      hasPaid: true,
      isActive: true,
      joinDate: "2024-01-15",
    },
    {
      id: "2",
      email: "marcus@example.com",
      name: "Marcus Williams",
      country: "Cameroon",
      role: "sugar",
      hasPaid: true,
      isActive: true,
      joinDate: "2024-01-20",
    },
    {
      id: "3",
      email: "amara@example.com",
      name: "Amara Davis",
      country: "Ghana",
      role: "seeker",
      hasPaid: false,
      isActive: true,
      joinDate: "2024-02-01",
    },
  ])

  const [selectedUser, setSelectedUser] = useState("")
  const [messageText, setMessageText] = useState("")

  useEffect(() => {
    if (!isLoggedIn) {
      router.push("/login")
      return
    }

    // Enhanced admin check with proper filtering
    const adminEmails = ["chiastanley3@gmail.com", "chiastanleymbeng3@gmail.com"]
    const isAdmin = user?.email && adminEmails.includes(user.email)

    if (!isAdmin) {
      alert("Access denied. Admin privileges required.")
      router.push("/dashboard")
      return
    }
  }, [isLoggedIn, user, router])

  if (!isLoggedIn || !user) {
    return null
  }

  // Update the isAdmin check in the component
  const adminEmails = ["chiastanley3@gmail.com", "chiastanleymbeng3@gmail.com"]
  const isAdmin = user?.email && adminEmails.includes(user.email)

  if (!isAdmin) {
    return null
  }

  const handleSendMessage = () => {
    if (!selectedUser || !messageText) return

    // TODO: Send fake message to user
    alert(`Fake message sent to ${users.find((u) => u.id === selectedUser)?.name}`)
    setMessageText("")
    setSelectedUser("")
  }

  const handleBanUser = (userId: string) => {
    const userToBan = users.find((u) => u.id === userId)
    if (userToBan && window.confirm(`Are you sure you want to ban ${userToBan.name}?`)) {
      setUsers(users.map((user) => (user.id === userId ? { ...user, isActive: false } : user)))
      alert(`${userToBan.name} has been banned successfully.`)
    }
  }

  const handleDeleteUser = (userId: string) => {
    const userToDelete = users.find((u) => u.id === userId)
    if (
      userToDelete &&
      window.confirm(`Are you sure you want to permanently delete ${userToDelete.name}? This action cannot be undone.`)
    ) {
      setUsers(users.filter((user) => user.id !== userId))
      alert(`${userToDelete.name} has been deleted successfully.`)
    }
  }

  const stats = [
    { label: "Total Users", value: users.length, color: "text-blue-400" },
    { label: "Paid Users", value: users.filter((u) => u.hasPaid).length, color: "text-green-400" },
    { label: "Sugar Providers", value: users.filter((u) => u.role === "sugar").length, color: "text-pink-400" },
    { label: "Active Users", value: users.filter((u) => u.isActive).length, color: "text-purple-400" },
  ]

  return (
    <div className="min-h-screen">
      <Navbar />

      <div className="px-4 py-8">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center mb-8">
            <Shield className="w-16 h-16 text-yellow-400 mx-auto mb-4" />
            <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">Admin Dashboard</h1>
            <p className="text-white/70 text-lg">Manage CashyDate platform and users</p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            {stats.map((stat, index) => (
              <div key={index} className="glass-effect rounded-2xl p-6 text-center">
                <div className={`text-3xl font-bold mb-2 ${stat.color}`}>{stat.value}</div>
                <div className="text-white/60 text-sm">{stat.label}</div>
              </div>
            ))}
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* User Management */}
            <div className="lg:col-span-2 glass-effect rounded-2xl p-6">
              <h2 className="text-xl font-bold text-white mb-6 flex items-center space-x-2">
                <Users className="w-5 h-5" />
                <span>User Management</span>
              </h2>

              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-white/20">
                      <th className="text-left text-white/70 py-3 px-2">User</th>
                      <th className="text-left text-white/70 py-3 px-2">Country</th>
                      <th className="text-left text-white/70 py-3 px-2">Role</th>
                      <th className="text-left text-white/70 py-3 px-2">Status</th>
                      <th className="text-left text-white/70 py-3 px-2">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {users.map((user) => (
                      <tr key={user.id} className="border-b border-white/10">
                        <td className="py-4 px-2">
                          <div>
                            <div className="text-white font-medium">{user.name}</div>
                            <div className="text-white/60 text-sm">{user.email}</div>
                          </div>
                        </td>
                        <td className="py-4 px-2 text-white/80">{user.country}</td>
                        <td className="py-4 px-2">
                          <span
                            className={`px-2 py-1 rounded-full text-xs font-medium ${
                              user.role === "sugar"
                                ? "bg-yellow-500/20 text-yellow-400"
                                : "bg-pink-500/20 text-pink-400"
                            }`}
                          >
                            {user.role === "sugar" ? "Sugar" : "Seeker"}
                          </span>
                        </td>
                        <td className="py-4 px-2">
                          <div className="flex flex-col space-y-1">
                            <span
                              className={`px-2 py-1 rounded-full text-xs font-medium ${
                                user.hasPaid ? "bg-green-500/20 text-green-400" : "bg-red-500/20 text-red-400"
                              }`}
                            >
                              {user.hasPaid ? "Paid" : "Free"}
                            </span>
                            <span
                              className={`px-2 py-1 rounded-full text-xs font-medium ${
                                user.isActive ? "bg-blue-500/20 text-blue-400" : "bg-gray-500/20 text-gray-400"
                              }`}
                            >
                              {user.isActive ? "Active" : "Banned"}
                            </span>
                          </div>
                        </td>
                        <td className="py-4 px-2">
                          <div className="flex space-x-2">
                            <button
                              onClick={() => handleBanUser(user.id)}
                              disabled={!user.isActive}
                              className="p-2 bg-orange-500/20 text-orange-400 rounded-lg hover:bg-orange-500/30 transition-colors disabled:opacity-50"
                            >
                              <Ban className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => handleDeleteUser(user.id)}
                              className="p-2 bg-red-500/20 text-red-400 rounded-lg hover:bg-red-500/30 transition-colors"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Send Fake Message */}
            <div className="glass-effect rounded-2xl p-6">
              <h2 className="text-xl font-bold text-white mb-6 flex items-center space-x-2">
                <MessageSquare className="w-5 h-5" />
                <span>Send Fake Message</span>
              </h2>

              <div className="space-y-4">
                <div>
                  <label className="block text-white font-medium mb-2">Select User</label>
                  <select
                    value={selectedUser}
                    onChange={(e) => setSelectedUser(e.target.value)}
                    className="w-full glass-effect rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-pink-400"
                  >
                    <option value="">Choose a user...</option>
                    {users
                      .filter((u) => u.isActive)
                      .map((user) => (
                        <option key={user.id} value={user.id}>
                          {user.name} ({user.email})
                        </option>
                      ))}
                  </select>
                </div>

                <div>
                  <label className="block text-white font-medium mb-2">Message</label>
                  <textarea
                    value={messageText}
                    onChange={(e) => setMessageText(e.target.value)}
                    className="w-full glass-effect rounded-xl px-4 py-3 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-pink-400 h-32 resize-none"
                    placeholder="Type your fake message here..."
                  />
                </div>

                <button
                  onClick={handleSendMessage}
                  disabled={!selectedUser || !messageText}
                  className="w-full bg-gradient-to-r from-pink-500 to-purple-500 py-3 rounded-xl text-white font-bold hover:from-pink-600 hover:to-purple-600 transition-all disabled:opacity-50 flex items-center justify-center space-x-2"
                >
                  <Send className="w-5 h-5" />
                  <span>Send Fake Message</span>
                </button>
              </div>

              {/* Quick Message Templates */}
              <div className="mt-6">
                <h3 className="text-white font-medium mb-3">Quick Templates:</h3>
                <div className="space-y-2">
                  {[
                    "Hey baby, I'm free tonight 💋",
                    "You look amazing! Want to meet up?",
                    "I'd love to spoil you this weekend 😘",
                  ].map((template, index) => (
                    <button
                      key={index}
                      onClick={() => setMessageText(template)}
                      className="w-full text-left p-3 bg-white/5 rounded-lg text-white/80 hover:bg-white/10 transition-colors text-sm"
                    >
                      {template}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
