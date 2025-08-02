"use client"
import { useState } from "react"
import type React from "react"

import Navbar from "../../components/Navbar"
import { Mail, Send, MessageCircle, Clock } from "lucide-react"

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // TODO: Handle contact form submission
    alert("Thank you for your message! We'll get back to you soon.")
    setFormData({ name: "", email: "", subject: "", message: "" })
  }

  const contactInfo = [
    {
      icon: Mail,
      title: "Email Us",
      info: "chiastanley3@gmail.com",
      description: "Send us an email anytime",
    },
    {
      icon: MessageCircle,
      title: "Live Chat",
      info: "Available 24/7",
      description: "Chat with our support team",
    },
    {
      icon: Clock,
      title: "Response Time",
      info: "Within 24 hours",
      description: "We respond quickly",
    },
  ]

  return (
    <div className="min-h-screen">
      <Navbar />

      <div className="px-4 py-12">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <Mail className="w-20 h-20 text-pink-400 mx-auto mb-6 floating-animation" />
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">Contact Us</h1>
            <p className="text-xl text-white/80 max-w-3xl mx-auto">
              Have questions? Need help? We're here for you! Reach out to our friendly support team.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div className="glass-effect rounded-3xl p-8">
              <h2 className="text-2xl font-bold text-white mb-6">Send us a Message</h2>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-white font-medium mb-2">Full Name</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full glass-effect rounded-xl px-4 py-3 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-pink-400"
                    placeholder="Enter your full name"
                    required
                  />
                </div>

                <div>
                  <label className="block text-white font-medium mb-2">Email Address</label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full glass-effect rounded-xl px-4 py-3 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-pink-400"
                    placeholder="Enter your email"
                    required
                  />
                </div>

                <div>
                  <label className="block text-white font-medium mb-2">Subject</label>
                  <select
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full glass-effect rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-pink-400"
                    required
                  >
                    <option value="">Select a subject</option>
                    <option value="general">General Inquiry</option>
                    <option value="technical">Technical Support</option>
                    <option value="billing">Billing Question</option>
                    <option value="safety">Safety Concern</option>
                    <option value="feedback">Feedback</option>
                  </select>
                </div>

                <div>
                  <label className="block text-white font-medium mb-2">Message</label>
                  <textarea
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full glass-effect rounded-xl px-4 py-3 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-pink-400 h-32 resize-none"
                    placeholder="Tell us how we can help you..."
                    required
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-pink-500 to-purple-500 py-4 rounded-xl text-white font-bold text-lg hover:from-pink-600 hover:to-purple-600 transition-all pulse-glow flex items-center justify-center space-x-2"
                >
                  <Send className="w-5 h-5" />
                  <span>Send Message</span>
                </button>
              </form>
            </div>

            {/* Contact Information */}
            <div className="space-y-8">
              <div className="glass-effect rounded-3xl p-8">
                <h2 className="text-2xl font-bold text-white mb-6">Get in Touch</h2>
                <div className="space-y-6">
                  {contactInfo.map((item, index) => (
                    <div key={index} className="flex items-start space-x-4">
                      <div className="bg-gradient-to-r from-pink-500 to-purple-500 p-3 rounded-xl">
                        <item.icon className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <h3 className="text-white font-bold mb-1">{item.title}</h3>
                        <p className="text-pink-400 font-medium mb-1">{item.info}</p>
                        <p className="text-white/70 text-sm">{item.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* FAQ Quick Links */}
              <div className="glass-effect rounded-3xl p-8">
                <h2 className="text-2xl font-bold text-white mb-6">Quick Help</h2>
                <div className="space-y-4">
                  <a href="/faq" className="block p-4 bg-white/5 rounded-xl hover:bg-white/10 transition-colors">
                    <h3 className="text-white font-medium mb-1">Frequently Asked Questions</h3>
                    <p className="text-white/60 text-sm">Find answers to common questions</p>
                  </a>
                  <a href="/help" className="block p-4 bg-white/5 rounded-xl hover:bg-white/10 transition-colors">
                    <h3 className="text-white font-medium mb-1">Help Center</h3>
                    <p className="text-white/60 text-sm">Browse our help articles</p>
                  </a>
                  <a href="/safety" className="block p-4 bg-white/5 rounded-xl hover:bg-white/10 transition-colors">
                    <h3 className="text-white font-medium mb-1">Safety Guidelines</h3>
                    <p className="text-white/60 text-sm">Learn about staying safe</p>
                  </a>
                </div>
              </div>

              {/* Admin Contact */}
              <div className="glass-effect rounded-3xl p-8 border border-yellow-400/30">
                <h2 className="text-2xl font-bold text-yellow-400 mb-4">Admin Contact</h2>
                <p className="text-white/80 mb-4">For administrative matters, contact our admin team directly:</p>
                <div className="bg-yellow-400/10 rounded-xl p-4">
                  <p className="text-yellow-400 font-medium">chiastanley3@gmail.com</p>
                  <p className="text-white/60 text-sm mt-1">Administrative inquiries only</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
