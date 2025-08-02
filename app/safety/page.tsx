"use client"
import Navbar from "../../components/Navbar"
import { Shield, AlertTriangle, Eye, Phone, MessageCircle, Lock, Users, Heart } from "lucide-react"

export default function SafetyPage() {
  const safetyTips = [
    {
      icon: Eye,
      title: "Profile Verification",
      tips: [
        "Look for verified profile badges",
        "Be cautious of profiles with limited photos",
        "Report suspicious or fake profiles immediately",
        "Video chat before meeting in person",
      ],
    },
    {
      icon: MessageCircle,
      title: "Communication Safety",
      tips: [
        "Keep conversations on the platform initially",
        "Don't share personal information too quickly",
        "Be wary of requests for money or financial info",
        "Trust your instincts about conversations",
      ],
    },
    {
      icon: Users,
      title: "Meeting in Person",
      tips: [
        "Always meet in public places first",
        "Tell a friend about your plans and location",
        "Arrange your own transportation",
        "Stay sober and alert during first meetings",
      ],
    },
    {
      icon: Lock,
      title: "Financial Safety",
      tips: [
        "Never send money to someone you haven't met",
        "Be cautious of elaborate financial stories",
        "Legitimate arrangements develop over time",
        "Report financial scam attempts immediately",
      ],
    },
  ]

  const redFlags = [
    "Asks for money or financial information early",
    "Refuses to video chat or talk on the phone",
    "Has very few photos or photos seem fake",
    "Pushes to move off the platform quickly",
    "Stories don't add up or change frequently",
    "Pressures you to meet in private locations",
    "Claims to be traveling or in the military",
    "Grammar and language seem inconsistent",
  ]

  const emergencyContacts = [
    { country: "Nigeria", number: "199 (Emergency)", type: "Police" },
    { country: "Cameroon", number: "117 (Police)", type: "Emergency" },
    { country: "Ghana", number: "191 (Police)", type: "Emergency" },
    { country: "Kenya", number: "999 (Emergency)", type: "Police" },
    { country: "UK", number: "999 (Emergency)", type: "Police" },
    { country: "USA", number: "911 (Emergency)", type: "Police" },
    { country: "Canada", number: "911 (Emergency)", type: "Police" },
    { country: "France", number: "112 (Emergency)", type: "Police" },
  ]

  return (
    <div className="min-h-screen">
      <Navbar />

      <div className="px-4 py-12">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <Shield className="w-20 h-20 text-pink-400 mx-auto mb-6 floating-animation" />
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">Safety Guidelines</h1>
            <p className="text-xl text-white/80 max-w-3xl mx-auto">
              Your safety is our priority. Follow these guidelines to have a safe and enjoyable experience on CashyDate.
            </p>
          </div>

          {/* Safety First Message */}
          <div className="glass-effect rounded-3xl p-8 mb-12 border border-pink-400/30">
            <div className="text-center">
              <Heart className="w-12 h-12 text-pink-400 mx-auto mb-4" />
              <h2 className="text-2xl font-bold text-white mb-4">Safety First, Always</h2>
              <p className="text-white/80 text-lg">
                While CashyDate facilitates meaningful connections, your personal safety should always be your top
                priority. Trust your instincts and take your time getting to know someone.
              </p>
            </div>
          </div>

          {/* Safety Tips */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-center text-white mb-12">Essential Safety Tips</h2>
            <div className="grid md:grid-cols-2 gap-8">
              {safetyTips.map((category, index) => (
                <div key={index} className="glass-effect rounded-2xl p-8">
                  <div className="flex items-center space-x-4 mb-6">
                    <div className="bg-gradient-to-r from-pink-500 to-purple-500 p-3 rounded-xl">
                      <category.icon className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="text-xl font-bold text-white">{category.title}</h3>
                  </div>
                  <ul className="space-y-3">
                    {category.tips.map((tip, tipIndex) => (
                      <li key={tipIndex} className="text-white/80 flex items-start space-x-3">
                        <div className="w-2 h-2 bg-pink-400 rounded-full mt-2 flex-shrink-0"></div>
                        <span>{tip}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Red Flags */}
          <div className="glass-effect rounded-3xl p-8 mb-12">
            <div className="flex items-center space-x-4 mb-8">
              <AlertTriangle className="w-8 h-8 text-red-400" />
              <h2 className="text-3xl font-bold text-white">Red Flags to Watch For</h2>
            </div>
            <p className="text-white/80 mb-6">
              Be aware of these warning signs that may indicate a scammer or unsafe person:
            </p>
            <div className="grid md:grid-cols-2 gap-4">
              {redFlags.map((flag, index) => (
                <div key={index} className="bg-red-500/10 border border-red-400/30 rounded-xl p-4">
                  <div className="flex items-start space-x-3">
                    <AlertTriangle className="w-5 h-5 text-red-400 mt-0.5 flex-shrink-0" />
                    <span className="text-white/90">{flag}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Reporting */}
          <div className="grid lg:grid-cols-2 gap-8 mb-12">
            <div className="glass-effect rounded-2xl p-8">
              <h2 className="text-2xl font-bold text-white mb-6">How to Report Issues</h2>
              <div className="space-y-4">
                <div className="bg-white/5 rounded-xl p-4">
                  <h3 className="text-pink-400 font-bold mb-2">On the Platform</h3>
                  <p className="text-white/80 text-sm">
                    Use the report button on any profile or message to flag inappropriate behavior.
                  </p>
                </div>
                <div className="bg-white/5 rounded-xl p-4">
                  <h3 className="text-pink-400 font-bold mb-2">Email Support</h3>
                  <p className="text-white/80 text-sm">
                    Contact our safety team at chiastanley3@gmail.com for serious concerns.
                  </p>
                </div>
                <div className="bg-white/5 rounded-xl p-4">
                  <h3 className="text-pink-400 font-bold mb-2">Emergency Situations</h3>
                  <p className="text-white/80 text-sm">
                    If you're in immediate danger, contact local emergency services first.
                  </p>
                </div>
              </div>
            </div>

            <div className="glass-effect rounded-2xl p-8">
              <h2 className="text-2xl font-bold text-white mb-6">What We Do</h2>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-pink-400 rounded-full mt-2"></div>
                  <span className="text-white/80">Investigate all reports within 24 hours</span>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-pink-400 rounded-full mt-2"></div>
                  <span className="text-white/80">Remove fake or harmful profiles immediately</span>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-pink-400 rounded-full mt-2"></div>
                  <span className="text-white/80">Ban users who violate our safety policies</span>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-pink-400 rounded-full mt-2"></div>
                  <span className="text-white/80">Cooperate with law enforcement when necessary</span>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-pink-400 rounded-full mt-2"></div>
                  <span className="text-white/80">Continuously improve our safety measures</span>
                </div>
              </div>
            </div>
          </div>

          {/* Emergency Contacts */}
          <div className="glass-effect rounded-3xl p-8 mb-12">
            <div className="flex items-center space-x-4 mb-8">
              <Phone className="w-8 h-8 text-red-400" />
              <h2 className="text-3xl font-bold text-white">Emergency Contacts by Country</h2>
            </div>
            <p className="text-white/80 mb-6">If you're in immediate danger, contact your local emergency services:</p>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
              {emergencyContacts.map((contact, index) => (
                <div key={index} className="bg-red-500/10 border border-red-400/30 rounded-xl p-4 text-center">
                  <h3 className="text-white font-bold mb-1">{contact.country}</h3>
                  <p className="text-red-400 font-bold text-lg">{contact.number}</p>
                  <p className="text-white/60 text-sm">{contact.type}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Additional Resources */}
          <div className="glass-effect rounded-3xl p-8 mb-12">
            <h2 className="text-2xl font-bold text-white mb-6">Additional Safety Resources</h2>
            <div className="grid md:grid-cols-3 gap-6">
              <a href="/help" className="block bg-white/5 rounded-xl p-6 hover:bg-white/10 transition-colors">
                <h3 className="text-pink-400 font-bold mb-2">Help Center</h3>
                <p className="text-white/70 text-sm">Find answers to common safety questions</p>
              </a>
              <a href="/faq" className="block bg-white/5 rounded-xl p-6 hover:bg-white/10 transition-colors">
                <h3 className="text-pink-400 font-bold mb-2">Safety FAQ</h3>
                <p className="text-white/70 text-sm">Frequently asked safety questions</p>
              </a>
              <a href="/contact" className="block bg-white/5 rounded-xl p-6 hover:bg-white/10 transition-colors">
                <h3 className="text-pink-400 font-bold mb-2">Contact Support</h3>
                <p className="text-white/70 text-sm">Reach out to our safety team</p>
              </a>
            </div>
          </div>

          {/* Final Message */}
          <div className="glass-effect rounded-3xl p-8 text-center">
            <h2 className="text-2xl font-bold text-white mb-4">Remember: Your Safety Matters</h2>
            <p className="text-white/80 mb-6">
              CashyDate is committed to providing a safe environment for meaningful connections. By following these
              guidelines and trusting your instincts, you can enjoy a positive experience on our platform.
            </p>
            <div className="bg-gradient-to-r from-pink-500/20 to-purple-500/20 border border-pink-400/30 rounded-xl p-6">
              <p className="text-white/80 mb-2">Safety Team Contact:</p>
              <p className="text-pink-400 font-bold text-xl">chiastanley3@gmail.com</p>
              <p className="text-white/60 text-sm mt-2">Include "Safety Concern" in the subject line</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
