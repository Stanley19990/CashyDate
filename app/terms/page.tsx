"use client"
import Navbar from "../../components/Navbar"
import { FileText, Scale, AlertTriangle, Users, CreditCard, Shield } from "lucide-react"

export default function TermsPage() {
  const sections = [
    {
      icon: Users,
      title: "User Eligibility",
      content: [
        "You must be at least 18 years old to use CashyDate",
        "You must provide accurate and truthful information",
        "One account per person is allowed",
        "You are responsible for maintaining account security",
        "Prohibited from creating accounts if previously banned",
      ],
    },
    {
      icon: Shield,
      title: "Acceptable Use",
      content: [
        "Treat all users with respect and dignity",
        "No harassment, abuse, or inappropriate behavior",
        "No spam, scams, or fraudulent activities",
        "No sharing of explicit content without consent",
        "Respect intellectual property rights",
        "Follow all applicable laws and regulations",
      ],
    },
    {
      icon: CreditCard,
      title: "Payment Terms",
      content: [
        "All payments are processed securely through third-party providers",
        "Premium subscriptions provide access to enhanced features",
        "Payments are non-refundable except as required by law",
        "We reserve the right to change pricing with notice",
        "Unauthorized chargebacks may result in account suspension",
      ],
    },
    {
      icon: AlertTriangle,
      title: "Prohibited Activities",
      content: [
        "Creating fake profiles or impersonating others",
        "Soliciting money or financial information from users",
        "Sharing contact information of other users without consent",
        "Using the platform for commercial purposes without permission",
        "Attempting to hack, disrupt, or damage our services",
        "Violating any local, national, or international laws",
      ],
    },
  ]

  return (
    <div className="min-h-screen">
      <Navbar />

      <div className="px-4 py-12">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <FileText className="w-20 h-20 text-pink-400 mx-auto mb-6 floating-animation" />
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">Terms of Service</h1>
            <p className="text-xl text-white/80">
              Please read these terms carefully before using CashyDate. By using our service, you agree to these terms.
            </p>
            <div className="mt-6 text-white/60">
              <p>Last updated: January 2024</p>
            </div>
          </div>

          {/* Introduction */}
          <div className="glass-effect rounded-3xl p-8 mb-12">
            <div className="flex items-center space-x-4 mb-6">
              <Scale className="w-8 h-8 text-pink-400" />
              <h2 className="text-2xl font-bold text-white">Agreement to Terms</h2>
            </div>
            <p className="text-white/80 mb-4">
              These Terms of Service ("Terms") govern your use of CashyDate, a dating platform that connects Sugar
              Mommies, Sugar Daddies, and individuals seeking meaningful relationships.
            </p>
            <p className="text-white/80 mb-4">
              By accessing or using CashyDate, you agree to be bound by these Terms. If you disagree with any part of
              these terms, you may not access the service.
            </p>
            <div className="bg-gradient-to-r from-pink-500/20 to-purple-500/20 border border-pink-400/30 rounded-xl p-4">
              <p className="text-pink-400 font-medium">
                Important: These terms include important information about your rights and obligations.
              </p>
            </div>
          </div>

          {/* Main Sections */}
          <div className="space-y-8 mb-12">
            {sections.map((section, index) => (
              <div key={index} className="glass-effect rounded-2xl p-8">
                <div className="flex items-center space-x-4 mb-6">
                  <div className="bg-gradient-to-r from-pink-500 to-purple-500 p-3 rounded-xl">
                    <section.icon className="w-6 h-6 text-white" />
                  </div>
                  <h2 className="text-2xl font-bold text-white">{section.title}</h2>
                </div>
                <ul className="space-y-3">
                  {section.content.map((item, itemIndex) => (
                    <li key={itemIndex} className="text-white/80 flex items-start space-x-3">
                      <div className="w-2 h-2 bg-pink-400 rounded-full mt-2 flex-shrink-0"></div>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Content and Intellectual Property */}
          <div className="glass-effect rounded-3xl p-8 mb-12">
            <h2 className="text-2xl font-bold text-white mb-6">Content and Intellectual Property</h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-lg font-bold text-pink-400 mb-4">Your Content</h3>
                <ul className="space-y-2 text-white/80">
                  <li>• You retain ownership of content you post</li>
                  <li>• You grant us license to use your content on our platform</li>
                  <li>• You're responsible for the content you share</li>
                  <li>• We may remove content that violates our terms</li>
                </ul>
              </div>
              <div>
                <h3 className="text-lg font-bold text-pink-400 mb-4">Our Content</h3>
                <ul className="space-y-2 text-white/80">
                  <li>• CashyDate platform and features are our property</li>
                  <li>• You may not copy or reproduce our content</li>
                  <li>• Our trademarks and logos are protected</li>
                  <li>• Unauthorized use may result in legal action</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Privacy and Safety */}
          <div className="glass-effect rounded-3xl p-8 mb-12">
            <h2 className="text-2xl font-bold text-white mb-6">Privacy and Safety</h2>
            <p className="text-white/80 mb-6">
              Your privacy and safety are paramount. We implement various measures to protect our community:
            </p>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-white/5 rounded-xl p-4">
                <h3 className="text-pink-400 font-bold mb-2">Profile Verification</h3>
                <p className="text-white/70 text-sm">We verify profiles to ensure authenticity</p>
              </div>
              <div className="bg-white/5 rounded-xl p-4">
                <h3 className="text-pink-400 font-bold mb-2">Reporting System</h3>
                <p className="text-white/70 text-sm">Easy reporting of inappropriate behavior</p>
              </div>
              <div className="bg-white/5 rounded-xl p-4">
                <h3 className="text-pink-400 font-bold mb-2">Data Protection</h3>
                <p className="text-white/70 text-sm">Your personal information is securely protected</p>
              </div>
            </div>
          </div>

          {/* Disclaimers */}
          <div className="glass-effect rounded-3xl p-8 mb-12">
            <h2 className="text-2xl font-bold text-white mb-6">Disclaimers and Limitations</h2>
            <div className="bg-yellow-500/10 border border-yellow-400/30 rounded-xl p-6 mb-6">
              <h3 className="text-yellow-400 font-bold mb-2">Important Notice</h3>
              <p className="text-white/80 text-sm">
                CashyDate is a platform for connecting people. We do not guarantee relationships, financial
                arrangements, or any specific outcomes from using our service.
              </p>
            </div>
            <ul className="space-y-3 text-white/80">
              <li>• We provide the platform "as is" without warranties</li>
              <li>• Users are responsible for their own safety and decisions</li>
              <li>• We are not liable for user interactions or relationships</li>
              <li>• Financial arrangements between users are their responsibility</li>
              <li>• We may suspend or terminate accounts for violations</li>
            </ul>
          </div>

          {/* Termination */}
          <div className="glass-effect rounded-3xl p-8 mb-12">
            <h2 className="text-2xl font-bold text-white mb-6">Account Termination</h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-lg font-bold text-pink-400 mb-4">By You</h3>
                <ul className="space-y-2 text-white/80">
                  <li>• You may delete your account at any time</li>
                  <li>• Account deletion is permanent</li>
                  <li>• Some information may be retained for legal purposes</li>
                </ul>
              </div>
              <div>
                <h3 className="text-lg font-bold text-pink-400 mb-4">By Us</h3>
                <ul className="space-y-2 text-white/80">
                  <li>• We may suspend accounts for violations</li>
                  <li>• Permanent bans for serious violations</li>
                  <li>• No refunds for terminated accounts</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Contact */}
          <div className="glass-effect rounded-3xl p-8 text-center">
            <h2 className="text-2xl font-bold text-white mb-4">Questions About These Terms?</h2>
            <p className="text-white/80 mb-6">
              If you have questions about these Terms of Service, please contact our legal team.
            </p>
            <div className="bg-gradient-to-r from-pink-500/20 to-purple-500/20 border border-pink-400/30 rounded-xl p-6">
              <p className="text-white/80 mb-2">Legal Department:</p>
              <p className="text-pink-400 font-bold text-xl">chiastanley3@gmail.com</p>
              <p className="text-white/60 text-sm mt-2">Include "Legal Inquiry" in the subject line</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
