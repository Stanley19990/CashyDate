"use client"
import Link from "next/link"
import { useUser } from "../contexts/UserContext"
import { useLanguage } from "../contexts/LanguageContext"
import LanguageSwitcher from "./LanguageSwitcher"
import { Heart, Menu, X } from "lucide-react"
import { useState } from "react"

export default function Navbar() {
  const { user, isLoggedIn, logout } = useUser()
  const { t } = useLanguage()
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const handleLogout = () => {
    logout()
    setIsMenuOpen(false)
  }

  const isAdmin = user?.email === "chiastanley3@gmail.com" || user?.email === "chiastanleymbeng3@gmail.com"

  return (
    <nav className="glass-effect sticky top-0 z-50 px-4 py-3">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link href="/" className="flex items-center space-x-2">
          <Heart className="w-8 h-8 text-pink-400" />
          <span className="text-2xl font-bold gradient-text">CashyDate</span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center space-x-6">
          {isLoggedIn ? (
            <>
              <Link href="/dashboard" className="text-white/80 hover:text-pink-400 transition-colors">
                {t("nav.dashboard")}
              </Link>
              <Link href="/browse" className="text-white/80 hover:text-pink-400 transition-colors">
                {t("nav.browse")}
              </Link>
              <Link href="/inbox" className="text-white/80 hover:text-pink-400 transition-colors">
                {t("nav.inbox")}
              </Link>
              <Link href="/payment" className="text-white/80 hover:text-pink-400 transition-colors">
                {t("nav.payment")}
              </Link>
              <Link href="/settings" className="text-white/80 hover:text-pink-400 transition-colors">
                {t("nav.settings")}
              </Link>
              {isAdmin && (
                <Link href="/admin" className="text-yellow-400 hover:text-yellow-300 transition-colors">
                  Admin
                </Link>
              )}
              <button onClick={handleLogout} className="text-white/80 hover:text-pink-400 transition-colors">
                {t("nav.logout")}
              </button>
            </>
          ) : (
            <>
              <Link href="/login" className="text-white/80 hover:text-pink-400 transition-colors">
                {t("nav.login")}
              </Link>
              <Link
                href="/register"
                className="bg-gradient-to-r from-pink-500 to-purple-500 px-6 py-2 rounded-full text-white font-medium hover:from-pink-600 hover:to-purple-600 transition-all pulse-glow"
              >
                {t("nav.register")}
              </Link>
            </>
          )}
          <LanguageSwitcher />
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden flex items-center space-x-4">
          <LanguageSwitcher />
          <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-white p-2">
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden mt-4 pb-4 border-t border-white/20">
          <div className="flex flex-col space-y-3 pt-4">
            {isLoggedIn ? (
              <>
                <Link
                  href="/dashboard"
                  className="text-white/80 hover:text-pink-400 transition-colors px-2 py-1"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {t("nav.dashboard")}
                </Link>
                <Link
                  href="/browse"
                  className="text-white/80 hover:text-pink-400 transition-colors px-2 py-1"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {t("nav.browse")}
                </Link>
                <Link
                  href="/inbox"
                  className="text-white/80 hover:text-pink-400 transition-colors px-2 py-1"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {t("nav.inbox")}
                </Link>
                <Link
                  href="/payment"
                  className="text-white/80 hover:text-pink-400 transition-colors px-2 py-1"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {t("nav.payment")}
                </Link>
                <Link
                  href="/settings"
                  className="text-white/80 hover:text-pink-400 transition-colors px-2 py-1"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {t("nav.settings")}
                </Link>
                {isAdmin && (
                  <Link
                    href="/admin"
                    className="text-yellow-400 hover:text-yellow-300 transition-colors px-2 py-1"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Admin
                  </Link>
                )}
                <button
                  onClick={handleLogout}
                  className="text-white/80 hover:text-pink-400 transition-colors text-left px-2 py-1"
                >
                  {t("nav.logout")}
                </button>
              </>
            ) : (
              <>
                <Link
                  href="/login"
                  className="text-white/80 hover:text-pink-400 transition-colors px-2 py-1"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {t("nav.login")}
                </Link>
                <Link
                  href="/register"
                  className="text-white/80 hover:text-pink-400 transition-colors px-2 py-1"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {t("nav.register")}
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  )
}
