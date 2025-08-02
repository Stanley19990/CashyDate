"use client"
import { useState } from "react"
import Navbar from "../../components/Navbar"
import { MessageSquare, ChevronDown, ChevronUp, Search } from "lucide-react"

export default function FAQPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [openItems, setOpenItems] = useState<number[]>([])

  const toggleItem = (index: number) => {
    setOpenItems((prev) => (prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]))
  }

  const faqData = [
    {
      category: "Getting Started",
      questions: [
        {
          question: "What is CashyDate?",
          answer:
            "CashyDate is a premium dating platform that connects Sugar Mommies, Sugar Daddies, and individuals seeking meaningful relationships with financial support. We focus on creating genuine connections across Africa and globally.",
        },
        {
          question: "How do I create an account?",
          answer:
            "Click 'Join Now' on our homepage, choose your role (Sugar provider or seeker), fill in your details including name, email, country, and upload a profile picture. Verify your email to activate your account.",
        },
        {
          question: "Is CashyDate free to use?",
          answer:
            "You can create an account and browse profiles for free, but premium features like unlimited messaging and full profile access require a one-time payment.",
        },
        {
          question: "What countries do you serve?",
          answer:
            "We primarily serve African countries including Cameroon, Nigeria, Ghana, Kenya, Ivory Coast, and Togo, as well as UK, USA, Canada, and France. We're expanding to more countries regularly.",
        },
      ],
    },
    {
      category: "Payment & Premium",
      questions: [
        {
          question: "How much does premium cost?",
          answer:
            "Premium pricing varies by country: 2,500 XAF (Cameroon), 5,000 NGN (Nigeria), 50 GHS (Ghana), 1,500 KES (Kenya), 25 CAD (Canada), 20 USD (USA), 15 GBP (UK), 18 EUR (France).",
        },
        {
          question: "What payment methods do you accept?",
          answer:
            "We accept Mobile Money (Orange Money, MTN Mobile Money) for African countries and credit/debit cards (Visa, Mastercard) globally through Flutterwave.",
        },
        {
          question: "What do I get with premium?",
          answer:
            "Premium includes unlimited messaging, full profile access, advanced matching, VIP badge, priority in search results, and access to private photos.",
        },
        {
          question: "Can I get a refund?",
          answer:
            "Refunds are generally not available except as required by law. Please contact our support team at chiastanley3@gmail.com for specific cases.",
        },
      ],
    },
    {
      category: "Safety & Security",
      questions: [
        {
          question: "How do you verify profiles?",
          answer:
            "We use photo verification, email verification, and manual review processes. Verified profiles get a special badge. We also monitor for suspicious activity.",
        },
        {
          question: "How do I report someone?",
          answer:
            "Use the report button on any profile or message. You can also email our safety team at chiastanley3@gmail.com with 'Safety Concern' in the subject line.",
        },
        {
          question: "Is my personal information safe?",
          answer:
            "Yes, we use industry-standard encryption and security measures. We never sell your personal information and only share what's necessary for the service to function.",
        },
        {
          question: "What should I do if someone asks for money?",
          answer:
            "Never send money to someone you haven't met in person. Report the user immediately. Legitimate Sugar relationships develop trust over time, not through immediate financial requests.",
        },
      ],
    },
    {
      category: "Using the Platform",
      questions: [
        {
          question: "How do I find matches?",
          answer:
            "Use our Browse feature to see profiles, apply filters by location, age, and preferences. Premium users get advanced matching algorithms and priority placement.",
        },
        {
          question: "Can I change my profile information?",
          answer:
            "Yes, go to Settings to update your name, photos, location, and other profile details. Some changes may require re-verification.",
        },
        {
          question: "How do I delete my account?",
          answer:
            "Go to Settings > Account > Delete Account. This action is permanent and cannot be undone. All your data will be removed from our servers.",
        },
        {
          question: "Why can't I see full profiles?",
          answer:
            "Full profile access is a premium feature. Free users can see limited profile information to encourage meaningful connections and platform sustainability.",
        },
      ],
    },
    {
      category: "Technical Support",
      questions: [
        {
          question: "The app isn't working properly, what should I do?",
          answer:
            "Try refreshing your browser, clearing cache, or using a different browser. If issues persist, contact support at chiastanley3@gmail.com with details about your device and browser.",
        },
        {
          question: "I'm not receiving emails from CashyDate",
          answer:
            "Check your spam folder and add chiastanley3@gmail.com to your contacts. Ensure your email address is correct in your profile settings.",
        },
        {
          question: "Can I use CashyDate on mobile?",
          answer:
            "Yes, our platform is fully responsive and works on all mobile devices through your web browser. We're working on dedicated mobile apps.",
        },
        {
          question: "I forgot my password, how do I reset it?",
          answer:
            "Click 'Forgot Password' on the login page and enter your email. You'll receive a reset link. If you don't receive it, check spam or contact support.",
        },
      ],
    },
  ]

  const allQuestions = faqData.flatMap((category, categoryIndex) =>
    category.questions.map((q, questionIndex) => ({
      ...q,
      categoryName: category.category,
      globalIndex: categoryIndex * 100 + questionIndex,
    })),
  )

  const filteredQuestions = searchQuery
    ? allQuestions.filter(
        (q) =>
          q.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
          q.answer.toLowerCase().includes(searchQuery.toLowerCase()) ||
          q.categoryName.toLowerCase().includes(searchQuery.toLowerCase()),
      )
    : []

  return (
    <div className="min-h-screen">
      <Navbar />

      <div className="px-4 py-12">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <MessageSquare className="w-20 h-20 text-pink-400 mx-auto mb-6 floating-animation" />
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">Frequently Asked Questions</h1>
            <p className="text-xl text-white/80">Find quick answers to the most common questions about CashyDate</p>
          </div>

          {/* Search */}
          <div className="glass-effect rounded-2xl p-6 mb-12">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-6 h-6 text-white/50" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full glass-effect rounded-xl pl-14 pr-4 py-4 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-pink-400 text-lg"
                placeholder="Search FAQ..."
              />
            </div>
          </div>

          {/* Search Results */}
          {searchQuery && (
            <div className="mb-12">
              <h2 className="text-2xl font-bold text-white mb-6">Search Results ({filteredQuestions.length})</h2>
              {filteredQuestions.length > 0 ? (
                <div className="space-y-4">
                  {filteredQuestions.map((item) => (
                    <div key={item.globalIndex} className="glass-effect rounded-2xl p-6">
                      <div className="flex items-center justify-between mb-4">
                        <div>
                          <span className="text-pink-400 text-sm font-medium">{item.categoryName}</span>
                          <h3 className="text-lg font-bold text-white">{item.question}</h3>
                        </div>
                      </div>
                      <p className="text-white/80">{item.answer}</p>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="glass-effect rounded-2xl p-12 text-center">
                  <Search className="w-16 h-16 text-white/30 mx-auto mb-4" />
                  <h3 className="text-xl font-bold text-white mb-2">No results found</h3>
                  <p className="text-white/70">Try different keywords or browse categories below</p>
                </div>
              )}
            </div>
          )}

          {/* FAQ Categories */}
          {!searchQuery && (
            <div className="space-y-8">
              {faqData.map((category, categoryIndex) => (
                <div key={categoryIndex} className="glass-effect rounded-3xl p-8">
                  <h2 className="text-2xl font-bold text-white mb-8">{category.category}</h2>
                  <div className="space-y-4">
                    {category.questions.map((item, questionIndex) => {
                      const globalIndex = categoryIndex * 100 + questionIndex
                      const isOpen = openItems.includes(globalIndex)

                      return (
                        <div key={questionIndex} className="border border-white/10 rounded-xl overflow-hidden">
                          <button
                            onClick={() => toggleItem(globalIndex)}
                            className="w-full p-6 text-left hover:bg-white/5 transition-colors flex items-center justify-between"
                          >
                            <span className="text-white font-medium pr-4">{item.question}</span>
                            {isOpen ? (
                              <ChevronUp className="w-5 h-5 text-pink-400 flex-shrink-0" />
                            ) : (
                              <ChevronDown className="w-5 h-5 text-pink-400 flex-shrink-0" />
                            )}
                          </button>
                          {isOpen && (
                            <div className="px-6 pb-6">
                              <div className="border-t border-white/10 pt-4">
                                <p className="text-white/80 leading-relaxed">{item.answer}</p>
                              </div>
                            </div>
                          )}
                        </div>
                      )
                    })}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Contact Support */}
          <div className="glass-effect rounded-3xl p-8 text-center mt-12">
            <h2 className="text-2xl font-bold text-white mb-4">Still Have Questions?</h2>
            <p className="text-white/80 mb-6">
              Can't find the answer you're looking for? Our support team is ready to help you.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/contact"
                className="bg-gradient-to-r from-pink-500 to-purple-500 px-8 py-4 rounded-full text-white font-bold hover:from-pink-600 hover:to-purple-600 transition-all pulse-glow"
              >
                Contact Support
              </a>
              <a
                href="/help"
                className="glass-effect px-8 py-4 rounded-full text-white font-bold hover:bg-white/20 transition-all"
              >
                Browse Help Center
              </a>
            </div>
            <div className="mt-6 bg-gradient-to-r from-pink-500/20 to-purple-500/20 border border-pink-400/30 rounded-xl p-4">
              <p className="text-white/80 text-sm mb-1">Direct Email:</p>
              <p className="text-pink-400 font-medium">chiastanley3@gmail.com</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
