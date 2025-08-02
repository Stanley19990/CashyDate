"use client"
import { useState } from "react"
import Navbar from "../../components/Navbar"
import { HelpCircle, Search, Book, MessageCircle, CreditCard, Users, Settings, Shield } from "lucide-react"

export default function HelpPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("all")

  const categories = [
    { id: "all", name: "All Topics", icon: Book },
    { id: "account", name: "Account", icon: Users },
    { id: "payment", name: "Payment", icon: CreditCard },
    { id: "messaging", name: "Messaging", icon: MessageCircle },
    { id: "safety", name: "Safety", icon: Shield },
    { id: "settings", name: "Settings", icon: Settings },
  ]

  const helpArticles = [
    {
      id: 1,
      category: "account",
      title: "How to create a CashyDate account",
      content: "Learn how to sign up and set up your profile on CashyDate.",
      popular: true,
    },
    {
      id: 2,
      category: "account",
      title: "Verifying your profile",
      content: "Steps to verify your profile for increased trust and visibility.",
    },
    {
      id: 3,
      category: "payment",
      title: "How to upgrade to premium",
      content: "Learn about premium features and how to upgrade your account.",
      popular: true,
    },
    {
      id: 4,
      category: "payment",
      title: "Payment methods and currencies",
      content: "Supported payment methods and currencies by country.",
    },
    {
      id: 5,
      category: "messaging",
      title: "How to send messages",
      content: "Guide to messaging other users and premium messaging features.",
      popular: true,
    },
    {
      id: 6,
      category: "messaging",
      title: "Message privacy and safety",
      content: "Understanding message privacy settings and staying safe while chatting.",
    },
    {
      id: 7,
      category: "safety",
      title: "Reporting inappropriate behavior",
      content: "How to report users who violate our community guidelines.",
      popular: true,
    },
    {
      id: 8,
      category: "safety",
      title: "Meeting safely in person",
      content: "Safety tips for meeting your matches in real life.",
    },
    {
      id: 9,
      category: "settings",
      title: "Managing your profile settings",
      content: "How to update your profile information and privacy settings.",
    },
    {
      id: 10,
      category: "settings",
      title: "Notification preferences",
      content: "Customizing your notification settings for messages and matches.",
    },
    {
      id: 11,
      category: "account",
      title: "Deleting your account",
      content: "Steps to permanently delete your CashyDate account.",
    },
    {
      id: 12,
      category: "payment",
      title: "Refund policy",
      content: "Understanding our refund policy and how to request refunds.",
    },
  ]

  const filteredArticles = helpArticles.filter((article) => {
    const matchesCategory = selectedCategory === "all" || article.category === selectedCategory
    const matchesSearch =
      article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      article.content.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesCategory && matchesSearch
  })

  const popularArticles = helpArticles.filter((article) => article.popular)

  return (
    <div className="min-h-screen">
      <Navbar />

      <div className="px-4 py-12">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <HelpCircle className="w-20 h-20 text-pink-400 mx-auto mb-6 floating-animation" />
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">Help Center</h1>
            <p className="text-xl text-white/80 max-w-3xl mx-auto">
              Find answers to your questions and get the most out of CashyDate
            </p>
          </div>

          {/* Search */}
          <div className="glass-effect rounded-2xl p-6 mb-12">
            <div className="relative max-w-2xl mx-auto">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-6 h-6 text-white/50" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full glass-effect rounded-xl pl-14 pr-4 py-4 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-pink-400 text-lg"
                placeholder="Search for help articles..."
              />
            </div>
          </div>

          {/* Categories */}
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-white mb-6">Browse by Category</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {categories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`p-4 rounded-xl transition-all ${
                    selectedCategory === category.id
                      ? "bg-gradient-to-r from-pink-500 to-purple-500 text-white"
                      : "glass-effect text-white/80 hover:bg-white/20"
                  }`}
                >
                  <category.icon className="w-8 h-8 mx-auto mb-2" />
                  <span className="text-sm font-medium">{category.name}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-white">
                  {selectedCategory === "all"
                    ? "All Articles"
                    : categories.find((c) => c.id === selectedCategory)?.name + " Articles"}
                </h2>
                <span className="text-white/60">{filteredArticles.length} articles</span>
              </div>

              <div className="space-y-4">
                {filteredArticles.map((article) => (
                  <div
                    key={article.id}
                    className="glass-effect rounded-2xl p-6 hover:bg-white/20 transition-all cursor-pointer"
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-2">
                          <h3 className="text-lg font-bold text-white">{article.title}</h3>
                          {article.popular && (
                            <span className="bg-gradient-to-r from-pink-500 to-purple-500 px-2 py-1 rounded-full text-xs font-medium text-white">
                              Popular
                            </span>
                          )}
                        </div>
                        <p className="text-white/70">{article.content}</p>
                        <div className="mt-3">
                          <span className="text-pink-400 text-sm font-medium capitalize">
                            {categories.find((c) => c.id === article.category)?.name}
                          </span>
                        </div>
                      </div>
                      <div className="ml-4">
                        <div className="w-8 h-8 bg-white/10 rounded-full flex items-center justify-center">
                          <span className="text-white/60">→</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {filteredArticles.length === 0 && (
                <div className="glass-effect rounded-2xl p-12 text-center">
                  <Search className="w-16 h-16 text-white/30 mx-auto mb-4" />
                  <h3 className="text-xl font-bold text-white mb-2">No articles found</h3>
                  <p className="text-white/70">Try adjusting your search or browse different categories</p>
                </div>
              )}
            </div>

            {/* Sidebar */}
            <div className="space-y-8">
              {/* Popular Articles */}
              <div className="glass-effect rounded-2xl p-6">
                <h3 className="text-xl font-bold text-white mb-6">Popular Articles</h3>
                <div className="space-y-4">
                  {popularArticles.map((article) => (
                    <div
                      key={article.id}
                      className="bg-white/5 rounded-xl p-4 hover:bg-white/10 transition-colors cursor-pointer"
                    >
                      <h4 className="text-white font-medium mb-1">{article.title}</h4>
                      <p className="text-white/60 text-sm">{article.content}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Quick Links */}
              <div className="glass-effect rounded-2xl p-6">
                <h3 className="text-xl font-bold text-white mb-6">Quick Links</h3>
                <div className="space-y-3">
                  <a href="/contact" className="block text-pink-400 hover:text-pink-300 transition-colors">
                    Contact Support
                  </a>
                  <a href="/faq" className="block text-pink-400 hover:text-pink-300 transition-colors">
                    Frequently Asked Questions
                  </a>
                  <a href="/safety" className="block text-pink-400 hover:text-pink-300 transition-colors">
                    Safety Guidelines
                  </a>
                  <a href="/terms" className="block text-pink-400 hover:text-pink-300 transition-colors">
                    Terms of Service
                  </a>
                  <a href="/privacy" className="block text-pink-400 hover:text-pink-300 transition-colors">
                    Privacy Policy
                  </a>
                </div>
              </div>

              {/* Contact Support */}
              <div className="glass-effect rounded-2xl p-6">
                <h3 className="text-xl font-bold text-white mb-4">Still Need Help?</h3>
                <p className="text-white/80 mb-6">
                  Can't find what you're looking for? Our support team is here to help.
                </p>
                <div className="space-y-3">
                  <a
                    href="/contact"
                    className="block w-full bg-gradient-to-r from-pink-500 to-purple-500 py-3 rounded-xl text-white font-medium text-center hover:from-pink-600 hover:to-purple-600 transition-all"
                  >
                    Contact Support
                  </a>
                  <div className="text-center">
                    <p className="text-white/60 text-sm">Email us at:</p>
                    <p className="text-pink-400 font-medium">chiastanley3@gmail.com</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
