"use client"
import Link from "next/link"
import { useLanguage } from "../contexts/LanguageContext"
import Navbar from "../components/Navbar"
import CountrySelect from "../components/CountrySelect"
import { Heart, Shield, Crown, Star, ChevronRight } from "lucide-react"
import { useState } from "react"

export default function LandingPage() {
  const { t } = useLanguage()
  const [selectedCountry, setSelectedCountry] = useState("Nigeria")

  const features = [
    {
      icon: Heart,
      title: "Sugar Connections",
      description: "Connect with generous Sugar Mommies and Daddies",
    },
    {
      icon: Shield,
      title: "Safe & Secure",
      description: "Verified profiles and secure messaging platform",
    },
    {
      icon: Crown,
      title: "Premium Experience",
      description: "VIP features for serious connections",
    },
  ]

  const testimonials = [
    {
      name: "Amara K.",
      country: "Lagos, Nigeria",
      text: "Found my perfect Sugar Daddy here! Amazing experience 💕",
      rating: 5,
    },
    {
      name: "Jean-Paul M.",
      country: "Douala, Cameroon",
      text: "Real profiles, real connections. Worth every penny!",
      rating: 5,
    },
    {
      name: "Grace A.",
      country: "Accra, Ghana",
      text: "Finally a platform that works! Met amazing people ✨",
      rating: 5,
    },
  ]

  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Hero Section */}
      <section className="relative px-4 py-20 text-center">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">{t("hero.title")}</h1>
          <p className="text-xl md:text-2xl text-white/80 mb-8 max-w-3xl mx-auto">{t("hero.subtitle")}</p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <Link
              href="/register"
              className="bg-gradient-to-r from-pink-500 to-purple-500 px-8 py-4 rounded-full text-white font-bold text-lg hover:from-pink-600 hover:to-purple-600 transition-all pulse-glow"
            >
              {t("nav.register")} 💋
            </Link>
            <Link
              href="/login"
              className="glass-effect px-8 py-4 rounded-full text-white font-bold text-lg hover:bg-white/20 transition-all"
            >
              {t("nav.login")}
            </Link>
          </div>

          <div className="max-w-md mx-auto">
            <p className="text-white/70 mb-4">Select your country:</p>
            <CountrySelect value={selectedCountry} onChange={setSelectedCountry} />
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="px-4 py-20">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-white mb-16">Why Choose CashyDate?</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="glass-effect rounded-2xl p-8 text-center floating-animation">
                <feature.icon className="w-16 h-16 text-pink-400 mx-auto mb-6" />
                <h3 className="text-2xl font-bold text-white mb-4">{feature.title}</h3>
                <p className="text-white/70">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="px-4 py-20">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-white mb-16">Success Stories</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="glass-effect rounded-2xl p-6">
                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-white/90 mb-4 italic">"{testimonial.text}"</p>
                <div className="text-pink-400 font-semibold">{testimonial.name}</div>
                <div className="text-white/60 text-sm">{testimonial.country}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-4 py-20">
        <div className="max-w-4xl mx-auto text-center">
          <div className="glass-effect rounded-3xl p-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Ready to Find Your Sugar Match? 💘</h2>
            <p className="text-xl text-white/80 mb-8">Join thousands of successful connections on CashyDate</p>
            <Link
              href="/register"
              className="bg-gradient-to-r from-pink-500 to-purple-500 px-12 py-4 rounded-full text-white font-bold text-xl hover:from-pink-600 hover:to-purple-600 transition-all pulse-glow inline-flex items-center space-x-2"
            >
              <span>Start Your Journey</span>
              <ChevronRight className="w-6 h-6" />
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="glass-effect mt-20 px-4 py-12">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <Heart className="w-8 h-8 text-pink-400" />
                <span className="text-2xl font-bold gradient-text">CashyDate</span>
              </div>
              <p className="text-white/70">The premium platform for Sugar relationships</p>
            </div>
            <div>
              <h4 className="font-bold text-white mb-4">Company</h4>
              <ul className="space-y-2 text-white/70">
                <li>
                  <Link href="/about" className="hover:text-pink-400 transition-colors">
                    About
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="hover:text-pink-400 transition-colors">
                    Contact
                  </Link>
                </li>
                <li>
                  <Link href="/careers" className="hover:text-pink-400 transition-colors">
                    Careers
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-white mb-4">Legal</h4>
              <ul className="space-y-2 text-white/70">
                <li>
                  <Link href="/privacy" className="hover:text-pink-400 transition-colors">
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link href="/terms" className="hover:text-pink-400 transition-colors">
                    Terms of Service
                  </Link>
                </li>
                <li>
                  <Link href="/safety" className="hover:text-pink-400 transition-colors">
                    Safety
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-white mb-4">Support</h4>
              <ul className="space-y-2 text-white/70">
                <li>
                  <Link href="/help" className="hover:text-pink-400 transition-colors">
                    Help Center
                  </Link>
                </li>
                <li>
                  <Link href="/faq" className="hover:text-pink-400 transition-colors">
                    FAQ
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="hover:text-pink-400 transition-colors">
                    Contact Us
                  </Link>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-white/20 mt-8 pt-8 text-center text-white/60">
            <p>&copy; 2024 CashyDate. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
