"use client"
import Navbar from "../../components/Navbar"
import { Shield, Eye, Lock, Database, Users, Mail } from "lucide-react"

export default function PrivacyPage() {
  const sections = [
    {
      icon: Database,
      title: "Information We Collect",
      content: [
        "Personal information you provide (name, email, age, location)",
        "Profile information and photos you upload",
        "Messages and communications on our platform",
        "Payment information (processed securely by third parties)",
        "Device information and usage data",
        "Location data (with your permission)",
      ],
    },
    {
      icon: Eye,
      title: "How We Use Your Information",
      content: [
        "To provide and improve our dating services",
        "To match you with compatible users",
        "To process payments and transactions",
        "To communicate with you about our services",
        "To ensure platform safety and security",
        "To comply with legal obligations",
      ],
    },
    {
      icon: Users,
      title: "Information Sharing",
      content: [
        "We do not sell your personal information to third parties",
        "Profile information is visible to other users as intended",
        "We may share data with service providers (payment processors, etc.)",
        "Legal compliance may require information disclosure",
        "Anonymous, aggregated data may be used for analytics",
        "Your consent is required for any other sharing",
      ],
    },
    {
      icon: Lock,
      title: "Data Security",
      content: [
        "Industry-standard encryption for data transmission",
        "Secure servers and regular security audits",
        "Limited access to personal information by staff",
        "Regular security training for our team",
        "Incident response procedures in place",
        "Continuous monitoring for security threats",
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
            <Shield className="w-20 h-20 text-pink-400 mx-auto mb-6 floating-animation" />
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">Privacy Policy</h1>
            <p className="text-xl text-white/80">
              Your privacy is important to us. This policy explains how we collect, use, and protect your information.
            </p>
            <div className="mt-6 text-white/60">
              <p>Last updated: January 2024</p>
            </div>
          </div>

          {/* Introduction */}
          <div className="glass-effect rounded-3xl p-8 mb-12">
            <h2 className="text-2xl font-bold text-white mb-6">Introduction</h2>
            <p className="text-white/80 mb-4">
              CashyDate ("we," "our," or "us") is committed to protecting your privacy. This Privacy Policy explains how
              we collect, use, disclose, and safeguard your information when you use our dating platform and services.
            </p>
            <p className="text-white/80">
              By using CashyDate, you agree to the collection and use of information in accordance with this policy. If
              you do not agree with our policies and practices, please do not use our services.
            </p>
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

          {/* Your Rights */}
          <div className="glass-effect rounded-3xl p-8 mb-12">
            <h2 className="text-2xl font-bold text-white mb-6">Your Rights</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h3 className="text-lg font-bold text-pink-400 mb-3">Access & Control</h3>
                <ul className="space-y-2 text-white/80">
                  <li>• Access your personal information</li>
                  <li>• Update or correct your data</li>
                  <li>• Delete your account and data</li>
                  <li>• Download your information</li>
                </ul>
              </div>
              <div>
                <h3 className="text-lg font-bold text-pink-400 mb-3">Privacy Controls</h3>
                <ul className="space-y-2 text-white/80">
                  <li>• Control profile visibility</li>
                  <li>• Manage communication preferences</li>
                  <li>• Opt out of marketing emails</li>
                  <li>• Report privacy concerns</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Cookies */}
          <div className="glass-effect rounded-3xl p-8 mb-12">
            <h2 className="text-2xl font-bold text-white mb-6">Cookies and Tracking</h2>
            <p className="text-white/80 mb-4">
              We use cookies and similar technologies to enhance your experience, analyze usage, and provide
              personalized content.
            </p>
            <div className="bg-white/5 rounded-xl p-6">
              <h3 className="text-lg font-bold text-pink-400 mb-3">Types of Cookies We Use:</h3>
              <ul className="space-y-2 text-white/80">
                <li>
                  • <strong>Essential cookies:</strong> Required for basic functionality
                </li>
                <li>
                  • <strong>Analytics cookies:</strong> Help us understand how you use our site
                </li>
                <li>
                  • <strong>Preference cookies:</strong> Remember your settings and preferences
                </li>
                <li>
                  • <strong>Marketing cookies:</strong> Used to show relevant advertisements
                </li>
              </ul>
            </div>
          </div>

          {/* International Users */}
          <div className="glass-effect rounded-3xl p-8 mb-12">
            <h2 className="text-2xl font-bold text-white mb-6">International Users</h2>
            <p className="text-white/80 mb-4">
              CashyDate serves users globally, with a focus on African markets. Your information may be transferred to
              and processed in countries other than your own.
            </p>
            <div className="bg-gradient-to-r from-pink-500/20 to-purple-500/20 border border-pink-400/30 rounded-xl p-6">
              <h3 className="text-lg font-bold text-white mb-2">Data Protection Standards</h3>
              <p className="text-white/80">
                We maintain appropriate safeguards and comply with applicable data protection laws, including GDPR for
                European users and local privacy regulations in African countries.
              </p>
            </div>
          </div>

          {/* Updates */}
          <div className="glass-effect rounded-3xl p-8 mb-12">
            <h2 className="text-2xl font-bold text-white mb-6">Policy Updates</h2>
            <p className="text-white/80 mb-4">
              We may update this Privacy Policy from time to time. We will notify you of any changes by posting the new
              policy on this page and updating the "Last updated" date.
            </p>
            <p className="text-white/80">
              Continued use of our services after changes constitutes acceptance of the updated policy.
            </p>
          </div>

          {/* Contact */}
          <div className="glass-effect rounded-3xl p-8 text-center">
            <Mail className="w-12 h-12 text-pink-400 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-white mb-4">Questions About Privacy?</h2>
            <p className="text-white/80 mb-6">
              If you have questions about this Privacy Policy or our data practices, please contact us.
            </p>
            <div className="bg-gradient-to-r from-pink-500/20 to-purple-500/20 border border-pink-400/30 rounded-xl p-6">
              <p className="text-white/80 mb-2">Privacy Officer:</p>
              <p className="text-pink-400 font-bold text-xl">chiastanley3@gmail.com</p>
              <p className="text-white/60 text-sm mt-2">Include "Privacy Inquiry" in the subject line</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
